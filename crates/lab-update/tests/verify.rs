mod common;
use common::*;
use lab_update::*;

fn check(
    key: &Key,
    p: &Pack,
    subject: &str,
    channel: &str,
    shell: u32,
    have: u64,
    keys: &[&str],
) -> Result<Manifest, Refusal> {
    let _ = key;
    verify_manifest(
        &p.json,
        &p.sig,
        &Rules {
            subject,
            channel,
            shell,
            have,
            keys,
        },
    )
}

#[test]
fn accepts_current_key() {
    let (k, spare) = (Key::new(), Key::new());
    let p = pack(&k, "math", "live", 2, &[("index.html", "hi")]);
    let m = check(
        &k,
        &p,
        "math",
        "live",
        1,
        1,
        &[&k.public(), &spare.public()],
    )
    .unwrap();
    assert_eq!(m, p.m);
}

#[test]
fn accepts_spare_key() {
    let (k, spare) = (Key::new(), Key::new());
    let p = pack(&spare, "math", "live", 2, &[("index.html", "hi")]);
    assert!(check(
        &spare,
        &p,
        "math",
        "live",
        1,
        1,
        &[&k.public(), &spare.public()]
    )
    .is_ok());
}

#[test]
fn refuses_other_key() {
    let (k, other) = (Key::new(), Key::new());
    let p = pack(&other, "math", "live", 2, &[]);
    assert_eq!(
        check(&k, &p, "math", "live", 1, 1, &[&k.public()]),
        Err(Refusal::BadSignature)
    );
}

#[test]
fn refuses_edited_manifest() {
    let k = Key::new();
    let mut p = pack(&k, "math", "live", 2, &[]);
    p.json = String::from_utf8(p.json)
        .unwrap()
        .replace("\"number\":2", "\"number\":9")
        .into_bytes();
    assert_eq!(
        check(&k, &p, "math", "live", 1, 1, &[&k.public()]),
        Err(Refusal::BadSignature)
    );
}

#[test]
fn refuses_other_subject_channel_shell_and_number() {
    let k = Key::new();
    let keys = [k.public()];
    let keys = [keys[0].as_str()];
    let p = pack(&k, "math", "test", 2, &[]);
    assert_eq!(
        check(&k, &p, "physics", "test", 1, 1, &keys),
        Err(Refusal::WrongSubject)
    );
    assert_eq!(
        check(&k, &p, "math", "live", 1, 1, &keys),
        Err(Refusal::WrongChannel)
    );
    assert_eq!(
        check(&k, &p, "math", "test", 0, 1, &keys),
        Err(Refusal::NeedsNewerApp)
    );
    assert_eq!(
        check(&k, &p, "math", "test", 1, 2, &keys),
        Err(Refusal::NotNewer)
    );
}

#[test]
fn refuses_one_changed_byte() {
    let m = manifest("math", "live", 2, &[("a.js", "abc")]);
    assert_eq!(verify_file(&m.files[0], b"abc"), Ok(()));
    assert_eq!(verify_file(&m.files[0], b"abd"), Err(Refusal::Damaged));
}

#[test]
fn path_traversal_in_list_refused() {
    let k = Key::new();
    for bad in [
        "../x",
        "/etc/x",
        "a/../../x",
        "a\\x",
        "C:x",
        "a//b",
        "",
        "./a",
    ] {
        let p = pack(&k, "math", "live", 2, &[(bad, "x")]);
        assert_eq!(
            check(&k, &p, "math", "live", 1, 1, &[&k.public()]),
            Err(Refusal::Damaged),
            "{bad:?}"
        );
    }
}

#[test]
fn refusals_are_plain_sentences() {
    assert_eq!(
        Refusal::NeedsNewerApp.to_string(),
        "Install the newest app first."
    );
}
