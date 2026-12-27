# Geography Lab: comprehensive plan

> **Status, 27 December 2026: this is the first plan, kept as a record.** The lab is built with 72 labs. The official CAPS and Eswatini documents were found and read, so nothing here is blocked by missing PDFs any more. For what is true now read `BUILD_PLAN.md` and `COVERAGE_PLAN.md`; for what is next read `../TODO.md`.

A standalone, offline-first geography sandbox for learners, teachers and parents. It copies what worked in Genome Lab (the same shell, Family mode, checkpoints, teacher files, SCORM, content packs, privacy rules) and plugs into GSS-LMS for marks, assignments and guardian visibility. It lives in `geography-lab/` of this repository and can be split into its own repository later without code changes.

## 1. Context

Built like Genome Lab: offline first, teacher files, SCORM and xAPI packages for any LMS, Family mode. Eswatini first, then South Africa. All data is public and bundled at build time.

## 2. Principles
Offline first (no network needed after install); real data with credits; teaching models labelled as models; no personal data (see PRIVACY.md); accessible (WCAG AA, keyboard, 360 px, low-end mode); a learner and a parent see the same facts; owner-only steps (tags, signing, store listings) are never faked.

## 3. Curriculum, switchable per school
A **curriculum setting** (Eswatini EGCSE/IGCSE or South Africa CAPS) is chosen on first run, changeable in Settings, and baked into packages a school distributes (`make_scorm.mjs --curriculum eswatini|caps`). It changes: topic tags and order in the Learn list, vocabulary spellings and examples (Eswatini and southern Africa first, then regional), the exam-practice set, and the checkpoint outcome ids. Labs themselves are shared. Topic links are **topic level only**; official EGCSE and CAPS documents are needed before claiming syllabus-code coverage (blocked: owner to supply the PDFs, as with Genome Lab D1).

## 4. The labs (all with a 2-question checkpoint, activity tracking and a teacher link)
**Map skills and GIS:** M1 scale, distance and area; M2 grid references and bearings; M3 contours, gradient and cross-sections; M4 latitude, longitude and time zones (world map); M5 GIS overlay: choose a site for a school, dam or farm from layers; M6 reading photographs and satellite images.
**Climate and weather:** C1 climate graph builder (real NASA POWER 25-year climatology for 60 places); C2 atmosphere and the greenhouse effect (energy-balance model); C3 pressure, wind and the Coriolis effect; C4 rainfall types and rain-shadow; C5 tropical cyclones and mid-latitude cyclones (synoptic charts); C6 climate change scenarios (concept model); C7 biomes from temperature and rain.
**Geomorphology:** G1 Earth's structure and plate tectonics with real USGS earthquakes; G2 volcanoes, folds and faults; G3 rivers: long profile, drainage basin and flood hydrograph (rain and urbanisation sliders); G4 weathering and mass movement; G5 coasts and erosion model; G6 soil profile and erosion risk.
**People and places:** P1 population pyramids and demographic transition (World Bank); P2 migration push and pull; P3 settlement: site, situation, central places, urban land-use models; P4 development indicators (World Bank scatter: income, life expectancy, schooling); P5 energy and resources; P6 sustainable agriculture and food security; P7 hazards and risk (drought, flood, cyclone) with preparedness.
**Eswatini and southern Africa:** E1 Eswatini regions (Highveld, Middleveld, Lowveld, Lubombo), rivers and climate; E2 southern Africa case studies (Maputo corridor, Limpopo/Zambezi basins, Drakensberg); E3 your own place (enter any latitude and longitude for its climate).
**Skills:** S1 fieldwork planner (hypothesis, sampling, table, graph, conclusion); S2 graph and data skills; S3 challenges (flags and capitals, coordinates, map symbols).
**Shared:** content packs (checksummed, declarative), Family mode, teacher tools, Learn tab (lessons, quiz, exam practice), organisms-style "reference pack" for case studies.

## 5. Data (all bundled; see DATA_MANIFEST.md)
Natural Earth 110m countries and coastlines (public domain); NASA POWER monthly temperature and rainfall climatology (credit NASA POWER, MERRA-2 gridded, not a weather station); World Bank indicators (CC BY 4.0, fetch date recorded); USGS earthquake catalogue (public domain); Eswatini regions from published boundaries (public). Build scripts record version and date.

## 6. Platform and distribution (same as Genome Lab and GSS-LMS)
Web/PWA first (works offline after one visit, copyable to a school lab by USB); Tauri desktop installers on GitHub Releases under `geo-v*` tags (owner signs); Android APK (unsigned debug first); SCORM 1.2 and xAPI packages; `docs/OFFLINE_INSTALL.md`. Download page lives on the school's GSS-LMS address and the project site; the desktop app updates from Releases.

## 7. Use with an LMS

See `LMS.md`.

## 8. Quality gate (v1)
All labs have checkpoints (test-enforced); report maths tested; JS checks; accessibility 0 violations (axe, light and dark); every screen opened offline at 400 px; data manifest and licences complete; PRIVACY.md; CI green; owner tags `geo-v0.0.1`.

## 9. Build order
1. Shell, helpers, activity, Family mode, checkpoints, teacher tools, SCORM builder (copied and adapted).
2. Data builders (maps, climate, World Bank, USGS).
3. Labs in this order: M4, C1, G3, P1, P4, G1, M1 to M3, C2 to C7, then the rest.
4. Packages, docs, CI, accessibility and offline checks.
5. Release candidate; owner steps listed.
