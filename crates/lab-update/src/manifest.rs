use minisign_verify::{PublicKey, Signature};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::collections::HashSet;
use std::fmt;

/// One update of one subject: every file it has, by hash.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Manifest {
    pub subject: String,
    /// `test` or `live`.
    pub channel: String,
    /// Only goes up: UTC `yyyymmddHHMM`.
    pub number: u64,
    /// The lowest shell version that can run it.
    pub min_shell: u32,
    /// One line: what changed.
    pub changes: String,
    /// Ids of the suggested fixes this update contains.
    #[serde(default)]
    pub fixes: Vec<String>,
    pub files: Vec<FileRef>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct FileRef {
    pub path: String,
    pub sha256: String,
    pub size: u64,
}

/// What this app accepts.
pub struct Rules<'a> {
    pub subject: &'a str,
    pub channel: &'a str,
    pub shell: u32,
    /// The number the app has now.
    pub have: u64,
    /// minisign public keys: the one in use and the spare.
    pub keys: &'a [&'a str],
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Refusal {
    BadSignature,
    WrongSubject,
    WrongChannel,
    NeedsNewerApp,
    NotNewer,
    Damaged,
}

/// The sentence the learner sees.
impl fmt::Display for Refusal {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        f.write_str(match self {
            Refusal::BadSignature => {
                "This did not come from the people who make this app. It was not used."
            }
            Refusal::WrongSubject => "This is for a different subject.",
            Refusal::WrongChannel => "This is a test copy. It is not for learners yet.",
            Refusal::NeedsNewerApp => "Install the newest app first.",
            Refusal::NotNewer => "You already have this.",
            Refusal::Damaged => "The file is damaged. Get it again.",
        })
    }
}

pub fn sha256_hex(data: &[u8]) -> String {
    Sha256::digest(data)
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

/// A relative path that cannot leave the folder it is joined to, on any system.
pub(crate) fn safe_path(p: &str) -> bool {
    !p.contains(['\\', ':', '\0'])
        && p.split('/')
            .all(|part| !part.is_empty() && part != "." && part != "..")
}

pub(crate) fn safe_files(files: &[FileRef]) -> bool {
    let mut seen = HashSet::new();
    files.iter().all(|f| {
        safe_path(&f.path)
            && f.sha256.len() == 64
            && f.sha256
                .bytes()
                .all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f'))
            && seen.insert(f.path.to_ascii_lowercase())
    })
}

/// Is `data` signed by one of these keys?
pub fn verify_signed(data: &[u8], sig: &str, keys: &[&str]) -> Result<(), Refusal> {
    let sig = Signature::decode(sig).map_err(|_| Refusal::BadSignature)?;
    let ok = keys.iter().any(|k| {
        PublicKey::from_base64(k.trim()).is_ok_and(|k| k.verify(data, &sig, false).is_ok())
    });
    ok.then_some(()).ok_or(Refusal::BadSignature)
}

/// Signature first; nothing in an unsigned manifest is believed.
pub fn verify_manifest(json: &[u8], sig: &str, r: &Rules) -> Result<Manifest, Refusal> {
    verify_signed(json, sig, r.keys)?;
    let m: Manifest = serde_json::from_slice(json).map_err(|_| Refusal::Damaged)?;
    if m.subject != r.subject {
        Err(Refusal::WrongSubject)
    } else if m.channel != r.channel {
        Err(Refusal::WrongChannel)
    } else if m.min_shell > r.shell {
        Err(Refusal::NeedsNewerApp)
    } else if m.number <= r.have {
        Err(Refusal::NotNewer)
    } else if !safe_files(&m.files) {
        Err(Refusal::Damaged)
    } else {
        Ok(m)
    }
}

pub fn verify_file(f: &FileRef, data: &[u8]) -> Result<(), Refusal> {
    if data.len() as u64 == f.size && sha256_hex(data) == f.sha256 {
        Ok(())
    } else {
        Err(Refusal::Damaged)
    }
}
