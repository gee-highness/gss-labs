# Data manifest
| Dataset | Used for | Version / fetched | Licence | Credit | File |
|---|---|---|---|---|---|
| Natural Earth 110m admin-0 countries | World map, country lookup | fetched 2026-12-13 | Public domain | "Natural Earth" | `ui/world.json` |
| WMO station climate, 1961-1990 (Eswatini Meteorological Service) | Mbabane and Manzini only, instead of the NASA grid | read 2026-12-27 | WMO World Weather Information Service; credit WMO and the national service | "World Meteorological Organization" | `data/stations.json` |
| Figures in exam questions | Learn tab | climate and World Bank figures from the bundled files; maps, hydrographs and sketches are made up | as the data | `ui/exam-figs.js`, `ui/exam-figs-data.js` |
| Lesson text and written-answer items | Learn tab | written from general school geography, not checked by a teacher | none | `ui/lessons-deep.js` |
| Key words for syllabus points | labs and lessons | written from general school geography, not checked by a teacher; points from `docs/SYLLABUS_POINTS.txt` | none | `ui/points.js` |
| NASA POWER monthly climatology (MERRA-2, 2001-2025) | Climate graphs for 62 places | fetched 2026-12-13 | NASA open data | "NASA POWER" | `ui/climate.json` |
| World Bank World Development Indicators | Population and development labs | fetched 2026-12-13 | CC BY 4.0 | "World Bank, WDI" | `ui/worldbank.json` (10 yearly indicators, plus the newest value of energy, electricity access, renewable share, CO2, farmland, undernourishment, agriculture share of GDP and jobs, net migration, internet use, and capital cities) |
| USGS earthquake catalogue, M6.0+ 2000-2025 | Earthquakes lab | fetched 2026-12-13 | Public domain (US government) | "USGS" | `ui/quakes.json` |
Other text: lessons, quizzes, mark schemes, region notes and case-study ideas are written for this app by its authors; facts are general knowledge and should be checked against your textbook and atlas. Eswatini region heights are approximate.

Rules: open data only; no data about real people; credit shown where data appears; model parameters are labelled as teaching values. Refresh with `scripts/fetch_data.py` (records date).

## Figures written into labs (added 27 December 2026)
| Figure | Where | Source | Checked |
|---|---|---|---|
| Province populations, Census 2022 | `pyramids` | Statistics South Africa counts via gov.za release figures and Wikipedia's census pages | 2026-12-27 |
| Province areas | `pyramids` | gov.za, South Africa's provinces (official) | 2026-12-27 |
| Paper totals and times | practice papers | Read in Cambridge 0460 2027-2029 and ECESWA 6890 2027-2029 syllabus PDFs. CAPS: 2021 guideline, search summaries only | 2026-12-27 |

## Accuracy audit, 27 December 2026
- Syllabuses: EGCSE moved from 6890 2024-2026 to 2027-2029 (read in full). Cambridge 0460 2027-2029 (version 2) is current. CAPS Grades 4 to 12 (2011) with the 2021 Grade 12 guideline: carried forward to 2025; nothing found either way for 2026.
- Checked against Wikipedia, government or agency pages, mostly through search summaries: 2010 earthquakes, world population milestones, salt water share, China's policy, smallpox, Antarctic, Montreal, Kyoto, Paris, SEZ Act, Vuvulane 1962, longest rivers, highest mountains, largest countries, African features, Vaal and KwaZulu-Natal cases, Cyclone Idai, Koeberg, restitution date, ocean currents, cyclone sea temperature, Eswatini HIV rate, free basic water, irrigation share, minibus taxis, Siphofaneni.
- Bundled data downloaded again from the publishers and compared: Natural Earth identical; NASA POWER identical for all 62 places; USGS identical (3 873 quakes); World Bank 61 of 16 606 values revised since 13 December (not updated here; the CO2 and refugee series no longer download).
- Also checked: mine regions, Port of Durban, Ezulwini and Mlilwane, Mahlanya market's existence, ISA, solar constant, HDI limits, Manning, cloud base, model dates, IPCC coal factor (from a reproduced table), Bolton, Sprung coefficient, nearest neighbour range, Butler stages. No Geography change for 2026 is listed on the DBE pages.
- Could not check: textbook definitions one by one; the Cooper declination formula against its 1969 paper (general knowledge only); Eswatini region heights (labelled approximate); what a current Mahlanya market looks like; whether DBE issued a new Geography guideline not listed on those pages.
