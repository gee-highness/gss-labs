# Geography Lab: master to-do list

Plan: `docs/PLAN.md`. Legend: [x] done and verified, [ ] to do, [~] partly done, [owner] needs the owner's accounts, devices or people, [blocked] needs an input I do not have. v1 = every item below except [owner]/[blocked] ones, then the owner tags `geo-v0.0.1`.

## Ages (27 December 2026)
- [x] Ages 5 to 9: my street, weather, picture maps
- [x] Adults course over existing labs (5 topics)
- [x] Ages 9 to 13: CAPS Grades 4 to 8 topics listed; new Grade 7 lab; missing points taught
- [ ] Source checks for the new items

## Source checks
- [x] Record file and CI check (`scripts/check_sources.mjs`)
- [ ] Check every item against two sources; all are unconfirmed

## Lab patches (27 December 2026 assessment)
Now: 72 labs pass check_labs; 1182 of 1182 topic points taught; 70 fuller lessons; 570 exam questions, 114 with a figure.
- [x] Task 11: 114 exam questions now have a figure (ui/exam-figs.js), each answer worked again in test_answers.mjs. Maps, hydrographs, isobars and sketches are made-up teaching figures, simpler than real exam sources. No real photographs.
- [x] Task 10: all 70 lessons have what it is, how it works, a named example, a common mistake and a written-answer item (ui/lessons-deep.js). Not checked by a teacher; examples are from general knowledge.
- [x] Task 8: climate change and EGCSE, town models and Grade 10 movement, weather maps and Grade 12 cyclones are linked.
- [x] Task 7: every syllabus point is now taught in a linked place (the gate blocks in CI). Key words are in ui/points.js. No teacher has checked them.
- [x] Task 6: questions no longer count. First honest totals (27 December 2026): 1090 of 1182 topic points taught in a linked place, 79 taught only elsewhere, 13 untaught (12 different).
- [x] Task 5: wording corrections.
- [x] Task 1: Mbabane and Manzini use WMO station figures, 1961-1990; every climate graph names its source. The 1991-2020 normals have no Eswatini station in the NOAA archive (version 6.6).

## Now: teach every official learning point (CAPS, IEB, EGCSE, IGCSE)
How far we are: `docs/COVERAGE_PLAN.md`. How to build: `docs/BUILD_PLAN.md`. What each lab still owes: `docs/PLAN_POINTS.md`. Update this section whenever an item starts, finishes or appears.

### Plan
- [x] List the official learning points of every topic (`docs/SYLLABUS_POINTS.txt`) and rate topics by them, not by headings
- [x] Correct the ratings learners see: 1 good, 74 partly, 38 not yet
- [x] Plan every missing point: each belongs to exactly one lab, checked by `scripts/check_plan.mjs` on every push
- [x] Work every example in the plan by script (`scripts/plan_cases.mjs`)

### Wave 1: map skills and data (every paper of every syllabus asks these)
- [x] `gridref` Grid references, bearings and scale (with `scale`)
- [x] `contours` Contours, relief and sections
- [x] `mapread` Reading maps and photographs (new, uses `imagery`)
- [x] `gis` GIS and remote sensing
- [x] `graphs` Choosing and drawing graphs and maps
- [x] `fieldwork` Fieldwork and research
- [x] `globe` The turning Earth: time, seasons and projections (new, uses `coords`)

### Wave 2: finish EGCSE 6890
- [x] `weatherstation` Weather station and clouds (new)
- [x] `riverland` River landforms, drainage and management (new, with `rivers`)
- [x] `ruralsettle` Rural settlement patterns and change (new)
- [x] `townmodels` Towns: land use, growth and problems (new, with `settlement`)
- [x] `farming` Farming systems and food (new, with `food`)
- [x] `industry` Where industry locates (new)
- [x] `tourism` Tourism: gains, costs and limits (new)
- [x] `water` Water supply, use and oceans (new)
- [x] `thermal` Coal, electricity and energy choices (new, with `energy`)
- [x] `pandemics` HIV and other pandemics (new)
- [x] `climateregions` Climatic regions and biomes in depth (with `biomes`, `climate`)
- [x] `popdeep` Population growth and movement in depth (with `population`, `migration`)
- [x] `tectonicdeep` Plates, folds, faults, earthquakes and volcanoes (with `tectonics`, `quakes`, `risk`)

### Wave 3: finish CAPS Grade 12
- [x] `synoptic` Weather maps (new)
- [x] `cyclonedeep` Tropical cyclones in full (with `cyclone`)
- [x] `localclimate` Valley and city climates (new)
- [x] `economy` Structure of the economy and informal work (new)
- [x] `mining` Mining and minerals (new)

### Wave 4: finish CAPS Grades 10 and 11 and IGCSE 0460
- [x] `atmosphere` Layers, heating and ozone (new)
- [x] `circulation` Global winds and Africa's rain belts (with `wind`)
- [x] `drought` Drought and desertification (new)
- [x] `rocks` Rocks and the landforms they make (new)
- [x] `slopes` Slopes, mass movement and soil (with `slope`, `soil`)
- [x] `pyramids` Population pyramids and distribution (new)
- [x] `developmentdeep` Measuring development (with `development`)
- [x] `trade` Trade, aid and ways to develop (new)
- [x] `coastmanage` Coastal landforms and management (with `coasts`)
- [x] `climatechange` Causes of climate change (with `warming`)

### Wave 5: Grades 4 to 9
- [x] `placesgr4` People, places, food and water
- [x] `sagr5` Africa and South Africa
- [x] `worldgr6` The world and trade
- [x] `resourcesgr7` Natural resources and conservation
- [x] `transportgr8` Transport and trade

### Exam practice
- [x] Three exam-style questions for every topic, tagged with grade and topic
- [~] Practice papers: marks and time follow IGCSE 0460 (2027), EGCSE 6890 and CAPS; layout is the app's own and needs a teacher

### Already done
- [x] Ask for syllabus and grade; show the topics covered, partly covered and missing
- [x] Progress by topic in the Family tab and printed report
- [x] Wording: only claim what the content covers
- [x] Cambridge IGCSE (Biology 0610; Geography 0460 from 2027) separate from EGCSE
- [x] Choosing a course also sets the curriculum wording
- [x] Reading level: every lab, lesson and page checked against its youngest grade, hard sentences rewritten, check runs on every push (`scripts/check_reading.cjs`)

### Every user
- [ ] Real learners, parents and teachers; a screen reader; slow phones [owner]
- [ ] A biology and a geography teacher check the content and ratings [owner]
- [x] Move EGCSE to the 6890 2027-2029 syllabus
- [~] Accuracy audit of the new labs (27 December 2026): what was and was not checked is in docs/DATA_MANIFEST.md
- [ ] Check IEB assessment guidelines beyond CAPS: needs the owner or a teacher to download the SAGs (IEB sign-in) [owner]

### Waiting on the owner
- [x] Report address confirmed: `g.solutions.squared@gmail.com`
- [x] Say yes to merging the working branch into main (26 December 2026)
- [ ] Publish Geography Lab installers (tag `geo-v0.0.2`), then re-tag `v0.0.2`

### Open design items (docs/CRITIQUE.md)
- [x] Long introductions on phones; "reset this lab"; first-use guide; one way of updating; sliders (Geography)
- [x] Every screen of every lab viewed on phone and desktop; every number and choice tested
- [x] Depth against Genome Lab: drawings, step-throughs and two labelled study parts in every study lab (docs/CRITIQUE.md)
- [x] Completeness gate on every lab, run on every push (`scripts/check_labs.cjs`)
- [ ] A geography teacher checks the study parts, step-through diagrams and newest questions, written from general knowledge [owner]

## F. Foundation
- [x] F1 Shell: tabs, lab registry, curriculum switch (Eswatini EGCSE/IGCSE or South Africa CAPS), data credits
- [x] F2 Data build (`scripts/fetch_data.py`): Natural Earth world, NASA POWER climate (62 places), World Bank (211 countries, 10 indicators, 8 years), USGS earthquakes (3,874)
- [x] F3 Family mode: activity tracker, learner and parent views, goals, PIN, report files, print and CSV (copied from Genome Lab)
- [x] F4 A 2-question "Check what you learned" for every lab (test fails if a lab has none)
- [x] F5 Teacher tools: assignment files, results files, class gradebook CSV, printable worksheets and guides
- [x] F6 Learn tab: 14 lessons with quizzes and 8 exam-practice questions with self-marking, topic level [syllabus codes need official EGCSE/CAPS documents: blocked]
- [x] F7 SCORM 1.2 package builder for GSS-LMS and other LMSs (`scripts/make_scorm.mjs`, both curricula, tested with a mock LMS API; not yet tested in a real LMS)
- [x] F8 xAPI statements
- [x] F9 Installable offline web app (service worker precache)
- [x] F10 Content packs lab (checksummed, declarative)
- [ ] F11 Desktop installers (Tauri) [owner: signing]
- [ ] F12 Android APK [owner]
- [x] F13 Docs: README, PRIVACY, DATA_MANIFEST, OFFLINE_INSTALL, PLAN, LMS, OUTCOMES, ACCESSIBILITY, CHANGELOG

## Labs (each with checkpoint, activity tracking and curriculum tags)
Map skills and GIS
- [x] M1 Scale, distance and area
- [x] M2 Grid references and bearings
- [x] M3 Contours, gradient and cross-sections
- [x] M4 Latitude, longitude and time zones (world map)
- [x] M5 GIS overlay: choose a site
- [x] M6 Reading photographs and satellite images
Climate and weather
- [x] C1 Climate graphs for 62 places (NASA POWER)
- [x] C2 Atmosphere and the greenhouse effect
- [x] C3 Pressure, wind and the Coriolis effect
- [x] C4 Rainfall types and rain shadow
- [x] C5 Tropical and mid-latitude cyclones
- [x] C6 Climate change scenarios
- [x] C7 Biomes from temperature and rain
Geomorphology
- [x] G1 Earthquakes and plate boundaries (USGS, 2000 to 2025)
- [x] G2 Volcanoes, folds and faults
- [x] G3 Rivers and floods (curve number and unit hydrograph)
- [x] G4 Weathering and mass movement
- [x] G5 Coasts and erosion
- [x] G6 Soil profile and erosion risk
People and places
- [x] P1 Population: structure and demographic transition (World Bank)
- [x] P2 Migration: push and pull
- [x] P3 Settlement: site, situation, central places, urban models
- [x] P4 Development indicators (World Bank scatter)
- [x] P5 Energy and resources
- [x] P6 Sustainable agriculture and food security
- [x] P7 Hazards and risk (drought, flood, cyclone) and preparedness
Eswatini and southern Africa
- [x] E1 Eswatini regions, rivers and climate
- [x] E2 Southern Africa case studies
- [x] E3 Your own place (any latitude and longitude)
Skills
- [x] S1 Fieldwork planner
- [x] S2 Graph and data skills
- [x] S3 Challenges (coordinates, capitals, map symbols)

## Gate
- [x] Z1 CI green on the branch (workflow `geography-lab.yml`, latest commit passes)
- [x] Z2 All 36 labs, Learn, Settings, Family and parent view: axe 0 violations light and dark; offline at 400 px with no errors or page errors
- [x] Z3 Data and licence manifest complete; safety and privacy wording in the footer of every tab; hazard labs say they are teaching models
- [x] Z4 Merged to `main` (2026-12-13, owner approved); tag `geo-v0.0.1` is the owner's step
- [ ] Z5 Tag `geo-v0.0.1` [owner]
