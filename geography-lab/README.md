# Geography Lab

Part of **GSS Labs**, the free practice labs from G Solutions Squared. Downloads: https://gee-highness.github.io/gss-labs/#download

A standalone, offline-first geography sandbox for learners, teachers and parents, built like Genome Lab and connected to GSS-LMS. Plan: [docs/PLAN.md](docs/PLAN.md). Progress: [TODO.md](TODO.md).

**Status:** 71 labs, every official learning point in the app (no teacher has checked it), exam questions and practice papers, Learn tab, Family mode, teacher tools, SCORM packages for both curricula: Eswatini EGCSE/IGCSE and South Africa CAPS). Remaining: owner steps (desktop and Android installers, the release tag). See [TODO.md](TODO.md), [docs/LMS.md](docs/LMS.md), [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md), [docs/OUTCOMES.md](docs/OUTCOMES.md).

## Run and build
    python3 scripts/fetch_data.py      # only to refresh the bundled data (needs internet)
    ./scripts/build_web.sh             # installable offline web app in dist/
    cd dist && python3 -m http.server  # then open http://localhost:8000
    node scripts/make_scorm.mjs --curriculum eswatini   # SCORM 1.2 package for GSS-LMS Learning tools
    node scripts/test_family.mjs && node scripts/test_scorm.mjs && node scripts/make_outcomes.mjs --check

## Install and share
Open the site once while online and choose Install (or Add to Home screen); it then works with no network. For a school computer lab, copy `dist/` to a USB stick (see docs/OFFLINE_INSTALL.md). In GSS-LMS upload the SCORM zip under Learning tools. Releases use `geo-v*` tags.

## Installers
`.github/workflows/geography-release.yml` builds Windows (.msi, .exe), macOS (.dmg), Linux (.deb, .rpm, .AppImage) and Android (.apk) installers from `geography-lab/src-tauri`. Push a tag such as `geo-v0.0.1` to attach them to a release; other runs keep them as run artifacts. They are not signed. The `publish-public` job copies the finished files to a release in the public `gss-labs` repository (needs the secret `PUBLIC_REPO_TOKEN`: a fine-grained token with Contents read and write on `gee-highness/gss-labs`). The `gss-labs` website then lists them at https://gee-highness.github.io/gss-labs/#download.
