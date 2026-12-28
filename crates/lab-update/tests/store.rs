mod common;
use common::*;
use lab_update::*;
use std::collections::HashMap;

fn dir() -> tempfile::TempDir {
    tempfile::tempdir().unwrap()
}

fn text(s: &Store, path: &str) -> Option<String> {
    s.read(path).map(|b| String::from_utf8(b).unwrap())
}

#[test]
fn serves_installed_file_and_missing_is_none() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(
        &s,
        &pack(
            &k,
            "math",
            "live",
            2,
            &[("index.html", "two"), ("labs/a.js", "a")],
        ),
    )
    .unwrap();
    assert_eq!(s.number(), 2);
    assert_eq!(text(&s, "index.html").as_deref(), Some("two"));
    assert_eq!(text(&s, "labs/a.js").as_deref(), Some("a"));
    assert_eq!(text(&s, "nothing.js"), None);
    assert_eq!(text(&s, "../../state.json"), None);
}

#[test]
fn traversal_entry_refused() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path().join("app"), "math", 1);
    assert!(install(&s, &pack(&k, "math", "live", 2, &[("../../../evil", "x")])).is_err());
    assert_eq!(s.number(), 1);
    assert!(!d.path().join("evil").exists());
}

#[test]
fn over_100mb_refused() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    let mut p = pack(&k, "math", "live", 2, &[("a", "x")]);
    p.m.files[0].size = 101 * 1024 * 1024;
    assert_eq!(install(&s, &p), Err(StoreError::TooBig));
}

#[test]
fn bad_file_hash_refuses_all() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    let mut p = pack(&k, "math", "live", 2, &[("a", "aa"), ("b", "bb")]);
    let h = p.m.files[1].sha256.clone();
    p.files.insert(h, b"cc".to_vec());
    assert_eq!(install(&s, &p), Err(StoreError::Damaged));
    assert_eq!(s.number(), 1);
    assert_eq!(text(&s, "a"), None);
}

#[test]
fn half_install_keeps_old() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(&s, &pack(&k, "math", "live", 2, &[("a", "two")])).unwrap();
    let mut p = pack(&k, "math", "live", 3, &[("a", "three"), ("b", "b")]);
    p.files.remove(&p.m.files[1].sha256);
    assert_eq!(install(&s, &p), Err(StoreError::Damaged));
    // a leftover from a power cut
    std::fs::create_dir_all(d.path().join("math/3.tmp/files")).unwrap();
    let s = Store::open(d.path(), "math", 1);
    assert_eq!((s.number(), text(&s, "a").unwrap().as_str()), (2, "two"));
    install(&s, &pack(&k, "math", "live", 3, &[("a", "three")])).unwrap();
    assert_eq!(s.number(), 3);
}

#[test]
fn only_changed_files_are_fetched() {
    let (d, k) = (dir(), Key::new());
    let builtin = HashMap::from([("same.js".to_string(), b"same".to_vec())]);
    let s = Store::open(d.path(), "math", 1).with_builtin(move |p| builtin.get(p).cloned());
    let p = pack(
        &k,
        "math",
        "live",
        2,
        &[("same.js", "same"), ("new.js", "new")],
    );
    let want: Vec<String> = s.missing(&p.m).into_iter().map(|f| f.path).collect();
    assert_eq!(want, ["new.js"]);
}

#[test]
fn unchanged_file_is_reused() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(
        &s,
        &pack(&k, "math", "live", 2, &[("a", "keep"), ("b", "old")]),
    )
    .unwrap();
    let mut p = pack(&k, "math", "live", 3, &[("a", "keep"), ("b", "new")]);
    assert_eq!(s.missing(&p.m).len(), 1);
    p.files.remove(&p.m.files[0].sha256);
    install(&s, &p).unwrap();
    assert_eq!(
        (
            text(&s, "a").unwrap().as_str(),
            text(&s, "b").unwrap().as_str()
        ),
        ("keep", "new")
    );
}

#[test]
fn unconfirmed_start_rolls_back() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(&s, &pack(&k, "math", "live", 2, &[("a", "two")])).unwrap();
    s.start();
    s.confirm();
    install(&s, &pack(&k, "math", "live", 3, &[("a", "three")])).unwrap();
    s.start();
    assert_eq!(s.number(), 3);
    s.start();
    assert_eq!((s.number(), text(&s, "a").unwrap().as_str()), (2, "two"));
}

#[test]
fn confirmed_stays() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(&s, &pack(&k, "math", "live", 2, &[("a", "two")])).unwrap();
    s.start();
    s.confirm();
    s.start();
    s.start();
    assert_eq!(s.number(), 2);
}

#[test]
fn newer_builtin_wins() {
    let (d, k) = (dir(), Key::new());
    install(
        &Store::open(d.path(), "math", 1),
        &pack(&k, "math", "live", 2, &[("a", "two")]),
    )
    .unwrap();
    let s = Store::open(d.path(), "math", 5);
    assert_eq!(s.number(), 5);
    assert_eq!(text(&s, "a"), None);
    assert!(s.installed().is_none());
}

#[test]
fn undo_restores_previous_then_the_installer() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    assert!(!s.undo());
    install(&s, &pack(&k, "math", "live", 2, &[("a", "two")])).unwrap();
    install(&s, &pack(&k, "math", "live", 3, &[("a", "three")])).unwrap();
    assert!(s.undo());
    assert_eq!(s.number(), 2);
    assert!(!s.undo());

    let s = Store::open(d.path().join("other"), "math", 1);
    install(&s, &pack(&k, "math", "live", 2, &[("a", "two")])).unwrap();
    assert!(s.undo());
    assert_eq!((s.number(), text(&s, "a")), (1, None));
}

#[test]
fn keeps_only_two_versions() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    for n in 2..6 {
        install(&s, &pack(&k, "math", "live", n, &[("a", "x")])).unwrap();
    }
    let mut left: Vec<String> = std::fs::read_dir(d.path().join("math"))
        .unwrap()
        .map(|e| e.unwrap().file_name().into_string().unwrap())
        .collect();
    left.sort();
    assert_eq!(left, ["4", "5", "state.json"]);
}

#[test]
fn subjects_do_not_touch_each_other() {
    let (d, k) = (dir(), Key::new());
    let (m, p) = (
        Store::open(d.path(), "math", 1),
        Store::open(d.path(), "physics", 1),
    );
    install(&m, &pack(&k, "math", "live", 2, &[("a", "m")])).unwrap();
    assert_eq!((p.number(), text(&p, "a")), (1, None));
    assert_eq!(
        install(&p, &pack(&k, "math", "live", 2, &[("a", "m")])),
        Err(StoreError::Damaged)
    );
}

#[test]
fn a_test_copy_gives_way_to_live() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(&s, &pack(&k, "math", "test", 5, &[("a", "tried")])).unwrap();
    assert_eq!(s.have_for("test"), 5);
    // the same number, now promoted
    install(&s, &pack(&k, "math", "live", 5, &[("a", "tried")])).unwrap();
    assert_eq!(
        (
            s.installed().unwrap().0.channel.as_str(),
            s.have_for("live")
        ),
        ("live", 5)
    );
    assert!(install(&s, &pack(&k, "math", "live", 4, &[("a", "older")])).is_err());
    // a rejected test copy: any live lessons newer than the installer replace it
    install(&s, &pack(&k, "math", "test", 9, &[("a", "rejected")])).unwrap();
    assert_eq!(s.have_for("live"), 1);
    install(&s, &pack(&k, "math", "live", 5, &[("a", "tried")])).unwrap();
    assert_eq!((s.number(), text(&s, "a").unwrap().as_str()), (5, "tried"));
}

#[test]
fn a_reload_asked_twice_does_not_roll_back() {
    let (d, k) = (dir(), Key::new());
    let s = Store::open(d.path(), "math", 1);
    install(&s, &pack(&k, "math", "live", 2, &[("a", "two")])).unwrap();
    s.opening();
    s.opening();
    assert_eq!((s.number(), s.unconfirmed()), (2, true));
    // the app is closed without the screens ever reporting in: the next launch goes back
    s.start();
    assert_eq!(s.number(), 1);
}
