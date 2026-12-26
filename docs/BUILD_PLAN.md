# Build plan: Genome Lab

How to build what is left so that it is right the first time. `COVERAGE_PLAN.md` says what each user needs; this file says how to build it. `PLAN_POINTS.md` lists, lab by lab, every official learning point still missing.

Two scripts keep this honest and run on every push:
- `node scripts/check_syllabus.mjs` compares the official learning points (`SYLLABUS_POINTS.txt`) with the words in the app and sets the ratings.
- `node scripts/check_plan.mjs` fails if any missing point has no lab, or two labs, or if a worked case is wrong.

## 1. Where we are (December 2026)

Every topic has a lab. Good means at least nine in ten official points are in the app.

| | Topics: good, partly | Learning points in the app |
|---|---|---|
| Cambridge IGCSE 0610 | 6, 15 | 262 of 387 (68%) |
| EGCSE 6884 | 5, 14 | 208 of 317 (66%) |
| CAPS and IEB Grade 10 | 1, 10 | 107 of 186 (58%) |
| CAPS and IEB Grade 11 | 0, 10 | 103 of 187 (55%) |
| CAPS and IEB Grade 12 | 2, 10 | 119 of 201 (59%) |
| CAPS Grades 4 to 9 | 9, 15 | 188 of 249 (76%) |

These replace the earlier ratings, which called every topic good because it had a lab. A point found in the app is mentioned, not proved to be taught well: only a subject teacher can confirm that. A point not found is missing.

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

## 3. Mistakes already made, and the rule that stops each

| What went wrong | Rule |
|---|---|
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

Every topic has a lab already, so most entries deepen one; "new" means a separate lab. Each entry: which topics it serves, what the learner does, the model, the worked case, the traps. **Confirm** means the fact must be read in the named source while building. IG = Cambridge IGCSE 0610, EG = Eswatini EGCSE 6884, C4 to C12 = CAPS and IEB grade. Square brackets mean only those points of the topic; the rest belong to another lab.

### Wave 1: the human body (the largest gap in every exam)

**`digestion` The journey of a meal (new, with `diet`)**
- Serves: IG 7 Human nutrition; EG Nutrition, plants and humans; C9 Digestion; C11 Animal nutrition [ingestion / egestion / assimilation / hepatic / deamination].
- Does: moves a meal from mouth to anus; sets each organ, enzyme and pH; opens a tooth and a villus; follows glucose and amino acids to the liver.
- Model: enzyme table: where made, where it acts, substrate, product, best pH.
- Case: starch must give maltose with amylase, then glucose with maltase. Pepsin must work at pH 2 and not at pH 8; trypsin the other way round.
- Traps: bile is not an enzyme: it breaks fat into droplets and neutralises acid. Egestion is not excretion. Most water is taken back in the small intestine, not the colon. The appendix, liver and pancreas are not on the food's path. Teeth: enamel, dentine, pulp, cement.

**`nutritionhealth` Diet and health (with `diet`, `healthyfood`)**
- Serves: C11 Animal nutrition; C6 Nutrients and nutrition; EG Nutrition, plants and humans [malnutrition / constipation / obesity / diabetes and high / dental decay / fluoride / diarrhoea / scurvy / rickets / goitre].
- Does: reads food labels; matches a shortage to its illness; compares diets by culture, religion and choice; sees tooth decay with and without fluoride.
- Model: energy balance = energy in − energy out; body mass index = kg ÷ m².
- Case: 70 kg and 1.75 m gives 22.9.
- Traps: kwashiorkor is mainly too little protein with swelling, marasmus too little of everything. Body mass index is a rough screen and does not suit growing children. Too much fluoride mottles teeth. Eating disorders: plain, kind, no numbers to copy, and say where to get help. No diet advice.

**`heartdeep` Heart, blood and lymph (with `heart`)**
- Serves: IG 9 Transport in animals; EG Transport, plants and humans; C10 Transport in mammals.
- Does: pumps blood through labelled chambers and valves; runs the cardiac cycle and exercise; compares a fish with a mammal; follows tissue fluid into lymph; sees a blocked artery and its treatments.
- Model: cardiac output = heart rate × stroke volume.
- Case: 70 beats of 70 mL is 4.9 L a minute.
- Traps: left and right are the owner's, not the reader's. Arteries carry blood away from the heart; the pulmonary artery carries blood low in oxygen. Valves are pushed by blood, they do not pull. Tricuspid is on the right, bicuspid on the left. Fibrinogen becomes fibrin; platelets start it.

**`immunitydeep` Defence against disease (with `immunity`)**
- Serves: IG 10 Diseases and immunity; EG Transport, plants and humans [passive immunity]; C11 Micro-organisms; C8 Micro-organisms.
- Does: sends a germ past skin, mucus and acid; matches antibodies to antigens; compares a first and a second infection; sorts one disease for each kind of micro-organism.
- Model: bacteria double at a fixed time while food lasts.
- Case: doubling every 20 minutes, one becomes 16.8 million in 8 hours.
- Traps: antigens are on the germ, antibodies are made by lymphocytes. Passive immunity leaves no memory cells. Antibiotics do not work on viruses. Blight is a bacterial disease in the CAPS list, yet potato late blight is not caused by bacteria or a true fungus: name the exact disease. The cholera toxin moves salt, and water follows. No medical advice.

**`breathing` Breathing and gas exchange (with `gasexchange`, `respiration`)**
- Serves: IG 11 Gas exchange in humans; EG Respiration and gas exchange; C11 Gas exchange; C11 Respiration; C8 Photosynthesis and respiration.
- Does: moves ribs and diaphragm and watches volume, pressure and air; follows air from larynx to alveoli; tests breath with limewater; compares surface to volume in small and large animals; sees what smoke does.
- Model: volume breathed = depth × rate; surface ÷ volume of a cube = 6 ÷ side.
- Case: 0.5 L × 12 is 6 L a minute. A 1 cm cube has 6:1, a 3 cm cube 2:1.
- Traps: breathing is not respiration. The chest grows, so pressure falls, so air enters: in that order. Outer intercostals lift the ribs; inner ones pull down when breathing hard. Breathed-out air still holds about 16% oxygen. Hydrogencarbonate indicator goes yellow with more carbon dioxide and purple with less. Glycolysis is in the cytoplasm, the Krebs cycle in the mitochondria.

**`kidneydeep` Kidney and nephron (with `kidney`)**
- Serves: EG Excretion; C11 Excretion; IG 13 Excretion in humans.
- Does: follows water, glucose, urea and salt along a nephron; changes drink and salt; compares dialysis with a transplant.
- Model: filtered = filtration rate × time; taken back = filtered − urine.
- Case: 125 mL a minute filters 180 L a day; 1.5 L of urine means 99.2% goes back.
- Traps: healthy kidneys take back all the glucose. Urea is made in the liver, not the kidney. ADH acts on water, aldosterone on salt. Protein and blood cells stay in the blood. Medicines: say overuse can harm, give no doses.

**`nerves` Nerves, synapses and the brain (new, with `control`)**
- Serves: IG 14 Coordination and response [central nervous / peripheral / synapse / neurotransmitter / vesicles]; EG Hormones, tropisms, nerves, homeostasis, drugs [synapse / voluntary]; C12 Nervous system and senses.
- Does: sends an impulse along a reflex arc; crosses a synapse step by step; labels the brain and its layers; compares sympathetic with parasympathetic; measures reaction time.
- Model: ruler drop: time = √(2 × distance ÷ 9.81).
- Case: 20 cm is 0.20 s.
- Traps: the impulse is electrical in the neurone and chemical across the gap, one way only. A nerve is a bundle, a neurone is one cell. A reflex does not wait for the brain, but the brain is told. Nerve damage and stem cells: research, not a cure on offer.

**`eyeear` The eye and the ear (new, with `senses`)**
- Serves: IG 14 Coordination and response [cornea / iris / optic nerve / blind spot / pupil / accommodation / rods / fovea]; EG Hormones, tropisms, nerves, homeostasis, drugs [parts of the eye / rods / accommodation / pupil reflex]; C12 Nervous system and senses [cornea / binocular / accommodation / pupil / short-sighted / long-sighted / astigmatism / cataracts / ossicles / semicircular / maculae / middle ear / grommets / deafness]; C9 Body systems [deafness / short-sighted].
- Does: focuses near and far; changes the light; corrects short and long sight with a lens; follows sound to the cochlea and balance to the canals.
- Model: eye power = 1 ÷ image distance + 1 ÷ object distance, in dioptres, with a 17 mm eye.
- Case: far 58.8, at 25 cm 62.8: the eye must add 4.
- Traps: for near things the ciliary muscles tighten, the ligaments slacken and the lens gets fatter. The cornea bends light most. Short sight needs a concave lens, long sight a convex one. Rods see dim light, cones see colour; the fovea holds cones. Canals sense turning, maculae sense position.

**`hormonesdeep` Hormones, balance and drugs (with `control`)**
- Serves: IG 14 Coordination and response; IG 15 Drugs; EG Hormones, tropisms, nerves, homeostasis, drugs; C12 Endocrine system; C12 Homeostasis.
- Does: turns glands up and down and watches feedback; warms and cools the skin; compares Type 1 and Type 2 diabetes; sorts what each drug does to the body.
- Model: negative feedback: the correction grows with the distance from the set point and has the opposite sign.
- Case: thyroxin above normal must lower TSH; below normal must raise it. A body too hot must sweat and widen skin arterioles, never shiver.
- Traps: arterioles widen or narrow; capillaries do not move up or down. Eating sugar does not cause Type 1 diabetes. Glucagon is the hormone, glycogen the store. Gigantism starts in childhood. Drugs: effects and dangers in the syllabus's words, no how-to, and where to find help.

**`humanrepro` Human reproduction in full (with `reproduction`, `vertrepro`)**
- Serves: IG 16 Reproduction [scrotum / sperm duct / prostate / cervix / acrosome / umbilical / puberty]; EG Reproduction, birth control, HIV and STIs; C9 Human reproduction; C12 Human reproduction; C12 Reproduction in vertebrates; C12 Meiosis; C7 Sexual reproduction [puberty / contraception].
- Does: labels both systems; follows egg and sperm from cell division to birth; runs the four hormones through 28 days; compares birth control methods by how they work.
- Model: hormone curves over a cycle, as shapes, not as measured values.
- Case: LH must peak just before the egg is released; progesterone must stay high only if the embryo implants.
- Traps: fertilisation is in the oviduct, not the uterus. Mother's and baby's blood do not mix. Cycles vary: 28 days is an average. Only condoms also lower the risk of infections. Withdrawal and rhythm fail often: name the source and year for any figure. Neutral, factual, no pictures beyond textbook diagrams. Lower grades see only their own points.

**`skeletondeep` Skeleton, joints and movement (with `skeleton`, `bones`)**
- Serves: C10 Support in animals; C5 Skeletons.
- Does: compares water, outside and inside skeletons; moves each kind of joint; contracts a muscle down to its myofibrils.
- Model: lever: effort × its distance = load × its distance.
- Case: the lever case already in the tests must still hold.
- Traps: muscles pull, they never push. Tendons join muscle to bone, ligaments bone to bone. Rickets is soft bone in children; osteoporosis is thin bone, mostly in later life. An outside skeleton must be shed to grow.

**`bodysystems` Body systems at a glance (new, Grade 9)**
- Serves: C9 Body systems.
- Does: puts organs into seven systems on one outline and matches each system to its job and one health problem.
- Case: the pancreas must fit two systems: digestive and hormone.
- Traps: short text, Grade 9 words. Foetal alcohol syndrome is caused by alcohol in pregnancy: state it without blame.

### Wave 2: cells, chemistry and plants

**`enzymedeep` Enzymes and useful microbes (with `enzyme`, `biotech`)**
- Serves: IG 5 Enzymes; EG Enzymes; IG 21 Biotechnology and genetic modification; EG Biotechnology and genetic engineering; C10 Chemistry of life [washing powders].
- Does: shakes molecules until they collide in the right shape; tests a washing powder; runs a fermenter; cuts and joins a plasmid with sticky ends.
- Model: rate rises by Q10 for each 10 °C until the enzyme loses its shape.
- Case: with Q10 of 2, 20 °C warmer is 4 times faster, below the best temperature only.
- Traps: heat denatures an enzyme, it does not kill it. Cold only slows it. The active site fits the substrate; they are complementary, not the same shape. An enzyme is not used up. Golden rice adds beta-carotene, which the body turns into vitamin A.

**`chemdeep` Food chemistry and tests (with `chemlife`)**
- Serves: IG 4 Biological molecules; C10 Chemistry of life; EG Nutrition, plants and humans [DCPIP / fat test].
- Does: joins single sugars into double sugars and long chains; compares saturated and unsaturated fats; runs all five food tests.
- Case: joining two glucose must release one water. DCPIP goes from blue to colourless with vitamin C. Fat gives a milky white emulsion.
- Traps: Benedict's needs heat; iodine and biuret do not. Sucrose does not react with Benedict's. Use each board's own colour words.

**`celldeep` Inside the cell (with `cellbasics`, `mitosis`)**
- Serves: EG Cell structure; EG Levels of organisation; C10 Cells; C10 Mitosis; C9 Cells; IG 17 Inheritance [stem cells]; C12 Genetics and inheritance [stem cells].
- Does: opens a cell under light and electron microscopes; places each organelle and its job; divides a cell; compares cancer treatments; meets stem cells.
- Model: magnification = image ÷ real size.
- Case: 40 mm for 0.05 mm is 800 times.
- Traps: ribosomes cannot be seen with a light microscope. Plant cells have mitochondria too. Centrioles are in animal cells. Mitosis is the nucleus dividing; cytokinesis is the cell. Chromatids become chromosomes when they part.

**`movementdeep` Into and out of cells (with `osmosis`)**
- Serves: IG 3 Movement into and out of cells.
- Does: adds dialysis tubing, moving particles that speed up with heat, and carrier proteins that use energy.
- Case: equal solutions must give no net movement, though particles still move.
- Traps: diffusion needs no energy from respiration. Osmosis is water only. Plant cells become turgid and do not burst.

**`photodeep` Photosynthesis experiments (with `photosynthesis`)**
- Serves: IG 6 Plant nutrition; C11 Photosynthesis.
- Does: puts pondweed in hydrogencarbonate indicator in light, dim light and dark; separates the light and dark phases.
- Case: in the dark the indicator must go yellow; in bright light purple; in balance it stays red.
- Traps: plants respire all the time, not only at night. The dark phase does not need darkness. Starch is tested after a leaf is boiled and its green removed.

**`plantdeep` Plant transport, support and tissues (with `transpiration`, `tissues`)**
- Serves: IG 8 Transport in plants; EG Transport, plants and humans [cohesion / systemic]; C10 Support and transport in plants; C10 Plant and animal tissues.
- Does: pulls a column of water up the xylem; reads tree rings; sends sugar from source to sink in spring and summer; cuts root and stem sections; reads a potometer.
- Model: water taken up = π r² × distance the bubble moves.
- Case: a 1 mm wide tube and 50 mm gives 39.3 mm³.
- Traps: transpiration pull does most of the lifting; root pressure and capillarity are small. Guttation is liquid water, transpiration is vapour. A potometer measures uptake, close to but not the same as loss. Traditional medicine: respectful and factual, no claims of cure.

**`flowers` Flowers, seeds and plant groups (with `plantrepro`)**
- Serves: IG 16 Reproduction; EG Reproduction, birth control, HIV and STIs [parts of a flower / grass flower / cross-pollination / seed structure]; C7 Sexual reproduction; C11 Plant diversity and reproduction.
- Does: takes a flower apart; compares wind, insect and bird pollination; grows a pollen tube; opens a seed; builds the family tree of plants.
- Case: pollen from another flower on the same plant is still self-pollination.
- Traps: pollination is not fertilisation. The ovule becomes the seed, the ovary the fruit. Ferns have true roots and leaves but no seeds. IGCSE does not need the endosperm; Grade 7 names it.

**`tropismdeep` Plant responses (with `tropism`)**
- Serves: C12 Plant responses; EG Hormones, tropisms, nerves, homeostasis, drugs [weed killers / hormones in food].
- Does: turns a plant on a klinostat; removes the tip; tries hormones as weed killer; sorts thorns and chemical defences.
- Case: on a turning klinostat the root and shoot must grow straight.
- Traps: auxin gathers on the shaded side and makes shoot cells longer, not more numerous. In roots the same amount slows growth. CAPS says geotropism, IGCSE and EGCSE say gravitropism.

### Wave 3: ecology and human impact

**`foodwebdeep` Food webs, pyramids and cycles (with `foodweb`, `foodchain`, `ecosystem`)**
- Serves: IG 19 Organisms and their environment; EG Energy flow, food webs, nutrient cycles; C8 Ecosystems; C5 Food chains; C6 Ecosystems and food webs; C10 Biosphere to ecosystems [trophic / food pyramids / water cycle].
- Does: builds a southern African food web, removes one species, and draws all three pyramids.
- Model: about a tenth of the energy passes on at each step.
- Case: 10,000 kJ in plants leaves 10 kJ after three steps.
- Traps: arrows point to the eater, the way the energy goes. A tenth is an average, not a law. Pyramids of numbers can stand on their head; pyramids of energy cannot. Matter cycles, energy does not.

**`populationdeep` Populations and living together (with `population`)**
- Serves: IG 19 Organisms and their environment [lag / exponential / stationary / death phase / sigmoid]; C11 Population ecology; C7 Biosphere.
- Does: grows a population to its limit; counts animals by quadrat and by marking; compares predator and prey; pairs species that help, harm or ignore each other; watches bare ground become bush.
- Model: logistic growth = r N (1 − N ÷ K); mark-recapture N = first marked × second caught ÷ marked again.
- Case: r 0.5, K 1000, N 500 grows by 125, the fastest it can. 40 marked, 50 caught, 10 marked gives 200.
- Traps: competition between species is interspecific, within one intraspecific. The stationary phase is births equal to deaths, not no births. Culling: give both sides.

**`biomes` Biomes and conditions for life (new)**
- Serves: C10 Biosphere to ecosystems.
- Does: matches southern African biomes to climate, soil and slope; measures light, soil and wind; weighs ecotourism.
- Case: in the south, the north-facing slope must be the warmer and drier one.
- Traps: Savanna is the largest biome in South Africa; fynbos is a kind of plant cover inside the Fynbos biome. Use the South African National Biodiversity Institute's names (confirm).

**`impact` Human impact and conservation (with `pollution`)**
- Serves: IG 20 Human influences on ecosystems; EG Biodiversity; EG Pollution; EG Conservation; C11 Human impact; C12 Human impact (taught in Gr 11).
- Does: runs a lake from fertiliser to dead fish; sets fishing quotas; controls an alien plant three ways; plans a landfill; adds up a carbon footprint.
- Model: fish left = fish + breeding − catch.
- Case: a catch above the most the fish can breed must end in collapse; below it, not.
- Traps: fish die from too little oxygen, not from the fertiliser. The ozone hole does not cause global warming. Biodegradable is not the same as recyclable. Devil's claw, rooibos and hoodia: uses and fair sharing, no health claims. Poaching figures need a source and year.

### Wave 4: diversity, genes and evolution

**`classifydeep` Sorting living things (with `classify`, `animals`, `parts`, `habitats`)**
- Serves: EG Classification; C7 Biodiversity; C10 Biodiversity and classification; C11 Animal diversity; C5 Plants and animals on Earth; C4 Structures of plants and animals.
- Does: climbs the seven levels for one southern African animal; sorts by backbone, skeleton, tissue layers and gut; compares names used by each board.
- Case: lion: Animalia, Chordata, Mammalia, Carnivora, Felidae, Panthera, Panthera leo.
- Traps: the order is kingdom, phylum, class, order, family, genus, species. The CAPS Grade 7 text prints family before order: teach the correct order. Cambridge says prokaryote and protoctist, CAPS says Monera or Bacteria and Protista. Indigenous means it belongs here; endemic means it lives nowhere else.

**`lifehistorydeep` History of life (with `lifehistory`, `timeline`)**
- Serves: C10 History of life.
- Does: walks the eras; moves the continents; dates a rock; matches South African fossils to places and ages.
- Model: age = half-life × log2(1 ÷ share left).
- Case: a quarter of the carbon-14 left is 11,460 years.
- Traps: carbon-14 cannot date dinosaurs; its limit is about 50,000 years. CAPS prints 250 and 65 million years; the present dates are 252 and 66: show both. The coelacanth is not unchanged. Lystrosaurus and Thrinaxodon are not dinosaurs.

**`humanevodeep` Human evolution and the Cradle (with `humanevo`)**
- Serves: C12 Human evolution.
- Does: compares ape, Australopithecus and Homo skulls; puts fossils on a map and a timeline with their finders.
- Case: every date range comes from the Smithsonian or the original paper, and the ranges must overlap where the fossils do.
- Traps: humans did not come from chimpanzees; both share an ancestor. The line is a bush, not a ladder. "Little Foot", "Mrs Ples" and the Taung child are different finds: check place and finder of each. Other views on origins are in the CAPS text: describe them fairly in one neutral panel, apart from the evidence.

**`selectiondeep` Species and evidence for evolution (with `selection`)**
- Serves: C12 Natural selection; IG 18 Variation and selection.
- Does: splits a population with a barrier; compares gradual change with punctuated equilibrium and Lamarck's idea; sorts what keeps species apart.
- Case: with no variation, or no difference in survival, selection must change nothing.
- Traps: single organisms do not evolve, populations do. Resistance is there before the drug is used. A theory is a tested explanation, not a guess.

**`dnadeep` DNA: its story and parts (with `dna`)**
- Serves: C12 DNA: code of life; IG 17 Inheritance; EG Inheritance, variation and selection; C12 Genetics and inheritance.
- Does: builds a nucleotide from phosphate, sugar and base; tells the story of four scientists; checks a paternity case with DNA bands.
- Model: chromosome mixes in one egg or sperm = 2^23, before crossing over.
- Case: 8.4 million.
- Traps: Rosalind Franklin's X-ray work was used and is credited; Wilkins, Watson and Crick shared the 1962 Nobel Prize, after Franklin's death. Non-coding does not mean useless. A DNA profile compares repeats, not whole genomes. Invented families only.

**`foodkeeping` Keeping food (with `foodprocess`)**
- Serves: C6 Food processing.
- Does: chooses freezing, pickling, drying, salting or fermenting and sees how long food lasts; includes local ways such as emasi and biltong.
- Case: the warmest, wettest food must spoil first.
- Traps: freezing stops most germs growing, it does not kill them all.

## 5. Exam practice and checking

1. **Three exam questions for every topic.** Lowest first: Grade 12 topics with one question, then Grades 10 and 11, then EGCSE 6884 and IGCSE 0610.
2. **Practice papers** for each exam grade in the current format, all questions original, with marks that add up.
3. **IEB**: compare with its own guideline when the owner or a teacher supplies the PDF.
4. **Data**: run `node scripts/test_data.mjs` after any change. Refresh trials and the snapshot before each release.
5. **A teacher's check** of each grade. A reported mistake is fixed with a test.

## 6. Order of work

1. The waves above, one lab at a time, each through all ten gates. Exam questions go in with the lab, not later.
2. After each wave: read it cold as one learner of that grade, run every test, then ask the owner about release.
3. Then Geography Lab, by its own build plan.

## 7. Finished means

- `check_syllabus.mjs` rates every topic good, `check_plan.mjs` has no points left, and a subject teacher agrees.
- Every topic has a lab or activity, a lesson and three exam-style questions.
- Every model has its worked case in the tests, and every fact a source.
