# Lab Content Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Installed labs update lessons and screens from inside the app, or from a shared file, without reinstalling.

**Architecture:** A pure Rust crate verifies, installs, rolls back and shares signed packages. A small Tauri crate serves installed files over the built-in ones and gives the pages four commands. A workflow builds, signs and publishes packages to a static Vercel project.

**Tech Stack:** Rust, Tauri 2, `minisign-verify`, `zip`, `sha2`, `serde_json`, `ureq`; Node scripts; GitHub Actions; Vercel.

**Spec:** `docs/superpowers/specs/2026-12-28-lab-content-updates-design.md`

**Order:** Tasks 1-4 and 11 first; the Task 6 screens only after the owner approves the mock-up; nothing inside a lab folder (Tasks 5-7, 9, 12-14) until content session `session_014TduLXb4zNDJemmRDp7TtE` has finished.

## Global Constraints
- Public repository: no private LMS details, no keys, no tokens.
- Works offline. No accounts, no tracking. A check or download happens only after a tap.
- Saved learner progress must survive an update, a rollback and a new installer.
- Plain words at the youngest reading level (`gss-design` skill; load it before UI work). Errors say what is wrong and what to do.
- `kit.*` files stay byte-identical across apps (`scripts/check_kit.sh`); `updates.js` likewise.
- Subject ids: `genome`, `geography`, `math`, `physics`, `chemistry`. A package is one whole subject. Channels: `test`, `live`. `SHELL_API = 1`.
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
- [ ] Two subjects under `/physics/` and `/math/` in one app: list every `localStorage`/`indexedDB` key in each lab; none may collide (if any do, add a subject prefix that keeps existing single-app progress).
- [ ] Try `.labupdate` file association (desktop and Android). Record; not a gate.
- [ ] **Stop and report to the owner if either desktop check fails.** Commit the spec note.

### Task 2: Verify a package
**Files:** Create `crates/lab-update/{Cargo.toml,src/lib.rs,src/manifest.rs}`, `crates/lab-update/tests/verify.rs`.
**Interfaces (produces):**
`struct Manifest { subject: String, channel: String, number: u64, min_shell: u32, url: String, size: u64, sha256: String, changes: String }`
`struct Rules<'a> { subject: &'a str, channel: &'a str, shell: u32, have: u64, keys: &'a [&'a str] }`
`fn verify_manifest(json: &[u8], sig: &str, r: &Rules) -> Result<Manifest, Refusal>`
`fn verify_pack(m: &Manifest, pack: &[u8]) -> Result<(), Refusal>`
`enum Refusal { BadSignature, WrongSubject, WrongChannel, NeedsNewerApp, NotNewer, Damaged }`, `Display` gives the learner's sentence.
- [ ] Failing tests (keys made in the test with the `minisign` dev-dependency): `accepts_current_key`, `accepts_spare_key`, `refuses_other_key` → `BadSignature`, `refuses_edited_manifest` → `BadSignature`, `refuses_other_subject` → `WrongSubject`, `refuses_test_on_live` → `WrongChannel`, `refuses_shell_2` → `NeedsNewerApp`, `refuses_equal_number` → `NotNewer`, `refuses_one_changed_byte` → `Damaged`.
- [ ] `cargo test -p lab-update` fails; implement (signature first, then fields); passes; `cargo clippy -p lab-update -- -D warnings`.
- [ ] Commit.

### Task 3: Install and roll back
**Files:** Create `crates/lab-update/src/store.rs`, `tests/store.rs`.
**Interfaces:** one `Store` per subject (`dir/<subject>/`). `Store::open(dir: PathBuf, builtin: u64) -> Store`; `undo(&self) -> bool`; `install(&self, m, manifest_json, sig, pack) -> Result<(), StoreError>`; `number(&self) -> u64`; `read(&self, path: &str) -> Option<Vec<u8>>`; `start(&self)` (call at launch); `confirm(&self)` (screens reported started).
Layout: `dir/<number>/files/…`, `dir/<number>/{pack.zip,manifest.json,manifest.json.sig}`, `dir/state.json {current, previous, pending}` written by temp file and rename.
- [ ] Failing tests: `serves_installed_file`, `missing_file_is_none`, `traversal_entry_refused`, `over_100mb_refused`, `half_install_keeps_old`, `unconfirmed_start_rolls_back` (install, `start`, `start` → previous number), `confirmed_stays`, `newer_builtin_wins`, `undo_restores_previous`, `subjects_do_not_touch_each_other`.
- [ ] Implement; keep only current and previous. Tests pass. Commit.

### Task 4: Share as a file
**Files:** Create `crates/lab-update/src/share.rs`, `tests/share.rs`.
**Interfaces:** file is a zip of `<subject>/{pack.zip,manifest.json,manifest.json.sig}`.
`export(stores: &[&Store]) -> Option<(String, Vec<u8>)>` (name `lessons-<yyyy-mm-dd>.labupdate`; only live packages)
`preview(bytes, stores, keys, shell) -> Result<Vec<Item>, Refusal>`, `struct Item { subject: String, outcome: Outcome }`, `enum Outcome { WillLoad { number, changes }, NotInApp, AlreadyHave, Refused(Refusal) }`
`import(bytes, stores, keys, shell) -> Result<Vec<Item>, Refusal>` installs exactly the `WillLoad` items.
- [ ] Failing tests: `one_subject_app_takes_physics_from_a_multi_subject_file`, `multi_subject_app_takes_a_single_subject_file`, `preview_changes_nothing`, `older_is_already_have`, `unknown_subject_is_not_in_app`, `one_damaged_subject_does_not_block_others`, `tampered_refused`, `test_channel_not_exported`, `nothing_to_export_before_update`, `random_bytes_refused`, `over_200mb_refused`.
- [ ] Implement by calling Tasks 2 and 3. Tests pass. Commit.

### Task 5: Shell crate and Genome Lab
**Files:** Create `shared/lab-shell/{Cargo.toml,src/lib.rs,keys.txt}` (own `[workspace]`); modify `apps/desktop/src-tauri/{Cargo.toml,src/lib.rs}`.
**Interfaces:** `lab_shell::attach(builder, context, subjects: &[(&str /*id*/, &str /*mount path*/)]) -> (Builder, Context)` (single apps mount at `""`); commands `update_status() -> [{subject, number, date, shareable, size}]`, `update_check(channel) -> [{subject, number, size, changes}]`, `update_apply(subject, channel)` (emits progress, cancellable), `update_cancel()`, `app_check() -> Option<{version, size, url}>` (signed `latest.json`, only newer than the running version), `app_download()` (opens `url` with the opener plugin; `https` only), `free_space_ok(size) -> bool`, `update_undo(subject)`, `update_confirm(subject)`, `update_export(subjects) -> String`, `update_preview(bytes) -> [Item]`, `update_import(bytes) -> [Item]`. Base address: `LAB_UPDATE_URL`, read at build time; unset means checks say "Updates are not set up yet."
Download in Rust with a size limit of `manifest.size`, so page CSP stays unchanged. `keys.txt`: current and spare public keys.
- [ ] Implement using the Task 1 method. Add a debug `GL_AUTOTEST` script that installs a locally signed package and reads a marker from the new page.
- [ ] `cargo clippy -- -D warnings` in `apps/desktop/src-tauri`; run the autotest under `xvfb-run`. Also build a test-only two-subject shell (`shared/lab-shell/examples/two-subjects`): a file exported from it loads into the one-subject app and the reverse. Expected: marker found, progress value kept. Commit.

### Task 6: Screens
**Files:** Create `apps/desktop/ui/updates.js`; modify its `index.html`, `report.js`, `scripts/test_ui.cjs`. Load `gss-design` and `ui-ux-behaves:ui-ux` first; use only kit styles.
Build the **Updates and sharing** page exactly as the spec's Screens section, only when `window.__TAURI__` exists. Calls `update_confirm` once the first screen is drawn. Report body gains `Update: <number>`.
- [ ] Clickable mock with a fake `__TAURI__` first; send the owner screenshots of the page, share, preview and error states (320 px and 1280 px, light and dark). **Wait for the owner's yes.**
- [ ] Failing UI tests: `hidden on the web`, `one subject shows one row and no tick boxes`, `two subjects can be ticked`, `size shown before download`, `preview shows will load and skipped`, `cancel changes nothing`, `undo offered after load`, `nothing to share explains why`, `online update is shown first and file tools are closed`, `every download button shows its size`, `new app version shows Get it and opens the link`, `no space is said before download`, `lost connection offers Try again`, `last checked is shown offline`, `refusal message is shown`, `works by keyboard at 320px with no sideways scroll`, `report has the update number`.
- [ ] Implement; `node scripts/test_ui.cjs` passes including the accessibility scan. Commit.

### Task 7: The other four labs
**Files:** each `*/src-tauri/{Cargo.toml,src/lib.rs}`; copy `updates.js`, `report.js`; their `test_ui.cjs`; `scripts/check_kit.sh` (add `updates.js`).
- [ ] One `attach` call each with its subject mounted at `""`; copy the Task 6 tests.
- [ ] All five UI test files and `check_kit.sh` pass; `cargo clippy` in each shell. Commit per lab.

### Task 8: Build, sign, publish
**Files:** Create `scripts/build_pack.mjs`, `scripts/build_updates_site.mjs`, `.github/workflows/content-publish.yml`, `content-promote.yml`; test `scripts/test_pack.mjs`.
**Interfaces:** `build_pack.mjs <subject> <channel> <number>` → `out/<subject>-<number>.zip`, `manifest.json` (Task 2 fields). `number` is UTC `yyyymmddHHMM`; installers embed their build time the same way.
Publish: run all checks for the lab, build, `minisign -S` with secret `CONTENT_SIGNING_KEY`, attach to release `content-<subject>-<number>`, deploy the assembled static folder with `VERCEL_TOKEN`. Promote (manual): re-sign the manifest with `channel: live`, same pack, redeploy.
- [ ] Failing test: `pack has every built file and a matching sha256`; `the Rust verify accepts it` (test key).
- [ ] Implement; a failing lab check must stop the job before signing. Commit.

- [ ] `release*.yml`: after a release, write and sign `apps/<app-id>/latest.json` (version, per-platform URL and size from the release assets). Test: `latest.json lists every platform asset with its size`.

### Task 9: Who checked what
**Files:** Create `scripts/sign_off.mjs`, `<lab>/docs/SIGNOFF.json`, `checked.js` in each ui; modify the five build scripts.
**Interfaces:** fingerprint = SHA-256 of the sorted item ids for that lab from the lab's `items.mjs`. `sign_off.mjs <app> <labId> <date> [name]` records it (name only with consent). The build writes `checked.json`; a changed fingerprint drops the entry.
- [ ] Failing tests: `unsigned lab says Not yet checked by a teacher`, `signed lab shows the date`, `changed text removes the sign-off`.
- [ ] Implement; all UI tests pass. Commit.

### Task 10: Finish
- [ ] Update each `PRIVACY.md`, `CHANGELOG.md`, `TODO.md`; add `docs/UPDATES.md`: how the owner makes both keys (`minisign -G -W`), keeps the spare offline, adds the secrets, publishes, promotes and undoes a bad update (publish the old content with a new number).
- [ ] All tests and CI green. Tag no release without the owner's word. Commit and push.

### Task 11: Changed files only (do with Tasks 2-4)
`Manifest` replaces `url,size,sha256` with `files: Vec<FileRef{path, sha256, size}>`; `missing(m, store) -> Vec<FileRef>`; `install` takes the fetched files; `build_pack.mjs` writes `files/<sha256>`; sizes shown = sum of missing.
- [ ] Failing tests: `only_changed_files_are_fetched`, `unchanged_file_is_reused`, `bad_file_hash_refuses_all`, `path_traversal_in_list_refused`. Implement, pass, commit.

### Task 12: Text apart from code (one commit per lab)
- [ ] For each lab: a failing test that snapshots every visible string, then move strings to `content/<lab>.json` keyed `<lab>.<n>`; the snapshot stays identical. Elements carry `data-k`. Order: chemistry, physics, math, geography, genome. `check_sources` and sign-off read the JSON.

### Task 13: Suggest a fix, review page, "Your fix is in"
**Files:** `fix.js` (shared, byte-identical), `tools/review/index.html`, `scripts/apply_fixes.mjs`, `.github/workflows/apply-fixes.yml`.
- [ ] Failing tests: `tap shows the old text`, `makes a labfix file with the key`, `review accepts, edits, rejects`, `apply refuses a changed old text`, `fix text is shown as text, never as HTML`, `sent fix shows Your fix is in after the update`. Implement, pass, commit.

### Task 14: Classroom sharing
**Files:** `shared/lab-shell/src/serve.rs`; commands `class_start() -> {address, code}`, `class_stop()`, `class_fetch(address, code)`.
- [ ] Failing tests: `serves only listed package files`, `wrong code refused`, `stops when asked`, `tampered server file refused by the learner`. Implement, pass, commit.

## Owner steps (before Task 8 goes live)
Domain for the update address; two key pairs; secrets `CONTENT_SIGNING_KEY` and `VERCEL_TOKEN`; a Vercel project for the static files.
