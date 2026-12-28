mod common;
use common::*;
use lab_update::*;
use std::io::{Cursor, Read, Write};

fn with(dir: &std::path::Path, subject: &str, key: &Key, number: u64, channel: &str) -> Store {
    let s = Store::open(dir, subject, 1);
    install(
        &s,
        &pack(
            key,
            subject,
            channel,
            number,
            &[("index.html", &format!("{subject} {number}"))],
        ),
    )
    .unwrap();
    s
}

fn outcomes(items: &[Item]) -> Vec<(&str, &Outcome)> {
    items
        .iter()
        .map(|i| (i.subject.as_str(), &i.outcome))
        .collect()
}

/// Rebuilds a share file, changing each entry's bytes.
fn rewrite(file: &[u8], change: impl Fn(&str, &mut Vec<u8>)) -> Vec<u8> {
    let mut z = zip::ZipArchive::new(Cursor::new(file)).unwrap();
    let mut out = zip::ZipWriter::new(Cursor::new(Vec::new()));
    for i in 0..z.len() {
        let mut e = z.by_index(i).unwrap();
        let name = e.name().to_string();
        let mut body = Vec::new();
        e.read_to_end(&mut body).unwrap();
        change(&name, &mut body);
        out.start_file(name, zip::write::SimpleFileOptions::default())
            .unwrap();
        out.write_all(&body).unwrap();
    }
    out.finish().unwrap().into_inner()
}

struct Two {
    _a: tempfile::TempDir,
    _b: tempfile::TempDir,
    k: Key,
    senders: Vec<Store>,
    file: Vec<u8>,
    b: std::path::PathBuf,
}

fn two() -> Two {
    let (a, b, k) = (
        tempfile::tempdir().unwrap(),
        tempfile::tempdir().unwrap(),
        Key::new(),
    );
    let senders = vec![
        with(a.path(), "math", &k, 2, "live"),
        with(a.path(), "physics", &k, 3, "live"),
    ];
    let (_, file) = export(&senders.iter().collect::<Vec<_>>()).unwrap();
    let b_path = b.path().to_path_buf();
    Two {
        _a: a,
        _b: b,
        k,
        senders,
        file,
        b: b_path,
    }
}

#[test]
fn file_is_named_by_date() {
    let t = two();
    let (name, _) = export(&t.senders.iter().collect::<Vec<_>>()).unwrap();
    assert!(
        name.starts_with("lessons-20")
            && name.ends_with(".labupdate")
            && name.len() == "lessons-2026-01-01.labupdate".len(),
        "{name}"
    );
}

#[test]
fn one_subject_app_takes_physics_from_a_multi_subject_file() {
    let t = two();
    let phys = Store::open(&t.b, "physics", 1);
    let key = t.k.public();
    let items = import(&t.file, &[&phys], &[&key], 1).unwrap();
    assert_eq!(
        outcomes(&items),
        [
            ("math", &Outcome::NotInApp),
            (
                "physics",
                &Outcome::WillLoad {
                    number: 3,
                    changes: "Update 3".into()
                }
            )
        ]
    );
    assert_eq!(phys.read("index.html").unwrap(), b"physics 3");
}

#[test]
fn multi_subject_app_takes_a_single_subject_file() {
    let t = two();
    let (_, one) = export(&[&t.senders[1]]).unwrap();
    let (m, p) = (
        Store::open(&t.b, "math", 1),
        Store::open(&t.b, "physics", 1),
    );
    let key = t.k.public();
    let items = import(&one, &[&m, &p], &[&key], 1).unwrap();
    assert_eq!(items.len(), 1);
    assert_eq!((m.number(), p.number()), (1, 3));
    // and it can be passed on again
    assert!(export(&[&p]).is_some());
}

#[test]
fn preview_changes_nothing() {
    let t = two();
    let m = Store::open(&t.b, "math", 1);
    let key = t.k.public();
    let items = preview(&t.file, &[&m], &[&key], 1).unwrap();
    assert!(matches!(
        items[0].outcome,
        Outcome::WillLoad { number: 2, .. }
    ));
    assert_eq!(m.number(), 1);
}

#[test]
fn older_is_already_have() {
    let t = two();
    let m = with(&t.b, "math", &t.k, 2, "live");
    let key = t.k.public();
    assert_eq!(
        preview(&t.file, &[&m], &[&key], 1).unwrap()[0].outcome,
        Outcome::AlreadyHave
    );
}

#[test]
fn one_damaged_subject_does_not_block_others() {
    let t = two();
    let bad = rewrite(&t.file, |name, body| {
        if name.starts_with("math/files/") {
            body[0] ^= 1;
        }
    });
    let (m, p) = (
        Store::open(&t.b, "math", 1),
        Store::open(&t.b, "physics", 1),
    );
    let key = t.k.public();
    let items = import(&bad, &[&m, &p], &[&key], 1).unwrap();
    assert_eq!(items[0].outcome, Outcome::Refused(Refusal::Damaged));
    assert_eq!((m.number(), p.number()), (1, 3));
}

#[test]
fn tampered_refused() {
    let t = two();
    let bad = rewrite(&t.file, |name, body| {
        if name == "math/manifest.json" {
            body.push(b' ');
        }
    });
    let m = Store::open(&t.b, "math", 1);
    let key = t.k.public();
    assert_eq!(
        import(&bad, &[&m], &[&key], 1).unwrap()[0].outcome,
        Outcome::Refused(Refusal::BadSignature)
    );
    assert_eq!(m.number(), 1);
}

#[test]
fn test_channel_not_exported_nor_accepted() {
    let t = two();
    let s = with(&t.b, "genome", &t.k, 2, "test");
    assert!(export(&[&s]).is_none());
}

#[test]
fn nothing_to_export_before_update() {
    let d = tempfile::tempdir().unwrap();
    assert!(export(&[&Store::open(d.path(), "math", 1)]).is_none());
}

#[test]
fn random_bytes_and_over_200mb_refused() {
    let d = tempfile::tempdir().unwrap();
    let m = Store::open(d.path(), "math", 1);
    assert_eq!(
        preview(b"not a zip at all", &[&m], &[], 1),
        Err(Refusal::Damaged)
    );
    let big = vec![0u8; 200 * 1024 * 1024 + 1];
    assert_eq!(preview(&big, &[&m], &[], 1), Err(Refusal::Damaged));
}
