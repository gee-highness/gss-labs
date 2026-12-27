// Three exam-style questions for every biology topic. Written fresh for Genome Lab, not past papers.
// One line a question: title | what you are told | part = marking points (split by ;) ... A part starting * is multiple choice: right/wrong/wrong/wrong. {2} means any 2 marks.
(function () {
  const N = window.GL_NSC, count = {};
  let turn = 1;
  function part(s) {
    const at = s.indexOf('='), q = s.slice(0, at), a = s.slice(at + 1);
    if (a[0] === '*') { const [right, ...rest] = a.slice(1).split('/'), k = (turn++ * 3) % (rest.length + 1); rest.splice(k, 0, right); return { t: 'mc', q, o: rest, a: k, m: 1, g: [right[0].toUpperCase() + right.slice(1) + '.'] }; }
    const any = a.match(/\{(\d)\}$/), g = a.replace(/\{\d\}$/, '').split(';');
    return { t: g.length === 1 && a.split(' ').length <= 3 ? 'term' : 'w', q, g, m: any ? +any[1] : g.length };
  }
  function topic(grade, name, lines) {
    for (const line of lines) { const [title, intro, ...parts] = line.split('|'), key = grade + name; count[key] = (count[key] || 0) + 1;
      N.push({ id: 't' + grade + '-' + name.replace(/\W/g, '').toLowerCase() + count[key], grade, topic: name, title, intro, parts: parts.map(part) }); }
  }
  topic('ig', '1 Characteristics and classification', [
    'Signs of life|A robot moves and uses fuel.|Name TWO processes living things do that the robot does not.=growth;reproduction;respiration;excretion{2}|Define excretion.=removal of waste made by metabolism;removal of substances in excess|What releases energy in living cells?=Respiration',
    'Names|A cat is called Felis catus.|What is this two-part system of naming called?=Binomial system|Which word is the genus?=Felis|Which group has hair and feeds milk to its young?=*mammals/birds/reptiles/fish',
    'Keys|A learner builds a key for four leaves.|What is a dichotomous key?=each step gives two choices;leads to a name|State TWO features of a bacterial cell.=no nucleus;cell wall;loop of DNA;ribosomes{2}|A virus is made of genetic material inside a coat of what?=Protein']);
  topic('ig', '2 Organisation of the organism', [
    'Levels|The heart is made of muscle and other tissues.|What is the heart?=*an organ/a tissue/a cell/an organ system|Define tissue.=group of similar cells;working together on one job|Name the organ system that holds the heart.=Circulatory',
    'Plant cell|A palisade cell is drawn.|Name TWO parts not found in an animal cell.=cell wall;chloroplasts;large vacuole{2}|State the job of ribosomes.=make proteins|How is a root hair cell suited to taking up water?=long extension;large surface area',
    'Size|A cell image is 45 mm wide at a magnification of 900.|Calculate the real width in millimetres.=45 ÷ 900;0.05 mm|Give this in micrometres.=50|Where does aerobic respiration happen?=Mitochondria']);
  topic('ig', '3 Movement into and out of cells', [
    'Potato strips|Strips are put in strong sugar solution.|State and explain the change in mass.=mass falls;water leaves by osmosis;down the water potential gradient|What is a plant cell that has lost much water called?=Plasmolysed|Which needs energy from respiration?=*active transport/diffusion/osmosis/evaporation',
    'Smell|Perfume spreads across a room.|Define diffusion.=net movement of particles;from higher to lower concentration|Give TWO things that speed it up.=higher temperature;steeper concentration gradient;larger surface area;shorter distance{2}|Which part of a cell is partially permeable?=Cell membrane']);
  topic('ig', '4 Biological molecules', [
    'Elements|A food holds protein and starch.|Name the element in proteins that is not in carbohydrates.=Nitrogen|What is starch made of?=Glucose|Describe the test for protein and its result.=add biuret reagent;purple',
    'DNA and water|A cell is mostly water.|Give TWO reasons water is important.=solvent;transport;digestion;temperature control{2}|Name the bases that pair with A and with G in DNA.=A with T;G with C|Fats are made of fatty acids and what?=Glycerol']);
  topic('ig', '5 Enzymes', [
    'pH|Amylase is tested at pH 3, 7 and 11.|At which pH is it fastest?=pH 7|Explain the low rate at pH 3.=enzyme denatured;active site changes shape|How can you tell that starch has gone?=iodine stays orange-brown',
    'Lock and key|A diagram shows an enzyme and substrate.|What is the part of the enzyme that binds the substrate?=Active site|Explain why an enzyme can be used again.=it is not changed by the reaction;products leave|Enzymes are made of…=*protein/fat/starch/DNA']);
  topic('ig', '6 Plant nutrition', [
    'Limiting factors|A greenhouse grows tomatoes.|Define limiting factor.=something in short supply;that holds back the rate|Name TWO limiting factors of photosynthesis.=light;carbon dioxide;temperature{2}|Why does a plant need nitrate ions?=to make amino acids or proteins',
    'A leaf|A section of a leaf is shown.|Which layer has the most chloroplasts?=Palisade mesophyll|Name the openings that let gases in and out.=Stomata|Write the word equation for photosynthesis.=carbon dioxide and water;make glucose and oxygen']);
  topic('ig', '7 Human nutrition', [
    'Diet|A runner plans meals.|Give ONE use of carbohydrates and ONE of proteins.=carbohydrates: energy;proteins: growth and repair|What does fibre help to do?=move food through the gut|Which mineral is needed for haemoglobin?=*iron/iodine/calcium/fluorine',
    'Stomach|Food stays in the stomach for some hours.|Name the protease of the stomach.=Pepsin|Give TWO jobs of hydrochloric acid.=kills germs;gives the best pH for pepsin|Distinguish mechanical and chemical digestion.=mechanical: breaks into smaller pieces;chemical: enzymes make small soluble molecules']);
  topic('ig', '8 Transport in plants', [
    'Vessels|A celery stalk stands in red dye.|Which tissue turns red?=Xylem|State TWO things this tissue carries.=water;mineral ions|Name the process that loses water vapour from leaves.=Transpiration',
    'Wilting|A plant droops on a hot day.|Explain why it wilts.=water lost faster than taken up;cells lose turgor|What do root hairs take in by active transport?=Mineral ions|Name what phloem carries.=sucrose;amino acids']);
  topic('ig', '9 Transport in animals', [
    'Heart wall|A heart is cut open.|Why is the left ventricle wall thicker?=pumps blood round the body;at higher pressure|What do valves do?=stop backflow|Which vessel has walls one cell thick?=*capillary/artery/vein/aorta',
    'Blood|A drop of blood is viewed.|Name the part that carries oxygen.=red blood cells|State TWO things plasma carries.=carbon dioxide;urea;glucose;hormones;ions{2}|What do platelets do?=help clotting']);
  topic('ig', '10 Diseases and immunity', [
    'Spread|Many pupils catch a cold.|Define pathogen.=organism that causes disease|Give ONE direct and ONE indirect way germs spread.=direct: touch or body fluids;indirect: air, food, water or surfaces|Which cells make antibodies?=Lymphocytes',
    'Vaccine|A child gets a measles vaccine.|What is in a vaccine?=weakened or dead germs or their antigens|Explain how it protects later.=memory cells made;antibodies made quickly next time|Antibodies fit which part of a germ?=Antigen']);
  topic('ig', '11 Gas exchange in humans', [
    'Alveoli|A diagram shows an alveolus and a capillary.|Give TWO features that help gas exchange.=large surface;thin wall;good blood supply;moist{2}|In which direction does oxygen diffuse?=from alveolus into blood|What is the tube that splits into two bronchi?=Trachea',
    'Exercise|A learner counts breaths before and after running.|State the change in rate and depth.=both increase|Explain why.=muscles respire faster;more carbon dioxide to remove|Which gas is higher in breathed-out air?=*carbon dioxide/oxygen/argon/helium']);
  topic('ig', '12 Respiration', [
    'Muscles|A sprinter breathes hard after a race.|Write the word equation for anaerobic respiration in muscles.=glucose makes lactic acid|Explain oxygen debt.=extra oxygen needed;to break down lactic acid|Which releases more energy per glucose?=*aerobic/anaerobic/both the same/neither',
    'Yeast|Yeast and sugar are kept without oxygen.|Name the TWO products.=alcohol;carbon dioxide|Give ONE use of this.=brewing or bread|Name the process.=Anaerobic respiration',
    'Seeds|Germinating seeds are in a flask with a thermometer.|State what happens to the temperature.=it rises|Explain.=seeds respire;some energy is released as heat|Give TWO uses of energy in the body.=muscle contraction;protein synthesis;cell division;active transport;keeping warm{2}']);
  topic('ig', '13 Excretion in humans', [
    'Organs|Waste is removed from the body.|Name the organ that removes carbon dioxide.=Lungs|Name TWO substances in urine.=water;urea;salts{2}|Trace urine from kidney to outside.=ureter;bladder;urethra',
    'Nephron|A nephron is drawn.|Where does filtration happen?=glomerulus into Bowman’s capsule|Which substance is all taken back in a healthy person?=Glucose|Urea is made in the…=*liver/kidney/bladder/lung']);
  topic('ig', '14 Coordination and response', [
    'Reflex|A knee jerks when tapped.|Define reflex action.=rapid automatic response;to a stimulus|Which neurone carries the impulse to the muscle?=Motor neurone|Name the hormone released when we are frightened.=Adrenaline']);
  topic('ig', '15 Drugs', [
    'Alcohol|A driver has been drinking.|State the effect on reaction time.=slower|Name the organ that alcohol damages with heavy use.=Liver|Explain why it is unsafe to drive.=slow reactions;poor judgement',
    'Heroin|A leaflet warns about heroin.|State TWO dangers.=addiction;overdose stops breathing;disease from shared needles{2}|Antibiotics kill…=*bacteria/viruses/all germs/toxins|Define addiction.=body depends on the drug;hard to stop']);
  topic('ig', '16 Reproduction', [
    'Sex and no sex|A strawberry plant makes runners.|Name this type of reproduction.=Asexual|Give ONE advantage.=fast;only one parent needed{1}|Explain why sexual reproduction gives variation.=two parents;genes are mixed']);
  topic('ig', '17 Inheritance', [
    'Peas|Two heterozygous tall plants (Tt) are crossed.|Give the ratio of tall to short.=3:1|Define allele.=a form of a gene|What is the genotype of a short plant?=tt',
    'Sex|A couple are expecting a baby.|State the sex chromosomes of a male.=XY|What is the chance of a girl?=*50%/25%/75%/100%|Define genotype and phenotype.=genotype: the alleles present;phenotype: the features seen',
    'Divisions|Cells divide in two ways.|Which division makes gametes?=Meiosis|How many chromosomes are in a human gamete?=23|Give TWO uses of mitosis.=growth;repair;replacing cells;asexual reproduction{2}']);
  topic('ig', '18 Variation and selection', [
    'Height|Heights of a class are measured.|What kind of variation is this?=Continuous|Give ONE cause other than genes.=diet or environment|Define mutation.=a change in DNA or a chromosome',
    'Breeding|A farmer wants cows that give more milk.|Name this process.=Artificial selection|Describe the steps.=choose best parents;breed them;select best offspring and repeat|How does it differ from natural selection?=people choose;the environment chooses in nature']);
  topic('ig', '19 Organisms and their environment', [
    'Food chain|Grass, locust, frog, snake.|Name the producer.=Grass|Name the secondary consumer.=Frog|Explain why there are fewer snakes than locusts.=energy lost at each level']);
  topic('ig', '20 Human influences on ecosystems', [
    'Fertiliser|Algae cover a river near farms.|Name this process.=Eutrophication|Explain why fish die.=algae block light and plants die;bacteria use up oxygen|Give ONE way to prevent it.=use less fertiliser or keep it from rivers',
    'Greenhouse gases|The Earth is warming.|Name TWO greenhouse gases.=carbon dioxide;methane;water vapour;nitrous oxide{2}|Give ONE effect.=sea level rise;more extreme weather;changed habitats{1}|Cutting down forests raises which gas?=*carbon dioxide/oxygen/ozone/argon']);
  topic('ig', '21 Biotechnology and genetic modification', [
    'Fermenter|Penicillin is made in a large tank.|Name the type of organism that makes it.=Fungus|State TWO conditions that are controlled.=temperature;pH;oxygen;food supply{2}|Why is the tank sterilised?=to kill unwanted microbes',
    'GM crops|A crop is given a gene from another organism.|Define genetic modification.=changing genetic material;by removing, changing or adding genes|Which enzyme cuts DNA?=Restriction enzyme|Which enzyme joins it?=DNA ligase']);
  topic('45', 'Characteristics of living things', [
    'Life|A seed and a stone are compared.|Name THREE signs of life.=movement;respiration;sensitivity;growth;reproduction;excretion;nutrition{3}|Define nutrition.=taking in food materials|Which is non-living?=*stone/seed/mould/worm',
    'Plant behaviour|A plant turns to a window.|Which sign of life is this?=Sensitivity|Give ONE way plants move.=shoots bend to light or leaves close|What do plants make their food by?=Photosynthesis',
    'Fire|A fire grows and needs oxygen.|Explain why fire is not living.=not made of cells;no true reproduction or excretion{1}|What is respiration?=release of energy from food|What do all living things consist of?=Cells']);
  topic('45', 'Classification', [
    'Groups|A frog, a bat and a fish.|Which is a mammal?=*bat/frog/fish/none|Give ONE feature of amphibians.=moist skin;lay eggs in water{1}|Name the five kingdoms.=animals;plants;fungi;protoctists;prokaryotes',
    'Plants|Maize and beans are grown.|Which is a monocot?=Maize|Give TWO ways monocots differ from dicots.=one seed leaf;parallel veins|How do fungi feed?=by absorbing food from outside']);
  topic('45', 'Cell structure', [
    'Animal cell|A cheek cell is stained.|Name TWO parts you would see.=nucleus;cytoplasm;cell membrane{2}|What does the membrane do?=controls what goes in and out|Which part holds DNA?=Nucleus',
    'Plant cell|An onion cell is viewed.|What is the cell wall made of?=Cellulose|State the job of chloroplasts.=photosynthesis|Why do onion bulb cells have no chloroplasts?=grow underground with no light']);
  topic('45', 'Levels of organisation', [
    'Order|Cell, organ, tissue, system.|Put them in order from smallest.=cell;tissue;organ;system|Give ONE plant organ.=leaf, root or stem|A group of similar cells is a…=*tissue/organ/system/organism',
    'Special cells|A red blood cell has no nucleus.|How does this help?=more room for haemoglobin|What does a muscle cell do?=contracts|What is a sperm cell’s tail for?=swimming',
    'Organs|The stomach has muscle and gland tissue.|Define organ.=group of tissues;working together|Name its system.=Digestive|Name a system that carries blood.=Circulatory']);
  topic('45', 'Size of specimens', [
    'Drawing|A leaf is 60 mm long. A drawing of it is 120 mm.|Calculate the magnification.=120 ÷ 60;2 times|What unit is used for cells?=Micrometre|How many micrometres are in 1 mm?=*1000/10/100/1000000',
    'Real size|A drawing is 20 mm long at 400 times.|Calculate the real length in mm.=20 ÷ 400;0.05 mm|Write it in micrometres.=50|What must the units be when you divide?=the same',
    'Ruler|A learner measures a seed photo.|The photo is 3 times real size and 24 mm long. Find the real length.=8 mm|State the formula for magnification.=image size divided by real size|Which instrument magnifies cells?=Microscope']);
  topic('45', 'Diffusion, osmosis, active transport', [
    'Three ways|Substances cross membranes.|Define osmosis.=movement of water;from higher to lower water potential through a partially permeable membrane|Which uses energy?=Active transport|Oxygen enters blood by…=*diffusion/osmosis/active transport/digestion',
    'Red cells|Red cells are put in pure water.|State what happens.=they swell and may burst|Explain.=water enters by osmosis|Why does a plant cell not burst?=cell wall resists',
    'Roots|A root takes up nitrate.|Why is active transport needed?=concentration higher inside root|Where does the energy come from?=Respiration|Name the cell that takes it up.=Root hair cell']);
  topic('45', 'Enzymes', [
    'Catalase|Liver is added to hydrogen peroxide.|What gas forms?=Oxygen|What does catalase do?=speeds up breakdown of hydrogen peroxide|Why does boiled liver give no foam?=enzyme denatured',
    'Digestion|Enzymes work in the gut.|Which enzyme digests starch?=Amylase|Give the product of lipase.=fatty acids and glycerol|The best temperature of human enzymes is about…=*37 °C/0 °C/100 °C/70 °C']);
  topic('45', 'Transport, plants and humans', [
    'Stems|A ring of bark with phloem is cut from a tree.|Which transport stops?=sugar movement to the roots|Which tissue still carries water?=Xylem|Name the liquid part of blood.=Plasma']);
  topic('45', 'Respiration and gas exchange', [
    'Energy|Athletes eat before a race.|Write the word equation for aerobic respiration.=glucose and oxygen;make carbon dioxide and water|Name where gas exchange happens in lungs.=Alveoli|What builds up in hard exercise?=Lactic acid',
    'Smoke|A smoking machine draws smoke through cotton wool.|What makes the wool brown?=Tar|Which part of smoke is addictive?=Nicotine|Name ONE disease linked to smoking.=lung cancer, bronchitis or emphysema']);
  topic('45', 'Excretion', [
    'Kidneys|A doctor tests urine.|What should not be in healthy urine?=*glucose/urea/water/salt|Name TWO organs that excrete.=kidneys;lungs;skin{2}|Define excretion.=removal of waste made by the body',
    'Dialysis|A patient’s kidneys have failed.|How does dialysis clean blood?=waste diffuses through a partially permeable membrane|Why is there glucose in the dialysis fluid?=so glucose is not lost|Give ONE other treatment.=kidney transplant']);
  topic('45', 'Reproduction, birth control, HIV and STIs', [
    'HIV|A school talks about HIV.|Name TWO ways HIV spreads.=unprotected sex;shared needles;mother to child;infected blood{2}|What cells does HIV attack?=white blood cells|What medicine controls it?=Antiretrovirals']);
  topic('45', 'Inheritance, variation and selection', [
    'Alleles|Brown eyes (B) are dominant to blue (b).|Cross Bb with bb. What fraction is blue eyed?=half|Define dominant allele.=shows even if only one copy|Where are genes found?=on chromosomes',
    'Moths|Dark moths became common near smoky towns.|Name the process.=Natural selection|Explain.=dark moths hidden on dark bark;more survived and bred|A change in DNA is a…=*mutation/clone/gamete/zygote']);
  topic('45', 'Biotechnology and genetic engineering', [
    'Yeast|Bread dough is left to rise.|Which organism is used?=Yeast|Which gas makes it rise?=Carbon dioxide|Why is it kept warm?=enzymes work faster',
    'Insulin|Bacteria make human insulin.|What is moved into the bacteria?=the human insulin gene|Name the small ring of DNA used.=Plasmid|Give ONE benefit.=large supply of human insulin',
    'Yoghurt|Milk is changed by bacteria.|What do the bacteria make from lactose?=Lactic acid|What does it do to the milk?=thickens it and makes it sour|Why is the milk heated first?=to kill unwanted microbes']);
  topic('45', 'Biodiversity', [
    'Wattle|Black wattle spreads along rivers.|What is an alien invasive species?=brought from elsewhere;spreads and harms|Give ONE harm.=takes water or crowds out local plants|Define biodiversity.=variety of living things',
    'Veld fire|Grass burns every winter.|Give ONE harm of very frequent fires.=kills plants and animals or bares soil|What is habitat?=place where an organism lives|Which lowers biodiversity most?=*destroying habitat/planting local trees/a nature reserve/seed banks']);
  topic('45', 'Energy flow, food webs, nutrient cycles', [
    'Decay|A dead branch rots.|Name TWO kinds of decomposer.=bacteria;fungi|What returns to the soil?=mineral nutrients|What is the source of energy for food chains?=The Sun',
    'Nitrogen|Beans are grown before maize.|What lives in bean root nodules?=nitrogen-fixing bacteria|What do they add to the soil?=nitrogen compounds|Plants take in nitrogen as…=*nitrates/nitrogen gas/proteins/urea']);
  topic('45', 'Pollution', [
    'River|Sewage enters a river.|What happens to oxygen in the water?=it falls|Explain.=bacteria feeding on sewage respire|Name ONE disease spread by dirty water.=cholera',
    'Air|Coal is burned at a power station.|Name the gas that causes acid rain.=Sulfur dioxide|Name a greenhouse gas released.=Carbon dioxide|Give ONE way to reduce air pollution.=filters, cleaner fuel or less burning']);
  topic('45', 'Conservation', [
    'Seeds|A seed bank is built.|What is stored there?=seeds|Why?=to keep species and genes for the future|Define conservation.=protecting and managing living things and habitats',
    'Recycling|A school collects cans and paper.|Name the THREE Rs.=reduce;reuse;recycle|Give ONE benefit of recycling paper.=fewer trees cut|Which is renewable?=*wood/coal/oil/gas']);
  topic('4', 'Living and non-living', [
    'In the garden|There is a rock, a bee and a plant.|Which is not alive?=*rock/bee/plant/none|Name TWO things living things do.=grow;feed;breathe;move;have young{2}|Does a plant grow?=Yes',
    'Seeds|A seed is put in wet cotton.|What will it do if it is alive?=grow|Name ONE thing it needs.=water|Is water a living thing?=No',
    'A toy|A toy car moves fast.|Is it alive?=No|Say why.=it does not grow or feed or have young{1}|Which is alive?=*a mushroom/a cup/a stone/a bell']);
  topic('4', 'Structures of plants and animals', [
    'Parts|Look at a bean plant.|Which part takes in water?=Root|Which part makes food?=Leaf|Which part holds up the leaves?=Stem']);
  topic('4', 'What plants need', [
    'Window|One plant is in a box. One is in the sun.|Which grows better?=the one in the sun|Why?=plants need light|What else do plants need?=water and air',
    'Dry pot|A pot gets no water.|What happens to the plant?=it wilts or dies|Which gas do plants take in to make food?=*carbon dioxide/smoke/helium/steam|Where do roots get water?=soil',
    'Fair test|Thabo grows two bean plants.|He waters only one. What does he test?=need for water|Name ONE thing to keep the same.=light, soil or pot|Which part grows first from a seed?=Root']);
  topic('4', 'Habitats', [
    'Pond|A frog lives at a pond.|What is a habitat?=place where a living thing lives|Name ONE thing the pond gives the frog.=water, food or shelter|Which lives in water?=*fish/goat/dove/lizard',
    'Desert|A desert is hot and dry.|Name a plant that can live there.=aloe or cactus|How does it keep water?=stores it in thick leaves or stems|Is rain common there?=No',
    'Nests|A weaver bird builds a nest.|Why does it need a nest?=to keep eggs and chicks safe|What happens if the trees are cut?=birds lose their homes|Name ONE habitat near you.=garden, veld, river or forest']);
  topic('5', 'Plants and animals on Earth', [
    'Sorting|A list has a protea, a snake and a crab.|Which is a plant?=Protea|Which has a backbone?=Snake|Which has its skeleton outside?=Crab',
    'Many kinds|There are very many kinds of living things.|What do we call an animal with a backbone?=Vertebrate|Name ONE indigenous animal.=springbok, lion or another|Which is an insect?=*ant/spider/worm/snail']);
  topic('5', 'Skeletons', [
    'Bones|Think about your body.|Name ONE job of the skeleton.=support, protect or move|What protects the heart?=Ribs|Where two bones meet is a…=*joint/muscle/skin/nerve',
    'Muscles|You bend your arm.|What pulls the bone?=Muscle|Can a muscle push?=No|What does a snail have for support and safety?=shell']);
  topic('5', 'Food chains', [
    'Chain|Grass, grasshopper, bird.|What does the arrow show?=energy passes from food to eater|Where does grass get energy?=The Sun|Which is the plant eater?=Grasshopper',
    'No grass|A drought kills the grass.|What happens to the grasshoppers?=fewer of them|What happens to birds then?=they have less food|A producer is a…=*plant/lion/bird/frog']);
  topic('5', 'Life cycles', [
    'Frog|A frog lays eggs.|What hatches from the eggs?=Tadpole|Where does a tadpole live?=water|What does it grow into?=frog',
    'Butterfly|A caterpillar eats leaves.|What stage comes next?=Pupa|What comes out of the pupa?=Butterfly|Which comes first?=*egg/pupa/adult/caterpillar',
    'Bean|A bean seed grows.|What is it called when a seed starts to grow?=Germination|Name ONE thing it needs.=water, air or warmth|What does the flower make?=seeds']);
  topic('6', 'Photosynthesis', [
    'Leaves|A plant makes its own food.|What is this called?=Photosynthesis|Which gas does it take in?=Carbon dioxide|Which gas does it give out?=Oxygen',
    'Light|A leaf is covered for two days.|What can it not do there?=make food|What green stuff traps light?=Chlorophyll|Where does water enter a plant?=*roots/flowers/petals/seeds',
    'Food store|A potato is a food store.|What is stored in it?=Starch|What turns blue-black with starch?=Iodine|Why do animals need plants?=for food and oxygen']);
  topic('6', 'Nutrients and nutrition', [
    'Plate|Lunch is pap, beans and spinach.|Which gives energy?=pap|Which gives protein?=beans|What do greens give?=vitamins and minerals',
    'Labels|A packet has a food label.|Name ONE thing it tells you.=ingredients, energy or nutrients|What helps food pass through the gut?=*fibre/sugar/salt/fat|Name ONE illness from too little food.=kwashiorkor, marasmus or scurvy']);
  topic('6', 'Food processing', [
    'Mealies|Maize is made into meal.|What is this change called?=processing|Name ONE step.=drying, shelling or grinding|Why is food processed?=to last longer or be easier to eat',
    'Milk|Fresh milk goes off fast.|What makes it go bad?=germs|How can you slow them?=keep it cold|What is made from sour milk?=*emasi/biltong/jam/bread']);
  topic('6', 'Ecosystems and food webs', [
    'Web|Many food chains join up.|What is this called?=Food web|Name ONE living and ONE non-living part.=living: a plant or animal;non-living: water, soil or air|What breaks down dead things?=fungi and germs',
    'River|A factory puts waste in a river.|Name ONE harm.=fish die or water is unsafe|Who else depends on the river?=people and animals|An animal that hunts is a…=*predator/producer/seed/root']);
  topic('7', 'Biosphere', [
    'Where life is|Life is found in soil, water and air.|What is the biosphere?=all the places on Earth where life is found|Name TWO things living things need.=water;food;air;suitable temperature{2}|Air around Earth is the…=*atmosphere/lithosphere/hydrosphere/core',
    'Life processes|A mushroom grows on a log.|Name TWO life processes.=growth;reproduction;feeding;respiration;excretion;sensing;movement{2}|Is the log still alive?=No|What does the mushroom do to the log?=breaks it down']);
  topic('7', 'Biodiversity', [
    'Sorting|Animals are grouped.|Name TWO groups of vertebrates.=fish;amphibians;reptiles;birds;mammals{2}|Define biodiversity.=the variety of living things|Which is an invertebrate?=*octopus/eel/toad/mouse',
    'Plant groups|A pine and a rose are compared.|Which makes cones?=Pine|Which makes flowers?=Rose|What do both make?=seeds']);
  topic('7', 'Sexual reproduction', [
    'Flower|A bee visits a flower.|What does the bee carry?=pollen|What is this called?=Pollination|What joins with the ovule nucleus?=the pollen nucleus',
    'People|Bodies change at puberty.|Name ONE change.=breasts, voice, body hair or periods{1}|Which cells join at fertilisation?=sperm;egg|Where does a baby grow?=*uterus/stomach/ovary/bladder']);
  topic('7', 'Variation', [
    'Class|Learners are different.|What is variation?=differences between living things of one kind|Name ONE feature passed from parents.=eye colour or blood group|Name ONE changed by the way we live.=language, scars or body mass',
    'Heights|Heights are measured in a class.|Which graph shows them best?=*histogram/pie chart/map/table only|Is height only from genes?=No|Name ONE other cause.=food or health',
    'Puppies|Puppies from one litter look unlike each other.|Why?=each gets a different mix of genes|What carries genes?=chromosomes|Is a clipped tail passed on?=No']);
  topic('8', 'Photosynthesis and respiration', [
    'Equations|Plants make and use glucose.|Write the word equation for respiration.=glucose and oxygen;make carbon dioxide and water|When do plants respire?=all the time|Which releases energy?=*respiration/photosynthesis/evaporation/pollination',
    'Jar|A plant and a mouse share a sealed jar in light.|What gas does the plant give the mouse?=Oxygen|What gas does the mouse give the plant?=Carbon dioxide|What happens to the plant in the dark?=it only respires']);
  topic('8', 'Ecosystems', [
    'Veld|An ecosystem has many parts.|Define ecosystem.=living things and their surroundings working together|Name TWO non-living factors.=water;light;soil;temperature;air{2}|What is a consumer?=a living thing that eats others',
    'Poaching|Rhino are hunted for horns.|What is this illegal hunting called?=Poaching|Give ONE effect.=fewer rhino or an upset food web|Vultures are…=*scavengers/producers/herbivores/decomposers']);
  topic('8', 'Micro-organisms', [
    'Germs|Some microbes help and some harm.|Name TWO kinds of micro-organism.=bacteria;viruses;fungi;protists{2}|Give ONE helpful use.=bread, yoghurt, medicine or decay|Which causes colds?=*virus/bacterium/fungus/worm',
    'Mouldy bread|Bread is left in a warm damp bag.|What grows on it?=Mould, a fungus|Name TWO conditions that helped.=warmth;moisture|How could it be slowed?=keep it cool and dry']);
  topic('9', 'Cells', [
    'Onion|A learner views onion skin.|Which instrument is used?=Microscope|Name TWO parts seen.=cell wall;nucleus;cytoplasm;vacuole{2}|What controls the cell?=Nucleus',
    'Compare|Animal and plant cells are drawn.|Name ONE part both have.=nucleus, membrane or cytoplasm{1}|Which has a cell wall?=*plant cell/animal cell/both/neither|What do chloroplasts do?=make food using light']);
  topic('9', 'Body systems', [
    'Teamwork|Running uses many systems.|Name the system that moves you.=Muscles and skeleton|Name the system that brings oxygen into the body.=Respiratory|Which system carries oxygen round?=Circulatory']);
  topic('9', 'Human reproduction', [
    'Cycle|The menstrual cycle repeats.|About how long is an average cycle?=28 days|What happens at ovulation?=an egg is released from an ovary|What is shed during a period?=lining of the uterus',
    'Choices|A clinic explains contraception.|What does contraception prevent?=pregnancy|Which also protects against HIV?=*condom/pill/injection/implant|Where does fertilisation happen?=Oviduct']);
  topic('9', 'Circulation and breathing', [
    'Heart|Blood goes round the body.|What pumps it?=Heart|Which vessels take blood away from the heart?=Arteries|Which blood cells carry oxygen?=Red blood cells',
    'Lungs|Air is breathed in.|Where does oxygen pass into blood?=Alveoli|What does the diaphragm do when you breathe in?=contracts and flattens|Breathed-out air has more…=*carbon dioxide/oxygen/helium/argon',
    'Pulse|A learner takes a pulse before and after running.|What happens to the pulse rate?=it rises|Why?=muscles need more oxygen and glucose|Name ONE habit that harms the heart or lungs.=smoking or little exercise']);
  topic('9', 'Digestion', [
    'Enzymes|Food is broken down.|What do enzymes do in digestion?=break large molecules into small ones|Where is most food absorbed?=Small intestine|Saliva digests…=*starch/protein/fat/fibre',
    'Path|A meal travels through the gut.|Name the tube from mouth to stomach.=Oesophagus|What is taken back in the large intestine?=water|Name ONE job of the liver.=makes bile or stores glucose']);
  topic('10', 'Chemistry of life', ['Enzyme test|Washing powder is tested at two temperatures.|Which enzyme removes egg stain?=Protease|Explain why very hot water lowers its effect.=enzyme denatured;active site changes|Proteins are chains of what?=Amino acids']);
  topic('10', 'Cells', ['Scopes|A cell is studied with two microscopes.|Which shows ribosomes?=*electron microscope/light microscope/hand lens/naked eye|Name the organelle that packages proteins.=Golgi body|Name TWO plastids.=chloroplast;chromoplast;leucoplast{2}']);
  topic('10', 'Mitosis', ['Growth|A root tip has dividing cells.|How many cells come from one division?=two|How do their chromosomes compare with the parent cell?=same number and identical|What is cancer?=uncontrolled cell division']);
  topic('10', 'Plant and animal tissues', ['Sorting|Xylem, muscle and epithelium are compared.|Which carries water?=Xylem|What does muscle tissue do?=contracts|Give ONE job of epithelium.=covers, protects, absorbs or secretes']);
  topic('10', 'Leaf', ['Section|A leaf is cut across.|What does the waxy cuticle do?=reduces water loss|What controls the size of a stoma?=Guard cells|Why is the spongy layer full of air spaces?=gases diffuse easily',
    'Gases|A leaf is in bright light.|Which gas moves out most?=Oxygen|Through which pores?=Stomata|Where are most chloroplasts?=*palisade mesophyll/cuticle/xylem/epidermis']);
  topic('10', 'Support and transport in plants', ['Xylem|A stem is cut.|Which substance strengthens xylem walls?=Lignin|Name TWO forces that help water rise.=transpiration pull;root pressure;capillarity{2}|What holds up a soft young stem?=turgid cells']);
  topic('10', 'Support in animals', ['Disease|An old person breaks a hip easily.|Name a likely bone condition.=Osteoporosis|What covers bone ends in a joint?=cartilage|Which joint is at the knee?=*hinge/ball and socket/pivot/fixed']);
  topic('10', 'Transport in mammals', ['Treatment|A coronary artery is narrowed.|Why is this dangerous?=heart muscle gets too little oxygen|Name TWO treatments.=stent;bypass surgery;medicine{2}|Where is lymph returned?=to the blood near the neck']);
  topic('10', 'Biodiversity and classification', ['Names|A plant is found only in the Cape.|What word describes this?=Endemic|Who began two-part names?=Linnaeus|Which level comes just before species?=Genus',
    'Kingdoms|A mushroom is classified.|To which kingdom does it belong?=Fungi|How does it feed?=absorbs food from dead matter|Which has no nucleus?=*bacterium/mushroom/moss/worm']);
  topic('10', 'History of life', ['Extinctions|The fossil record shows mass extinctions.|Which era ended when dinosaurs died out?=Mesozoic|What may be driving a sixth extinction?=human activity|Name ONE South African living fossil.=Coelacanth']);
  topic('11', 'Photosynthesis', ['Factors|A graph of rate against light levels off.|Why does it level off?=another factor is limiting|Name ONE such factor.=carbon dioxide or temperature|The light phase occurs in the…=*grana/stroma/nucleus/cytoplasm']);
  topic('11', 'Respiration', ['Without oxygen|Muscles and yeast respire without oxygen.|Name the product in muscle.=Lactic acid|Name the TWO products in yeast.=alcohol;carbon dioxide|Which stage happens in both?=Glycolysis']);
  topic('11', 'Gas exchange', ['Asthma|A learner has asthma.|What happens to the bronchioles in an attack?=they narrow and fill with mucus|Name ONE trigger.=dust, pollen, smoke or cold air|Which flap stops food entering the airway?=Epiglottis']);
  topic('11', 'Excretion', ['Hormones|A person drinks very little.|Which hormone rises?=ADH|What does it do to the collecting duct?=lets more water be taken back|Which hormone controls salt?=*aldosterone/insulin/adrenaline/thyroxin']);
  topic('11', 'Population ecology', ['Succession|A field is left after ploughing.|What kind of succession follows?=Secondary|Name the first community.=Pioneer community|What is the stable last stage?=Climax community']);
  topic('11', 'Micro-organisms', ['Diseases|Rabies, rust and cholera are listed.|Which is bacterial?=Cholera|How does rabies spread?=bite of an infected animal|Antibiotics cannot treat…=*viruses/bacteria/both/neither']);
  topic('11', 'Plant diversity and reproduction', ['Spores and seeds|A fern and a pine are compared.|How does a fern spread?=by spores|Where are pine seeds made?=in cones|Which birds pollinate many aloes?=Sunbirds']);
  topic('11', 'Animal diversity', ['Layers|Sponges, jellyfish and worms are compared.|How many tissue layers does a jellyfish have?=two|What gut does a roundworm have?=mouth and anus|Which has no true tissues?=*sponge/earthworm/insect/fish']);
  topic('11', 'Human impact', ['Water|A town pumps many boreholes.|What is an aquifer?=rock that holds water underground|What happens if pumping beats recharge?=water level falls and wells run dry|What is thermal pollution?=warm water released into rivers']);
  topic('12', 'Reproduction in vertebrates', ['Eggs|A bird lays a shelled egg.|Is fertilisation internal or external?=Internal|What does the shell do?=protects and stops drying|Which animals mostly use external fertilisation?=*fish/birds/mammals/reptiles']);
  topic('12', 'Human reproduction', ['Early stages|A zygote travels down the oviduct.|What division does it undergo?=Mitosis|What hollow ball implants?=Blastocyst|Which membrane holds fluid round the fetus?=Amnion']);
  topic('12', 'Endocrine system', ['Glands|A table of glands is shown.|Which gland makes adrenaline?=Adrenal|Which makes growth hormone?=Pituitary|How do hormones travel?=in the blood',
    'Thyroid|A patient is tired, gains weight and has low thyroxin.|Name the condition.=Hypothyroidism|What happens to TSH?=it rises|Which mineral is needed to make thyroxin?=*iodine/iron/calcium/zinc']);
  topic('12', 'Homeostasis', ['Glucose|Blood glucose falls between meals.|Which hormone is released?=Glucagon|What does the liver do?=breaks down glycogen to glucose|What kind of control is this?=Negative feedback',
    'Heat|A player runs on a hot day.|Where is the temperature control centre?=Hypothalamus|What do skin arterioles do?=widen|How does sweat cool?=heat is used to evaporate it']);
  topic('12', 'Plant responses', ['Light|A shoot bends to a window.|Name the response.=Positive phototropism|Which hormone is involved?=Auxin|On which side do cells grow longer?=shaded side']);
  topic('12', 'Human impact (taught in Gr 11)', ['Ozone|The ozone layer is discussed.|What does it block?=ultraviolet light|Name the gases that damaged it.=CFCs|Which is a greenhouse gas?=*methane/nitrogen/oxygen/argon',
    'Food|A region faces food shortage.|Define food security.=everyone has enough safe food at all times|Give TWO threats to it.=drought;soil erosion;monoculture pests;food waste{2}|Why is losing wild crop varieties a risk?=fewer genes to breed from']);
  topic('4', 'Structures of plants and animals', ['Animal parts|A bird and a fish move.|What does a bird use to fly?=Wings|What does a fish use to swim?=Fins|Which part of a plant makes seeds?=*flower/root/stem/leaf']);
  topic('12', 'Homeostasis', ['Exercise and control|An athlete runs for an hour in the heat without drinking.|Define homeostasis.=keeping the internal environment constant;within narrow limits|Explain how the skin lowers body temperature.=hypothalamus detects warm blood;arterioles widen;more heat radiates from the skin;sweat evaporates and cools|Explain the change in ADH and in urine.=water potential of blood falls;more ADH released;more water taken back in collecting ducts;less, darker urine|Explain how blood glucose is kept up during the run.=glucagon released;liver changes glycogen to glucose']);
  topic('12', 'Nervous system and senses', ['Crossing the road|A learner hears a car, sees it and jumps back.|Name the receptors for sound and for light.=hair cells in the cochlea;rods and cones in the retina|Describe the path of an impulse in a reflex arc.=receptor;sensory neurone;relay neurone;motor neurone to effector|Explain how the eye focuses on the near road then the far car.=ciliary muscles relax;ligaments tighten;lens becomes flatter|Name TWO effects of the sympathetic system now.=heart beats faster;pupils widen;airways widen;digestion slows{2}']);
  topic('12', 'Human reproduction', ['Cycle and pregnancy|A woman has a 28-day cycle and then becomes pregnant.|Name the hormones from the pituitary in the cycle.=FSH;LH|Describe events in the ovary from day 1 to day 15.=follicle grows;makes oestrogen;LH surge;ovulation|Explain why menstruation stops in pregnancy.=corpus luteum stays;progesterone stays high;lining of uterus kept|State TWO jobs of the placenta.=passes oxygen and food to the fetus;removes wastes;makes hormones{2}']);
  topic('12', 'Plant responses', ['Seedlings|Seedlings are lit from one side. Some have their tips removed.|State the result for each group.=with tips: bend to light;without tips: no bending|Explain the bending.=auxin made in the tip;moves to the shaded side;those cells grow longer|Why must the groups have the same water and temperature?=fair test;only the tip differs']);
  topic('10', 'Chemistry of life', ['Food molecules|A learner tests a seed for food.|Describe the tests for starch and for protein, with results.=iodine;blue-black;biuret;purple|Distinguish between a monosaccharide and a polysaccharide.=one sugar unit;many units joined|Explain why enzymes are specific.=active site has a shape;only a complementary substrate fits|State TWO jobs of water in cells.=solvent;reactions;transport;temperature{2}']);
  topic('10', 'Cells', ['Organelles at work|A gland cell makes and releases a protein.|Name the organelles that make, package and power this.=ribosome;Golgi body;mitochondrion|Explain why this cell has much rough endoplasmic reticulum.=carries ribosomes;moves the proteins made|Distinguish diffusion from active transport.=diffusion goes down a gradient, no energy;active transport goes against it using energy|A cell 0.02 mm long is drawn 40 mm long. Find the magnification.=40 ÷ 0.02;2000 times']);
  topic('10', 'Mitosis', ['Cell cycle|A root tip is squashed and stained.|Why is a root tip used?=cells there divide often|Describe what happens in metaphase and anaphase.=chromosomes line up at the middle;spindle fibres attach;chromatids pulled apart;to opposite poles|State THREE uses of mitosis.=growth;repair;replacement;asexual reproduction{3}|Explain how cancer differs from normal division.=uncontrolled;forms a tumour']);
  topic('10', 'Plant and animal tissues', ['Tissues and health|A stem section and a muscle are studied.|Name TWO permanent plant tissues and a job of each.=xylem carries water;phloem carries sugar|Explain how xylem vessels are suited to their job.=dead hollow tubes;no end walls;lignin for strength|State TWO jobs of blood as a tissue.=transport;defence;clotting{2}|Give ONE use of stem cells and ONE ethical concern.=repair damaged tissue;use of embryos']);
  topic('10', 'Leaf', ['Leaf design|A leaf is broad, thin and green.|Explain how being broad and thin helps.=large area to catch light;short distance for gases|Describe the job of guard cells.=change shape;open and close stomata;control water loss|Where is most photosynthesis, and why there?=palisade mesophyll;many chloroplasts;near the top']);
  topic('10', 'Support and transport in plants', ['Water on the move|A potometer is set in still and then moving air.|Predict and explain the change in moving air.=faster uptake;water vapour removed;steeper gradient|Describe how water moves from soil to leaf.=osmosis into root hairs;across cortex;up xylem;pulled by transpiration|Name TWO other forces that help.=root pressure;capillarity|Explain what annual rings show.=one ring a year;width shows good or poor seasons']);
  topic('10', 'Support in animals', ['Moving an arm|A learner throws a ball.|Name TWO kinds of joint in the arm.=ball and socket;hinge|Describe how the biceps and triceps work.=antagonistic pair;biceps contracts to bend;triceps contracts to straighten|Distinguish tendons from ligaments.=tendon joins muscle to bone;ligament joins bone to bone|Give TWO advantages of an endoskeleton.=grows with the body;allows flexible movement;no moulting{2}']);
  topic('10', 'Transport in mammals', ['Circulation|A doctor listens to a heart.|What makes the two sounds?=atrioventricular valves close;semilunar valves close|Trace blood from vena cava to lungs.=right atrium;right ventricle;pulmonary artery|Explain what happens to the pulse in exercise and why.=rises;muscles need more oxygen and glucose|Explain how tissue fluid forms and returns.=pressure pushes fluid out;much returns to capillaries;rest goes into lymph']);
  topic('10', 'Biosphere to ecosystems', ['A field trip|Learners compare two sides of a valley.|Name the THREE non-living spheres.=lithosphere;hydrosphere;atmosphere|Explain why the north-facing slope is drier.=more direct sun;more evaporation|Name TWO soil factors and how to measure one.=pH;humus;texture{2}|Draw conclusions: why do plants differ?=different temperature;different water']);
  topic('10', 'Biodiversity and classification', ['Naming a find|A new plant is found on one mountain.|Name the seven levels from kingdom to species.=kingdom, phylum, class;order, family;genus, species|What do we call a species found nowhere else?=Endemic|State TWO differences between plants and fungi.=plants photosynthesise;plant walls are cellulose;fungi absorb food{2}|Why are two-part names useful?=same name everywhere;avoids confusion']);
  topic('10', 'History of life', ['Reading rocks|Glossopteris leaves are found in Karoo rock.|Explain relative dating.=lower layers are older;laid down first|A sample has one eighth of its carbon-14. Find its age.=three half-lives;17,190 years|Explain how these fossils support continental drift.=same fossils on separate continents;they were once joined|Name ONE threat that may cause a sixth extinction.=habitat loss, climate change, pollution or hunting']);
  topic('11', 'Photosynthesis', ['Glasshouse|A grower raises carbon dioxide in a glasshouse.|Write the equation in words.=carbon dioxide and water;light and chlorophyll;glucose and oxygen|Explain why the rate rises then levels off.=carbon dioxide was limiting;then light or temperature limits|Describe the light-dependent phase.=in grana;water split;oxygen released;ATP and hydrogen carriers made|Describe the light-independent phase.=in stroma;carbon dioxide built into sugar']);
  topic('11', 'Animal nutrition', ['A meal|A learner eats bread and eggs.|Name the enzymes that digest starch and protein.=amylase;protease|Describe how a villus is suited to absorption.=thin wall;many capillaries;lacteal;microvilli|Explain what the liver does with extra glucose and amino acids.=stores glucose as glycogen;deamination;urea made|Explain kwashiorkor.=too little protein;swelling']);
  topic('11', 'Respiration', ['Energy release|Yeast and muscle cells are compared.|Name the stages of aerobic respiration.=glycolysis;Krebs cycle;oxidative phosphorylation|State where each happens.=cytoplasm;matrix;inner membrane|Compare the products of anaerobic respiration.=muscle: lactic acid;yeast: alcohol and carbon dioxide|Explain the oxygen debt.=oxygen needed after exercise;to remove lactic acid']);
  topic('11', 'Gas exchange', ['Lungs|A smoker is short of breath.|List the path of air from nose to alveoli.=trachea;bronchi;bronchioles;alveoli|Describe inhalation.=intercostals contract;diaphragm flattens;volume rises;pressure falls|Explain the effect of emphysema.=alveoli walls break;less surface;less oxygen absorbed|Name TWO effects of high altitude.=faster breathing;more red blood cells later']);
  topic('11', 'Excretion', ['Nephron|A diagram of a nephron is given.|Describe ultrafiltration.=high pressure in glomerulus;small molecules forced into the capsule;proteins stay|Describe reabsorption of glucose and water.=glucose by active transport;in proximal tubule;water by osmosis;collecting duct|Explain how dialysis works.=partially permeable membrane;urea diffuses out|Name TWO causes of kidney failure.=high blood pressure;diabetes;painkiller overuse;bilharzia{2}']);
  topic('11', 'Population ecology', ['Growth|Rabbits are released on an island.|Name the phases of logistic growth.=lag;exponential;stationary|Explain what carrying capacity means.=largest number the area can support;for a long time|Distinguish intraspecific from interspecific competition.=within one species;between species|Give ONE argument for and ONE against culling.=for: protects habitat;against: kills healthy animals|Describe primary succession.=pioneers on bare rock;soil forms;climax community']);
  topic('11', 'Micro-organisms', ['Friends and foes|A poster shows microbes.|Give TWO differences between viruses and bacteria.=viruses are not cells;bacteria have ribosomes;antibiotics only act on bacteria{2}|Name one disease caused by a virus, a bacterium and a fungus.=rabies;cholera or anthrax;athlete’s foot or rust|Describe THREE uses of microbes.=bread;beer or wine;cheese;medicine;decay{3}|Explain how vaccination protects.=antigens given;memory cells;fast response']);
  topic('11', 'Plant diversity and reproduction', ['Four plants|Moss, fern, pine and sunflower.|State which have true roots.=fern, pine, sunflower|State which make spores and which seeds.=spores: moss and fern;seeds: pine and sunflower|Describe TWO features of bird-pollinated flowers.=strong tube;bright colour;much nectar{2}|Explain why seeds help plants on dry land.=protect the embryo;food store;can wait for water']);
  topic('11', 'Animal diversity', ['Body plans|Six phyla are compared.|Define bilateral symmetry.=two matching halves along one line|Explain the advantage of cephalisation.=sense organs at the front;meets the surroundings first|Compare the guts of a flatworm and an earthworm.=flatworm: one opening;earthworm: mouth and anus|State TWO features of arthropods.=exoskeleton;jointed legs;segments{2}']);
  topic('11', 'Human impact', ['Land and water|A district plans a new farm and dam.|Explain TWO harms of monoculture.=less biodiversity;pests spread;soil minerals used up{2}|Describe how fertiliser causes eutrophication.=algae bloom;plants die;bacteria use oxygen;fish die|Name TWO alien plant control methods.=mechanical;chemical;biological{2}|Explain how to manage a landfill safely.=lined;covered;liquid and gas collected{2}']);
  // practical-style questions (IGCSE Paper 6 and EGCSE Paper 4)
  const PRACTICAL = [
    'Food testing|You are given milk, apple juice and egg white.|Describe how to test each for protein and the result.=add biuret reagent;purple means protein|Describe a safe way to heat a Benedict’s test.=use a water bath;wear eye protection|Name the solution that tests for starch.=Iodine|State how to make the test on three foods fair.=same volume of food;same volume of reagent',
    'Osmosis in potato|Five potato strips go into five sugar solutions for 30 minutes.|Name the independent variable.=Concentration of sugar solution|Name the dependent variable.=Change in mass or length|State TWO variables to keep the same.=size of strip;time;temperature;volume{2}|Why blot the strips before weighing?=removes surface water|How would you find the concentration inside the cells?=plot a graph;read where change is zero',
    'Enzyme and temperature|Amylase and starch are kept at five temperatures.|How can you tell when starch is gone?=sample into iodine every minute;stays orange-brown|State TWO controls.=volume of enzyme;volume of starch;pH{2}|Why warm both tubes before mixing?=start at the right temperature|Name the columns of a results table.=temperature in °C;time in minutes|Suggest ONE improvement.=repeat and take a mean',
    'Drawing a leaf|You draw a leaf from a specimen.|State THREE rules for a biological drawing.=sharp pencil;clear single lines;no shading;large;labels with ruled lines{3}|The leaf is 50 mm and your drawing 150 mm. Find the magnification.=150 ÷ 50;3 times',
    'Germination|Seeds are kept wet, dry and in boiled water under oil.|Which seeds germinate?=wet seeds with air|Why is the water boiled and covered with oil?=removes and keeps out oxygen|Name TWO conditions tested.=water;oxygen|How many seeds would you use, and why?=many;some may be dead'];
  topic('45', 'Investigations (skills)', PRACTICAL);
  topic('ig', 'Investigations (skills)', PRACTICAL);
  // extra multiple choice for the IGCSE multiple choice paper
  topic('ig', 'Multiple choice', ['Quick checks A|Choose one answer for each.|Which is found in bacteria and plant cells?=*cell wall/nucleus/chloroplast/mitochondrion|Which moves by osmosis?=*water/glucose/oxygen/starch|Bile is stored in the…=*gall bladder/liver/pancreas/stomach|Which vessel carries oxygenated blood from the lungs?=*pulmonary vein/pulmonary artery/vena cava/renal vein|Which gas do plants take in for photosynthesis?=*carbon dioxide/oxygen/nitrogen/hydrogen|Which is a hormone?=*insulin/amylase/haemoglobin/starch|Water moves up a plant in the…=*xylem/phloem/cuticle/cortex only|HIV is a…=*virus/bacterium/fungus/protoctist|Which carries genetic information?=*DNA/glycogen/lipid/cellulose|A producer is usually a…=*green plant/herbivore/decomposer/carnivore|Which is made in anaerobic respiration in yeast?=*ethanol/lactic acid/glycogen/urea',
    'Quick checks B|Choose one answer for each.|The site of fertilisation in people is the…=*oviduct/ovary/uterus/cervix|Which part of the eye controls pupil size?=*iris/lens/retina/cornea|Which enzyme joins DNA?=*ligase/lipase/amylase/protease|A dominant allele…=*shows when only one copy is present/is always common/is always helpful/skips a generation|Which causes acid rain?=*sulfur dioxide/oxygen/argon/water vapour|Insulin lowers the level of…=*glucose in the blood/salt in urine/oxygen in blood/water in cells|Which blood part engulfs germs?=*phagocyte/platelet/red cell/plasma|The growing tip of a shoot makes…=*auxin/insulin/adrenaline/pepsin|Mitosis makes cells that are…=*genetically identical/half the number/all different/without nuclei|Excess amino acids are broken down in the…=*liver/kidney/bladder/lung|Which gas is exhaled more than inhaled?=*carbon dioxide/oxygen/nitrogen/neon']);
  // ---------- practice papers in the current formats: marks and minutes as the exam boards set them ----------
  const G10a = ['Chemistry of life', 'Cells', 'Mitosis', 'Plant and animal tissues', 'Leaf'], G10b = ['Support and transport in plants', 'Support in animals', 'Transport in mammals', 'Biosphere to ecosystems', 'Biodiversity and classification', 'History of life'];
  const G11a = ['Photosynthesis', 'Animal nutrition', 'Respiration', 'Gas exchange', 'Excretion'], G11b = ['Population ecology', 'Micro-organisms', 'Plant diversity and reproduction', 'Animal diversity', 'Human impact'];
  const G12a = ['Reproduction in vertebrates', 'Human reproduction', 'Nervous system and senses', 'Endocrine system', 'Homeostasis', 'Plant responses', 'Human impact (taught in Gr 11)'], G12b = ['DNA: code of life', 'Meiosis', 'Genetics and inheritance', 'Natural selection', 'Human evolution', 'Evolution'];
  const sat = q => q.topic !== 'Investigations (skills)' && q.topic !== 'Multiple choice';
  const P = (id, grade, name, marks, minutes, pick) => ({ id, grade, name, marks, minutes, pick });
  const of = (grade, list) => q => q.grade === grade && list.includes(q.topic);
  window.GL_PAPERS = [P('g10p1', '10', 'Grade 10 Paper 1', 150, 150, of('10', G10a)), P('g10p2', '10', 'Grade 10 Paper 2', 150, 150, of('10', G10b)), P('g11p1', '11', 'Grade 11 Paper 1', 150, 150, of('11', G11a)), P('g11p2', '11', 'Grade 11 Paper 2', 150, 150, of('11', G11b)),
    P('g12p1', '12', 'Grade 12 Paper 1', 150, 150, of('12', G12a)), P('g12p2', '12', 'Grade 12 Paper 2', 150, 150, of('12', G12b)),
    P('ig2', 'ig', 'IGCSE 0610 multiple choice (Paper 2 style)', 40, 45, null), P('ig4', 'ig', 'IGCSE 0610 theory (Paper 4 style)', 80, 75, q => q.grade === 'ig' && sat(q)), P('ig6', 'ig', 'IGCSE 0610 alternative to practical (Paper 6 style)', 40, 60, q => q.grade === 'ig' && !sat(q) && q.topic !== 'Multiple choice'),
    P('eg1', '45', 'EGCSE 6884 short answers (Paper 1 style)', 40, 60, q => q.grade === '45' && sat(q) && q.parts.every(x => x.t !== 'mc')), P('eg2', '45', 'EGCSE 6884 structured questions (Paper 2 style)', 80, 75, q => q.grade === '45' && sat(q)), P('eg4', '45', 'EGCSE 6884 alternative to practical (Paper 4 style)', 40, 60, q => q.grade === '45' && !sat(q))];
  const total = q => q.parts.reduce((a, x) => a + x.m, 0);
  // questions that add up to exactly the paper's marks, the longer and later ones first
  window.GL_COMPOSE = paper => {
    if (!paper.pick) { const parts = []; for (const q of N) if (q.grade === paper.grade) for (const x of q.parts) if (x.t === 'mc' && parts.length < paper.marks) parts.push(Object.assign({}, x, { n: String(parts.length + 1) }));
      return [{ id: paper.id, grade: paper.grade, topic: 'Multiple choice', title: paper.name, intro: 'Choose one answer for each question.', parts }]; }
    const pool = N.filter(paper.pick).sort((a, b) => total(b) - total(a)), reach = new Map([[0, []]]);
    for (const q of pool) for (const [sum, qs] of [...reach]) { const s = sum + total(q); if (s <= paper.marks && !reach.has(s)) reach.set(s, [...qs, q]); }
    return reach.get(Math.max(...reach.keys()));
  };

  topic('10', 'Chemistry of life', ['Fats in food|Two fats are compared.|What are fats made from?=glycerol;fatty acids|Which fat is liquid at room temperature, and why?=unsaturated;it has double bonds|Name TWO micro elements and one job of each.=iron for haemoglobin;iodine for thyroxin|Why are too many saturated fats a concern?=raise the risk of blocked arteries', 'Enzyme graph|Rate is measured from 0 to 60 °C.|Describe the shape of the graph.=rises;reaches a peak;falls sharply|Explain the fall.=denatured;active site changes|Name the best temperature for human enzymes.=37 °C|Give ONE other factor that changes rate.=pH']);
  topic('10', 'Cells', ['Membranes|A cell sits in salty water.|Describe the structure of the cell membrane.=two layers of phospholipid;proteins set in it|Predict and explain what happens to the cell.=loses water;by osmosis;shrinks|Name TWO things that cross by diffusion.=oxygen;carbon dioxide|Name ONE thing taken in using energy.=glucose or mineral ions', 'Microscope work|A learner prepares an onion slide.|Why use a thin layer?=light can pass through|Why add stain?=to make parts easier to see|How is the cover slip lowered, and why?=at an angle;to avoid air bubbles|Name TWO parts seen at low power.=cell wall;nucleus']);
  topic('10', 'Leaf', ['Water and gas|A leaf is coated with grease on the lower side.|Predict the effect on water loss.=much less water lost|Explain.=most stomata are on the lower side;grease blocks them|What happens to photosynthesis, and why?=falls;less carbon dioxide gets in|Name the tissue that carries water to the leaf.=xylem']);
  topic('10', 'History of life', ['Eras|A timeline shows three eras.|Name ONE group that appeared in each of the Palaeozoic, Mesozoic and Cenozoic.=fish or land plants;dinosaurs or birds;humans or many mammals|What happened at the end of the Palaeozoic?=largest mass extinction|Name a South African fossil of that time.=Lystrosaurus or Glossopteris']);
  topic('10', 'Support in animals', ['Skeleton types|An earthworm, a crab and a frog move.|Name the skeleton type of each.=hydrostatic;exoskeleton;endoskeleton|Give ONE problem of an exoskeleton.=must moult to grow|What do bones store?=calcium and phosphate|Name ONE joint disease.=arthritis']);
  topic('11', 'Photosynthesis', ['Starch test|A plant is tested for starch.|Why is it destarched first?=so any starch found is new|Describe the steps of the test.=boil;warm in ethanol;rinse;add iodine|Name the colour that shows starch.=blue-black|Why is part of a leaf covered?=as a control;to show light is needed']);
  topic('11', 'Respiration', ['Seeds in a flask|Germinating peas give off a gas.|Name the gas and a test for it.=carbon dioxide;limewater turns cloudy|Why use boiled peas as well?=control;they do not respire|What else is released?=energy as heat|Write the word equation.=glucose and oxygen;carbon dioxide and water']);
  topic('11', 'Population ecology', ['Counting|A field is sampled with quadrats.|Why place them at random?=to avoid bias|Ten quadrats of 1 m² hold 30 plants. Estimate the number in 500 m².=3 per m²;1500|State TWO factors that limit plant numbers.=light;water;space;minerals{2}|Name the gain for both in mutualism, with an example.=both benefit;bee and flower']);
  topic('11', 'Micro-organisms', ['Cholera outbreak|A village well is dirty.|Name the kind of organism that causes cholera.=bacterium|Explain how it causes diarrhoea.=toxin;salt moves into the gut;water follows by osmosis|Name TWO ways to prevent spread.=clean water;hand washing;safe toilets{2}|Why is rehydration needed?=replaces lost water and salts']);
  topic('11', 'Plant diversity and reproduction', ['Pollen to seed|A flower is pollinated by a bee.|Describe what happens after pollen lands.=pollen tube grows;down the style;male nucleus reaches the ovule;nuclei join|What do the ovule and ovary become?=seed;fruit|Give ONE advantage of cross-pollination.=more variation']);
  topic('11', 'Animal diversity', ['Sorting animals|A sponge, a snail and a bird.|Which has no true tissues?=sponge|Name the phylum of the snail.=molluscs|Describe the bird’s blood system.=closed;blood stays in vessels|State TWO features of chordates.=notochord;backbone in most;nerve cord{2}']);
  topic('12', 'Homeostasis', ['Salt|A person eats very salty food.|Name the hormone that controls salt.=aldosterone|Explain the change.=less released;more salt leaves in urine|Why does the person feel thirsty?=blood water potential falls']);
  topic('45', 'Investigations (skills)', ['Transpiration|Two shoots stand in still and moving air.|Name the apparatus that measures water uptake.=potometer|Predict the result.=faster uptake in moving air|Name TWO controls.=same leaf area;same temperature|Why repeat?=more reliable|Why cut the shoot under water?=stops air entering the xylem']);
  topic('ig', 'Investigations (skills)', ['Vitamin C|Three juices are compared with DCPIP.|What is the colour change?=blue to colourless|How do you compare the juices?=count drops needed;fewer drops means more vitamin C|Name TWO controls.=volume of DCPIP;concentration or size of drop|Why repeat?=to take a mean|Name ONE safety step.=wear eye protection']);
  topic('10', 'Mitosis', ['Two cells|A skin cell divides.|How many cells result?=two|How do they compare with the parent?=identical chromosomes|Name the division of the cytoplasm.=Cytokinesis']);
  topic('10', 'Transport in mammals', ['Vessels|An artery and a vein are cut across.|Which has the thicker wall?=artery|Why?=carries blood at high pressure|Which has valves?=vein|Why?=stops backflow']);
  topic('11', 'Gas exchange', ['Fish|A fish pumps water over its gills.|Name TWO features of gills.=thin filaments;large surface;good blood supply{2}|What is breathed in from the water?=oxygen']);
  topic('11', 'Animal diversity', ['Symmetry|A starfish and a worm are compared.|What symmetry has the adult starfish?=radial|What symmetry has the worm?=bilateral|Which has a head?=worm', 'Guts|A jellyfish and an insect feed.|How many openings has each gut?=jellyfish one;insect two|Give ONE advantage of a gut with two openings.=food moves one way|Name the insect’s skeleton.=exoskeleton']);
  topic('11', 'Human impact', ['Carbon|A family uses 300 kWh in a month.|About how much carbon dioxide is that, at 1 kg a kWh?=300 kg|Name ONE way to lower it.=use less electricity or solar power|Which gas do cattle release?=methane']);
  topic('45', 'Investigations (skills)', ['Reading a scale|A thermometer and measuring cylinder are used.|At what level do you read the cylinder?=eye level at the bottom of the meniscus', 'Repeats|A result is 12, 14 and 13.|Calculate the mean.=13|Why take a mean?=reduces the effect of odd results']);
  topic('11', 'Population ecology', ['Births|A herd changes in size.|Name TWO causes of change besides births.=deaths;immigration or emigration']);
  // number the parts
  for (const q of N) { q.grade = q.grade || '12'; q.parts.forEach((p, i) => { p.n = (N.indexOf(q) + 1) + '.' + (i + 1); p.m = p.m || 1; }); }
})();
