# Sources, and what was not checked

No teacher or second person has checked anything in this app.

## Checked against a source (read 27 December 2026)
| What | Source |
|---|---|
| Learning points | The six syllabus documents and Grade 10-12 teaching circular listed in `BUILD_PLAN.md` and `SYLLABUS_POINTS.txt`, lifted by script |
| Paper marks, times and topic weights | CAPS Physical Sciences section 4 (Grades 10, 11), DBE Grade 12 Examination Guidelines 2021 (Grade 12), EGCSE 6888 and IGCSE 0625 assessment sections. Grade 11 electricity weight is 150 − 68 − 32 = 50, read from the same table |
| c, h, e, G, μ₀, ε₀, standard g | NIST CODATA, https://physics.nist.gov/cuu/Constants. Labs use the rounded school values (h = 6.63×10⁻³⁴, c = 3×10⁸, G = 6.67×10⁻¹¹, k = 9×10⁹, g = 9.8) |
| South Africa: about 83% of electricity from coal, 2024 | https://iol.co.za/business/2026-05-21-south-africa-exports-almost-twice-as-much-electricity-as-it-imports/ (Statistics South Africa figures, seen as a search summary) and Ember's 83.5% (second-hand) |
| Eswatini: about 70% of electricity imported, 2023/24 | ESERA annual report 2023/24, https://www.esera.org.sz/media/publications/docs/Annual%20Report_2024_compressed.pdf, and EEC integrated annual report 2025, https://www.eec.co.sz/aboutus/reports/docs/EEC_IAR25.pdf (seen as a search summary) |

## Not checked one by one
- The physics facts, definitions and safety lines in lessons and questions are standard school physics written from general knowledge. They do **not** each have two recorded sources.
- Teaching values (thermal conductivities, specific heats, latent heats, densities, viscosities, expansion and refractive indices, resistances of everyday objects) are rounded typical values, not traced to a source.
- Numerical answers were re-worked by a second calculation in `tests/`. Answers in words were only compared with what the test author wrote.
- EGCSE uses g = 10 m/s². Only the weight lab offers it; other labs and questions state g = 9.8.
