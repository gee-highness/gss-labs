# Physics Lab

- Build: `bash physics-lab/scripts/build_web.sh` (writes `site/physics/app`).
- Check: `node physics-lab/scripts/test_sim.mjs`, `check_syllabus.mjs --done`, `check_plan.mjs --done`, `test_answers.mjs`; after building, `test_ui.cjs [name]` and `check_reading.cjs`.
- One lab, one file: `ui/labs/NN-id.js` with `tests/id.mjs`. A new question needs its own check there.
- After changing points or questions: `check_syllabus.mjs --write` (writes `ui/topics.js`).
- `kit.js`, `kit.css`, `fonts/`, `course.js`, `report.js` are copies: `scripts/check_kit.sh physics-lab/ui`.
- Gates and past mistakes: `docs/BUILD_PLAN.md`.
- Sources: `docs/CHECKS.tsv` has a record for every lesson, safety line and question. `node scripts/check_sources.mjs physics-lab [--add|--online]`. Mark `confirmed` only for pages you opened.
- Age bands: `docs/AGES.json`, made by `node scripts/lab_ages.mjs physics-lab --write`.
- One source pair covers one item. Never mark items confirmed in bulk from a topic keyword.
