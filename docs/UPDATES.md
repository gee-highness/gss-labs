# Lesson updates: owner guide

Installed apps can take new lessons and screens without a new installer. Nothing is checked or downloaded until a
person taps. The design is in `docs/superpowers/specs/2026-12-28-lab-content-updates-design.md`.

**Not live yet.** The steps below are needed once.

## One-time setup
1. **Domain.** Pick an address for updates, such as `updates.<your domain>`.
2. **Two keys**, on your own computer (install [minisign](https://jedisct1.github.io/minisign/); `-E` gives the classic
   key type the apps read, not the newer default):
       minisign -G -E -W -p current.pub -s current.key
       minisign -G -E -W -p spare.pub   -s spare.key
   - Put the second line of each `.pub` file into `shared/lab-shell/keys.txt`, current first.
   - Keep `spare.key` offline (a USB stick in a safe place). **Never commit either `.key` file.**
3. **Vercel.** Make a new, empty project for the static files (not the LMS project) and give it the domain.
4. **GitHub** (Settings > Secrets and variables > Actions):
   - Secrets: `CONTENT_SIGNING_KEY` (the whole of `current.key`), `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
   - Variable: `LAB_UPDATE_URL`, such as `https://updates.<your domain>`.
5. Make new installers. Only apps built after steps 2 and 4 can take updates. Anyone on v0.0.1 installs once more.

## Publishing
1. **Actions > Publish lessons**: choose the subject and write one line on what changed. All checks run first.
   The result is on the **test** channel.
2. Try it in an app set to test (the teacher setting).
3. **Actions > Promote lessons to live**: give the release name, such as `content-math-202601020304`.

**Undo a bad update:** run *Publish lessons* from the last good branch or tag, then promote it. It gets a higher
number, so every app takes it.

**Lost or stolen key:** remove it from `keys.txt`, set `CONTENT_SIGNING_KEY` to the spare key, make a new spare,
and release new installers. Installed apps already trust the spare.

## New app versions
Raise `version` in the app's `tauri.conf.json` before tagging a release. After the release, the site's signed
`apps/<app-id>/latest.json` tells installed apps there is a newer installer.

## Teachers' fixes
Upload the review page's `accepted.json` into `fixes/inbox/`. It is applied, checked and put on the test channel.
Fixes whose old words no longer match are listed in `fixes/second-look.json`.

## Words and sign-off
- Lesson and question text is in `content/<lab>.json`. After adding content in the code:
  `npm i --no-save acorn acorn-walk && node scripts/move_words.mjs && node scripts/words.mjs all`.
- When a teacher has checked a lab: `node scripts/sign_off.mjs <subject> <lab id> <yyyy-mm-dd> ["name"]`
  (a name only with their yes). It lapses by itself if the words change.

## Tests
`cargo test -p lab-update`, `cargo test` in `shared/lab-shell`, `node scripts/test_pack.mjs`,
`node scripts/test_updates_site.mjs`, `node scripts/test_fixes.mjs`, and `node scripts/test_shell.mjs` (Linux).

## Not tested yet
Windows and macOS; a real phone (the test app builds for Android, but the share menu, file loading and updates have
not run on one); the workflows on GitHub; sharing with a class between two real devices; the Save window by hand.
Opening a `.labupdate` file from outside works only on Windows and Linux.
