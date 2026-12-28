# Chemistry Lab

- Build: `bash chemistry-lab/scripts/build_web.sh` (writes `site/chemistry/app`).
- Check: `node chemistry-lab/scripts/test_chem.mjs`, `check_syllabus.mjs --done`, `check_plan.mjs --done`, `test_answers.mjs`; after building, `test_ui.cjs [name]` and `check_reading.cjs`.
- One lab, one file: `ui/labs/NN-id.js` with `tests/id.mjs`. A new question needs its own check there.
- After changing points or questions: `check_syllabus.mjs --write` (writes `ui/topics.js`).
- `ui/data.js` is made by `scripts/make_data.py`; never edit it by hand.
- `kit.js`, `kit.css`, `fonts/`, `course.js`, `report.js` are copies: `scripts/check_kit.sh chemistry-lab/ui`.
- No lab gives a way to make anything dangerous. Every chemical shown has a hazard line.
- Gates and past mistakes: `docs/BUILD_PLAN.md`.
- Sources: `docs/CHECKS.tsv` has a record for every lesson, safety line and question. `node scripts/check_sources.mjs chemistry-lab [--add|--online]`. Mark `confirmed` only for pages you opened.
- Age bands: `docs/AGES.json`, made by `node scripts/lab_ages.mjs chemistry-lab --write`.
- One source pair covers one item. Never mark items confirmed in bulk from a topic keyword.
