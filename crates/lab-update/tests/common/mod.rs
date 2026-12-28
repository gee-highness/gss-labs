#![allow(dead_code)]
use lab_update::*;
use std::collections::HashMap;
use std::io::Cursor;

pub struct Key(pub minisign::KeyPair);
impl Key {
    pub fn new() -> Key {
        Key(minisign::KeyPair::generate_unencrypted_keypair().unwrap())
    }
    pub fn public(&self) -> String {
        self.0.pk.to_base64()
    }
    pub fn sign(&self, data: &[u8]) -> String {
        minisign::sign(Some(&self.0.pk), &self.0.sk, Cursor::new(data), None, None)
            .unwrap()
            .into_string()
    }
}

/// A signed update: manifest bytes, signature and the files by hash.
pub struct Pack {
    pub m: Manifest,
    pub json: Vec<u8>,
    pub sig: String,
    pub files: HashMap<String, Vec<u8>>,
}

pub fn manifest(subject: &str, channel: &str, number: u64, files: &[(&str, &str)]) -> Manifest {
    Manifest {
        subject: subject.into(),
        channel: channel.into(),
        number,
        min_shell: 1,
        changes: format!("Update {number}"),
        fixes: vec![],
        files: files
            .iter()
            .map(|(p, body)| FileRef {
                path: (*p).into(),
                sha256: sha256_hex(body.as_bytes()),
                size: body.len() as u64,
            })
            .collect(),
    }
}

pub fn pack(key: &Key, subject: &str, channel: &str, number: u64, files: &[(&str, &str)]) -> Pack {
    let m = manifest(subject, channel, number, files);
    let json = serde_json::to_vec(&m).unwrap();
    let sig = key.sign(&json);
    let files = files
        .iter()
        .map(|(_, b)| (sha256_hex(b.as_bytes()), b.as_bytes().to_vec()))
        .collect();
    Pack {
        m,
        json,
        sig,
        files,
    }
}

pub fn install(store: &Store, p: &Pack) -> Result<(), StoreError> {
    store.install(&p.m, &p.json, &p.sig, &p.files)
}
