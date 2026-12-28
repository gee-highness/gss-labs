# Changelog

## Unreleased
- Four picture topics for ages 5 to 9: directions, homes, water and day jobs. Not checked by a teacher.
- All 71 planned lessons have something to do before reading. Not checked by a teacher.
- Updates and sharing from inside the installed app (see the changelog at the top of the repository).
- 114 exam questions with climate graphs, age charts, hydrographs, contour and weather maps, land-use models and landform sketches.
- All 70 lessons are fuller, with a named example, a common mistake and a written-answer question.
- Labs now teach the syllabus words that were only tested before, under Key words and in their lessons.
- Topic ratings no longer count words that only appear in questions.
- Corrected how magma forms where an ocean plate sinks, and where rivers meander.
- Mbabane and Manzini now use their own weather station figures (WMO, 1961-1990). Before, both showed the same model figures. Each climate graph names its source and years.

## geo-v0.0.2 (2026-12-27)
- Every study lab now has two study parts with labelled drawings, a lesson and at least three exam questions of its own.
- A new check on every push fails if any lab is missing something, is hard to read or tap, needs the network or fetches from outside.
- Easier to use: long introductions fold on phones, sliders beside numbers, "Reset this lab", a first-visit guide. Fixed: the risk scenario picker did nothing; clashing field ids in the GIS and fieldwork labs.
- Eswatini EGCSE now follows the 6890 2027 to 2029 syllabus: coasts, mining and sustainable development added.
- 35 new or deepened study labs: every official learning point of CAPS Grades 4 to 12, IEB, EGCSE 6890 and Cambridge IGCSE 0460 is now in the app. No teacher has checked it.
- Exam-style questions for every topic, chosen by topic, and practice papers for each exam grade.
- SCORM packages and outcome ids now cover all labs.
- Map skills deeper: three norths and magnetic bearings, six-figure references, sheet numbers, four kinds of scale, irregular area, with exam-style questions. Every figure in an exam answer is checked by `scripts/test_answers.mjs`.
- Topic ratings now follow the official learning points, one by one (`scripts/check_syllabus.mjs`), instead of topic headings. Many topics drop from “In this app” to “Partly”. Resource provision (IGCSE topic 10) was missing from the list and is added. Every missing point is planned (`docs/BUILD_PLAN.md`).
- Easier reading: long sentences are split and hard words replaced or explained, matched to the youngest grade that uses each lab. A check now guards this.
- Cambridge IGCSE Geography 0460 (from 2027) is its own syllabus choice, with what is partly or not yet covered.
- “Report a mistake” on every learning page writes an email to the makers.
- Choose your syllabus and grade (CAPS, IEB or EGCSE): see your topics, which the app covers, and progress by topic in Family.
- New design for both labs (`docs/DESIGN.md`): searchable lab catalogue, progress strip, bottom navigation on phones, readable self-hosted fonts, light and dark themes.
- Charts: round axis numbers, legends clear of the data, labels that fit on a phone, bars below zero.
- Number fields correct empty or out-of-range values and say so, instead of showing NaN or an engine error.
- A lab counts as tried as soon as the learner uses it.
- New landing page that opens with a working piece of the lab.
- `scripts/test_ui.cjs`: drives the whole app like a learner, parent and teacher, with an accessibility scan of every lab. Runs in CI.
- Fixed: the Coriolis arrow in the southern hemisphere pointed the wrong way in the wind lab.
- Fixed: countries losing people were drawn off the bottom of the migration chart.

## geo-v0.0.1
- 36 labs: map skills (scale, grid references, contours, GIS, imagery), climate (graphs, greenhouse, wind, rain shadow, cyclones, warming, biomes), landscapes (earthquakes, tectonics, rivers, slopes, coasts, soil), people (population, development, migration, settlement, energy, food, risk), Eswatini and southern Africa, own place, fieldwork, graph skills, three challenge games, teacher tools, content packs.
- Learn tab: 14 lessons with quizzes, 8 exam-practice questions with self-marking.
- Family mode (learner and parent views), activity tracking, checkpoint in every lab.
- Curriculum switch: Eswatini EGCSE/IGCSE or South Africa CAPS (topic level).
- SCORM 1.2 package builder, outcome ids, xAPI export, assignment and results files.
- Real open data bundled at build time: Natural Earth, NASA POWER, World Bank, USGS.
