# Lab content updates without reinstalling

Status: approved by the owner, 28 December 2026. Nothing is built yet.

## Why
Teachers will check the labs while using them and report mistakes. Fixes must reach installed apps from inside the app, without a new download of the installer.

## Goals
- "Check for updates" in every installed lab, desktop and Android. It covers lessons, questions, drawings and screens.
- A fix is tried on a test channel before learners get it.
- A person with the update can pass it to someone without internet as a file.
- Works offline as before. No accounts, no tracking. Learner progress is kept.
- Lessons not yet checked say so in the app.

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

    /<app-id>/<channel>/manifest.json      channel: test or live
    /<app-id>/<channel>/manifest.json.sig
    /packs/<app-id>-<number>.zip

The manifest holds: app id, channel, a number that only goes up, the lowest shell version that can run it, the package address, size and SHA-256, and a one-line "what changed".

**Signing.** The manifest is signed (minisign, as Tauri's updater uses). Two public keys are built into the app: the one in use and a spare whose private half the owner keeps offline, so a lost or stolen key can be replaced. The private key is a repository secret that only the owner sets. The app refuses a bad signature, a wrong app id or channel, a wrong hash, or a number not higher than what it has.

**In the app.** The Rust shell does the download and all checks, so the web pages get no new network permission. It unpacks to the app's data folder, refusing paths that leave it. Files are served from there when present, otherwise from the files inside the installer. The web address inside the app must not change, or saved progress is lost.

**Sharing without internet.** **Save update to share** writes one file, `<app-id>-<number>.labupdate`, holding the package, its manifest and the signature as downloaded. The receiver taps **Load update from a file**. The app runs exactly the same checks as for a download (signature, app, shell version, hash, newer number), so a changed, damaged or wrong-app file is refused with a message saying which. Only `live` updates can be shared. It carries lessons only: no learner progress or names. The app keeps the last package so it can be saved; before the first update there is nothing to share. The receiver's installed app must already have the updater. An older file can be refused but never replaces newer lessons.

**Safety net.** After a swap, the new screens must report "started" within a few seconds. If not, the app returns to the previous version. A new installer newer than the downloaded package wins over it.

**What the learner sees.** Under Settings or About: "Lessons updated: <date>", a **Check for updates** button, then what changed, the size, and **Update**. Errors say what is wrong and what to do ("No internet. Try again when you are connected."). The test channel is switched on by a teacher setting, not shown to children.

**Publishing.** A workflow runs every lab's checks and stops if one fails. It then builds the package, signs it and puts it on `test`. A second, manual step copies the same file to `live`.

**Who checked what.** Each lab shows "Not yet checked by a teacher" until a teacher signs it off, then "Checked by a teacher" with the date. The sign-off records a fingerprint of the lab's text, so any later change removes it. A teacher is named only if they agree.

**Reports.** A problem report includes the lab and the update number.

**Privacy.** A check sends only what any web download sends. The privacy files say so.

## Which apps
Genome, Geography, Math, Physics and Chemistry, through one shared updater module. Later labs and the age apps use it too, each with its own app id.

## Prove first (before the rest)
1. Tauri 2 can serve the app's files from the data folder while keeping the same web address, on desktop and Android.
2. The content security policy still works for replaced files.
3. Android can save the update file and open one received by WhatsApp or USB.
If either fails, come back to the owner before building further.

## Needed from the owner
- A domain name for the update address.
- Creating the signing key and adding it, and a Vercel token, as repository secrets.
- Anyone who installed v0.0.1 installs once more to get the updater.
