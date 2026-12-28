use crate::{safe_files, safe_path, verify_file, FileRef, Manifest};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fmt;
use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};

/// The most one subject may take once unpacked.
pub const MAX_UNPACKED: u64 = 100 * 1024 * 1024;

type Builtin = Box<dyn Fn(&str) -> Option<Vec<u8>> + Send + Sync>;

/// The installed updates of one subject, in `<dir>/<subject>/`. Keeps the current version and the one before it.
pub struct Store {
    subject: String,
    dir: PathBuf,
    builtin: u64,
    builtin_file: Builtin,
}

/// Number 0 means the files inside the installer.
#[derive(Debug, Default, Clone, Copy, Serialize, Deserialize)]
struct State {
    current: u64,
    previous: Option<u64>,
    /// Some(false): installed, not opened yet. Some(true): opened, not yet reported started.
    pending: Option<bool>,
}

#[derive(Debug, PartialEq, Eq)]
pub enum StoreError {
    Damaged,
    TooBig,
    Io(String),
}

impl fmt::Display for StoreError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            StoreError::Damaged => f.write_str("The download is damaged. Try again."),
            StoreError::TooBig => f.write_str("This update is too big. Install the newest app."),
            StoreError::Io(e) => write!(
                f,
                "Could not save the update. Free some space and try again. ({e})"
            ),
        }
    }
}

impl From<std::io::Error> for StoreError {
    fn from(e: std::io::Error) -> Self {
        StoreError::Io(e.to_string())
    }
}

fn write_synced(path: &Path, data: &[u8]) -> std::io::Result<()> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }
    let mut f = fs::File::create(path)?;
    f.write_all(data)?;
    f.sync_all()
}

impl Store {
    /// `builtin` is the number of the files inside the installer.
    pub fn open(dir: impl AsRef<Path>, subject: &str, builtin: u64) -> Store {
        Store {
            subject: subject.into(),
            dir: dir.as_ref().join(subject),
            builtin,
            builtin_file: Box::new(|_| None),
        }
    }

    /// Lets the store reuse files that are already inside the installer.
    pub fn with_builtin(
        mut self,
        f: impl Fn(&str) -> Option<Vec<u8>> + Send + Sync + 'static,
    ) -> Store {
        self.builtin_file = Box::new(f);
        self
    }

    pub fn subject(&self) -> &str {
        &self.subject
    }

    fn state(&self) -> State {
        fs::read(self.dir.join("state.json"))
            .ok()
            .and_then(|b| serde_json::from_slice(&b).ok())
            .unwrap_or_default()
    }

    fn save(&self, s: State) -> std::io::Result<()> {
        let tmp = self.dir.join("state.json.tmp");
        write_synced(&tmp, &serde_json::to_vec(&s).expect("state is plain data"))?;
        fs::rename(tmp, self.dir.join("state.json"))?;
        // keep only the current and previous versions
        for entry in fs::read_dir(&self.dir)?.flatten() {
            let name = entry.file_name().to_string_lossy().into_owned();
            let kept = name == "state.json"
                || name
                    .parse()
                    .is_ok_and(|n: u64| n == s.current || Some(n) == s.previous);
            if !kept && entry.path().is_dir() {
                fs::remove_dir_all(entry.path())?;
            }
        }
        Ok(())
    }

    /// The downloaded version in use, if it is newer than the installer.
    fn active(&self) -> Option<(u64, PathBuf)> {
        let n = self.state().current;
        (n > self.builtin).then(|| (n, self.dir.join(n.to_string())))
    }

    /// The number of the lessons the app shows now.
    pub fn number(&self) -> u64 {
        self.active().map_or(self.builtin, |(n, _)| n)
    }

    /// The number an update on `channel` must be higher than. A test copy gives way to the live lessons:
    /// the same number once promoted, or anything newer than the installer if it was never promoted.
    pub fn have_for(&self, channel: &str) -> u64 {
        match self.installed() {
            Some((m, ..)) if m.channel == "test" && channel == "live" => self.builtin,
            _ => self.number(),
        }
    }

    pub fn read(&self, path: &str) -> Option<Vec<u8>> {
        if !safe_path(path) {
            return None;
        }
        fs::read(self.active()?.1.join("files").join(path)).ok()
    }

    /// The signed manifest and signature of the version in use.
    pub fn installed(&self) -> Option<(Manifest, Vec<u8>, String)> {
        let dir = self.active()?.1;
        let json = fs::read(dir.join("manifest.json")).ok()?;
        let sig = fs::read_to_string(dir.join("manifest.json.sig")).ok()?;
        Some((serde_json::from_slice(&json).ok()?, json, sig))
    }

    /// The bytes of a listed file, if this app already has it.
    fn have(&self, f: &FileRef) -> Option<Vec<u8>> {
        self.read(&f.path)
            .filter(|b| verify_file(f, b).is_ok())
            .or_else(|| (self.builtin_file)(&f.path).filter(|b| verify_file(f, b).is_ok()))
    }

    /// The files that must be fetched before `m` can be installed.
    pub fn missing(&self, m: &Manifest) -> Vec<FileRef> {
        m.files
            .iter()
            .filter(|f| self.have(f).is_none())
            .cloned()
            .collect()
    }

    /// Installs a manifest that `verify_manifest` accepted. `fetched` holds file bytes by sha256.
    /// Everything is checked and written beside the old version before the app switches to it.
    pub fn install(
        &self,
        m: &Manifest,
        json: &[u8],
        sig: &str,
        fetched: &HashMap<String, Vec<u8>>,
    ) -> Result<(), StoreError> {
        if m.subject != self.subject
            || m.number <= self.have_for(&m.channel)
            || !safe_files(&m.files)
        {
            return Err(StoreError::Damaged);
        }
        if m.files
            .iter()
            .try_fold(0u64, |sum, f| sum.checked_add(f.size))
            .is_none_or(|sum| sum > MAX_UNPACKED)
        {
            return Err(StoreError::TooBig);
        }
        // a promoted copy of what is here: the files stay, only the signed label changes
        if self.active().is_some_and(|(n, _)| n == m.number) {
            if !self.missing(m).is_empty() {
                return Err(StoreError::Damaged);
            }
            let dir = self.dir.join(m.number.to_string());
            for (name, data) in [
                ("manifest.json", json),
                ("manifest.json.sig", sig.as_bytes()),
            ] {
                write_synced(&dir.join(format!("{name}.tmp")), data)?;
                fs::rename(dir.join(format!("{name}.tmp")), dir.join(name))?;
            }
            return Ok(());
        }
        let tmp = self.dir.join(format!("{}.tmp", m.number));
        let done = self.dir.join(m.number.to_string());
        let written = (|| {
            let _ = fs::remove_dir_all(&tmp);
            fs::create_dir_all(tmp.join("files"))?;
            for f in &m.files {
                let data = match fetched.get(&f.sha256) {
                    Some(d) => d.clone(),
                    None => self.have(f).ok_or(StoreError::Damaged)?,
                };
                verify_file(f, &data).map_err(|_| StoreError::Damaged)?;
                write_synced(&tmp.join("files").join(&f.path), &data)?;
            }
            write_synced(&tmp.join("manifest.json"), json)?;
            write_synced(&tmp.join("manifest.json.sig"), sig.as_bytes())?;
            let _ = fs::remove_dir_all(&done);
            fs::rename(&tmp, &done)?;
            let previous = self.active().map_or(0, |(n, _)| n);
            self.save(State {
                current: m.number,
                previous: Some(previous),
                pending: Some(false),
            })?;
            Ok(())
        })();
        if written.is_err() {
            let _ = fs::remove_dir_all(&tmp);
        }
        written
    }

    /// Goes back to the version before the last install. False if there is none.
    pub fn undo(&self) -> bool {
        match self.state().previous {
            Some(previous) if self.active().is_some() => self
                .save(State {
                    current: previous,
                    previous: None,
                    pending: None,
                })
                .is_ok(),
            _ => false,
        }
    }

    /// Call at launch. A new version that was opened before and never reported started is rolled back.
    pub fn start(&self) {
        if self.state().pending == Some(true) {
            self.undo();
        } else {
            self.opening();
        }
    }

    /// Call when the screens are about to be loaded again in the same run. Never rolls back.
    pub fn opening(&self) {
        let s = self.state();
        if s.pending == Some(false) {
            drop(self.save(State {
                pending: Some(true),
                ..s
            }));
        }
    }

    /// The screens reported that they started.
    pub fn confirm(&self) {
        let s = self.state();
        if s.pending.is_some() {
            drop(self.save(State { pending: None, ..s }));
        }
    }

    /// True from install until `confirm`.
    pub fn unconfirmed(&self) -> bool {
        self.state().pending.is_some()
    }
}
