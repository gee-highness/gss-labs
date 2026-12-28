# Lab content updates without reinstalling

Status: first version approved by the owner on 28 December 2026. The subject-package change and the screens below await approval. Nothing is built yet.

## Why
Teachers will check the labs while using them and report mistakes. Fixes must reach installed apps from inside the app, without a new download of the installer.

## Goals
- "Check for updates" in every installed lab, desktop and Android. It covers lessons, questions, drawings and screens.
- A fix is tried on a test channel before learners get it.
- A person with the update can pass it to someone without internet as a file.
- Works offline as before. No accounts, no tracking. Learner progress is kept.
- Lessons not yet checked say so in the app.

- Content moves between apps: physics saved from an all-subjects app loads into Physics Lab, and the reverse.

## Subjects, not apps
An update belongs to a **subject** (`genome`, `geography`, `math`, `physics`, `chemistry`), and an app holds one or more. A subject package is always the whole subject, every age. Age apps show only their ages, so they are a little larger but what they share is complete.

Rejected: a package per age band. It is smaller, but a Grade 10-12 file would leave Physics Lab part old and part new.

## Not goals
- Updating the native shell (permissions, file access, window). That still needs a new installer.
- Web versions (they already update when the site is published) and SCORM packages (re-upload).
- Silent or automatic updates.

## Approaches
| | What | Trade-off |
|---|---|---|
| **A (chosen)** | Download all the lab's web files as one signed package and swap it in | Fixes anything visible. A few MB to 15 MB per update |
| B | Update lesson data only | Safer, but every lab's text must first be separated from its code, and drawing or calculation mistakes still need a reinstall |

## Design

**Hosting.** A small Vercel project of its own, apart from the LMS app, on an address the owner owns (such as `updates.<domain>`). Apps store only that address, so hosting can move later. Files are static:

    /<subject>/<channel>/manifest.json      channel: test or live
    /<subject>/<channel>/manifest.json.sig
    /packs/<subject>-<number>.zip

The manifest holds: subject, channel, a number that only goes up, the lowest shell version that can run it, the package address, size and SHA-256, and a one-line "what changed".

**Signing.** The manifest is signed (minisign, as Tauri's updater uses). Two public keys are built into the app: the one in use and a spare whose private half the owner keeps offline, so a lost or stolen key can be replaced. The private key is a repository secret that only the owner sets. The app refuses a bad signature, a subject the app does not have, a wrong channel, a wrong hash, or a number not higher than what it has.

**In the app.** The Rust shell does the download and all checks, so the web pages get no new network permission. It unpacks to the app's data folder, refusing paths that leave it. Files are served from there when present, otherwise from the files inside the installer. The web address inside the app must not change, or saved progress is lost.

**Sharing without internet.** One `.labupdate` file holds one or more subject packages, each with its own manifest and signature exactly as downloaded, so nothing is re-signed. The receiver's app checks each one and loads those it has and that are newer. Only `live` packages can be shared. The file carries lessons only: no progress or names. The app keeps each subject's last package; before the first update of a subject there is nothing to share for it. The receiver needs an app with the updater.

**Safety net.** After a swap, the new screens must report "started" within a few seconds. If not, the app returns to the previous version. A new installer newer than the downloaded package wins over it.

**Screens.** One page, **Updates and sharing**, opened from the home screen. Updating online is the main way; files are the fallback. Nothing checks or downloads by itself.

    Updates and sharing
    Best: update here yourself, over the internet.
    Physics      Updated 3 Jan        4 MB  [Update]
    Chemistry    Came with the app    Up to date
    [ Check for updates ]    Last checked 12 days ago

    A new version of the app is out (18 MB)  [Get it]

    No internet? Use a file        (closed until tapped)
      [ Load a file ]   [ Share lessons ]

- **Sizes:** every download shows its size before the tap (**Update 4 MB**, **Update all 9 MB**), and "3 of 9 MB"-style progress counts up to it. A shared file's size is shown before sharing and loading. If the device lacks the space, say so before starting.
- **New app version:** when the whole app is newer, show its version and size with **Get it**, which opens the latest download for this device in the browser. The app never installs itself. Lessons that need the newer app say so and show the same button.
- **Reminder:** "Last checked" comes from the device; no network is used to show it.
- **Failure:** a lost connection keeps the old lessons and offers **Try again**.
- **Check:** one button for all subjects, then what changed and the size beside each, with **Update** or **Update all** and a progress bar that can be cancelled.
- **Share:** tick subjects (all with something to share are ticked), see the size, then the phone's share menu, or **Save** on a computer. Subjects with nothing to share are greyed, with the reason.
- **Load:** choose the file, or open it from WhatsApp or the file list. Before anything changes, a preview:

        This file has
        Physics     newer than yours          will load
        Chemistry   not part of this app      skipped
        Maths       you already have this     skipped
        [ Load Physics ]   [ Cancel ]

- **After:** what changed, and **Undo** (back to the previous version).
- A one-subject app shows one row and no tick boxes.
- Works at 320 px, light and dark, by keyboard and screen reader; large targets; status is words, never colour alone. Every error says what is wrong and what to do.
- The test channel is a teacher setting, hidden from children.

**App versions.** A signed `/apps/<app-id>/latest.json` holds the version, and a download link and size for each platform. The check button reads it together with the lesson manifests.

**Publishing.** A workflow runs every lab's checks and stops if one fails. It then builds the package, signs it and puts it on `test`. A second, manual step copies the same file to `live`.

**Who checked what.** Each lab shows "Not yet checked by a teacher" until a teacher signs it off, then "Checked by a teacher" with the date. The sign-off records a fingerprint of the lab's text, so any later change removes it. A teacher is named only if they agree.

**Reports.** A problem report includes the lab and the update number.

**Privacy.** A check sends only what any web download sends. The privacy files say so.

## Which apps
Genome, Geography, Math, Physics and Chemistry, through one shared updater module. Later labs add a subject id. The age apps are not built yet and get their own plan; they will mount several subjects through this module, and this work proves it with a two-subject test app.

## Prove first (before the rest)
1. Tauri 2 can serve the app's files from the data folder while keeping the same web address, on desktop and Android.
2. The content security policy still works for replaced files.
3. Android can save the update file and open one received by WhatsApp or USB.
4. Two subjects can sit in one app without their saved progress colliding.
5. Opening a `.labupdate` file from outside opens the app (desktop and Android). If not, **Load a file** remains.
If 1 or 2 fails, come back to the owner before building further.

**Spike results, 28 December 2026** (Math Lab shell, Tauri 2.13, Linux under a virtual screen):
1. Desktop passes: a file in the app data folder replaced `index.html` through `Context::set_assets`, the address stayed `tauri://localhost`, and saved progress was kept, also after removing the file. Android: **untested** (no device).
2. Desktop passes: replaced inline scripts and styles ran with no CSP violation, and the policy still blocked an outside connection. The replaced page must report no built-in script hashes (the shell returns none for it).
3. Android save and open: **untested**; the owner needs to try the APK.
4. Passes by reading the code: every saved key has the lab's prefix (`gl-`, `ml-`, `pl-`, `cl-`, `geo-`). `gss-course` (curriculum and grade) is shared on purpose. Geography's `exam:`, `assignment-` and `results-` have no prefix; no other lab uses them.
5. File association: Tauri has `bundle.fileAssociations`; **untested**, not a gate. **Load a file** remains.

## Needed from the owner
- A domain name for the update address.
- Creating the signing key and adding it, and a Vercel token, as repository secrets.
- Anyone who installed v0.0.1 installs once more to get the updater.

## The full loop (approved 28 December 2026)
Where this section differs from the text above, this section wins.

1. **Tiny updates.** The signed manifest lists every file (path, SHA-256, size). Files are hosted by hash (`/files/<sha256>`). The app downloads only what it lacks and shows that size. A `.labupdate` share file still holds all of a subject's files.
2. **Text apart from code.** Each lab's words and questions move to `content/<lab>.json`, one stable key per sentence. Code keeps drawings and sums. One lab at a time, with the screen text unchanged, and only after the content session has finished.
3. **Tap the mistake.** Teacher tools, "Suggest a fix": tap a sentence or question, type the correction and why. It makes a small `.labfix` file (subject, key, old, new, reason, update number, random id), sent by the teacher's own share menu or email. No server, no account, no name unless typed.
4. **Review page.** `tools/review/index.html`, opened by the owner in a browser, works offline: load fix files, see old and new side by side, accept, edit or reject, save `accepted.json`. The owner uploads it to `fixes/`; a workflow applies it, runs all checks and publishes to `test`. A fix whose old text no longer matches is listed for a second look, never applied blind.
5. **Your fix is in.** An update lists the ids of the fixes it contains. A device that sent one shows "Your fix is in". Matching happens on the device.
6. **Classroom sharing.** A teacher's computer app taps "Share with my class": it serves its signed packages on the local network and shows an address and a short code. Learners tap "Get from a teacher nearby" and type it. Stops when the page closes. Same signature checks, so the network need not be trusted. Phones receive; only computers serve in this version.
