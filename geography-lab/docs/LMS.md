# Using Geography Lab with an LMS

1. **SCORM:** run `node scripts/make_scorm.mjs --curriculum eswatini` (or `caps`) and upload the zip to any SCORM 1.2 LMS, GSS LMS included. Each lab is one activity; its checkpoint score is sent as the score.
2. **Outcome ids:** each lab has a stable id (`geo.<lab>`) and topic tags; see `OUTCOMES.md`.
3. **Without an LMS:** teacher assignment and results files, a gradebook CSV, printable worksheets and xAPI export are in the Teacher tools lab.
