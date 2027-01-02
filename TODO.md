# Genome Lab: master to-do list

Last audit: 2026-12-09 (branch `build/full`). This file is the single tracker. Rules: offline first on every device; online only for updates and optional downloads; safety rules in `docs/UPDATED_PLAN.md` section 5; merge to `main` only when section Z is all ticked (owner items aside).
Legend: [x] done and verified · [ ] to do · [~] partly done · [owner] needs the owner's accounts, devices or people · [blocked] needs an input I do not have.

## Reports in one place
- [x] "Report a mistake" has a Send button in all five apps and on the website (`report.js`, `scripts/test_report.cjs`)
- [owner] Create the private repository for reports and save the GitHub key on the server; until then Send keeps the report on the device

## Easy and fun (plan: docs/superpowers/specs/2026-12-28-easy-and-fun-labs-design.md)
- [x] All five apps and 337 labs opened and measured on a phone-sized screen
- [x] Every lab operated and given a way to play and two missions (`docs/MISSIONS.md`, first draft)
- [x] Build plan, 21 tasks (`docs/superpowers/plans/2026-12-28-easy-and-fun-labs.md`)
- [x] Owner approved: "implement all fixes"
- [-] Stage 0 (clickable model): skipped on the owner's instruction; stage 1 in the real apps takes its place
- [x] Stage 1: 182 Math, Physics and Chemistry labs react as you touch them; grade button on every page (today the choice is nearly impossible to change); Maths Literacy in Math Lab clears the grade in other labs and blanks the Learn syllabus box; install banner; "Start again"
- [x] Task 1: sliders beside number boxes in all five apps (`shared/ui/touch.js`)
- [x] Task 2: all 182 Math, Physics and Chemistry labs react as you touch them; words and picture above the controls. No lab needed a Run button (all their sums are repeatable)
- [x] Task 3: 16 calculating Genome labs react without a Run button
- [x] Task 4: Maths Literacy, Technical and Additional Maths no longer clear the grade elsewhere or blank the Learn box; age band saved (`gss-band`)
- [x] Task 5: grade button at the top of all five apps; two taps, Undo, works from Little Explorers; says so when progress cannot be saved; hidden in SCORM
- [x] Task 6: the choice shortens the Labs list, with "Show all N labs"; search looks everywhere; tools placed in bands by hand in `scripts/lab_ages.mjs`
- [x] Task 7: no install banner on the first screen (now under Settings); "Start again" beside every lab title; "not yet checked" once per lab; safety words never folded
- [x] Task 8: `scripts/check_ease.cjs` records today's numbers in `docs/ease.json` and fails in CI if one gets worse (not yet run on GitHub)
- [~] Task 9: activity, Family, Display, Teacher and the Little Explorers engine are one shared copy (`shared/ui`, per-app values in `ui/app.js`). Not moved: `learn.js` (the five copies behave differently)
- [x] The "labels:" test failures: two Genome labs read a control after another lab had opened (fixed). 16 runs under load passed after that
- [x] Task 10: the menu is Home, Labs, Practise, Me in all five apps; other pages open from Labs or Me; `?lab=` works everywhere; Back works
- [x] Task 11: first question, then Home (moving picture, Play, Next for you, Today's puzzle, "Not you? Change")
- [x] Task 12: Me page; each person on a shared device keeps their own grade and marks; the parent PIN stays with the device
- [x] Task 13: Labs and Practise are closed topic rows; Practise opens on the next lesson
- [~] Stage 2: one menu and a new Home in all apps, one shared copy of the front-end files
- [x] Task 14: `mission.js`, `missions.js` for the ten showpiece labs, marks on lab cards, `scripts/check_missions.cjs` in CI. No teacher or learner has tried them
- [~] Stage 3: ten showpiece labs, tried by five people before going on
- [x] Task 15: eight ways to play (`shared/ui/ways/`), each answers to tap and keyboard
- [x] Task 16: the ten showpiece labs (two per subject), goals and science checked by tests. **Waiting on people: nobody has tried them**
- [ ] Stage 4: the game
- [x] Task 17: missions fill a garden under Me; "days this week" replaces the streak; Quiet rewards switch; fact cards under Me and on the Done screen (165 cards: one sentence and a small picture each, from a confirmed fact or a worked sum; sentences in `<app>/docs/CARDS.tsv`; `scripts/make_cards.mjs --check` in every build and CI). Not shown to ages 5 to 9, who play picture topics. No teacher or learner has tried them, and nobody has checked the sentences but the builder
- [x] Me no longer prints "nullnull" (this is on the live site until the next merge)
- [x] A release no longer starts a website deploy that GitHub must refuse; it asks main to deploy (takes effect for releases made after this is on main; not yet tried)
- [x] Review of the branch: Home leads with a mission lab and asks its goal; each card shows a picture; pictures on the age choice; lab introductions fold under missions; Undo message goes when you move on; no lab is longer than three screens
- [x] Task 18: challenge codes (every mission and everyday mission; 8 letters, 12 with a goal the player set; offline, no names), “Enter a code” on Home, two players (work together or race), take turns on picture games. “Make your own” is offered only for the line through two stars, the one mission whose goal can be chosen and always reached. No two people have tried it
- [x] Task 20, parent and teacher views: parent view in plain words (what they did, one thing to talk about, one to do together); “For teachers” under Me (grade, then lesson: show large, challenge code, print check sheet). Removed from the parent view: the on-track banner, streak, 14-day chart, marks table, minutes-per-lab table, “doing well / could use a hand”. Assignments and class files stay under Practise. Website pictures and words are still to do. No parent or teacher has tried them
- [x] Fixed: “My progress and parent view” opened an empty page; every Home lesson tile has its own picture (`<app>/docs/TILES.tsv`); tools are not suggested
- [x] Task 19: missions, one subject at a time. `scripts/check_missions.cjs` now fails until every lesson `docs/MISSIONS.md` names Build, Sort, Move, Touch, Case or Next move is played that way (all five subjects now pass)
  - [x] Chemistry: 38 of 38 hands-on lessons use their way, all 52 have a picture, won screen with Next. Checked by tests and screenshots only: **no learner or teacher has tried them**
  - [x] Genome: all 78 planned lessons have a mission with a drawing, as `docs/MISSIONS.md` names them. Facts have no source opened yet (rows `fact:` in `docs/CHECKS.tsv`). Not tried by a teacher or learner. 
  - [x] Geography: all 71 planned lessons have a mission. Two follow-up facts (HIV, causes of warming) have opened sources; the rest have none yet. Not tried by a teacher or learner
  - [x] Math: all 75 have a mission played as `docs/MISSIONS.md` names it (62 of 62 hands-on) and a picture; every answer is worked out again in a test. Not tried by a teacher or learner
  - [x] Physics: all 55 have a mission played as `docs/MISSIONS.md` names it, with a picture. Sums are worked out in a test; facts have no source opened yet (rows `fact:` in each `docs/CHECKS.tsv`). Not tried by a teacher or learner
- [~] Task 20: part 1 done: four more picture topics for ages 5 to 9 in Geography (directions, homes, water, day jobs), with move and sort games, and Home for that age leads straight to them. No child, parent or teacher has tried them. Part 2 done: four everyday missions for adults in each lab, first on Home; not tried by an adult; bread and the sums have no primary source. Still open: parent and teacher views, website pictures and words, LMS packages
- [ ] Look again: tools and settings on Android, Windows, macOS and a real phone
- [x] Stage 5: all other labs. Every planned lesson has a mission; nobody has tried them
- [ ] Stage 6: youngest and adults

## Lab content updates (plan: docs/superpowers/plans/2026-12-28-lab-content-updates.md)
- [x] Task 1 spike: desktop gate passes (results in the spec). Android and file association untested.
- [x] Tasks 2, 3, 4, 11: update crate `crates/lab-update` (31 tests)
- [x] Task 5a: shell crate `shared/lab-shell` and the two-subject test app (`node scripts/test_shell.mjs`, Linux). Share uses a Save window; the phone share menu and opening a file on macOS or Android are not done.
- [x] Task 5b: Genome Lab wired; a real update was applied and kept in the Linux app
- [x] Task 6 and 7: screens in all five labs (copied from `shared/ui/`), report has the update number. Not tried on Windows, macOS or a phone.
- [~] Android share menu (`shared/lab-share`): the test app builds for Android (arm64) with it; not run on a phone.
- [x] Task 14 (shell side): class server and `class_fetch`, tested over this computer only, never between two devices
- [x] Task 9: `scripts/sign_off.mjs` and the label in every lab; no lab is signed off yet
- [x] Task 12: 21 201 texts in `content/<lab>.json` (`scripts/move_words.mjs`); every screen and item reads the same as before
- [x] Task 13: tap a sentence, send the fix, review it, apply it, "Your fix is in"
- [x] Task 8: build, sign, publish (workflows written; never run: they need the owner keys and Vercel)
- [~] Task 10: docs, privacy, changelogs and a fresh review done; CI passes on Linux and Windows. macOS jobs never got a GitHub machine on 28 December: rerun them.
- [x] Signing keys added (public halves); Vercel project `gss-lab-updates` made
- [owner] GitHub secrets `CONTENT_SIGNING_KEY`, `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` and variable `LAB_UPDATE_URL`; try the APK on Android

## Lab patches (27 December 2026 assessment)
- [x] Task 8: completeness gate (scripts/check_labs.cjs) in CI; 16 new lessons; source notes; Beyond the syllabus labels. Lessons and notes are not teacher-checked.
- [~] Task 9: junior labs now open with a labelled chain that lights up as the learner acts. These are simple box chains, not illustrations (no goat or frog drawings).
- [x] Task 7: every syllabus point is now taught in a linked place (1527 of 1527; the gate blocks in CI). Key words are in ui/points.js. Not done: drawing parts for structures other than lumen and anticodon; no teacher has checked the sentences.
- [x] Task 6: questions no longer count. First honest totals (27 December 2026): 1258 of 1527 topic points taught in a linked place, 210 taught only elsewhere, 59 untaught (46 different). Math Lab needs no change: it already asks for three lab steps.
- [x] Task 5: wording corrections.
- [x] Tasks 2 to 4: no dead ends on the web; chicken CYCS fixed.
- [x] Bundled orthologues checked: crocodile CYCS was already left out; horse PAX6 and cow SOX9 (far below their relatives) are now left out too (scripts/make_ortholog_pack.py).

## Plans
- [x] Every plan checked against the app (27 December 2026); `docs/PLANS.md` says which are current and what is next
- [x] Geography Lab moved into this repository, `geography-lab/` (owner, 27 December 2026)
- [x] Little Explorers is offered on the opening screen (27 December 2026)
- [ ] After all labs are built: also package one app for each age band (Little Explorers, primary, high school, adult), beside the subject apps (owner, 27 December 2026)
- [x] Website download page redone (owner asked for it now, 28 December 2026); update it when new labs come. `node scripts/check_site.cjs` checks its counts, links, layout and access. Earlier note: redo the website download page as well as it can be done, using the design references the owner forked on GitHub (`.claude/skills/gss-design/references/repos.md`) (owner, 27 December 2026)
- [~] Little Explorers (Grades R to 3): a tab in Genome Lab (`apps/desktop/ui/explorers/`), plan in `docs/explorers/`; no voices, a parent reads to the child
  - [x] Tab, engine and pictures (Twemoji, CC BY 4.0)
  - [x] CAPS Life Skills points copied word for word (`docs/explorers/CAPS_POINTS.txt`, 306 points)
  - [x] `mysenses`  [x] `growfood`  [x] `weather`  [x] `animalsort`  [x] `animalhomes`  [x] `daysmaps`
  - [x] `helpers`  [x] `fromfarm`  [x] `nightday`  [x] `dinos`  [x] `waste`  [x] `watersoil`  [x] `longago`
  - [x] All 306 CAPS points have a screen (tested in `scripts/test_ui.cjs`); "covered" means a screen touches the point, not that a teacher judged it well taught
  - [~] Facts: of 330 screens, 58 confirmed (two opened pages, one primary, stating the facts), 54 marked `activity` (only something to do; read one by one), 218 still unconfirmed (`docs/CHECKS.tsv`)
  - [ ] "Little Explorers" is under More; decide whether it needs a front-page button for parents
  - [owner] Try paper or phone pictures with five children aged 5 to 7 (the plan asked for this before code; not done)
  - [owner] A Grade R teacher reads the screens; Eswatini primary syllabuses not obtained
- [ ] All labs have content for all ages, Grade R to adult (owner, 27 December 2026)
- [x] Chemistry Lab: 51 labs, lessons, questions and papers in `chemistry-lab/`; open items in `chemistry-lab/TODO.md` (teacher check, merge, installers)
- [x] Physics Lab: 55 labs, papers, website and CI built (not released, no teacher check); open items in `physics-lab/TODO.md`

## Website
- [x] Published 28 December 2026 (`main` at c527662); live pages checked in a browser at 320px and 1280px, not on real devices
- [owner] Give dates for the Now / Next / Later roadmap, and confirm its order
- [x] Geography Lab's about page links to all five labs and their installers

## Source checks, all labs (stage 1)
- [x] Record file and CI check for Math, Physics and Chemistry (`scripts/check_sources.mjs`)
- [~] Safety lines and Chemistry and Physics hazard questions: every one has been tried
- [x] Sums the tests re-work are marked `recalculated`; house rules `advice`
- [x] Teacher tick sheets for all five labs (`docs/teacher/`)
- [owner] A teacher works through the sheets
- [ ] Chemistry, Physics, Math: the other safety lines, then lessons and questions
- [x] Orthologue predictions: broken crocodile CYCS removed; 59 far-off matches labelled unconfirmed
- [x] Record file and CI check for Genome and Geography
- [ ] Geography, then Genome: the checks themselves
- [~] Stage 2: Math courses, long exam questions, drawings and ages 5 to 9 (Math, Physics, Chemistry) done
- [x] Adults level: Math, Physics, Chemistry
- [x] Geography: ages 5 to 9 and Adults
- [x] Genome: Adults course and a health-news lab
- [x] Junior level: Geography Grades 4 to 8
- [ ] Source checks, including all new items

## Now: teach every official learning point (CAPS, IEB, EGCSE, IGCSE)
How far we are: `docs/COVERAGE_PLAN.md`. How to build: `docs/BUILD_PLAN.md`. What each lab still owes: `docs/PLAN_POINTS.md`. Update this section whenever an item starts, finishes or appears.

### Plan
- [x] List the official learning points of every topic (`docs/SYLLABUS_POINTS.txt`) and rate topics by them, not by headings
- [x] Correct the ratings learners see: 23 good and 74 partly
- [x] Plan every missing point: each belongs to exactly one lab, checked by `scripts/check_plan.mjs` on every push
- [x] Work every example in the plan by script (`scripts/plan_cases.mjs`)

### Wave 1: the human body (the largest gap in every exam)
- [x] `digestion` The journey of a meal (new, with `diet`)
- [x] `nutritionhealth` Diet and health (with `diet`, `healthyfood`)
- [x] `heartdeep` Heart, blood and lymph (with `heart`)
- [x] `immunitydeep` Defence against disease (with `immunity`)
- [x] `breathing` Breathing and gas exchange (with `gasexchange`, `respiration`)
- [x] `kidneydeep` Kidney and nephron (with `kidney`)
- [x] `nerves` Nerves, synapses and the brain (new, with `control`)
- [x] `eyeear` The eye and the ear (new, with `senses`)
- [x] `hormonesdeep` Hormones, balance and drugs (with `control`)
- [x] `humanrepro` Human reproduction in full (with `reproduction`, `vertrepro`)
- [x] `skeletondeep` Skeleton, joints and movement (with `skeleton`, `bones`)
- [x] `bodysystems` Body systems at a glance (new, Grade 9)

### Wave 2: cells, chemistry and plants
- [x] `enzymedeep` Enzymes and useful microbes (with `enzyme`, `biotech`)
- [x] `chemdeep` Food chemistry and tests (with `chemlife`)
- [x] `celldeep` Inside the cell (with `cellbasics`, `mitosis`)
- [x] `movementdeep` Into and out of cells (with `osmosis`)
- [x] `photodeep` Photosynthesis experiments (with `photosynthesis`)
- [x] `plantdeep` Plant transport, support and tissues (with `transpiration`, `tissues`)
- [x] `flowers` Flowers, seeds and plant groups (with `plantrepro`)
- [x] `tropismdeep` Plant responses (with `tropism`)

### Wave 3: ecology and human impact
- [x] `foodwebdeep` Food webs, pyramids and cycles (with `foodweb`, `foodchain`, `ecosystem`)
- [x] `populationdeep` Populations and living together (with `population`)
- [x] `biomes` Biomes and conditions for life (new)
- [x] `impact` Human impact and conservation (with `pollution`)

### Wave 4: diversity, genes and evolution
- [x] `classifydeep` Sorting living things (with `classify`, `animals`, `parts`, `habitats`)
- [x] `lifehistorydeep` History of life (with `lifehistory`, `timeline`)
- [x] `humanevodeep` Human evolution and the Cradle (with `humanevo`)
- [x] `selectiondeep` Species and evidence for evolution (with `selection`)
- [x] `dnadeep` DNA: its story and parts (with `dna`)
- [x] `foodkeeping` Keeping food (with `foodprocess`)

### Exam practice
- [x] Three exam-style questions for every biology topic, tagged with grade and topic
- [x] Practice papers: CAPS Grade 10 to 12 (two each), IGCSE 0610 papers 2, 4, 6 and EGCSE 6884 papers 1, 2, 4 (no diagrams; a teacher has not checked them)
- [~] Dates and figures in the new biology labs checked against sources (docs/DATA_MANIFEST.md); everyday textbook statements still need a teacher [owner]
- [x] Paper formats checked against the official documents (CAPS Life Sciences section 4.5, Cambridge 0610 syllabus 2026-2028, ECESWA 6884 syllabus 2024-2026); CAPS papers follow the official topic marks

### Already done
- [x] Ask for syllabus and grade; show the topics covered, partly covered and missing
- [x] Progress by topic in the Family tab and printed report
- [x] Wording: only claim what the content covers
- [x] Cambridge IGCSE (Biology 0610; Geography 0460 from 2027) separate from EGCSE
- [x] A lab for every topic heading (76 labs), with a lesson and three questions for each new EGCSE lab
- [x] Lessons and exam questions show grade and topic
- [x] Accuracy audit of all lessons and bundled data against the live sources (2026-12-26); data test in CI
- [x] Self-review of biology questions, lessons and lab text (not a teacher review)
- [x] Design check of the 39 new biology labs: 320px dark, 1280px light, blank and extreme values
- [x] Reading level: every lab, lesson and page checked against its youngest grade, hard sentences rewritten, check runs on every push (`scripts/check_reading.cjs`)

### Every user
- [x] Detailed drawings for the biology labs and exam papers, with a test for every view
- [ ] A biology teacher checks the new drawings [owner]
- [ ] Real learners, parents and teachers; a screen reader; slow phones [owner]
- [ ] A biology and a geography teacher check the content and ratings [owner]
- [ ] Check IEB assessment guidelines beyond CAPS: needs the owner or a teacher to download the SAGs (IEB sign-in) [owner]

### Waiting on the owner

- [ ] Merge the install button, screenshots and "Android coming soon" to `main`, then tag releases for all five labs (Windows, Mac, Linux)
- [ ] Android key, then set the repository variable `BUILD_ANDROID` to `true`
- [x] Report address confirmed: `g.solutions.squared@gmail.com`
- [x] Say yes to merging the working branch into main (26 December 2026)
- [ ] Sync the `gsolutionssquared/gss-lms` fork so the live site updates
- [ ] Publish Geography Lab installers (tag `geo-v0.0.2`), then re-tag `v0.0.2`

### Open design items (docs/CRITIQUE.md)
- [x] Long introductions fold; "Start again" beside each title; first-opening question; updates shared by all apps; no sideways scroll at 320px; sliders checked. Each is held by a UI test

## Audit summary (what exists today)
Update 27 December 2026: web app has no dead ends; 1527 of 1527 topic points taught; 81 labs pass check_labs; Math Lab has 24 proofs. The older lines below are from before that.
- Rust workspace: genome-core (22 teaching modules), genome-data (7 live sources, offline cache and bundled snapshot, Evidence pack), genome-api (JSON gateway), genome-wasm, genome-cli. Tests, clippy and fmt pass locally.
- Desktop app (Tauri v2): Gene lab, Learn (26 lessons, 75 questions, 11 NSC-style exam questions, syllabus picker incl. South Africa), Inheritance (Cross lab), Labs (18), Evolution, Cancer, Medicine (variants, drugs, trials explorer), Data (offline, evidence pack, export).
- Offline: disk cache + bundled snapshot (333 files, 2.6 MB), Tree-lab sequences bundled, Evidence pack 2026.12.4 (49 PubMed refs for 25 lessons, trials for 13 conditions). Verified in the real app with the network cut.
- Website `site/` has the old demo only (no labs, lessons or trials). README, DATA_MANIFEST and BUILD_STATUS are out of date. A stale duplicate `data/offline/` sits at the repo root.
- CI runs only on `main` pushes and pull requests, so `build/full` has never been run on Windows, macOS or Linux CI.

## A. Housekeeping and truth
- [x] A1 Delete the stale root `data/offline/` duplicate (not referenced by code)
- [x] A2 Re-audit `docs/BUILD_STATUS.md`: some boxes were ticked in bulk; make every box match reality
- [x] A3 Update `README.md` (status, features, platforms, offline, evidence pack, how to run)
- [x] A4 Update `docs/DATA_MANIFEST.md`: ClinVar, cBioPortal, ChEMBL, ClinicalTrials.gov, PubMed references, Evidence pack, licences and fetch dates
- [x] A5 `CITATION.cff`: version, date, URL, keywords
- [x] A6 `PRIVACY.md`: nothing leaves the device unless the user fetches data; what is sent; progress stays local
- [x] A7 `CHANGELOG.md`
- [x] A8 `docs/TRANSLATING.md` (how to add a language, glossary rules, native-speaker review; no invented siSwati)
- [x] A9 Make CI run on `build/**` pushes and on demand; check the GitHub run results on all three OS

## B. Web app and PWA (website gets everything, works offline)
- [x] B1 Browser shim for the Tauri commands (`api` via WASM, evidence pack via fetch, offline stubs, clear message for desktop-only features)
- [x] B2 Build the full UI into `site/app/` (Learn, Labs, Cross, Trials, Exam practice, Evolution)
- [x] B3 Web manifest + service worker precache (installable, works with no network)
- [x] B4 Pages workflow builds WASM + app and runs a smoke test
- [x] B5 Website home page updated (features, screenshots, download, offline note)

## C. Science features still missing
- [x] C1 Pedigree lab draws family trees; Cross lab now links to it (a cross is not auto-converted to a tree)
- [x] C2 Genome map lab: real GRCh38.p14 chromosome lengths and gene loci from Ensembl (bundled), zoom, link to Gene lab (live region browsing still online-only: not built)
- [x] C3 Variant-to-Fix: "what if this letter were corrected" (protein before, mutant, corrected; ClinVar significance)
- [x] C4 Pharmacogenomics concept cards (gene-drug pairs; concept only, no dosing)
- [x] C5 Clinical-genetics counselling cases (fictional families; links to Cross, Pedigree, Hardy-Weinberg labs)
- [x] C6 Karyotype view (normal and trisomy 21, 18, 13, Turner, Klinefelter) as a lab
- [x] C7 Arabidopsis thaliana (Ensembl Plants, served by rest.ensembl.org) added; plant transcript ids fixed; FLC and FT verified live
- [x] C8 New labs carry evidence wording (illustrative picture, thought experiment, guideline-level evidence, fictional cases, reference data)

## D. Learning layer
- [ ] D1 Gr 4 to 11 content: the official CAPS documents were read in December 2026, so this is no longer blocked. See `docs/COVERAGE_PLAN.md`
- [~] D2 Hand-picked, PubMed-verified references added for kids, cells, sexrepro and trials (pack 2026.12.4); the chi-square lesson (unigen) still has none, as no suitable article was found
- [x] D3 Exam practice: timed mode and "build a paper" (random questions up to N marks)
- [x] D4 NSC-style bank: 25 questions, 162 marks (Gr 12 genetics, meiosis, evolution, DNA, skills)
- [x] D5 Investigation planner (Paper 3/4 and SBA skills): hypothesis, variables, table, graph, conclusion; saved locally
- [x] D6 Teacher tools: assignments by file (lesson set + due date), merge student result files into one gradebook CSV
- [x] D7 Printable worksheets and teacher guides (HTML to PDF) per lesson
- [x] D8 xAPI statements and SCORM 1.2 package builder (scripts/make_scorm.py; tested with a mock LMS API, not yet with a real LMS)
- Not planned (English only for now): D9 Translations: Learn and Labs strings in es/fr/pt; Afrikaans/isiZulu/isiXhosa/Sesotho/Setswana as community and native-speaker work [owner]
- [~] D10 siSwati and SA-language glossary template written (docs/glossary-template.csv, 38 terms, empty on purpose); [owner] native-speaker translation and review

## E. Reach and quality
- [~] E1 axe-core: 0 violations on all tabs/labs (light+dark); manual screen-reader, keyboard-3D testing still to do (needs real AT)
- [x] E2 Low-end mode (no 3D viewer, 2D summaries, fewer animations)
- [x] E3 Classroom/projector mode (large text, high contrast) and kiosk mode
- [x] E4 Dark mode and 360 px layouts checked on every tab and lab (no horizontal overflow, axe clean)
- [x] E5 Offline installer and USB guide (`docs/OFFLINE_INSTALL.md`), update-pack download page
- [x] E6 Python package wrapping the CLI JSON API + notebooks + sample datasets
- [~] E7 Android workflow added (manual run, experimental, unverified until run on GitHub; needs mobile Tauri setup)
- [x] E8 Video/image export of charts (PNG)
- [~] E9 Content bundle ready as SCORM zip + offline web app + guides; [owner] Learning Passport submission needs the MoET contact

## F. Release gate (section Z)
- [x] Z1 CI green on Windows, macOS, Linux, wasm, js, desktop-check and web (commit 1ad21ea; re-check at merge)
- [~] Z2 Web build (35 labs plus Family tab) opened with the network cut at 400 px wide: no errors, no overflow, axe 0 violations light and dark. Still to do on the owner's machine: the Tauri desktop window itself
- [x] Z3 Data and licence manifest lists every dataset incl. organism pack; new labs (cell model, where genes work, organisms, region, populations, medicine concepts, challenges, packs) carry concept-only wording, no dosing, no personal data, packs never run code
- [x] Z4 `build/full` and all later work merged to `main` (2026-12-13, owner approved); tag `v0.0.1` is the owner's step (see docs/RELEASING.md)

## H. Family mode (parent view; see docs/PARENT_MODE_PLAN.md)
- [x] H1 Activity tracker (active time per day and per lab, idle-aware) covering every lab and tab
- [x] H2 "Check what you learned" for every lab (2 questions each, all labs; test fails if a lab has none)
- [x] H3 Learner view "My progress": weekly goal, streak, badges, next steps, what is recorded
- [x] H4 Parent view: status, week and 14-day charts, per-lab table, marks, ways to help, goal, PIN
- [x] H5 Family report file (export/import, several children), print/PDF and CSV
- Not planned (English only for now): H6 Translations of Family mode strings (es/fr/pt; African languages [owner])
- Not planned (needs accounts and a server): H7 School-linked classes and LMS sync, parent e-mail digests [blocked: needs a server and a POPIA/GDPR review]

## Owner-only
- [owner] Tag `v0.0.1` from your machine (tag pushes are blocked here)
- [owner] Review/approve contributor PR #15
- [owner] iOS build and signing, store listings, code-signing certificates
- [owner] siSwati and other language reviewers; South African teacher/subject adviser review
- [owner] MoET contact and pilot schools; Zenodo DOI account
- [x] Z-extra: 13 bundled genes (TYR, F8, OPN1LW added; ABO rejected by the UniProt check), snapshot rebuilt, all tests pass

## G. Comprehensive expansion (see docs/COMPREHENSIVE_PLAN.md)
- [x] G1 Gene library: 376 genes in 18 teaching groups (Ensembl GRCh38 + UniProt, CDS translated and checked), with function text, disease notes, PDB ids and source links. Structures stay online or in a later structures pack (AlphaFold files host is blocked in this build environment, so offline structures cover the 10 core genes only)
- [x] G2 Gene picker (376 genes) and the checksummed content-pack format (`scripts/make_content_pack.mjs`, verified on load, declarative only); gene groups themselves still ship inside the app, not as separate packs
- [x] G3 Region finder (any GRCh38 region, library genes only) added; small complete genomes done (E. coli K-12, yeast chr I, SARS-CoV-2, lambda, human mtDNA, HIV-1, a chloroplast; labs3.js, offline). Region browser for any human region still to do
- [x] G4 Offline comparison of 77 flagship genes across up to 39 species with conservation view (orthologs pack, Ensembl Compara) plus an online gene family tree for any human gene (Ensembl gene trees, 12 selectable species, duplications marked; tested live on TP53)
- [x] G5 Organism packs lab: 26 organisms in 5 groups (approximate sizes, linked to NCBI)
- [x] L1 Cell model lab (PAH, LCT, HBB, CFTR), L2 where genes work (10 genes, textbook level), L3 environment factors (diet, milk, oxygen, malaria selection); tested by scripts/test_cell_model.mjs
- [x] L4 Population scenarios lab (moth, lactase, bottleneck, founder, migration, custom); L5 nine medicine concept cards
- [~] P1 Age bands (5-7 to researcher) filter the labs, with plain-words intros for 13 labs for the youngest bands; P3 three challenge games done; P4 read-aloud (device voices) done, more languages need native speakers; [owner] P2 curricula verified with teachers
- [~] R1 Import own FASTA/VCF done (Your own sequences lab: ORFs, library matching, VCF summary and gene hits); R2 `genome-cli batch` (JSON lines) done; R3 done: Protein changes lab (BLOSUM62, size, charge, hydropathy and conservation scoring, offline) plus an optional online ESMFold step that compares contact maps of the original and changed protein (tested live on HBB, node tests in scripts/test_protein.mjs); R4 plugins done as declarative content packs (never run code)
- [x] Content-pack update check (optional, off by default, https only, checksum verified; `pack-index.json` is built with the web app and read from the website, tested with a mock server)
- [ ] Mobile app, signed installers [owner]

## Math Lab

See `math-lab/TODO.md`.
