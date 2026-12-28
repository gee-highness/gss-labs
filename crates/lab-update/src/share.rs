use crate::{verify_file, verify_manifest, Manifest, Refusal, Rules, Store};
use std::collections::{BTreeSet, HashMap};
use std::io::{Cursor, Read, Write};
use std::time::{SystemTime, UNIX_EPOCH};
use zip::{write::SimpleFileOptions, ZipArchive, ZipWriter};

/// The largest share file that is opened.
pub const MAX_SHARE: usize = 200 * 1024 * 1024;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Item {
    pub subject: String,
    pub outcome: Outcome,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Outcome {
    WillLoad { number: u64, changes: String },
    NotInApp,
    AlreadyHave,
    Refused(Refusal),
}

/// Today in UTC (days-to-date after Howard Hinnant).
fn today() -> String {
    let z = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |d| d.as_secs() / 86_400) as i64
        + 719_468;
    let era = z / 146_097;
    let doe = z - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let (d, m) = (
        doy - (153 * mp + 2) / 5 + 1,
        if mp < 10 { mp + 3 } else { mp - 9 },
    );
    format!("{:04}-{m:02}-{d:02}", yoe + era * 400 + i64::from(m <= 2))
}

/// The share file for these subjects, with its name. Only downloaded live versions travel; it holds no learner data.
pub fn export(stores: &[&Store]) -> Option<(String, Vec<u8>)> {
    let mut zip = ZipWriter::new(Cursor::new(Vec::new()));
    let opts = SimpleFileOptions::default();
    let mut any = false;
    'stores: for store in stores {
        let Some((m, json, sig)) = store.installed().filter(|(m, ..)| m.channel == "live") else {
            continue;
        };
        let mut files = HashMap::new();
        for f in &m.files {
            let Some(data) = store.read(&f.path).filter(|d| verify_file(f, d).is_ok()) else {
                continue 'stores;
            };
            files.insert(f.sha256.clone(), data);
        }
        let s = store.subject();
        let entries = [
            (format!("{s}/manifest.json"), json),
            (format!("{s}/manifest.json.sig"), sig.into_bytes()),
        ];
        for (name, data) in entries.into_iter().chain(
            files
                .into_iter()
                .map(|(h, d)| (format!("{s}/files/{h}"), d)),
        ) {
            zip.start_file(name, opts).ok()?;
            zip.write_all(&data).ok()?;
        }
        any = true;
    }
    let bytes = zip.finish().ok()?.into_inner();
    any.then(|| (format!("lessons-{}.labupdate", today()), bytes))
}

type Zip<'a> = ZipArchive<Cursor<&'a [u8]>>;

/// Reads one entry, never more than `max` bytes. Entry names are looked up, never used as paths.
fn entry(zip: &mut Zip, name: &str, max: u64) -> Result<Vec<u8>, Refusal> {
    let e = zip.by_name(name).map_err(|_| Refusal::Damaged)?;
    let mut data = Vec::new();
    e.take(max + 1)
        .read_to_end(&mut data)
        .map_err(|_| Refusal::Damaged)?;
    if data.len() as u64 > max {
        return Err(Refusal::Damaged);
    }
    Ok(data)
}

struct Loaded {
    m: Manifest,
    json: Vec<u8>,
    sig: String,
    files: HashMap<String, Vec<u8>>,
}

fn load(zip: &mut Zip, store: &Store, keys: &[&str], shell: u32) -> Result<Loaded, Refusal> {
    let s = store.subject();
    let json = entry(zip, &format!("{s}/manifest.json"), 4 << 20)?;
    let sig = String::from_utf8(entry(zip, &format!("{s}/manifest.json.sig"), 4096)?)
        .map_err(|_| Refusal::BadSignature)?;
    let m = verify_manifest(
        &json,
        &sig,
        &Rules {
            subject: s,
            channel: "live",
            shell,
            have: store.have_for("live"),
            keys,
        },
    )?;
    let mut files = HashMap::new();
    let mut total = 0u64;
    for f in &m.files {
        total = total.saturating_add(f.size);
        if total > crate::MAX_UNPACKED {
            return Err(Refusal::Damaged);
        }
        let data = entry(zip, &format!("{s}/files/{}", f.sha256), f.size)?;
        verify_file(f, &data)?;
        files.insert(f.sha256.clone(), data);
    }
    Ok(Loaded {
        m,
        json,
        sig,
        files,
    })
}

fn read(
    bytes: &[u8],
    stores: &[&Store],
    keys: &[&str],
    shell: u32,
    install: bool,
) -> Result<Vec<Item>, Refusal> {
    if bytes.len() > MAX_SHARE {
        return Err(Refusal::Damaged);
    }
    let mut zip = ZipArchive::new(Cursor::new(bytes)).map_err(|_| Refusal::Damaged)?;
    let subjects: BTreeSet<String> = zip
        .file_names()
        .filter_map(|n| n.strip_suffix("/manifest.json"))
        .filter(|s| !s.contains('/'))
        .map(String::from)
        .collect();
    if subjects.is_empty() {
        return Err(Refusal::Damaged);
    }
    Ok(subjects
        .into_iter()
        .map(|subject| {
            let outcome = match stores.iter().find(|s| s.subject() == subject) {
                None => Outcome::NotInApp,
                Some(store) => match load(&mut zip, store, keys, shell) {
                    Ok(l) if install && store.install(&l.m, &l.json, &l.sig, &l.files).is_err() => {
                        Outcome::Refused(Refusal::Damaged)
                    }
                    Ok(l) => Outcome::WillLoad {
                        number: l.m.number,
                        changes: l.m.changes,
                    },
                    Err(Refusal::NotNewer) => Outcome::AlreadyHave,
                    Err(r) => Outcome::Refused(r),
                },
            };
            Item { subject, outcome }
        })
        .collect())
}

/// What a share file would change. Changes nothing.
pub fn preview(
    bytes: &[u8],
    stores: &[&Store],
    keys: &[&str],
    shell: u32,
) -> Result<Vec<Item>, Refusal> {
    read(bytes, stores, keys, shell, false)
}

/// Installs exactly the items `preview` shows as `WillLoad`.
pub fn import(
    bytes: &[u8],
    stores: &[&Store],
    keys: &[&str],
    shell: u32,
) -> Result<Vec<Item>, Refusal> {
    read(bytes, stores, keys, shell, true)
}
