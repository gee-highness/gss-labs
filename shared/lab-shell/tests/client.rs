use lab_shell::client::*;
use lab_update::*;
use std::cell::RefCell;
use std::collections::HashMap;
use std::io::Cursor;

const BASE: &str = "https://updates.test";

struct Site {
    kp: minisign::KeyPair,
    files: HashMap<String, Vec<u8>>,
    asked: RefCell<Vec<String>>,
}

impl Site {
    fn new() -> Site {
        Site {
            kp: minisign::KeyPair::generate_unencrypted_keypair().unwrap(),
            files: HashMap::new(),
            asked: Default::default(),
        }
    }
    fn key(&self) -> String {
        self.kp.pk.to_base64()
    }
    fn put_signed(&mut self, path: &str, body: Vec<u8>) {
        let sig = minisign::sign(
            Some(&self.kp.pk),
            &self.kp.sk,
            Cursor::new(&body),
            None,
            None,
        )
        .unwrap()
        .into_string();
        self.files
            .insert(format!("{BASE}/{path}.sig"), sig.into_bytes());
        self.files.insert(format!("{BASE}/{path}"), body);
    }
    fn publish(&mut self, subject: &str, number: u64, min_shell: u32, files: &[(&str, &str)]) {
        let refs = files
            .iter()
            .map(|(p, b)| FileRef {
                path: (*p).into(),
                sha256: sha256_hex(b.as_bytes()),
                size: b.len() as u64,
            })
            .collect();
        for (_, b) in files {
            self.files.insert(
                format!("{BASE}/files/{}", sha256_hex(b.as_bytes())),
                b.as_bytes().to_vec(),
            );
        }
        let m = Manifest {
            subject: subject.into(),
            channel: "live".into(),
            number,
            min_shell,
            changes: "Better".into(),
            fixes: vec!["f1".into()],
            files: refs,
        };
        self.put_signed(
            &format!("{subject}/live/manifest.json"),
            serde_json::to_vec(&m).unwrap(),
        );
    }
    fn fetch(&self) -> impl Fn(&str, u64) -> Result<Vec<u8>, String> + '_ {
        |url, max| {
            self.asked.borrow_mut().push(url.to_string());
            self.files
                .get(url)
                .filter(|b| b.len() as u64 <= max)
                .cloned()
                .ok_or_else(|| NO_NET.to_string())
        }
    }
}

#[test]
fn check_lists_only_newer_and_counts_only_missing_bytes() {
    let mut site = Site::new();
    site.publish("math", 2, 1, &[("same", "same"), ("new", "12345")]);
    let d = tempfile::tempdir().unwrap();
    let store =
        Store::open(d.path(), "math", 1).with_builtin(|p| (p == "same").then(|| b"same".to_vec()));
    let key = site.key();
    let found = check(BASE, "live", &store, &[&key], &site.fetch())
        .unwrap()
        .unwrap();
    assert_eq!(
        (
            found.number,
            found.size,
            found.needs_app,
            found.changes.as_str()
        ),
        (2, 5, false, "Better")
    );
    let store = Store::open(d.path(), "math", 3);
    assert!(check(BASE, "live", &store, &[&key], &site.fetch())
        .unwrap()
        .is_none());
}

#[test]
fn an_update_for_a_newer_app_is_listed_as_needing_it() {
    let mut site = Site::new();
    site.publish("math", 2, SHELL_API + 1, &[("a", "a")]);
    let d = tempfile::tempdir().unwrap();
    let store = Store::open(d.path(), "math", 1);
    let key = site.key();
    assert!(
        check(BASE, "live", &store, &[&key], &site.fetch())
            .unwrap()
            .unwrap()
            .needs_app
    );
    assert_eq!(
        apply(BASE, "live", &store, &[&key], &site.fetch(), &mut |_, _| {
            true
        }),
        Err("Install the newest app first.".into())
    );
}

#[test]
fn apply_fetches_missing_files_once_and_reports_progress() {
    let mut site = Site::new();
    site.publish("math", 2, 1, &[("a", "xx"), ("b", "xx"), ("c", "yyy")]);
    let d = tempfile::tempdir().unwrap();
    let store = Store::open(d.path(), "math", 1);
    let key = site.key();
    let mut seen = vec![];
    apply(
        BASE,
        "live",
        &store,
        &[&key],
        &site.fetch(),
        &mut |done, total| {
            seen.push((done, total));
            true
        },
    )
    .unwrap();
    assert_eq!(seen, [(0, 5), (2, 5), (5, 5)]);
    assert_eq!(
        (store.number(), store.read("b").unwrap()),
        (2, b"xx".to_vec())
    );
    assert_eq!(
        site.asked
            .borrow()
            .iter()
            .filter(|u| u.contains("/files/"))
            .count(),
        2
    );
}

#[test]
fn cancel_and_lost_connection_keep_the_old_lessons() {
    let mut site = Site::new();
    site.publish("math", 2, 1, &[("a", "xx")]);
    let d = tempfile::tempdir().unwrap();
    let store = Store::open(d.path(), "math", 1);
    let key = site.key();
    assert_eq!(
        apply(BASE, "live", &store, &[&key], &site.fetch(), &mut |_, _| {
            false
        }),
        Err(CANCELLED.into())
    );
    site.files.retain(|u, _| !u.contains("/files/"));
    assert_eq!(
        apply(BASE, "live", &store, &[&key], &site.fetch(), &mut |_, _| {
            true
        }),
        Err(NO_NET.into())
    );
    assert_eq!(store.number(), 1);
}

#[test]
fn unset_address_says_so() {
    assert_eq!(base_url(None, false), Err(NOT_SET.into()));
    assert_eq!(
        base_url(Some("http://example.com"), false),
        Err(NOT_SET.into())
    );
    assert_eq!(
        base_url(Some("https://u.example/"), false),
        Ok("https://u.example".into())
    );
    assert_eq!(
        base_url(Some("http://127.0.0.1:9"), true),
        Ok("http://127.0.0.1:9".into())
    );
}

#[test]
fn a_newer_app_is_offered_only_when_signed_newer_and_https() {
    let mut site = Site::new();
    let latest = |v: &str, url: &str| {
        serde_json::to_vec(
            &serde_json::json!({"version": v, "platforms": {"linux": {"url": url, "size": 9}}}),
        )
        .unwrap()
    };
    let key = site.key();
    let ask = |site: &Site, have: &str| {
        app_check(BASE, "org.x", have, "linux", &[&key], &site.fetch()).unwrap()
    };
    site.put_signed(
        "apps/org.x/latest.json",
        latest("0.10.0", "https://d.example/a"),
    );
    assert_eq!(
        ask(&site, "0.9.9"),
        Some(AppUpdate {
            version: "0.10.0".into(),
            size: 9,
            url: "https://d.example/a".into()
        })
    );
    assert_eq!(ask(&site, "0.10.0"), None);
    site.put_signed(
        "apps/org.x/latest.json",
        latest("1.0.0", "http://d.example/a"),
    );
    assert_eq!(ask(&site, "0.1.0"), None);
    let other = Site::new().key();
    assert!(app_check(BASE, "org.x", "0.1.0", "linux", &[&other], &site.fetch()).is_err());
}

/// A site that answers with these, one per connection, then stops.
fn site(answers: &'static [&'static str]) -> String {
    use std::io::{Read, Write};
    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let url = format!("http://{}/x", listener.local_addr().unwrap());
    std::thread::spawn(move || {
        for (answer, stream) in answers.iter().zip(listener.incoming()) {
            let mut stream = stream.unwrap();
            let _ = stream.read(&mut [0; 2048]);
            let _ = write!(
                stream,
                "HTTP/1.1 {answer}\r\nContent-Length: 2\r\nConnection: close\r\n\r\nhi"
            );
        }
    });
    url
}

#[test]
fn a_bot_check_or_busy_site_is_asked_again() {
    let url = site(&[
        "403 Forbidden\r\nx-vercel-mitigated: challenge",
        "429 Too Many Requests",
        "200 OK",
    ]);
    assert_eq!(http_fetch(&url, 10), Ok(b"hi".to_vec()));
}

#[test]
fn a_plain_refusal_is_not_asked_again() {
    // a wrong class code must count once, not five times
    let url = site(&["403 Forbidden", "200 OK"]);
    assert_eq!(http_fetch(&url, 10), Err(NO_NET.to_string()));
}
