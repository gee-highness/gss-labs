# Genome Lab and the GSS Labs site

**Before any change people can see or use, load the `gss-design` skill** (`.claude/skills/gss-design/SKILL.md`). It covers the design rules, the shared kit, tests and reference repositories.

**Keep the to-do list current:** `TODO.md`. Update it in the same commit as the work.

- Web build: `SKIP_WASM=1 bash scripts/build_web.sh` (writes `site/app`; leave out `SKIP_WASM=1` if `site/genome.wasm` is missing)
- Test: `node scripts/test_ui.cjs [name]`, `node scripts/test_family.mjs`, `node scripts/test_protein.mjs`, `node scripts/test_data.mjs`, `node scripts/test_cell_model.mjs`, `node --experimental-vm-modules scripts/check_js.mjs`, `node scripts/check_syllabus.mjs`, `node scripts/check_plan.mjs`, `node scripts/check_reading.cjs`, `cargo test`
- Words live in `content/<lab>.json` (`WORDS['math.12']` in code). After adding content with words in the code, run `node scripts/move_words.mjs && node scripts/words.mjs all` (needs `npm i --no-save acorn acorn-walk`).
- Content: follow the gates in `docs/BUILD_PLAN.md`; ratings come only from `check_syllabus.mjs`.
- Rust core in `crates/`, app in `apps/desktop/`, website in `site/`. `main` publishes to GitHub Pages.
- This repository is public. No private GSS LMS details here.
- Every lab has content for all ages, Grade R to adult. A parent reads to young children; no voices.
- Works offline. English only for now. No accounts, no tracking, no medical advice.
- Geography Lab is in `geography-lab/` (moved here on 27 December 2026). Build from inside that folder; its to-do list is `geography-lab/TODO.md`.
- Math Lab is in `math-lab/` (see `math-lab/CLAUDE.md`). Physics Lab is in `physics-lab/`; Chemistry Lab is in `chemistry-lab/` (see `chemistry-lab/CLAUDE.md`).

- Sources: `docs/CHECKS.tsv` records every item; `node scripts/check_sources.mjs . [--add|--online]`. Mark `confirmed` only for pages you opened. `recalculated` (a sum a test re-works) and `advice` (a house rule) are set by `node scripts/sort_checks.mjs <lab>`. `activity` marks an explorers screen with no claim to source; set it by hand, one screen at a time, never for a safety line. Teacher tick sheets: `node scripts/teacher_sheet.mjs` (writes `docs/teacher/`).
