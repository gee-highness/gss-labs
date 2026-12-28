# Easy and Fun Labs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** All five labs react to touch, are understood at first sight, and give every lab three missions.

**Architecture:** New shared front-end files live once in `shared/ui/` and are copied into each app, checked by `scripts/check_kit.sh`. Math, Physics and Chemistry labs are data (`in`, `run(v)`) drawn by each app's `ui/engine.js`, so 182 labs change through three files. Genome and Geography labs build their own pages and are changed in batches.

**Tech Stack:** Plain JavaScript, SVG and canvas, Playwright tests, static web builds, Tauri shells.

**Spec:** `docs/superpowers/specs/2026-12-28-easy-and-fun-labs-design.md`. **Missions:** `docs/MISSIONS.md`.

**Status:** waiting for the owner. Tasks 1 to 8 are fixed in detail. Tasks 9 to 20 fix files, names and tests; read them again after the owner has tried Task 0 and the showpiece labs, because those exist to change our minds.

## Global Constraints
- Offline; no accounts, no tracking; English only; no voices; no medical advice; public repository.
- New words go in `content/<lab>.json`. A goal is at most 15 words.
- Progress saved today (`<key>-activity`, `-checkpoints`, `-progress`, `-family-me`) is never lost or renamed. Keys: `gl`, `ml`, `pl`, `cl`, `geo`.
- Everything draggable also works by tap and by keyboard. Targets 44px, 56px for ages 5 to 9. Works at 320px, light and dark.
- `prefers-reduced-motion` and low-end mode stop all movement.
- `?scorm=1` still shows one lab and no menu. Safety lines are always visible. "Not yet checked by a teacher" stays on every unchecked lab.
- No timers, lives, coins, public rankings or lost streaks.
- Load the `gss-design` skill before each task. Update `TODO.md` in the same commit.

## Review Focus
1. Someone taps the wrong age twice in a row: Undo returns to the choice before the last tap, and the button still works (Task 5).
2. A phone that already has a saved grade and months of marks: both survive the first opening of the new version (Tasks 4, 12).
3. A person deletes a number to type a new one: the lab waits, and does not put a number back while they type (Task 2).
4. A box that allows 0 to 10 000 000: the slider is usable near the starting value, and a typed large value is still used (Task 1).
5. Storage is full or blocked (private window): the app still opens and plays; it says progress will not be kept (Task 5).

## Stage 0: try it first

### Task 0: Clickable model
**Files:** Create `docs/superpowers/mockups/easy-labs-mockup.html` (one file, no network, not linked from any app).
- [ ] Build four screens at phone width: "Who is learning?", Home, the grade sheet with Undo, and one real mission (Physics `incline`: "Tilt the ramp until the block just slips", dragging the ramp; slip angle from tan θ = μ).
- [ ] Check at 320, 390 and 1280px, light and dark, by keyboard and by touch.
- [ ] Give it to the owner. Record what was dull or confusing in section 11 of the spec and change the tasks below. **Stop here until the owner answers.**

## Stage 1: alive and unblocked

### Task 1: Shared sliders
**Files:** Create `shared/ui/touch.js`. Modify `geography-lab/ui/polish.js` (its `sliders()` moves out), the five `ui/index.html`, `scripts/check_kit.sh`. Test `scripts/test_touch.mjs`.
**Produces:** `KIT_TOUCH.range(def, min, max, step) -> { lo, hi, step } | null`; `KIT_TOUCH.attach(root)` puts a slider before each number box once.
- [ ] Write the failing test:
```js
assert.deepEqual(range(30, 0, 90, 1), { lo: 0, hi: 90, step: 1 });            // up to 1000 wide: the whole range
assert.deepEqual(range(150, 0, 10000000, 1), { lo: 0, hi: 600, step: 1 });    // wider: 0 to 4 times the start
assert.deepEqual(range(-3, -10000, 10000, 1), { lo: -12, hi: 12, step: 1 });  // negatives allowed: both sides
assert.equal(range(1, 0, 3, 1), null);                                        // fewer than 4 steps: no slider
assert.equal(range(5, undefined, undefined, 1), null);
```
- [ ] Run `node scripts/test_touch.mjs`; it fails because the file is missing. Then write it and pass.
- [ ] Typing a value beyond the slider keeps the typed value and rests the slider at its end. Add this to `scripts/test_ui.cjs` as `touch: a typed value beyond the slider is used`.
- [ ] Copy to all apps, run `check_kit.sh` for each, commit.

### Task 2: 182 labs react
**Files:** Modify `math-lab/ui/engine.js`, `physics-lab/ui/engine.js`, `chemistry-lab/ui/engine.js` (`build`). Test each app's `scripts/test_ui.cjs`.
**Consumes:** `KIT_TOUCH.attach`. **Produces:** optional lab field `press: true`, which keeps the Run button for labs whose way to play is "Run a test".
- [ ] Add the failing test `live: every lab reacts without Run`: for each lab without `press`, change one control and expect the result area to change with no click. List any lab whose first control rightly changes nothing beside the test, with its reason.
- [ ] Add `live: an empty box waits`: clear a box, wait 300ms, expect it still empty and the last result still shown; leave the box, expect the current "Empty. Using ..." message.
- [ ] Change `build`: draw once on opening; redraw at most once per frame on slider `input` and list `change`; redraw a typed box on `change`; show Run only with `press`.
- [ ] Put the result (words, then picture) **above** the controls. Expect the first control and the first line of the result inside 844px in every lab.
- [ ] Keep the `aria-live` announcement to one, 600ms after movement stops.
- [ ] Run each app's UI and answer tests; look at six labs per app at 390px, light and dark; commit per app.

### Task 3: Genome labs react
**Files:** Modify `apps/desktop/ui/labs*.js` for `hw osmosis photosynthesis transpiration respiration heart kidney reproduction foodweb pollution skeleton immunity population healthnews gel pedigree`.
- [ ] Extend the live test to these labs. `meiosis variation dihybrid breeding` and other chance labs keep their button. Sorting and quiz labs are not changed here.
- [ ] Use `KIT_TOUCH.attach` and call each lab's own calculation on `input`. Pass the test; commit.

### Task 4: A grade that survives
**Files:** Modify `shared/ui/course.js` (moved here from the five identical copies), `math-lab/ui/topics.js`, `*/ui/learn.js`. Test: `course:` tests in each `test_ui.cjs`.
**Produces:** `GSS_COURSE.get() -> { s, g } | null`; `GSS_COURSE.band() -> 'young' | 'primary' | 'high' | 'adult' | 'all'` (saved as `gss-band`; worked out from an existing grade when missing).
- [ ] Failing test: choose Maths Literacy, Grade 10 in Math Lab; expect Math to keep it, Physics to show CAPS Grade 10, and the Learn syllabus box not to be blank.
- [ ] Save Math-only choices in `gss-course-math`. The shared grade becomes: Literacy and Technical to CAPS with the same grade; Additional to Cambridge IGCSE.
- [ ] Failing test: an old saved `{"s":"caps","g":"10"}` still reads as Grade 10 with band `high`. Pass; commit.

### Task 5: The grade button
**Files:** Create `shared/ui/who.js`. Modify `shared/ui/course.js`, `kit.css`, the five `index.html`. Test: new `who:` tests in every `test_ui.cjs`.
**Consumes:** `GSS_COURSE`. **Produces:** `GSS_WHO.open()`, `GSS_WHO.label() -> string`; header button `#who`.
- [ ] Failing tests: from every menu page and from an open lab, two taps change the band; the header shows the new words; the message "Now showing Grades 4 to 7. Undo." appears; Undo restores; two wrong taps then Undo returns one step; the choice survives a reload; the same steps work in Little Explorers; with storage blocked the app opens and says "Progress cannot be saved in this window."
- [ ] Build the sheet: Ages 5 to 9; Grades 4 to 7; Grades 8 to 12, Form 1 to 5; Adult; Just let me look around. Below it, "Choose my exact grade" opens syllabus and grade. Hidden in SCORM.
- [ ] Remove the picker and "My topics" line from the top of Labs; topic progress stays in Family until Task 12. Pass; commit.

### Task 6: The choice shortens the list
**Files:** Modify `kit.js` (`catalogue`), `scripts/lab_ages.mjs`; create `docs/AGES.json` entries for all five subjects.
**Produces:** `KIT.forMe(id) -> boolean`.
- [ ] Failing test: with Grade 10 chosen, Labs lists only that grade's labs, then a button "Show all 82 labs"; search always looks in every lab; no lab is ever disabled.
- [ ] Exact grade uses the topic table; a band uses `AGES.json`; `all` shows everything. Every lab is in at least one band, tested. Pass; commit.

### Task 7: Small blockers
**Files:** Modify `shared/ui/install.js`, `kit.js`, `geography-lab/ui/polish.js`, `*/ui/engine.js`.
- [ ] Failing tests: the first screen has no install banner, and Settings offers it; "Start again" sits beside the title in all 337 labs and restores the opening values; "not yet checked" appears once per lab; safety text is visible without opening anything.
- [ ] Pass; commit.

### Task 8: The guard
**Files:** Create `scripts/check_ease.cjs`; modify `.github/workflows/ci.yml`.
**Produces:** `node scripts/check_ease.cjs <app>` prints the table in section 7 of the spec and fails if a number is worse than `docs/ease.json`.
- [ ] Record today's numbers in `docs/ease.json`. The script lets each settle for 400ms before measuring (measuring sooner gives false results).
- [ ] Run the five apps as separate CI steps at the same time. Commit. **Release stage 1.**

## Stage 2: new front

### Task 9: One copy of the front end
Move `learn.js`, `family.js`, `display.js`, `teacher.js`, `activity.js`, `explorers/engine.js` to `shared/ui/`, with differences read from `KIT_CFG` (`key`, `name`, `file`). Geography's `learn.js` differs most (191 lines) and moves last. No visible change: every existing test passes unaltered.

### Task 10: Four places
Modify `kit.js` `nav`, five `index.html`. Tests: the menu reads exactly Home, Labs, Practise, Me in all apps; every old page (Gene lab, Inheritance, Evolution, Cancer, Medicine, Data, About) opens from Labs or Me; `?lab=<id>` opens a lab in all five apps (today only Geography does); Back works.

### Task 11: First question and Home
Create `shared/ui/home.js`: `KIT_HOME.pick(band, done, date) -> { main, next: [3], puzzle }`, plain and testable without a browser. Same day and choice give the same result. Tests: first opening shows one question; one tap reaches Home; Home is at most two phone screens; "Not you? Change" shows for the first three openings; someone with saved progress skips the question.

### Task 12: Me, and sharing a phone
Me holds progress, parent view, people, display and install. Create `shared/ui/people.js`: `PEOPLE.list()`, `PEOPLE.add(name, pic)`, `PEOPLE.use(id)`. `use` stores all keys starting `gl- ml- pl- cl- geo- gss-` under `who:<id>` and loads the other person's, so no other file changes. Tests: two people keep separate marks and grades; the first person is given today's saved progress; a failed save changes nothing; parent PIN stays with the device.

### Task 13: Labs and Practise pages
Topics as closed picture rows, at most eight. Practise opens on the next lesson. Tests: Practise is at most three screens before a topic is opened; every lesson and exam is still reachable.

## Stage 3: ten showpiece labs

### Task 14: Missions
Create `shared/ui/mission.js`: `MISSION.add(id, { goal, start, reached: state -> boolean, ask, answer: state -> string })`; saves `<key>-missions` as `{ [lab]: [did, predicted, explained] }`. Checkpoints already answered count as the third mark. Create `scripts/check_missions.cjs`: for each mission, a recorded solution reaches the goal, and the starting state does not. A guess that is wrong still completes "Predict it", because guessing is the point.

### Task 15: Eight ways to play
One file each in `shared/ui/ways/`: `turn build sort touch move run case next`, each `WAY.<name>(box, options) -> { state(), set(state), on(fn) }`, and each with a test that finishes a mission by touch, by tap and by keyboard.

### Task 16: The ten labs
Genome `dna` `selection`; Math `lines` `equations`; Physics `circuits` `projectile`; Chemistry `metalsort` `iontests`; Geography `rivers` `southafrica`. One commit each, with missions from `docs/MISSIONS.md` and the science checked as in the `gss-design` skill. **Stop: the owner and five learners try them against section 8 of the spec.**

## Stage 4: the game

### Task 17: Marks, scenes and cards
Three marks on each lab card; one growing scene per topic, drawn in SVG; fact cards only from `docs/CHECKS.tsv` items marked `confirmed`. "Days in a row" becomes "days this week". Tests: opening a lab earns nothing; every reward comes from a mission; Quiet rewards switches them off.

### Task 18: Puzzle, two players, make your own
Puzzle chosen by date. A challenge code holds the lab, its settings and a check letter, at most 12 characters: `CODE.make(lab, state) -> string`, `CODE.read(string) -> { lab, state } | null`. A mistyped code gives a kind message. No free text in codes, so nothing unkind can be passed on.

## Stage 5: the other 321 lessons

### Task 19: One subject at a time
Order: Chemistry, Math, Physics, Genome, Geography. For each:
- [ ] The owner marks up that subject's part of `docs/MISSIONS.md`.
- [ ] Batches of eight to ten labs sharing a way to play. Draw a picture where there is none (96 lessons).
- [ ] `check_missions`, `check_ease`, answers, accessibility, and screenshots for each batch; then release the subject.

## Stage 6: youngest and adults

### Task 20: Everyone has a full Home
Ages 5 to 9: at least six picture topics in each subject (now 13 in Genome, one in Geography), stickers for finished sets. Adults: everyday missions first. Parent: one sentence and one question to ask. Teacher: projector in one tap, link to a lab and mission. Update the website's pictures and words, and the LMS packages.

## Coverage of the spec
| Spec | Tasks |
|---|---|
| 1 Trap and faults | 4, 5, 6, 7 |
| 3 Layout | 5, 6, 9 to 13 |
| 4 Lab layout, ways to play | 1, 2, 3, 7, 15, 16, 19 |
| 5 Game, each person | 12, 14, 17, 18, 20 |
| 7 Checks | 8, 14 |
| 8 People | 0, 11, 16 |
