//! What a check and a download do, with the network passed in so it can be tested without one.
use lab_update::{verify_file, verify_manifest, verify_signed, Manifest, Refusal, Rules, Store};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

/// The newest update format and app commands this shell understands.
pub const SHELL_API: u32 = 1;
pub const NOT_SET: &str = "Updates are not set up yet.";
pub const NO_NET: &str = "Could not reach the update site. Check the internet and try again.";
/// The site answered, and has nothing there yet.
pub const NOT_THERE: &str = "There is nothing there yet.";
pub const CANCELLED: &str = "Stopped. You still have the lessons you had.";

/// `url`, largest size to accept.
pub type Fetch<'a> = dyn Fn(&str, u64) -> Result<Vec<u8>, String> + 'a;

/// A verified manifest with the bytes and signature it arrived as.
type Signed = (Manifest, Vec<u8>, String);

const MANIFEST_MAX: u64 = 4 << 20;
/// Waits of 1, 2, 3 and so on seconds.
const TRIES: u64 = 5;

/// The real network.
pub fn http_fetch(url: &str, max: u64) -> Result<Vec<u8>, String> {
    use std::io::Read;
    let agent = ureq::AgentBuilder::new()
        .timeout(std::time::Duration::from_secs(120))
        .redirects(3)
        .build();
    let mut wait = 0;
    let response = loop {
        std::thread::sleep(std::time::Duration::from_secs(wait));
        match agent.get(url).call() {
            Ok(r) => break r,
            Err(ureq::Error::Status(404, _)) => return Err(NOT_THERE.to_string()),
            // the host's bot check, or a busy moment: it usually passes on another try
            Err(ureq::Error::Status(code, r))
                if wait < TRIES
                    && (code == 429 || code >= 500 || r.header("x-vercel-mitigated").is_some()) =>
            {
                wait += 1
            }
            Err(_) => return Err(NO_NET.to_string()),
        }
    };
    let mut data = Vec::new();
    response
        .into_reader()
        .take(max + 1)
        .read_to_end(&mut data)
        .map_err(|_| NO_NET.to_string())?;
    if data.len() as u64 > max {
        return Err(Refusal::Damaged.to_string());
    }
    Ok(data)
}

/// Only https; plain http to this computer is allowed in test builds.
pub fn base_url(built_with: Option<&str>, debug: bool) -> Result<String, String> {
    let url = built_with.unwrap_or("").trim().trim_end_matches('/');
    if url.starts_with("https://") || (debug && url.starts_with("http://127.0.0.1")) {
        Ok(url.into())
    } else {
        Err(NOT_SET.into())
    }
}

#[derive(Debug, Serialize)]
pub struct Available {
    pub subject: String,
    pub number: u64,
    /// Bytes still to download.
    pub size: u64,
    pub changes: String,
    pub needs_app: bool,
}

fn manifest(
    base: &str,
    channel: &str,
    store: &Store,
    keys: &[&str],
    fetch: &Fetch,
) -> Result<Result<Signed, Refusal>, String> {
    let url = format!("{base}/{}/{channel}/manifest.json", store.subject());
    let json = fetch(&url, MANIFEST_MAX)?;
    let sig = String::from_utf8(fetch(&format!("{url}.sig"), 4096)?)
        .map_err(|_| Refusal::BadSignature.to_string())?;
    let rules = Rules {
        subject: store.subject(),
        channel,
        shell: SHELL_API,
        have: store.have_for(channel),
        keys,
    };
    Ok(verify_manifest(&json, &sig, &rules).map(|m| (m, json, sig)))
}

/// `None` when this subject is already up to date.
pub fn check(
    base: &str,
    channel: &str,
    store: &Store,
    keys: &[&str],
    fetch: &Fetch,
) -> Result<Option<Available>, String> {
    let found = |number, size, changes, needs_app| {
        Some(Available {
            subject: store.subject().into(),
            number,
            size,
            changes,
            needs_app,
        })
    };
    match manifest(base, channel, store, keys, fetch)? {
        Ok((m, ..)) => {
            let mut sizes: HashMap<&str, u64> = HashMap::new();
            let missing = store.missing(&m);
            sizes.extend(missing.iter().map(|f| (f.sha256.as_str(), f.size)));
            Ok(found(
                m.number,
                sizes.values().sum(),
                m.changes.clone(),
                false,
            ))
        }
        Err(Refusal::NotNewer) => Ok(None),
        // signed by us but for a newer app: say so instead of failing the whole check
        Err(Refusal::NeedsNewerApp) => Ok(found(0, 0, String::new(), true)),
        Err(r) => Err(r.to_string()),
    }
}

/// Downloads what is missing and installs it. `progress(done, total)` returns false to stop.
pub fn apply(
    base: &str,
    channel: &str,
    store: &Store,
    keys: &[&str],
    fetch: &Fetch,
    progress: &mut dyn FnMut(u64, u64) -> bool,
) -> Result<(), String> {
    let (m, json, sig) = manifest(base, channel, store, keys, fetch)?.map_err(|r| r.to_string())?;
    let mut wanted = store.missing(&m);
    let mut seen = std::collections::HashSet::new();
    wanted.retain(|f| seen.insert(f.sha256.clone()));
    let total: u64 = wanted.iter().map(|f| f.size).sum();
    if total > lab_update::MAX_UNPACKED {
        return Err(lab_update::StoreError::TooBig.to_string());
    }
    let (mut files, mut done) = (HashMap::new(), 0);
    if !progress(done, total) {
        return Err(CANCELLED.into());
    }
    for f in wanted {
        let data = fetch(&format!("{base}/files/{}", f.sha256), f.size)?;
        verify_file(&f, &data).map_err(|e| e.to_string())?;
        done += f.size;
        files.insert(f.sha256, data);
        if !progress(done, total) {
            return Err(CANCELLED.into());
        }
    }
    store
        .install(&m, &json, &sig, &files)
        .map_err(|e| e.to_string())
}

#[derive(Debug, PartialEq, Serialize)]
pub struct AppUpdate {
    pub version: String,
    pub size: u64,
    pub url: String,
}

#[derive(Deserialize)]
struct Latest {
    version: String,
    platforms: HashMap<String, Download>,
}

#[derive(Deserialize)]
struct Download {
    url: String,
    size: u64,
}

fn version(v: &str) -> Vec<u64> {
    v.trim_start_matches('v')
        .split('.')
        .map(|p| p.parse().unwrap_or(0))
        .collect()
}

/// A newer installer for this kind of device, from the signed `latest.json`.
pub fn app_check(
    base: &str,
    app: &str,
    have: &str,
    platform: &str,
    keys: &[&str],
    fetch: &Fetch,
) -> Result<Option<AppUpdate>, String> {
    let url = format!("{base}/apps/{app}/latest.json");
    let json = fetch(&url, MANIFEST_MAX)?;
    let sig = String::from_utf8(fetch(&format!("{url}.sig"), 4096)?)
        .map_err(|_| Refusal::BadSignature.to_string())?;
    verify_signed(&json, &sig, keys).map_err(|r| r.to_string())?;
    let mut latest: Latest =
        serde_json::from_slice(&json).map_err(|_| Refusal::Damaged.to_string())?;
    Ok(latest
        .platforms
        .remove(platform)
        .filter(|d| d.url.starts_with("https://") && version(&latest.version) > version(have))
        .map(|d| AppUpdate {
            version: latest.version,
            size: d.size,
            url: d.url,
        }))
}
