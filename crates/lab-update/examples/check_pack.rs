//! `check_pack <folder> <subject> <channel> <public key>`: would an app accept what `build_pack.mjs` made and minisign signed?
use lab_update::{verify_file, verify_manifest, Rules};
use std::{fs, path::Path};

fn main() {
    let a: Vec<String> = std::env::args().skip(1).collect();
    let [dir, subject, channel, key] = a.as_slice() else {
        panic!("folder subject channel key")
    };
    let dir = Path::new(dir);
    let manifest = dir.join(subject).join(channel).join("manifest.json");
    let json = fs::read(&manifest).expect("manifest");
    let sig = fs::read_to_string(manifest.with_extension("json.sig")).expect("signature");
    let rules = Rules {
        subject,
        channel,
        shell: 1,
        have: 0,
        keys: &[key],
    };
    let m = verify_manifest(&json, &sig, &rules).unwrap_or_else(|r| panic!("{r}"));
    for f in &m.files {
        verify_file(
            f,
            &fs::read(dir.join("files").join(&f.sha256)).expect("file"),
        )
        .unwrap_or_else(|r| panic!("{}: {r}", f.path));
    }
    println!("accepted {} {} files", m.number, m.files.len());
}
