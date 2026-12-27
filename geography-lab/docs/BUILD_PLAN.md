# Build plan: Geography Lab

How to build what is left so that it is right the first time. `COVERAGE_PLAN.md` says what each user needs; this file says how to build it. `PLAN_POINTS.md` lists, lab by lab, every official learning point still missing.

Two scripts keep this honest and run on every push:
- `node scripts/check_syllabus.mjs` compares the official learning points (`SYLLABUS_POINTS.txt`) with the words in the app and sets the ratings.
- `node scripts/check_plan.mjs` fails if any missing point has no lab, or two labs, or if a worked case is wrong.

## 1. Where we were before the 40 labs

All 40 labs below were built on 27 December 2026; `check_syllabus.mjs` now finds every point. The table is the starting position.

Good means at least nine in ten official points are in the app.

| | Topics: good, partly, not yet | Learning points in the app |
|---|---|---|
| Cambridge IGCSE 0460 (from 2027) | 0, 10, 1 | 63 of 193 (33%) |
| EGCSE 6890 | 1, 18, 5 | 99 of 237 (42%) |
| CAPS and IEB Grade 10 | 0, 11, 6 | 43 of 134 (32%) |
| CAPS and IEB Grade 11 | 0, 11, 7 | 35 of 128 (27%) |
| CAPS and IEB Grade 12 | 0, 8, 11 | 48 of 202 (24%) |
| CAPS Grades 4 to 9 | 0, 16, 8 | 107 of 217 (49%) |

These replace the earlier ratings, which went by topic headings and were too kind. A point found in the app is mentioned, not proved to be taught well: only a subject teacher can confirm that. A point not found is missing.

## 2. Gates: every lab passes all of them, in this order

A lab is not done until every gate is ticked in its commit message.

1. **Points.** Run `node scripts/check_plan.mjs --lab <id>`. That list, taken from the official syllabus, is what the lab must teach. Open the syllabus itself for the exact depth. Do not work from the topic name or from memory.
2. **Sources.** Every number, date, name and definition has a source written down before it goes on screen. Two sources if it is disputed or changes over time. Changing figures show their year.
3. **Model.** Write the formula, its units, its source and its limits. Put it in a function with no screen code, so a test can call it.
4. **Worked case.** The cases are in `scripts/plan_cases.mjs`. The lab's own function must give the same answers. Then test the lowest, highest and blank values, and results that must be impossible (over 100%, below zero).
5. **Both ways round.** Check both hemispheres, both seasons, both sides of the body, both signs. Southern Africa is the default view.
6. **Build** with the kit and the `gss-design` skill. One main button. The drawing must agree with the numbers. A new lab goes in only when an existing one cannot hold the idea.
7. **Teach.** Two checkpoint questions, one lesson, three or more exam-style questions with marking guides, tagged with grade and topic. Right answers spread over A to D. No answer given away by the text beside it.
8. **Cold read.** Reread every sentence as a strict examiner: is it always true? Is a cause mixed up with a link? Would a marking guide accept it? Remove "always", "never" and "only" unless they are exact. A point is taught when a learner could answer a question on it, not when the word appears. Then run `node scripts/check_reading.cjs --all`: it fails any text too hard for the youngest grade that uses it.
9. **Test.** Every test script, real screenshots on phone and desktop, light and dark, and the accessibility scan.
10. **Record.** Run `check_syllabus.mjs --write` (it sets the ratings) and `check_plan.mjs --write`. Update `CHANGELOG.md`, `DATA_MANIFEST.md` and `TODO.md` in the same commit.

`node scripts/check_labs.cjs` enforces on every lab: a drawing; two or more study parts, each a labelled drawing with no overlapping or cut-off labels; two checkpoint questions; a lesson; three or more exam questions; a source or model note; syllabus links and a topic; named controls and labelled drawings; no errors, no broken text, no sideways scroll at 320px. In light and dark, with the network off: drawing text at 4.5:1 or better, controls at least 44px and reachable by keyboard, no request leaves the app, and each lab opens within 1.5 s. It runs on every push.

## 3. Mistakes already made, and the rule that stops each

| What went wrong | Rule |
|---|---|
| Labs were called built with no drawing, no study parts, no lesson or no exam questions | `check_labs.cjs` fails the push |
| A lab's choice box did nothing and two labs shared a field id | `test_ui.cjs` changes every control and checks ids |
| Topics were rated good by their heading. Biology was called finished while more than a third of its learning points were missing | Ratings come only from `check_syllabus.mjs`: nine in ten official points must be in the app |
| A search for "trophic" matched "eutrophication" | The checker matches from the start of a word. Look at a hit before trusting it |
| A gene was looked up by name and an old nickname matched another gene | Look records up by official id, then check that the name matches. For countries use the ISO code |
| A percentage was worked out against the wrong total | Write "share of what?" beside every percentage |
| Only the first piece of a split record was kept | Compare a total with the source after every import |
| Empty and cut-short text reached the app | Imports fail on empty names and on text cut mid-word |
| A size was wrong by a factor of 100 | Work out every comparison; never write one by feel |
| A whole syllabus topic was left out of the topic table | Compare the table with the contents page of the syllabus |
| Test colours for sugar were described wrongly | Check practical results against the exam board's own wording |
| Most right answers were "A" | Tests check the spread |
| A syllabus change was given to the wrong subject | Quote the syllabus code (0460, 0610, 6884, 6890) with every claim |

## 4. The labs

Each entry: which topics it serves, what the learner does, the model, the worked case, the traps. **Confirm** means the fact must be read in the named source while building, because it changes or because textbooks differ. IG = Cambridge IGCSE 0460, EG = Eswatini EGCSE 6890, C4 to C12 = CAPS and IEB grade. Square brackets mean only those points of the topic; the rest belong to another lab.

### Wave 1: map skills and data (every paper of every syllabus asks these)

These deepen labs that exist. They come first because one gain here counts in every grade.

**`gridref` Grid references, bearings and scale (with `scale`)**
- Serves: EG Distance and area; EG Location; EG Direction; IG Geographical skills and investigation [16-point compass]; C7 Local maps; C8 Maps and globes [degrees and minutes / atlas index / ratio scale]; C10 Map skills, GIS, fieldwork [degrees, minutes / ratio scale / line scale / sheet numbering / magnetic]; C11 Map skills [magnetic bearing / area]; C12 Map skills and GIS [true bearing / magnetic].
- Does: adds four- and six-figure references, degrees with minutes and seconds, the 16-point compass, true, grid and magnetic north, this year's declination, word, line and ratio scales, and irregular area by counting squares.
- Model: magnetic bearing = true bearing + westerly declination; declination now = printed value + years × yearly change.
- Case: true bearing 60° with 18° west gives 78° magnetic. 4 cm at 1:50,000 is 2 km; 4 cm² is 1 km².
- Traps: 1:10,000 is a larger scale than 1:50,000. Declination in southern Africa is west, so it is added. EGCSE counts bearings from grid north, CAPS from true north: say which. References give eastings first, latitude first for degrees.

**`contours` Contours, relief and sections**
- Serves: EG Relief; C9 Topographic and orthophoto maps; C11 Map skills [vertical exaggeration]; C12 Map skills and GIS [vertical exaggeration].
- Does: adds spur and valley, trig stations, spot heights, bench marks, layer colours and hachures; works out vertical exaggeration.
- Model: vertical exaggeration = vertical scale ÷ horizontal scale, as fractions.
- Case: 1 cm for 100 m (1:10,000) on a 1:50,000 map exaggerates 5 times.
- Traps: contour Vs point uphill in a valley and downhill on a spur. Gradient uses the same unit for both lengths.

**`mapread` Reading maps and photographs (new, uses `imagery`)**
- Serves: EG Features of a map; EG Physical and human features on maps and photographs; C10 Map skills, GIS, fieldwork [oblique and vertical / orthophoto]; C11 Map skills [orthophoto / tone]; C12 Map skills and GIS [orthophoto]; C8 Settlement [oblique and vertical].
- Does: matches an original drawn map with oblique, vertical and orthophoto views; reads tone, texture and shadow; links relief to roads and settlement; draws an annotated sketch.
- Case: the same dam on a 1:50,000 map and a 1:10,000 orthophoto is five times longer on the orthophoto.
- Traps: an orthophoto is a corrected vertical photo with contours, not a plain photo. Confirm symbols against the official key; do not copy protected map sheets.

**`gis` GIS and remote sensing**
- Serves: C10 Map skills, GIS, fieldwork [remote sensing / spatial objects]; C11 Map skills; C12 Map skills and GIS.
- Does: shows one place as raster and vector; changes pixel size; adds attribute data; buffers a river; runs a query; explains integration, standardisation, sharing and security; does a paper GIS with layers.
- Case: a 100 m buffer on a straight 1 km river covers 0.2 km² plus the two rounded ends.
- Traps: spatial resolution is pixel size, spectral resolution is the number of bands. Raster is not the same as a photograph.

**`graphs` Choosing and drawing graphs and maps**
- Serves: EG Presenting data; EG Interpreting data; IG Geographical skills and investigation.
- Does: draws every graph and map type the syllabuses name from one small table, and shows which type suits which data.
- Case: 25% of a pie is 90°. Histogram bars touch, bar graph bars do not.
- Traps: a choropleth needs rates, not totals. A line graph needs a continuous scale such as time. A description needs a trend, figures and an exception.

**`fieldwork` Fieldwork and research**
- Serves: EG Research methods; IG Geographical skills and investigation [random, systematic].
- Does: takes a question to a conclusion: aim, hypothesis, primary and secondary data, random, systematic and stratified samples, interview and questionnaire, limitations, recommendations.
- Case: a stratified sample of 50 from 600 and 400 people takes 30 and 20.
- Traps: a hypothesis is accepted or rejected by the data; it is not "proved". Limits are faults of the method, not of the learner.

**`globe` The turning Earth: time, seasons and projections (new, uses `coords`)**
- Serves: C8 Maps and globes; C11 Energy balance; C10 Map skills, GIS, fieldwork.
- Does: turns and tilts the Earth; reads day length, equinox and solstice; crosses the date line; compares map projections that keep area with those that keep direction.
- Model: time = Greenwich time + longitude ÷ 15; day length = 2 ÷ 15 × arccos(−tan latitude × tan sun's declination).
- Case: noon at Greenwich is 14:00 in South Africa and Eswatini. At 26° S the December solstice day is 13.6 hours and an equinox day 12.0 (without the bending of light).
- Traps: seasons come from the tilt, not from distance. Crossing the date line going west skips a day ahead. No flat map keeps area, shape, distance and direction all at once.

### Wave 2: finish EGCSE 6890

**`weatherstation` Weather station and clouds (new)**
- Serves: EG Weather and climate (no weather station or clouds); C10 Moisture, clouds and rain; C5 Weather, climate and vegetation [recording weather / wind direction].
- Does: reads each instrument, including Six's thermometer, thermograph, barograph and sunshine recorder; works out humidity and cloud base; sorts clouds; measures cloud in oktas.
- Model: saturation vapour pressure 6.112 e^(17.67T/(T+243.5)) hPa (Bolton 1980); from the wet bulb e = es(Tw) − 0.000662 P (T − Tw) (WMO, ventilated); cloud base about 125 m for each °C between temperature and dew point.
- Case: 25 °C and dew point 15 °C gives humidity 54% and cloud base 1,250 m. Dry 25, wet 20, 1013 hPa gives 63%.
- Traps: the wet bulb is never warmer than the dry bulb. Wind is named after where it comes from. The syllabus gives no height for the screen, so quote WMO (1.25 to 2 m) if a height is shown. Hail grows in storm updraughts; frost forms on surfaces.

**`riverland` River landforms, drainage and management (new, with `rivers`)**
- Serves: IG 1 Changing river environments; EG River processes and landforms; C12 Drainage systems; C12 Fluvial processes; C12 Catchment and river management; C10 Floods; C7 Earthquakes, volcanoes, floods [flood].
- Does: follows a river from source to mouth; matches landforms to processes; orders streams; sorts seven drainage patterns and four river types; watches capture and rejuvenation; compares ways to manage a catchment.
- Model: Strahler order; drainage density = stream length ÷ basin area; Manning speed v = R^(2/3) S^(1/2) ÷ n; lag time = time of peak flow − time of peak rain.
- Case: orders 2 and 2 give 3; 2 and 1 give 2. 24 km of streams in 8 km² is 3 km per km². R 1 m, S 0.001, n 0.03 gives 1.05 m/s.
- Traps: rivers usually flow faster, not slower, downstream (Bradshaw). Meanders cut on the outer bank and build on the inner. Waterfalls retreat upstream. A captured stream flows into the captor; the misfit is the shrunken stream left below the elbow. Superimposed rivers cut down from old layers above; antecedent rivers are older than the uplift. Needs three cases, sourced and dated: one flood, one pollution, one South African catchment plan.

**`ruralsettle` Rural settlement patterns and change (new)**
- Serves: EG Rural settlements; C12 Study of settlements; C12 Rural settlements and issues.
- Does: places farmsteads and sees nucleated, dispersed and linear patterns; picks wet-point and dry-point sites; sorts round, linear, T-shaped and crossroad shapes; explores depopulation and land reform.
- Model: nearest neighbour index Rn = 2 d √(n/A), from 0 (clustered) through 1 (random) to 2.15 (even).
- Case: 25 farms in 100 km², mean distance 1 km, gives 1.0.
- Traps: site (the ground itself) is not situation (its surroundings). Land reform has three parts: restitution, redistribution and tenure reform. Eswatini has Swazi Nation Land and Title Deed Land (confirm shares). Mahlanya and Siphofaneni are named in the EGCSE text: confirm each place's facts.

**`townmodels` Towns: land use, growth and problems (new, with `settlement`)**
- Serves: IG 7 Changing towns and cities; EG Urban settlements; C12 Urban hierarchy, structure and growth; C12 Urban issues; C8 Settlement.
- Does: colours in a town by the concentric (Burgess), sector (Hoyt) and multiple nuclei (Harris and Ullman) models; compares them with a South African city under and after apartheid; walks an urban profile; tries answers to traffic, housing, waste and decay.
- Model: bid rent (what a user will pay for land) falls with distance at a different rate for each use; the highest bidder gets the land.
- Case: shops bid 100 − 20d and homes 60 − 5d. They are equal at d = 2.67 km; shops hold the land inside that.
- Traps: the models come from cities in the United States. Urbanisation is a rising share of people in towns; urban growth is a rising number. Informal settlement is not a synonym for slum. "Third World city" is the syllabus's own label: use it once, and explain it. Renewal can push poor people out.

**`farming` Farming systems and food (new, with `food`)**
- Serves: EG Agriculture; IG 10 Resource provision [subsistence / arable / farm inputs / hydroponics / aeroponics / aquaponics / calorie / food aid / desertification]; C12 Agriculture; C9 Resource use and sustainability [fishing / factory farming / genetically / sustainable farming].
- Does: sets inputs, processes and outputs for subsistence, small-scale and commercial farms; sees yield, cost, risk and soil change; tries rotation, irrigation and soil-free growing.
- Model: yield limited by the scarcest input (law of the minimum); profit = yield × price − costs.
- Case: water allows 80%, nutrients 50%, sun 100%: yield is 50% of the possible. 4 t/ha at 5,000 a tonne less 12,000 cost leaves 8,000.
- Traps: intensive means high inputs for each hectare, not a big farm. Yield is for each hectare; output is the total. Hybrid seed is not genetically modified seed. Food aid can help in a crisis and harm local farmers' prices. Vuvulane is named in the EGCSE text: confirm its facts.

**`industry` Where industry locates (new)**
- Serves: EG Industry; IG 9 Changing economies [primary / quaternary / employment / location / container / globalisation / transnational]; C12 Secondary and tertiary sectors; C12 Industrial development; C8 Settlement [light and heavy].
- Does: drags a factory between raw material, power, port and market to find the lowest transport cost; sorts industries by what ties them down; explores South Africa's four industrial regions, zones and corridors; compares a high-tech and a craft case.
- Model: Weber: cost = Σ weight × distance × rate.
- Case: 2 t of raw material make 1 t of product, 100 km apart. Built at the raw material, 1 t of product moves: 100 t·km. Built at the market, 2 t of raw material move: 200 t·km. So build at the raw material. If the product is heavier than what must be carried to it, as with drinks made from local water, the answer turns round.
- Traps: old and new names both appear in exams (Port Elizabeth/Gqeberha, Uitenhage/Kariega). Footloose means not tied to raw materials, not "moves often". IDZs became SEZs by law: confirm the present list.

**`tourism` Tourism: gains, costs and limits (new)**
- Serves: EG Tourism; IG 9 Changing economies.
- Does: sets visitors, length of stay and who owns the hotels; follows money, jobs and pressure on a site; moves a resort along the Butler model; plans for a honeypot site.
- Model: money that stays = spending × (1 − leakage); local multiplier 1 ÷ (1 − share spent again locally).
- Case: E100 with 40% leakage leaves E60. If a quarter of each amount is spent again locally, the total effect is E80.
- Traps: do not call the multiplier a forecast. Ecotourism is judged by what it does, not by being in nature. Butler's decline stage is one possible end; renewal is another. Ezulwini is the named EGCSE case: confirm its facts.

**`water` Water supply, use and oceans (new)**
- Serves: C10 Water in the world; C10 Water management in South Africa; C10 Oceans.
- Does: runs a year of rain, use, evaporation and transfers for a dam; explores where the world's water is; follows water from dam to tap to river; sees upwelling and fishing limits.
- Model: storage next = storage + inflow − use − evaporation − spill; hydropower P = ρ g Q H × efficiency.
- Case: 10 m³/s falling 50 m at 85% gives 4.17 MW.
- Traps: about 97.5% of water is salty and most fresh water is ice; quote one source for all shares. Use and withdrawal differ. Check every dam's river and country on a map. Confirm the current free basic water amount.

**`thermal` Coal, electricity and energy choices (new, with `energy`)**
- Serves: EG Energy resources; IG 10 Resource provision; C11 Conventional and other energy; C11 Energy management in South Africa; C11 Using resources; C9 Resource use and sustainability.
- Does: follows energy from coal through boiler, turbine and generator; changes efficiency and source; compares cost, land, water and carbon dioxide; adds wind and sun and sees the need for storage.
- Model: fuel = electricity ÷ efficiency ÷ energy per kg; carbon dioxide = fuel energy × 96.1 kg/GJ (IPCC 2006, sub-bituminous coal).
- Case: 1 MWh at 35% and 20 MJ/kg needs 514 kg of coal and gives 988 kg of carbon dioxide.
- Traps: power (MW) is not energy (MWh). Nuclear is low-carbon but not renewable. Cooling towers let out water vapour, not smoke. Acid rain comes from sulphur and nitrogen oxides, not carbon dioxide. Confirm the energy mix and its year.

**`pandemics` HIV and other pandemics (new)**
- Serves: EG Pandemics, HIV and AIDS; C10 HIV and AIDS; C7 Population growth [HIV, TB / Black Death].
- Does: runs an outbreak with vaccination, distance and treatment; then studies HIV: how it spreads, treatment, and effects on families, farms, work and population pyramids.
- Model: SIR; R0 = β ÷ γ; share that must be immune = 1 − 1/R0.
- Case: R0 of 3 gives 66.7%; R0 of 0.9 means no epidemic. HIV must not use the SIR model, because people do not recover and become immune.
- Traps: HIV is the virus, AIDS the late stage. With treatment and an undetectable viral load it is not passed on through sex. Breast milk can pass it on. No blame, no invented patients, no medical advice. Figures from UNAIDS, with the year.

**`climateregions` Climatic regions and biomes in depth (with `biomes`, `climate`)**
- Serves: EG Climatic regions and biomes; IG 3 Changing ecosystems (Antarctic and tropical rainforest); C8 Climate regions; C6 Climate and vegetation of the world.
- Does: classifies real places from their graphs; climbs the layers of a rainforest; follows nutrients there and food webs in Antarctica; tests ways of protecting both.
- Model: Köppen rules from one named source (Peel and others 2007), using the bundled NASA climate data.
- Case: test ten bundled places with well-known classes, and one Southern Hemisphere place for summer and winter.
- Traps: most rainforest nutrients are in the living plants, not the soil. Emergent trees stand above the canopy. The Antarctic Treaty does not end in 2048; a review of the mining ban becomes possible then. Polar bears do not live there.

**`popdeep` Population growth and movement in depth (with `population`, `migration`)**
- Serves: IG 6 Changing populations; EG Population; C10 Population growth; C10 Population movement; C7 Population growth; C8 Settlement [apartheid].
- Does: compares under-, over- and optimum population; runs a pro-natal and an anti-natal policy; reads pyramid shapes; sorts migrants, refugees and asylum seekers; follows money sent home.
- Model: growth rate = (births − deaths + net migration) ÷ people; doubling time = ln 2 ÷ ln(1 + rate).
- Case: 2% a year doubles in 35 years.
- Traps: birth rate is for each 1,000 people, fertility rate for each woman, infant mortality for each 1,000 live births. Overpopulation is about resources, not crowding. A refugee is protected by law; an asylum seeker is still waiting for that decision. China's one-child policy ended in 2015 to 2016. Write about xenophobia without blaming a group.

**`tectonicdeep` Plates, folds, faults, earthquakes and volcanoes (with `tectonics`, `quakes`, `risk`)**
- Serves: EG Plates and landforms; IG 4 Tectonic hazards; C10 Plate tectonics; C10 Folding and faulting; C10 Earthquakes; C10 Volcanoes; C7 Earthquakes, volcanoes, floods.
- Does: opens and closes oceans; bends and breaks layers; reads a seismograph; compares volcano types and hazards; studies two real earthquakes of similar size and different harm; plans before, during and after.
- Model: one step in magnitude is about 32 times the energy: 10^(1.5 × difference).
- Case: magnitude 7 against 5 is 1,000 times the energy and 100 times the shaking on the record.
- Traps: the focus is underground, the epicentre on the surface above it. Magnitude is not intensity; Richter has been replaced by moment magnitude. Shield volcanoes have runny, low-silica lava. Anticlines arch up. Plates move on the weak upper mantle; convection is one of several drives. Deaths depend on buildings and poverty as well as size. Death tolls differ by source: name it.

### Wave 3: finish CAPS Grade 12

**`synoptic` Weather maps (new)**
- Serves: C10 Synoptic weather maps; C12 Mid-latitude cyclones; C12 Subtropical anticyclones; C11 Africa's weather and climate [synoptic].
- Does: reads station models, isobars and fronts on original teaching maps; follows a mid-latitude cyclone from birth to occlusion; compares a summer and a winter map; works out coastal lows, berg wind and line thunderstorms.
- Model: closer isobars mean stronger wind; wind circles a low clockwise and a high anticlockwise in the south, and crosses isobars at the ground towards the low.
- Case: in the south, as a cold front passes, wind backs from north-west to south-west, temperature falls and pressure rises. Flip the hemisphere and the circulation must flip.
- Traps: in the south the fronts lie on the equator side of the low. Mid-latitude cyclones move west to east; tropical cyclones here first move mostly east to west. In winter the interior inversion lies below the escarpment and keeps moist air out; in summer it lies above. The moisture front is not a cold front.

**`cyclonedeep` Tropical cyclones in full (with `cyclone`)**
- Serves: C12 Tropical cyclones.
- Does: builds a cyclone stage by stage; cuts through the eye and eye wall; reads one on a weather map; plans warnings and evacuation for a real southern African case.
- Case: a low in the south turns clockwise, so the strongest side of a storm moving west is on its left, the southern side.
- Traps: the eye is calm, the eye wall worst. Storm surge is sea water pushed ashore, not rain. Hurricane, typhoon and cyclone are one kind of storm.

**`localclimate` Valley and city climates (new)**
- Serves: C12 Valley climates; C12 Urban climates.
- Does: runs a day and night in a valley; then builds a city and sees the heat island and pollution dome; tries green roofs and trees.
- Model: sun on a slope = cosine of the angle between the sun and the slope's upright.
- Case: at 30° S at noon at an equinox, a north-facing 20° slope gets cos 10° = 0.98 and a south-facing one cos 50° = 0.64.
- Traps: north-facing slopes are the warm ones here. Anabatic wind blows up by day, katabatic down by night. An inversion is warm air above cold. The thermal belt lies above the frost pocket. The heat island is strongest on calm, clear nights.

**`economy` Structure of the economy and informal work (new)**
- Serves: C12 Structure of the economy; C12 Informal sector.
- Does: sorts jobs into four sectors; compares share of output with share of jobs; tests the multiplier; studies informal trade.
- Model: multiplier = 1 ÷ (1 − share spent again).
- Case: 0.8 spent again gives 5.
- Traps: a sector's share of output is not its share of jobs. GDP counts what is made in the country, GNP what its own people and firms earn, wherever they are. Informal does not mean illegal. Figures from Statistics South Africa, with the quarter or year.

**`mining` Mining and minerals (new)**
- Serves: C12 Mining; C5 Minerals and mining.
- Does: compares opencast and underground mining as the seam gets deeper; matches minerals to places; weighs jobs against water, land and health.
- Model: break-even waste for each tonne of ore = (value − mining cost of ore) ÷ cost of waste.
- Case: ore worth 500 a tonne, 200 to mine, waste 50 a tonne: opencast pays up to 6 tonnes of waste for each tonne of ore.
- Traps: beneficiation means adding value, not "benefits". Silicosis comes from rock dust, not from gold. Acid mine drainage comes from sulphide rock meeting air and water. Confirm ranks and output each time; they change yearly.

### Wave 4: finish CAPS Grades 10 and 11 and IGCSE 0460

**`atmosphere` Layers, heating and ozone (new)**
- Serves: C10 Atmosphere: structure, heating, ozone.
- Does: sends a balloon up and plots temperature and pressure; compares sunlight by latitude; explores ozone loss and recovery.
- Model: International Standard Atmosphere; daily average sunlight at an equinox = S cos(latitude) ÷ π with S = 1361 W/m².
- Case: 15 °C at sea level, −56.5 °C at 11 km, −2.5 °C at 47 km, −86.2 °C at 84.85 km. Equator 433 W/m²; 60° gives 217.
- Traps: the ozone hole is not the cause of global warming. Good ozone high up, harmful ozone near the ground. The air is heated mostly from the ground up.

**`circulation` Global winds and Africa's rain belts (with `wind`)**
- Serves: C11 Global air circulation; C11 Africa's weather and climate.
- Does: builds the three cells and pressure belts; moves the rain belt through the year; sends air masses and a föhn wind over a mountain; compares El Niño and La Niña.
- Model: Coriolis acceleration = 2 Ω sin(latitude) v: zero at the equator, to the left in the south.
- Case: at 30° S and 10 m/s it is 0.00073 m/s², to the left.
- Traps: the Agulhas current is warm and the Benguela cold. El Niño raises the chance of drought in southern Africa; it does not guarantee it. Geostrophic wind blows along the isobars, only high above the ground. The Coriolis effect does not steer a sink.

**`drought` Drought and desertification (new)**
- Serves: C11 Drought and desertification.
- Does: runs years of rain, livestock and farming choices; sees soil water and plant cover; tests ways of coping.
- Model: monthly soil water balance on bundled climate data.
- Case: with no use and rain above evaporation, soil fills to its limit and no further; with no rain it reaches zero, never below.
- Traps: drought is a passing shortage of rain; desertification is lasting damage to dry land, from people and climate together. Deserts do not simply march forward.

**`rocks` Rocks and the landforms they make (new)**
- Serves: C10 Rocks and the rock cycle; C11 Horizontal and inclined strata; C11 Massive igneous rocks; C5 Physical features of South Africa [Table Mountain / Karoo].
- Does: moves a rock round the cycle; tilts and erodes layers to make mesas, buttes, conical hills, cuestas and hogsbacks; exposes dykes, sills, batholiths, domes and tors.
- Model: hard layers wear back slower than soft ones; the tilt decides the landform.
- Case: tilt 0° gives a mesa, then a butte, then a conical hill; a gentle tilt a cuesta; a steep one a hogsback. CAPS gives no angle limits: take them from one approved textbook and name it.
- Traps: the scarp slope is steep and faces against the dip. A sill follows the layers, a dyke cuts across. Metamorphic rock changes without melting. A mesa is wider than it is high; a butte is not.

**`slopes` Slopes, mass movement and soil (with `slope`, `soil`)**
- Serves: C11 Slopes; C11 Mass movement; C11 Soil and erosion; C9 Surface forces.
- Does: names crest, free face, talus and pediment; sorts mass movements by speed and water; tries windbreaks, rotation and contour ploughing.
- Case: with slope and rain the same, bare soil must lose more than covered soil, and zero slope must not slide.
- Traps: weathering breaks rock in place; erosion carries it away. Soil creep is the slowest movement and does the most over time. Solifluction needs waterlogged soil, often over frozen ground.

**`pyramids` Population pyramids and distribution (new)**
- Serves: C10 Population distribution and structure; C6 Why people live where they do.
- Does: builds a pyramid from birth and death rates, runs it forward, reads real shapes, and links where people live to water, climate, relief and work.
- Model: dependency ratio = (under 15 + 65 and over) ÷ (15 to 64) × 100; density = people ÷ area.
- Case: 40%, 55% and 5% gives 81.8.
- Traps: the World Bank file has three age groups only. Five-year groups need United Nations data (World Population Prospects, licence to credit); do not invent them. Males left, females right.

**`developmentdeep` Measuring development (with `development`)**
- Serves: IG 8 Development [gross / GNI / literacy / Human Development / infant / doctors / development gap / middle-]; C11 Concept of development; C11 Development issues; C9 Development issues.
- Does: compares countries by many measures; works out the Human Development Index and a Gini coefficient; sees what an average hides; explores women, state and business in development.
- Model: HDI = cube root of health × education × income (UNDP technical notes, limits 20 to 85 years, 18 and 15 school years, $100 to $75,000); Gini = mean difference ÷ (2 × mean).
- Case: life 65, school 12 expected and 7.5 mean, income $8,000 gives 0.644. Incomes 1, 1, 1, 1 and 6 give a Gini of 0.4.
- Traps: Gini 0 is equal, 1 is one person holding everything. Income classes are the World Bank's and change each July. Say MEDC and LEDC only because the syllabus does.

**`trade` Trade, aid and ways to develop (new)**
- Serves: IG 8 Development; C11 Frameworks for development; C11 Trade and development; C11 Development aid.
- Does: trades raw and finished goods as prices change; compares fair trade, subsidies, tariffs and blocs; weighs kinds of aid, debt relief and views of development.
- Model: terms of trade = export prices ÷ import prices × 100.
- Case: 110 and 125 gives 88.
- Traps: balance of trade is not terms of trade. Rostow's stages are one criticised view, as is core and periphery. SACU and SADC have different members. Aid can be tied, and can help and harm.

**`coastmanage` Coastal landforms and management (with `coasts`)**
- Serves: IG 2 Changing coastal environments.
- Does: turns a headland into a cave, arch, stack and stump; builds a spit; compares concordant and discordant coasts, dunes, reefs and mangroves; tries groynes, walls, beach feeding and retreat.
- Model: sand budget: change = sand in − sand out for each stretch.
- Case: a groyne that stops all sand widens the beach on its updrift side (the side the sand comes from) and starves the other side by the same amount; the total stays the same.
- Traps: swash follows the waves, backwash runs straight down the slope. Waves bend towards headlands. Hard defences move the problem along.

**`climatechange` Causes of climate change (with `warming`)**
- Serves: IG 5 Climate change.
- Does: reads ice cores and sea ice as evidence; compares orbit, sunspots and volcanoes with greenhouse gases; tests cutting emissions against adapting.
- Case: orbital changes work over tens of thousands of years, so they cannot explain a rise in 150 years.
- Traps: melting sea ice hardly raises the sea; land ice and warming water do. Natural causes exist but do not explain the recent warming (IPCC AR6). Volcanoes cool for a year or two.

### Wave 5: Grades 4 to 9

Short activities with one control, pictures and at most 60 words before the first action. Each uses the grade's own words, not a cut-down exam lab. A topic counts as good only when this activity exists.

**`placesgr4` People, places, food and water**
- Serves: C4 Places where people live; C4 Map skills; C4 Food and farming in South Africa; C4 Water in South Africa.
- Does: finds landmarks on a side view and a plan view, uses a letter-and-number grid, sorts farms and foods, follows water from source to tap and back.
- Case: the shop in block B3 is found from the letter first, then the number.
- Traps: nine provinces, not ten. Milk and eggs come from animals; bread is processed.

**`sagr5` Africa and South Africa**
- Serves: C5 Map skills: Africa; C5 Physical features of South Africa; C5 Weather, climate and vegetation.
- Does: finds features on a map, keeps a two-week weather diary, matches plants to climate.
- Case: weather is today's; climate is the average of about 30 years.
- Traps: Kilimanjaro is in Tanzania. Lesotho is a country inside South Africa; Eswatini also borders Mozambique. St Lucia is an estuary.

**`worldgr6` The world and trade**
- Serves: C6 Map skills: world; C6 Trade.
- Does: ranks rivers, mountains and countries; follows cocoa to chocolate and gold to jewellery; makes a trade fair or unfair.
- Case: at 1 cm for 200 km, 3 cm is 600 km.
- Traps: name the source for the longest river, as the Nile and Amazon are disputed. The cocoa farmer's share changes yearly.

**`resourcesgr7` Natural resources and conservation**
- Serves: C7 Natural resources and conservation.
- Does: checks a river's health, plans a marine reserve, weighs ecotourism.
- Case: fish taken faster than they breed must run out; at or below that rate they must not.
- Traps: conservation means wise use, not only fencing off.

**`transportgr8` Transport and trade**
- Serves: C8 Transport and trade.
- Does: picks a way to move goods by cost, speed and weight; follows a container; tries bus lanes and park and ride.
- Case: for heavy goods over a long distance with time to spare, the sea must win.
- Traps: pipelines carry liquids and gas only. Confirm harbour figures and their year.

## 5. Exam practice

There are 8 exam-style questions today. Every topic gets three. EGCSE needs a named case study for each human topic: one from Eswatini or southern Africa, short, sourced and dated. Then practice papers in the current format, checked against the newest exam guideline. IEB: compare with its own guideline when the owner or a teacher supplies the PDF.

## 6. Order of work

1. Biology first (`docs/BUILD_PLAN.md` in Genome Lab), then the waves above, one lab at a time, each through all ten gates.
2. After each wave: read it cold as one learner of that grade, run every test, then ask the owner about release.
3. GSS LMS starts when the labs are complete.

## 7. Finished means

- `check_syllabus.mjs` rates every topic good, `check_plan.mjs` has no points left, and a subject teacher agrees.
- Every topic has a lab or activity, a lesson and three exam-style questions.
- Every model has its worked case in the tests, and every fact a source.
