# Are the labs complete enough?

December 2026. The same file is in Genome Lab and Geography Lab: change both.

## Verdict

**No, not yet.** Every biology topic has a lab, but more than a third of the official learning points are still missing. Geography covers about a third to a half, and its human and economic side is the thinnest. Neither app should be a learner's only source.

## How this is judged

`docs/SYLLABUS_POINTS.txt` lists the official learning points of every topic. `node scripts/check_syllabus.mjs` looks for each one in the text of the labs, lessons and questions, and sets the rating learners see:

- **Good:** at least nine in ten points are in the app.
- **Partly:** fewer than that.
- **Not yet:** no lab.

A point found is mentioned, not proved to be taught well. A point not found is missing. No teacher has checked the ratings. Until December 2026 topics were rated by heading, which was too kind: biology was wrongly shown as complete.

## Where we are

Run `node scripts/check_syllabus.mjs` for today's figures. On 26 December 2026:

| Syllabus | Biology: good, partly, not yet | Points | Geography: good, partly, not yet | Points |
|---|---|---|---|---|
| Cambridge IGCSE (0610; 0460 from 2027) | 6, 15, 0 | 68% | 0, 10, 1 | 33% |
| EGCSE (6884; 6890) | 5, 14, 0 | 66% | 1, 18, 5 | 42% |
| CAPS and IEB Grade 10 | 1, 10, 0 | 58% | 0, 11, 6 | 32% |
| CAPS and IEB Grade 11 | 0, 10, 0 | 55% | 0, 11, 7 | 27% |
| CAPS and IEB Grade 12 | 2, 10, 0 | 59% | 0, 8, 11 | 24% |
| CAPS Grades 4 to 9 | 9, 15, 0 | 76% | 0, 16, 8 | 49% |

| | Genome Lab | Geography Lab |
|---|---|---|
| Labs | 76 | 36 |
| Labs in the build plan | 30, mostly deepening | 40, new and deepening |
| Missing points to add (counted once for each syllabus) | 541 | 716 |

What is missing, topic by topic: `node scripts/check_syllabus.mjs --missing`. Which lab will teach it: `docs/PLAN_POINTS.md`. How to build it: `docs/BUILD_PLAN.md`.

## Does it work for every user?

| User | Today | Main gap |
|---|---|---|
| Learner, Gr 4 to 6 | Biology fair, geography poor | Geography has no activities written for them |
| Learner, Gr 7 to 12, Form 4 and 5 | Mixed | Missing learning points; too few exam questions, above all in geography |
| First-year student | Fair for genetics, poor for geography | Only a starting point |
| Parent | Good | Sees progress by topic, now with honest ratings |
| Teacher | Good tools | No full test per topic |
| Learner with a disability | Good on automatic checks | Not tried with a real screen reader; drawings have only short descriptions |
| Learner who is not strong in English | Fair | English only, by decision. A picture glossary in simple English would help |

## Limits

- The CAPS documents are the 2011 to 2012 versions; later teaching plans changed some topics and weights. The Eswatini documents are for 2024 to 2026.
- The Eswatini primary and Junior Certificate syllabuses were not found, so Form 1 to 3 is not judged.
- The IEB says its Life Sciences exams are based on CAPS. Its subject guidelines sit behind a sign-in, so differences are not checked.

## Decisions taken

1. The rest of biology goes inside Genome Lab.
2. Biology first, then geography, then GSS LMS.
3. English only for now. A biology and a geography teacher should check each stage before it is called complete.

## Sources

- [CAPS documents, Department of Basic Education](https://www.education.gov.za/Curriculum/CurriculumAssessmentPolicyStatements(CAPS).aspx): Geography and Life Sciences Gr 10 to 12, Natural Sciences and Social Sciences Gr 4 to 9
- [CAPS Geography Grade 12 exam guidelines 2021](https://www.education.gov.za/Portals/0/CD/2021%20Exam%20Guidelines/Geography%20GR%2012%20Exam%20Guidelines%202021%20Eng.pdf)
- [EGCSE Geography 6890, 2024 to 2026](https://www.khanyisa.online/educare/syllabus/form5/EGCSE%206890%20Syllabus%20Geography%202024-2026-1657607489.pdf) and [EGCSE Biology 6884, 2024 to 2026](https://www.khanyisa.online/educare/syllabus/form5/EGCSE%206884%20Syllabus%20-%20Biology%20%202024-2026-1657607367.pdf), copies on a schools site
- [Cambridge IGCSE Biology 0610, 2026 to 2028](https://www.cambridgeinternational.org/Images/697203-2026-2028-syllabus.pdf)
- [Cambridge IGCSE Geography 0460, 2027 to 2029](https://www.cambridgeinternational.org/Images/718150-2027-2029-syllabus.pdf)
