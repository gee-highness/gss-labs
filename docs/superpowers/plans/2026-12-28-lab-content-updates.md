# Lab Content Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Installed labs update lessons and screens from inside the app, or from a shared file, without reinstalling.

**Architecture:** A pure Rust crate verifies, installs, rolls back and shares signed packages. A small Tauri crate serves installed files over the built-in ones and gives the pages four commands. A workflow builds, signs and publishes packages to a static Vercel project.

**Tech Stack:** Rust, Tauri 2, `minisign-verify`, `zip`, `sha2`, `serde_json`, `ureq`; Node scripts; GitHub Actions; Vercel.

**Spec:** `docs/superpowers/specs/2026-12-28-lab-content-updates-design.md`

## Global Constraints
- Public repository: no private LMS details, no keys, no tokens.
- Works offline. No accounts, no tracking. A check or download happens only after a tap.
- Saved learner progress must survive an update, a rollback and a new installer.
- Plain words at the youngest reading level (`gss-design` skill; load it before UI work). Errors say what is wrong and what to do.
- `kit.*` files stay byte-identical across apps (`scripts/check_kit.sh`); `updates.js` likewise.
- App ids: `genome`, `geography`, `math`, `physics`, `chemistry`. Channels: `test`, `live`. `SHELL_API = 1`.
- Branch `ccr-074e014b-2ni3bi`. Update `TODO.md` in the same commit. Another session edits content: pull before every commit and touch no lesson files.

## Review Focus
- Power or network lost during download or swap: the old lessons still open.
- A package built for newer native commands: refused with "Install the newest app first."
- A zip with `../`, absolute or link entries, or unpacking to more than 100 MB: refused, nothing written outside.
- A new installer that is newer than the downloaded package: the installer's lessons show.
- Full disk: a message, old lessons intact.

---

### Task 1: Spike (gate)
**Files:** Create throwaway `spike/updater/` (not committed); record results in the spec under "Prove first".
- [ ] In a copy of `math-lab/desktop`, wrap the built-in assets with `Context::set_assets` so a file in the app data folder replaces `index.html`. Run under `xvfb-run`. Expected: the new page shows and a `localStorage` value written before is still there.
- [ ] Replace a page that has an inline script. Expected: it runs, with no CSP error in the console.
- [ ] Android: build the debug APK; check that `<input type=file>` opens a `.labupdate` file and that a Rust write to the downloads folder can be found by WhatsApp. If no Android device or emulator is available, mark this "untested" and ask the owner to try the APK.
- [ ] **Stop and report to the owner if either desktop check fails.** Commit the spec note.

### Task 2: Verify a package
**Files:** Create `crates/lab-update/{Cargo.toml,src/lib.rs,src/manifest.rs}`, `crates/lab-update/tests/verify.rs`.
**Interfaces (produces):**
`struct Manifest { app: String, channel: String, number: u64, min_shell: u32, url: String, size: u64, sha256: String, changes: String }`
`struct Rules<'a> { app: &'a str, channel: &'a str, shell: u32, have: u64, keys: &'a [&'a str] }`
`fn verify_manifest(json: &[u8], sig: &str, r: &Rules) -> Result<Manifest, Refusal>`
`fn verify_pack(m: &Manifest, pack: &[u8]) -> Result<(), Refusal>`
`enum Refusal { BadSignature, WrongApp, WrongChannel, NeedsNewerApp, NotNewer, Damaged }`, `Display` gives the learner's sentence.
- [ ] Failing tests (keys made in the test with the `minisign` dev-dependency): `accepts_current_key`, `accepts_spare_key`, `refuses_other_key` → `BadSignature`, `refuses_edited_manifest` → `BadSignature`, `refuses_other_app` → `WrongApp`, `refuses_test_on_live` → `WrongChannel`, `refuses_shell_2` → `NeedsNewerApp`, `refuses_equal_number` → `NotNewer`, `refuses_one_changed_byte` → `Damaged`.
- [ ] `cargo test -p lab-update` fails; implement (signature first, then fields); passes; `cargo clippy -p lab-update -- -D warnings`.
- [ ] Commit.

### Task 3: Install and roll back
**Files:** Create `crates/lab-update/src/store.rs`, `tests/store.rs`.
**Interfaces:** `Store::open(dir: PathBuf, builtin: u64) -> Store`; `install(&self, m, manifest_json, sig, pack) -> Result<(), StoreError>`; `number(&self) -> u64`; `read(&self, path: &str) -> Option<Vec<u8>>`; `start(&self)` (call at launch); `confirm(&self)` (screens reported started).
Layout: `dir/<number>/files/…`, `dir/<number>/{pack.zip,manifest.json,manifest.json.sig}`, `dir/state.json {current, previous, pending}` written by temp file and rename.
- [ ] Failing tests: `serves_installed_file`, `missing_file_is_none`, `traversal_entry_refused`, `over_100mb_refused`, `half_install_keeps_old`, `unconfirmed_start_rolls_back` (install, `start`, `start` → previous number), `confirmed_stays`, `newer_builtin_wins`.
- [ ] Implement; keep only current and previous. Tests pass. Commit.

### Task 4: Share as a file
**Files:** Create `crates/lab-update/src/share.rs`, `tests/share.rs`.
**Interfaces:** `Store::export(&self) -> Option<(String, Vec<u8>)>` (name `<app>-<number>.labupdate`, a zip of `pack.zip`, `manifest.json`, `manifest.json.sig`); `Store::import(&self, bytes: &[u8], r: &Rules) -> Result<Manifest, Refusal>`.
- [ ] Failing tests: `round_trip_installs`, `nothing_to_export_before_update`, `test_channel_not_exported`, `tampered_file_refused`, `other_lab_refused`, `older_file_keeps_newer`, `random_bytes_refused` → `Damaged`.
- [ ] Implement by calling Tasks 2 and 3. Tests pass. Commit.

### Task 5: Shell crate and Genome Lab
**Files:** Create `shared/lab-shell/{Cargo.toml,src/lib.rs,keys.txt}` (own `[workspace]`); modify `apps/desktop/src-tauri/{Cargo.toml,src/lib.rs}`.
**Interfaces:** `lab_shell::attach(builder, context, app_id) -> (Builder, Context)`; commands `update_status() -> {number, app}`, `update_check(channel) -> Option<{number, size, changes}>`, `update_apply(channel)`, `update_confirm()`, `update_export() -> String` (saved path), `update_import(bytes: Vec<u8>)`. Base address: `LAB_UPDATE_URL`, read at build time; unset means checks say "Updates are not set up yet."
Download in Rust with a size limit of `manifest.size`, so page CSP stays unchanged. `keys.txt`: current and spare public keys.
- [ ] Implement using the Task 1 method. Add a debug `GL_AUTOTEST` script that installs a locally signed package and reads a marker from the new page.
- [ ] `cargo clippy -- -D warnings` in `apps/desktop/src-tauri`; run the autotest under `xvfb-run`. Expected: marker found, progress value kept. Commit.

### Task 6: Screens
**Files:** Create `apps/desktop/ui/updates.js`; modify its `index.html`, `report.js`, `scripts/test_ui.cjs`.
In About/Settings, only when `window.__TAURI__` exists: "Lessons updated: <date>", **Check for updates** → what changed, size, **Update**; **Save update to share**; **Load update from a file**. Test channel: a switch in teacher tools. Calls `update_confirm` once the first screen is drawn. Report body gains `Update: <number>`.
- [ ] Failing UI tests with a fake `__TAURI__`: `updates: hidden on the web`, `updates: shows size before download`, `updates: refusal message is shown`, `updates: nothing to share yet`, `report: has the update number`.
- [ ] Implement; `node scripts/test_ui.cjs` passes; screenshots at 320px and 1280px, light and dark. Commit.

### Task 7: The other four labs
**Files:** each `*/src-tauri/{Cargo.toml,src/lib.rs}`; copy `updates.js`, `report.js`; their `test_ui.cjs`; `scripts/check_kit.sh` (add `updates.js`).
- [ ] One `attach` call each with its app id; copy the Task 6 tests.
- [ ] All five UI test files and `check_kit.sh` pass; `cargo clippy` in each shell. Commit per lab.

### Task 8: Build, sign, publish
**Files:** Create `scripts/build_pack.mjs`, `scripts/build_updates_site.mjs`, `.github/workflows/content-publish.yml`, `content-promote.yml`; test `scripts/test_pack.mjs`.
**Interfaces:** `build_pack.mjs <app> <channel> <number>` → `out/<app>-<number>.zip`, `manifest.json` (Task 2 fields). `number` is UTC `yyyymmddHHMM`; installers embed their build time the same way.
Publish: run all checks for the lab, build, `minisign -S` with secret `CONTENT_SIGNING_KEY`, attach to release `content-<app>-<number>`, deploy the assembled static folder with `VERCEL_TOKEN`. Promote (manual): re-sign the manifest with `channel: live`, same pack, redeploy.
- [ ] Failing test: `pack has every built file and a matching sha256`; `the Rust verify accepts it` (test key).
- [ ] Implement; a failing lab check must stop the job before signing. Commit.

### Task 9: Who checked what
**Files:** Create `scripts/sign_off.mjs`, `<lab>/docs/SIGNOFF.json`, `checked.js` in each ui; modify the five build scripts.
**Interfaces:** fingerprint = SHA-256 of the sorted item ids for that lab from the lab's `items.mjs`. `sign_off.mjs <app> <labId> <date> [name]` records it (name only with consent). The build writes `checked.json`; a changed fingerprint drops the entry.
- [ ] Failing tests: `unsigned lab says Not yet checked by a teacher`, `signed lab shows the date`, `changed text removes the sign-off`.
- [ ] Implement; all UI tests pass. Commit.

### Task 10: Finish
- [ ] Update each `PRIVACY.md`, `CHANGELOG.md`, `TODO.md`; add `docs/UPDATES.md`: how the owner makes both keys (`minisign -G -W`), keeps the spare offline, adds the secrets, publishes, promotes and undoes a bad update (publish the old content with a new number).
- [ ] All tests and CI green. Tag no release without the owner's word. Commit and push.

## Owner steps (before Task 8 goes live)
Domain for the update address; two key pairs; secrets `CONTENT_SIGNING_KEY` and `VERCEL_TOKEN`; a Vercel project for the static files.
