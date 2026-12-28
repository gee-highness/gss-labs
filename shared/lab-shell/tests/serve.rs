use lab_shell::{client, serve};
use lab_update::*;
use std::collections::HashMap;
use std::io::Cursor;

fn installed(dir: &std::path::Path, channel: &str, keys: &minisign::KeyPair) -> Store {
    let store = Store::open(dir, "math", 1);
    let body = b"two".to_vec();
    let m = Manifest {
        subject: "math".into(),
        channel: channel.into(),
        number: 2,
        min_shell: 1,
        changes: "c".into(),
        fixes: vec![],
        files: vec![FileRef {
            path: "index.html".into(),
            sha256: sha256_hex(&body),
            size: 3,
        }],
    };
    let json = serde_json::to_vec(&m).unwrap();
    let sig = minisign::sign(Some(&keys.pk), &keys.sk, Cursor::new(&json), None, None)
        .unwrap()
        .into_string();
    store
        .install(&m, &json, &sig, &HashMap::from([(sha256_hex(&body), body)]))
        .unwrap();
    store
}

struct Room {
    _teacher: tempfile::TempDir,
    learner: tempfile::TempDir,
    key: String,
    class: serve::Class,
}

fn room() -> Room {
    let keys = minisign::KeyPair::generate_unencrypted_keypair().unwrap();
    let (teacher, learner) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
    let store = installed(teacher.path(), "live", &keys);
    let class = serve::start(&[&store], "127.0.0.1".parse().unwrap()).unwrap();
    Room {
        _teacher: teacher,
        learner,
        key: keys.pk.to_base64(),
        class,
    }
}

fn base(r: &Room, code: &str) -> String {
    format!("http://{}/{code}", r.class.address)
}

#[test]
fn a_learner_gets_the_lessons() {
    let r = room();
    let store = Store::open(r.learner.path(), "math", 1);
    client::apply(
        &base(&r, &r.class.code),
        "live",
        &store,
        &[&r.key],
        &client::http_fetch,
        &mut |_, _| true,
    )
    .unwrap();
    assert_eq!(store.read("index.html").unwrap(), b"two");
    assert_eq!(r.class.learners(), 1);
}

#[test]
fn serves_only_listed_package_files() {
    let r = room();
    let ok = |path: &str| {
        client::http_fetch(&format!("{}/{path}", base(&r, &r.class.code)), 1 << 20).is_ok()
    };
    assert!(
        ok("math/live/manifest.json")
            && ok("math/live/manifest.json.sig")
            && ok(&format!("files/{}", sha256_hex(b"two")))
    );
    for no in [
        "",
        "files/",
        "math/test/manifest.json",
        "math/live/../../state.json",
        "state.json",
        "physics/live/manifest.json",
    ] {
        assert!(!ok(no), "{no}");
    }
}

#[test]
fn wrong_code_refused() {
    let r = room();
    assert_eq!(r.class.code.len(), 5);
    assert!(client::http_fetch(
        &format!("{}/math/live/manifest.json", base(&r, "AAAAA")),
        1 << 20
    )
    .is_err());
}

#[test]
fn stops_when_asked() {
    let r = room();
    let url = format!("{}/math/live/manifest.json", base(&r, &r.class.code));
    assert!(client::http_fetch(&url, 1 << 20).is_ok());
    drop(r.class);
    assert!(client::http_fetch(&url, 1 << 20).is_err());
}

#[test]
fn tampered_server_file_refused_by_the_learner() {
    let r = room();
    let store = Store::open(r.learner.path(), "math", 1);
    let tampered = |url: &str, max: u64| {
        client::http_fetch(url, max).map(|mut d| {
            if url.contains("/files/") {
                d[0] ^= 1;
            }
            d
        })
    };
    assert!(client::apply(
        &base(&r, &r.class.code),
        "live",
        &store,
        &[&r.key],
        &tampered,
        &mut |_, _| true
    )
    .is_err());
    assert_eq!(store.number(), 1);
}

#[test]
fn test_copies_and_installer_lessons_are_not_shared() {
    let keys = minisign::KeyPair::generate_unencrypted_keypair().unwrap();
    let d = tempfile::tempdir().unwrap();
    let store = installed(d.path(), "test", &keys);
    assert!(serve::start(&[&store], "127.0.0.1".parse().unwrap()).is_err());
}

#[test]
fn only_addresses_on_the_local_network_are_followed() {
    for ok in [
        "192.168.1.5:4000",
        "10.0.0.2:80",
        "172.16.9.9:5",
        "169.254.1.1:9",
        "127.0.0.1:1",
        " 192.168.1.5:4000 ",
    ] {
        assert!(serve::local_base(ok, "abcde").is_ok(), "{ok}");
    }
    assert_eq!(
        serve::local_base("192.168.1.5:4000", " abc12 ").unwrap(),
        "http://192.168.1.5:4000/ABC12"
    );
    for no in [
        "8.8.8.8:80",
        "example.com:80",
        "192.168.1.5",
        "192.168.1.5:80/x",
        "",
    ] {
        assert!(serve::local_base(no, "abcde").is_err(), "{no}");
    }
    assert!(serve::local_base("10.0.0.2:80", "../..").is_err());
}

#[test]
fn nothing_published_is_not_a_lost_connection() {
    let r = room();
    let missing = format!("{}/physics/live/manifest.json", base(&r, &r.class.code));
    assert_eq!(
        client::http_fetch(&missing, 1 << 20),
        Err(client::NOT_THERE.to_string())
    );
}
