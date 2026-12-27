# Sources, and what was not checked

No teacher or second person has checked anything in this app.

## Official documents (read 27 December 2026)

| What | Source |
|---|---|
| CAPS Natural Sciences and Technology 4-6, Natural Sciences 7-9, Physical Sciences 10-12, Technical Sciences 10-12 | education.gov.za, CAPS Intermediate, Senior and FET pages |
| Annual Teaching Plans 2023/24 (FET) and 2026 (Grades 4-9) | education.gov.za, "2023 ATPs" pages |
| Circular S19 of 2026 (keeps the 2023/24 plans for 2027; moves the Grade 11 pH calculation to Term 3) | education.gov.za, National Circulars |
| EGCSE Physical Science 6888, 2027-2029 | https://www.examscouncil.org.sz/upload-centre/syllabus/EGCSE%20Physical%20Science%202027-2029%20Syllabus.pdf |
| Cambridge IGCSE Chemistry 0620, 2026-2028 | https://www.cambridgeinternational.org/Images/697205-2026-2028-syllabus.pdf |

Not got: IEB Subject Assessment Guidelines (IEB sign-in). Amendments after these files were not looked for beyond the circulars named.
The 2023/24 teaching plans do not list the hydrosphere (Grade 10), lithosphere (Grade 11) or fertiliser (Grade 12) topics; this app keeps them.

## Data

| What | Source 1 | Source 2 |
|---|---|---|
| Atomic masses | IUPAC/CIAAW abridged standard atomic weights, https://ciaaw.org/abridged-atomic-weights.htm | school values (H 1, C 12, …) are those rounded |
| Pauling electronegativity | https://en.wikipedia.org/wiki/Electronegativities_of_the_elements_(data_page) (CRC Handbook values) | see below |
| Avogadro, Faraday and gas constants | NIST CODATA, https://physics.nist.gov/cuu/Constants | exact SI definitions (BIPM) |
| Ionisation energy, atomic radius, state, melting and boiling points of elements | PubChem element pages (`scripts/fetch_elements.py`) | not compared with a second source |
| Boiling and melting points of compounds | NIST Chemistry WebBook, https://webbook.nist.gov (`scripts/fetch_nist.py`) | not compared with a second source |
| Hazard pictograms | PubChem GHS classification (`scripts/fetch_ghs.py`), the first report on each page | UN GHS, https://unece.org/ghs, for what each pictogram means. all compared with the Regulation 1272/2008, ECHA and Wikipedia entries (27 December 2026); copper sulfate gained GHS05, from Regulation (EU) 2021/849, https://publications.europa.eu/resource/celex/32021R0849 |
| Ion, gas and flame tests | Cambridge 0620 syllabus 2026-2028, "Notes for use in qualitative analysis" | EGCSE 6888 C9.4 and C9.5 names the tests; results were not all printed there |
| Standard electrode potentials (rounded to 2 decimals) | https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page) | school data-sheet values from memory; the DBE data sheet was not fetched |
| Carbon dioxide, 425.6 ppm global mean for 2025 | NOAA GML, https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_gl.csv | not compared |
| Less than 1% of hydrogen in 2024 was low-emissions | IEA Global Hydrogen Review 2025, https://www.iea.org/reports/global-hydrogen-review-2025/executive-summary (seen as a search summary) | 2024 edition, same direction for 2023 |
| Household water treatment (settle, filter, boil, chlorinate) | WHO household water treatment pages | CDC, https://www.cdc.gov/global-water-sanitation-hygiene/about/about-household-water-treatment.html (both seen as search summaries) |
| Practice paper marks, times and topic weights | CAPS Physical Sciences section 4 (Paper 2), EGCSE 6888 and IGCSE 0620 assessment sections | not compared |

## Record per item

`CHECKS.tsv` lists every lesson, safety line and question as `confirmed` (two pages with quoted words, one primary) or `unconfirmed`. So far only some safety lines are confirmed. A confirmed safety line means the hazard in it is backed; advice such as "only a teacher does this" is a house rule, not a sourced fact.

## Not checked one by one

The facts, definitions, reaction conditions and safety lines in lessons, labs and questions are standard school chemistry written from general knowledge. They do **not** each have two recorded sources.
Bond energies, pH of kitchen liquids, solubility rules, melting points in the structures lab, reaction conditions of industrial processes and the salt solubility curve are rounded textbook values or teaching shapes, not traced to a source.
Calculated answers were re-worked by a second calculation in `tests/`. Answers in words were only compared with what the test author wrote.
The syllabus points were lifted by script: some are fragments, and each point's topic and skill were assigned by keyword, then spot-checked only. A topic rated good means each skill has a question, not that every point has one.
Not tried: real phones, a screen reader, any installer on a real device.
