// Lessons and exam-style questions for the deeper biology labs. All written fresh for Genome Lab, not past papers.
(function () {
  const L = window.GL_LESSONS, N = window.GL_NSC;
  // the first choice given is the right one; it is moved in a repeatable way so it cannot be guessed
  let turn = 0; const mix = o => { const right = o[0], rest = o.slice(1), a = (turn++ * 3 + 2) % o.length; rest.splice(a, 0, right); return { o: rest, a }; };
  const MC = (q, o, why) => ({ t: 'mc', q, ...mix(o), m: 1, g: [why] });
  const T = (q, ans) => ({ t: 'term', q, g: [ans], m: 1 });
  const W = (q, g, m) => ({ t: 'w', q, g, m: m || g.length });
  const ex = (id, grade, topic, title, intro, parts) => N.push({ id, grade, topic, title, intro, parts });
  // lesson: quiz items are [question, right, wrong, wrong, wrong, why]; written is [question, model, points]
  const lesson = (id, lab, title, tags, steps, quiz, written) => L.push({ id, title, min: 15, lab, tags, steps,
    qs: quiz.map(x => ({ q: x[0], ...mix(x.slice(1, 5)), why: x[5] })).concat({ q: written[0], t: 'short', model: written[1], points: written[2] }) });

  lesson('digestion', 'digestion', 'The journey of a meal', { EGCSE: '6.3', IGCSE: '7', CAPS: 'Gr 9 digestion, Gr 11 animal nutrition' },
    ['Ingestion takes food in and digestion breaks it down. Absorption moves small molecules into the blood. Assimilation uses them. Egestion removes what was not digested.', 'Each enzyme acts on one kind of food and has a best pH. Pepsin likes acid; trypsin likes slightly alkaline conditions.', 'Villi absorb food. The hepatic portal vein takes it to the liver, which stores glucose as glycogen and breaks down extra amino acids.'],
    [['Which enzyme turns maltose into glucose?', 'maltase', 'pepsin', 'lipase', 'trypsin', 'Maltase works on maltose.'], ['Where is bile made?', 'liver', 'gall bladder', 'pancreas', 'stomach', 'The liver makes it; the gall bladder stores it.']],
    ['Explain how bile helps lipase.', 'Bile emulsifies fat into many small drops. This gives lipase a larger surface to work on. Bile also neutralises stomach acid, so the pH suits the enzyme.', ['breaks fat into small drops', 'larger surface area', 'neutralises acid']]);

  ex('dg-9', '9', 'Digestion', 'A piece of bread', 'A learner chews a piece of bread and swallows it.', [
    T('Name the movement of the gut wall that pushes food along.', 'Peristalsis'),
    W('Give ONE example of mechanical digestion and ONE of chemical digestion in the mouth.', ['teeth cut or grind the food', 'amylase turns starch into maltose']),
    MC('Which tube carries the bread from the mouth to the stomach?', ['oesophagus', 'trachea', 'colon', 'ureter'], 'The oesophagus.')]);
  ex('dg-11', '11', 'Animal nutrition', 'After a meal', 'A person eats beans and maize porridge.', [
    W('Distinguish between egestion and assimilation.', ['egestion: removing undigested food as faeces', 'assimilation: cells taking in and using absorbed food']),
    T('Name the blood vessel that carries absorbed glucose from the small intestine to the liver.', 'Hepatic portal vein'),
    W('Describe what the liver does with amino acids the body does not need.', ['deamination / nitrogen part removed', 'urea is made', 'the rest is used for energy or stored'], 2)]);
  ex('dg-eg', '45', 'Nutrition, plants and humans', 'Enzymes in the gut', 'Two test tubes hold egg white. Tube A has pepsin at pH 2. Tube B has pepsin at pH 8.', [
    W('State and explain which tube clears first.', ['tube A', 'pepsin works best in acid / is not active at pH 8'], 2),
    T('Name the protease made by the pancreas.', 'Trypsin'),
    MC('Which part of a tooth is the hardest?', ['enamel', 'dentine', 'pulp', 'gum'], 'Enamel covers the crown.')]);
  ex('dg-ig', 'ig', '7 Human nutrition', 'Absorbing food', 'The diagram of the gut shows the duodenum, ileum and colon.', [
    W('Explain how bile helps digestion.', ['emulsifies fat into small droplets', 'increases surface area for lipase', 'neutralises stomach acid'], 2),
    W('Describe TWO ways a villus is suited to absorption.', ['large surface area / microvilli', 'wall one cell thick', 'many capillaries', 'lacteal for fats'], 2),
    MC('In which organ is most water absorbed?', ['small intestine', 'stomach', 'colon', 'oesophagus'], 'The small intestine takes back most of the water.')]);

  lesson('nutritionhealth', 'diet', 'Diet and health', { EGCSE: '6.3', CAPS: 'Gr 11 animal nutrition' },
    ['Malnutrition means too little, too much or the wrong balance of food.', 'Shortages cause illnesses: scurvy, rickets, goitre, anaemia, kwashiorkor and marasmus.', 'Bacteria turn sugar into acid that causes tooth decay. Fluoride helps protect enamel.'],
    [['A shortage of iodine can cause…', 'goitre', 'scurvy', 'rickets', 'anaemia', 'The thyroid gland swells.'], ['Which diet uses no food from animals?', 'vegan', 'vegetarian', 'kosher', 'halaal', 'Vegans avoid all animal food.']],
    ['Explain why eating sweets often harms teeth.', 'Bacteria in plaque turn sugar into acid. The acid dissolves enamel. Frequent sweets give many acid attacks.', ['bacteria make acid', 'acid dissolves enamel', 'often means more attacks']]);
  ex('nh-11', '11', 'Animal nutrition', 'Two children', 'Child A is very thin with wasted muscles. Child B has a swollen belly and thin arms.', [
    W('Name the condition of each child.', ['A: marasmus', 'B: kwashiorkor']),
    W('State the main shortage in each case.', ['A: too little food of all kinds / energy and protein', 'B: mainly protein']),
    W('Calculate the BMI of an adult of 80 kg and 1.60 m. Show your working.', ['80 ÷ (1.60 × 1.60)', '= 31.25'])]);
  ex('nh-eg', '45', 'Nutrition, plants and humans', 'A balanced diet', 'A clinic poster is about food and health.', [
    MC('Which shortage causes rickets?', ['vitamin D or calcium', 'vitamin C', 'iodine', 'iron'], 'Bones stay soft.'),
    W('Give ONE cause of constipation and ONE way to prevent it.', ['too little fibre or water', 'eat more fibre / drink water']),
    W('Suggest TWO changes to food for a person with high blood pressure.', ['less salt', 'more fruit and vegetables', 'less fatty food'], 2)]);
  ex('nh-11b', '11', 'Animal nutrition', 'Choosing food', 'Learners compare diets in their class.', [
    W('Distinguish between a vegetarian and a vegan diet.', ['vegetarian: no meat or fish but may eat eggs and milk', 'vegan: no animal food at all']),
    W('Explain how fluoride protects teeth and give ONE risk of too much.', ['makes enamel harder to dissolve / helps repair', 'mottled teeth'])]);
  ex('nh-6', '6', 'Nutrients and nutrition', 'A lunch box', 'Lindiwe packs a sweet drink, chips and an apple.', [
    MC('Why is a preservative added to food?', ['to stop it going bad', 'to add colour', 'to make it hot', 'to add water'], 'It keeps food longer.'),
    W('Name TWO ways to prevent tooth decay.', ['brush teeth', 'eat fewer sweet things'])]);
  lesson('heartdeep', 'heart', 'Heart, blood and lymph', { EGCSE: '7.2', IGCSE: '9', CAPS: 'Gr 10 transport in mammals' },
    ['The ventricles contract to push blood out. Valves stop it flowing back.', 'Mammals have a double circulation: pulmonary and systemic. Fish have a single one.', 'Fluid leaks from capillaries as tissue fluid. The extra drains into the lymphatic system.'],
    [['Which valve is on the left side between atrium and ventricle?', 'bicuspid', 'tricuspid', 'semilunar', 'pulmonary', 'Bicuspid is on the left.'], ['Where is the pacemaker?', 'right atrium', 'left ventricle', 'aorta', 'septum', 'In the wall of the right atrium.']],
    ['Describe how a clot forms after a cut.', 'Platelets start clotting at the wound. Fibrinogen is changed into fibrin. Fibrin threads trap red blood cells to make a clot.', ['platelets', 'fibrinogen to fibrin', 'mesh traps cells']]);
  ex('hd-10', '10', 'Transport in mammals', 'The cardiac cycle', 'A diagram shows a mammal heart while the ventricles contract.', [
    W('State whether the atrioventricular and semilunar valves are open or shut.', ['atrioventricular valves shut', 'semilunar valves open']),
    W('A heart beats 75 times a minute and pumps 70 mL each beat. Calculate the cardiac output in litres a minute.', ['75 × 70 = 5250 mL', '5.25 L']),
    W('Explain how tissue fluid forms and returns.', ['high pressure pushes water and small substances out of capillaries', 'most returns to capillaries', 'the rest enters lymph vessels'], 2)]);
  ex('hd-ig', 'ig', '9 Transport in animals', 'Fish and mammals', 'Compare the circulation of a fish and a human.', [
    W('Describe ONE difference between single and double circulation.', ['fish blood passes through the heart once per circuit', 'human blood passes through the heart twice']),
    MC('Which vessel carries blood from the small intestine to the liver?', ['hepatic portal vein', 'hepatic artery', 'renal vein', 'vena cava'], 'The hepatic portal vein.'),
    W('Give TWO risk factors for coronary heart disease.', ['smoking', 'diet high in saturated fat', 'little exercise', 'stress', 'obesity', 'high blood pressure'], 2)]);
  ex('hd-eg', '45', 'Transport, plants and humans', 'Blood and lymph', 'A learner cuts a finger.', [
    W('Describe the part played by platelets and fibrin.', ['platelets start clotting', 'fibrinogen becomes fibrin which forms a mesh']),
    T('Name the white cells that engulf germs.', 'Phagocytes'),
    W('State TWO jobs of the lymphatic system.', ['returns tissue fluid to the blood', 'lymph nodes and lymphocytes fight germs'])]);
  lesson('immunitydeep', 'immunity', 'Defence against disease', { EGCSE: '7.2', IGCSE: '10', CAPS: 'Gr 8 and 11 micro-organisms' },
    ['Skin, mucus and stomach acid keep germs out.', 'Lymphocytes make antibodies that fit antigens. Memory cells make the next response faster.', 'Passive immunity gives ready-made antibodies, which do not last.'],
    [['Antigens are found…', 'on the surface of germs', 'inside red cells only', 'in clean water', 'in stomach acid', 'They mark the germ.'], ['Which gives passive immunity?', 'antibodies in breast milk', 'a vaccine', 'having measles', 'washing hands', 'The antibodies are ready made.']],
    ['Explain why a second infection by the same germ often causes no illness.', 'Memory cells remain after the first infection. They make the right antibodies quickly and in large amounts, so the germ is destroyed before it can cause illness.', ['memory cells', 'faster', 'more antibodies']]);
  ex('im-ig', 'ig', '10 Diseases and immunity', 'Cholera', 'An outbreak of cholera follows a flood.', [
    W('Explain how cholera toxin causes diarrhoea.', ['chloride ions move into the gut', 'water potential in the gut falls', 'water moves into the gut by osmosis'], 3),
    W('Distinguish between active and passive immunity.', ['active: own lymphocytes make antibodies, memory cells', 'passive: antibodies received, no memory']),
    T('Name a chemical in the stomach that kills germs.', 'Hydrochloric acid')]);
  ex('im-11', '11', 'Micro-organisms', 'Useful and harmful', 'A table lists rabies, anthrax, athlete’s foot and cheese making.', [
    W('State which is caused by a virus and which by a fungus.', ['virus: rabies', 'fungus: athlete’s foot']),
    W('Give TWO ways microbes are useful.', ['beer or wine', 'cheese', 'bread', 'digestion or vitamins in the gut'], 2),
    W('Bacteria double every 30 minutes. How many come from one after 3 hours?', ['6 doublings', '64'])]);
  ex('im-8', '8', 'Micro-organisms', 'Clean hands', 'Learners wash their hands and press them on agar plates.', [
    MC('Why wash hands before eating?', ['to remove germs', 'to warm them', 'to make food taste better', 'to cool them'], 'Germs can pass to food.'),
    W('Name TWO of the body’s defences against germs.', ['skin', 'mucus', 'stomach acid', 'white blood cells'], 2)]);
  ex('im-eg', '45', 'Transport, plants and humans', 'Protecting a baby', 'A new baby is breast fed and later vaccinated.', [
    W('Name the type of immunity from breast milk and from a vaccine.', ['milk: passive', 'vaccine: active']),
    W('Explain why the vaccine protects for longer.', ['memory cells are made', 'the body can make antibodies again quickly'])]);
  lesson('breathing', 'respiration', 'Breathing and gas exchange', { EGCSE: '9.0', IGCSE: '11', CAPS: 'Gr 11 gas exchange' },
    ['Air passes the larynx, trachea, bronchi and bronchioles to the alveoli.', 'Muscles change the chest volume. Pressure changes, and air follows.', 'Small things have more surface for their volume than large things.'],
    [['When you breathe in, the pressure in the lungs…', 'falls', 'rises', 'stays the same', 'doubles', 'A bigger volume gives lower pressure.'], ['Limewater turns cloudy with…', 'carbon dioxide', 'oxygen', 'nitrogen', 'water', 'It is the test for carbon dioxide.']],
    ['Explain how smoking harms gas exchange.', 'Tar damages cilia and alveoli walls, so the surface is smaller. Carbon monoxide joins haemoglobin, so less oxygen is carried.', ['smaller surface or damaged alveoli', 'carbon monoxide', 'less oxygen carried']]);
  ex('br-ig', 'ig', '11 Gas exchange in humans', 'A breath in', 'A model of the chest uses a bell jar and a rubber sheet.', [
    W('Describe what the intercostal muscles and diaphragm do when we breathe in.', ['outer intercostals contract and lift the ribs', 'diaphragm contracts and flattens']),
    W('Explain why air then enters the lungs.', ['volume increases', 'pressure falls below outside pressure']),
    T('Name the cells that make mucus in the airways.', 'Goblet cells')]);
  ex('br-11', '11', 'Gas exchange', 'Surface and size', 'Two cubes have sides of 1 cm and 3 cm.', [
    W('Calculate the surface area to volume ratio of each cube.', ['1 cm: 6 : 1', '3 cm: 2 : 1']),
    W('Explain why a large animal needs lungs or gills.', ['small surface for its volume', 'diffusion through skin too slow']),
    W('Name TWO lung diseases linked to smoking.', ['emphysema', 'chronic bronchitis', 'lung cancer'], 2)]);
  ex('br-11r', '11', 'Respiration', 'Releasing energy', 'A muscle cell uses glucose.', [
    T('Name the stage that happens in the cytoplasm.', 'Glycolysis'),
    T('Where does the Krebs cycle take place?', 'Mitochondrion (matrix)'),
    W('Explain why aerobic respiration gives more ATP than anaerobic.', ['glucose is fully broken down', 'oxidative phosphorylation uses oxygen'])]);
  ex('br-eg', '45', 'Respiration and gas exchange', 'Bread and breath', 'A baker adds yeast to dough.', [
    W('Explain why the dough rises.', ['yeast respires', 'carbon dioxide gas is trapped']),
    MC('Breathed-out air turns hydrogencarbonate indicator…', ['yellow', 'purple', 'blue-black', 'white'], 'More carbon dioxide.'),
    W('State the effect of carbon monoxide on the blood.', ['joins haemoglobin', 'less oxygen is carried'])]);
  ex('br-8', '8', 'Photosynthesis and respiration', 'Testing air', 'Lerato blows through a straw into limewater.', [
    MC('What happens to the limewater?', ['it turns milky', 'it turns blue', 'it boils', 'nothing'], 'Breath holds more carbon dioxide.'),
    T('Name the gas this shows.', 'Carbon dioxide')]);
  lesson('kidneydeep', 'kidney', 'Inside the nephron', { EGCSE: '10', IGCSE: '13', CAPS: 'Gr 11 excretion' },
    ['Filtration happens at Bowman’s capsule under high pressure.', 'Glucose is all taken back. Water and salts are taken back as the body needs them.', 'ADH controls water; aldosterone controls salt.'],
    [['Which is not normally filtered out of the blood?', 'large proteins', 'glucose', 'urea', 'water', 'They are too big.'], ['ADH makes the collecting duct…', 'take back more water', 'take back more protein', 'make urea', 'filter faster', 'It saves water.']],
    ['Explain why there is normally no glucose in urine.', 'Glucose is filtered into the capsule. In the proximal tubule all of it is taken back by active transport.', ['filtered', 'all taken back', 'proximal tubule or active transport']]);
  ex('kd-11', '11', 'Excretion', 'A nephron', 'A diagram shows a nephron with parts labelled.', [
    W('Explain how filtration happens at Bowman’s capsule.', ['high blood pressure in glomerulus', 'small molecules pass, large ones stay']),
    W('125 mL is filtered a minute and 1.5 L of urine is made a day. Calculate the percentage taken back.', ['180 L filtered', '99.2%']),
    W('Name TWO causes of kidney damage.', ['high blood pressure', 'diabetes', 'kidney stones', 'overuse of painkillers', 'bilharzia'], 2)]);
  ex('kd-ig', 'ig', '13 Excretion in humans', 'Urea', 'A person eats a meal rich in protein.', [
    T('Name the organ where urea is made.', 'Liver'),
    W('Describe deamination.', ['nitrogen containing part removed from amino acids', 'urea formed']),
    W('Suggest why the urea in the urine rises after this meal.', ['more excess amino acids', 'more deamination'])]);
  ex('kd-eg', '45', 'Excretion', 'A hot day', 'A runner drinks very little on a hot day.', [
    W('Describe and explain the change in the urine.', ['less and darker', 'more ADH so more water reabsorbed']),
    MC('Which part is deepest in the medulla?', ['loop of Henle', 'Bowman’s capsule', 'ureter', 'hilum'], 'The loop of Henle dips into the medulla.'),
    W('Give ONE advantage and ONE disadvantage of a kidney transplant.', ['advantage: no regular dialysis', 'disadvantage: rejection or few donors'])]);
  lesson('nerves', 'nerves', 'Nerves and synapses', { EGCSE: '11', IGCSE: '14', CAPS: 'Gr 12 nervous system' },
    ['The brain and spinal cord make up the central nervous system.', 'A reflex goes receptor, sensory neurone, relay neurone, motor neurone, effector.', 'At a synapse a chemical carries the signal across the gap, one way only.'],
    [['Which part of the brain controls balance?', 'cerebellum', 'cerebrum', 'medulla oblongata', 'corpus callosum', 'The cerebellum.'], ['Neurotransmitter is stored in…', 'vesicles', 'the myelin sheath', 'the nucleus', 'the skull', 'Small sacs at the neurone end.']],
    ['Explain why an impulse crosses a synapse in one direction only.', 'Only the first neurone has vesicles with neurotransmitter, and only the next neurone has receptors for it.', ['vesicles only on one side', 'receptors only on the other']]);
  ex('nv-12', '12', 'Nervous system and senses', 'A hot plate', 'A learner touches a hot plate and pulls the hand away.', [
    W('List in order the neurones that carry the impulse.', ['sensory neurone', 'relay neurone', 'motor neurone']),
    W('Describe how the impulse crosses a synapse.', ['neurotransmitter released from vesicles', 'diffuses across the gap', 'joins receptors and starts a new impulse']),
    W('State TWO ways the brain and spinal cord are protected.', ['skull and vertebrae', 'meninges', 'cerebrospinal fluid'], 2)]);
  ex('nv-ig', 'ig', '14 Coordination and response', 'Catching a ruler', 'A ruler falls 20 cm before a learner catches it.', [
    W('Calculate the reaction time.', ['√(2 × 0.20 ÷ 9.81)', '0.20 s']),
    W('Name the TWO parts of the central nervous system.', ['brain', 'spinal cord']),
    MC('Which is a voluntary action?', ['writing your name', 'the pupil closing in light', 'a knee jerk', 'the heartbeat'], 'You choose to do it.')]);
  ex('nv-eg', '45', 'Hormones, tropisms, nerves, homeostasis, drugs', 'Signals', 'Two neurones meet at a synapse.', [
    T('Name the gap between two neurones.', 'Synapse'),
    W('Distinguish between a voluntary and an involuntary action.', ['voluntary: chosen, involves the brain', 'involuntary: automatic']),
    W('Give TWO reasons a reflex is useful.', ['fast', 'automatic', 'prevents injury'], 2)]);
  lesson('eyeear', 'eyeear', 'The eye and the ear', { EGCSE: '11', IGCSE: '14', CAPS: 'Gr 12 senses' },
    ['The cornea and lens focus light on the retina.', 'For near things the ciliary muscles contract and the lens gets fatter.', 'Sound makes the eardrum and ossicles vibrate. Hair cells in the cochlea start impulses.'],
    [['Which lens corrects short sight?', 'concave', 'convex', 'flat glass', 'no lens can', 'It spreads the rays.'], ['Which part senses turning of the head?', 'semicircular canals', 'cochlea', 'eardrum', 'ossicles', 'They hold fluid that moves.']],
    ['Describe how the eye changes to look at a near object.', 'The ciliary muscles contract. The suspensory ligaments slacken. The lens becomes fatter and bends light more.', ['ciliary muscles contract', 'ligaments slacken', 'lens fatter']]);
  ex('ey-ig', 'ig', '14 Coordination and response', 'Reading a book', 'A learner looks up from a book to a far tree.', [
    W('Describe the changes in the eye.', ['ciliary muscles relax', 'ligaments tighten', 'lens gets thinner']),
    W('State the difference between rods and cones.', ['rods: dim light, no colour', 'cones: colour, bright light']),
    T('Name the point on the retina with no light-sensitive cells.', 'Blind spot')]);
  ex('ey-12', '12', 'Nervous system and senses', 'Sound and balance', 'A diagram shows a human ear.', [
    W('Describe the path of vibrations from eardrum to nerve.', ['ossicles', 'oval window', 'fluid in cochlea moves hair cells'], 3),
    W('Explain what grommets do.', ['tubes in the eardrum', 'drain fluid / equalise pressure']),
    MC('Which sense the position of the head?', ['maculae', 'cochlea', 'ossicles', 'pinna'], 'The maculae.')]);
  ex('ey-eg', '45', 'Hormones, tropisms, nerves, homeostasis, drugs', 'Bright light', 'A learner walks from a dark room into sunshine.', [
    W('Describe and explain the pupil reflex.', ['circular muscles contract / pupil gets smaller', 'protects the retina']),
    W('Suggest why it is difficult to see colour at dusk.', ['cones need bright light', 'rods do not see colour']),
    T('Name the part of the eye that controls how much light enters.', 'Iris')]);
  lesson('hormonesdeep', 'control', 'Hormones, balance and drugs', { EGCSE: '11', IGCSE: '14, 15', CAPS: 'Gr 12 endocrine system and homeostasis' },
    ['A hormone is carried in the blood to a target organ.', 'Negative feedback brings a value back to its set point.', 'Arterioles widen to lose heat and narrow to save it.'],
    [['Which gland makes TSH?', 'pituitary', 'thyroid', 'adrenal', 'pancreas', 'TSH acts on the thyroid.'], ['In the cold, skin arterioles…', 'narrow', 'widen', 'move deeper', 'burst', 'Less blood near the surface.']],
    ['Explain how the body lowers a high blood glucose level.', 'The pancreas releases insulin. The liver and muscles take in glucose and store it as glycogen. So the level falls back to the set point.', ['insulin', 'liver or muscles store glycogen', 'back to set point']]);
  ex('hm-12', '12', 'Endocrine system and homeostasis', 'Thyroxin', 'A graph shows thyroxin and TSH levels.', [
    W('Explain what happens when the thyroxin level is too low.', ['pituitary releases more TSH', 'thyroid makes more thyroxin', 'negative feedback']),
    W('Name the condition caused by too much growth hormone in childhood.', ['gigantism']),
    W('Describe TWO skin changes on a hot day.', ['vasodilation', 'more sweating', 'hairs lie flat'], 2)]);
  ex('hm-ig', 'ig', '15 Drugs', 'Medicines', 'A patient with a cold asks for antibiotics.', [
    W('Define the term drug.', ['substance taken into the body', 'changes chemical reactions']),
    W('Explain why antibiotics are not given for a cold.', ['a cold is caused by a virus', 'antibiotics do not work on viruses']),
    W('Explain how MRSA can arise.', ['resistant bacteria survive antibiotics', 'they reproduce and spread'])]);
  ex('hm-eg', '45', 'Hormones, tropisms, nerves, homeostasis, drugs', 'Diabetes', 'Two people have diabetes.', [
    W('Distinguish between Type 1 and Type 2 diabetes.', ['Type 1: little or no insulin made', 'Type 2: cells respond poorly to insulin']),
    T('What is the organ a hormone acts on called?', 'Target organ'),
    W('Give ONE harmful effect of sniffing glue and ONE of heroin.', ['glue: brain or organ damage', 'heroin: addiction or stops breathing'])]);
  lesson('humanrepro', 'reproduction', 'From gametes to birth', { EGCSE: '13', IGCSE: '16', CAPS: 'Gr 12 human reproduction' },
    ['Sperm are made in the testes and eggs in the ovaries, by meiosis.', 'FSH, LH, oestrogen and progesterone run the menstrual cycle.', 'The placenta passes materials between mother and baby without mixing their blood.'],
    [['Which hormone surge releases the egg?', 'LH', 'progesterone', 'testosterone', 'adrenaline', 'LH causes ovulation.'], ['Which method also lowers the risk of HIV?', 'condom', 'pill', 'implant', 'rhythm', 'It is a barrier.']],
    ['Explain why progesterone stays high if a woman becomes pregnant.', 'The corpus luteum stays and keeps making progesterone. This keeps the lining of the uterus thick so the embryo can stay.', ['corpus luteum stays', 'lining kept thick']]);
  ex('rp-12', '12', 'Human reproduction', 'The cycle', 'A graph shows four hormones over 28 days.', [
    W('State the job of FSH and of LH.', ['FSH: follicle grows', 'LH: ovulation and corpus luteum forms']),
    W('Name the structure that releases the egg and what it becomes.', ['Graafian follicle', 'corpus luteum']),
    W('Describe TWO ways a sperm is suited to its job.', ['tail', 'mitochondria', 'acrosome enzymes'], 2)]);
  ex('rp-ig', 'ig', '16 Reproduction', 'Pregnancy', 'A baby grows in the uterus.', [
    W('Name TWO substances that pass from mother to fetus across the placenta.', ['oxygen', 'glucose or amino acids', 'antibodies', 'water'], 2),
    T('What protects the fetus from bumps?', 'Amniotic fluid'),
    W('Explain why a pregnant woman should not drink alcohol.', ['alcohol crosses the placenta', 'harms the growth of the baby'])]);
  ex('rp-eg', '45', 'Reproduction, birth control, HIV and STIs', 'Planning a family', 'A couple visit a clinic.', [
    W('Explain how the contraceptive pill works.', ['hormones', 'stop ovulation']),
    W('Give ONE method of surgery for a man and state how it works.', ['vasectomy', 'sperm ducts cut and tied']),
    W('State TWO ways HIV can pass from mother to child.', ['pregnancy', 'birth', 'breast milk'], 2)]);
  ex('rp-9', '9', 'Human reproduction', 'Growing up', 'A class learns about puberty.', [
    T('What is the name for the time when the body becomes able to reproduce?', 'Puberty'),
    W('Name ONE change in boys and ONE in girls.', ['boys: voice deepens or facial hair', 'girls: breasts or periods']),
    MC('About how long does a pregnancy last?', ['40 weeks', '4 weeks', '20 weeks', '80 weeks'], 'About nine months.')]);
  ex('rp-12v', '12', 'Reproduction in vertebrates', 'Where fertilisation happens', 'Frogs release eggs into water. Humans do not.', [
    T('Name the type of fertilisation in humans.', 'Internal'),
    W('Give ONE advantage of internal fertilisation.', ['gametes do not dry out', 'higher chance of meeting'], 1),
    W('Name the two kinds of gametogenesis.', ['spermatogenesis', 'oogenesis'])]);
  lesson('skeletondeep', 'skeleton', 'Skeletons, joints and muscles', { CAPS: 'Gr 10 support in animals' },
    ['Animals have hydrostatic skeletons, exoskeletons or endoskeletons.', 'Joints differ in the movement they allow.', 'Muscles pull in pairs. Inside them are myofibrils.'],
    [['Which joint is in the shoulder?', 'ball and socket', 'hinge', 'pivot', 'gliding', 'It moves all ways.'], ['An earthworm has a…', 'hydrostatic skeleton', 'exoskeleton', 'bony skeleton', 'shell', 'Fluid under pressure.']],
    ['Explain why muscles work in pairs.', 'A muscle can only pull. One muscle bends the joint and the other pulls it straight again.', ['can only pull', 'opposite actions']]);
  ex('sk-10', '10', 'Support in animals', 'The arm', 'A learner lifts a 20 N bag. The hand is 32 cm and the biceps 4 cm from the elbow.', [
    W('Calculate the force in the biceps.', ['20 × 32 ÷ 4', '160 N']),
    W('State ONE difference between an exoskeleton and an endoskeleton.', ['outside or inside', 'must be shed to grow or grows with body'], 1),
    T('Name the thread-like rods inside a muscle fibre.', 'Myofibrils')]);
  ex('sk-5', '5', 'Skeletons', 'Bones we feel', 'Amahle feels the bones in her back and hips.', [
    T('Which bones hold your arms at the back?', 'Shoulder blades'),
    W('Give ONE job of the hip bones.', ['hold the legs', 'carry body weight'], 1),
    MC('Which bones protect your brain?', ['skull', 'ribs', 'hips', 'arm bones'], 'The skull.')]);
  lesson('bodysystems', 'bodysystems', 'Body systems', { CAPS: 'Gr 9 body systems' },
    ['Organs that work together make a system.', 'Each system has its own job.', 'Each system can have health problems.'],
    [['The lungs belong to the…', 'respiratory system', 'digestive system', 'skeleton', 'reproductive system', 'They exchange gases.'], ['Which organ is in two systems?', 'pancreas', 'heart', 'femur', 'bladder', 'Digestive juice and hormones.']],
    ['Name one illness of the lungs and one habit that raises the risk.', 'Bronchitis or lung cancer. Smoking raises the risk.', ['bronchitis, asthma or lung cancer', 'smoking']]);
  ex('bs-9', '9', 'Body systems', 'Matching systems', 'A chart lists organs and illnesses.', [
    W('Name the system for each: kidney, ovary.', ['kidney: excretory', 'ovary: reproductive']),
    W('Explain why the pancreas belongs to two systems.', ['makes digestive enzymes', 'makes hormones']),
    W('Name TWO illnesses of bones or joints.', ['rickets', 'arthritis', 'osteoporosis'], 2)]);
  ex('bs-9b', '9', 'Body systems', 'Health', 'A nurse talks about health.', [
    T('What causes foetal alcohol syndrome?', 'Alcohol during pregnancy'),
    MC('Which illness is in the excretory system?', ['kidney stones', 'asthma', 'ulcer', 'deafness'], 'Stones form in the kidney.'),
    W('Give ONE risk of high blood pressure.', ['damage to heart or arteries', 'stroke'], 1)]);
  lesson('enzymedeep', 'enzyme', 'How enzymes work', { EGCSE: '5', IGCSE: '5, 21', CAPS: 'Gr 10 chemistry of life' },
    ['Enzymes are biological catalysts.', 'The substrate has a shape that is complementary to the active site.', 'Heat denatures an enzyme. Cold only slows it.'],
    [['What happens to an enzyme at very high temperature?', 'it is denatured', 'it is killed', 'it is used up', 'it grows', 'Its shape changes.'], ['Which enzyme helps remove a grease stain?', 'lipase', 'protease', 'amylase', 'lactase', 'Lipase digests fats.']],
    ['Explain why an enzyme acts on only one substrate.', 'The active site has a particular shape. Only a substrate with a complementary shape fits to form an enzyme-substrate complex.', ['active site shape', 'complementary', 'complex']]);
  ex('ez-ig', 'ig', '5 Enzymes', 'Temperature', 'A graph shows rate against temperature for a human enzyme.', [
    W('Explain why the rate rises from 10 °C to 35 °C.', ['more kinetic energy', 'more effective collisions']),
    W('Explain why the rate falls above 45 °C.', ['enzyme denatured', 'substrate no longer fits active site']),
    T('Name the structure formed when a substrate joins an enzyme.', 'Enzyme-substrate complex')]);
  ex('ez-21', 'ig', '21 Biotechnology and genetic modification', 'Insulin from bacteria', 'Bacteria are changed to make human insulin.', [
    W('Describe how the insulin gene is put into a plasmid.', ['restriction enzyme cuts both, giving sticky ends', 'ligase joins them']),
    W('Give ONE benefit of insect-resistant crops.', ['less insecticide', 'higher yield'], 1),
    T('Name the protein food made from a fungus in a fermenter.', 'Mycoprotein')]);
  ex('ez-eg', '45', 'Enzymes', 'Washing', 'A powder contains protease.', [
    T('What type of stain does protease remove?', 'Protein'),
    W('Explain why washing at 90 °C is not useful with this powder.', ['enzyme denatured', 'active site changes shape']),
    MC('An enzyme is a…', ['biological catalyst', 'type of sugar', 'living cell', 'mineral'], 'It speeds up reactions.')]);
  lesson('chemdeep', 'chemlife', 'Food molecules and tests', { EGCSE: '6.1', IGCSE: '4', CAPS: 'Gr 10 chemistry of life' },
    ['Single sugars join to make double sugars and long chains.', 'Unsaturated fats have double bonds. Saturated fats have none.', 'Each nutrient has its own food test.'],
    [['Maltose is a…', 'disaccharide', 'monosaccharide', 'polysaccharide', 'protein', 'Two glucose units.'], ['Vitamin C turns DCPIP…', 'colourless', 'purple', 'blue-black', 'brick red', 'The blue colour goes.']],
    ['Describe the test for fat.', 'Shake the food with ethanol. Pour the liquid into water. A milky white emulsion shows fat.', ['ethanol', 'water', 'milky white']]);
  ex('ch-10', '10', 'Chemistry of life', 'Sugars and fats', 'A learner sorts food molecules.', [
    W('Name ONE monosaccharide, ONE disaccharide and ONE polysaccharide.', ['glucose or fructose', 'maltose or sucrose or lactose', 'starch or glycogen or cellulose']),
    W('State the difference between saturated and unsaturated fats.', ['unsaturated have double bonds'], 1),
    W('Name ONE macro element and ONE micro element.', ['calcium or another macro', 'iron, iodine or zinc'])]);
  ex('ch-ig', 'ig', '4 Biological molecules', 'Testing juice', 'A learner tests orange juice and milk.', [
    MC('Which test shows vitamin C?', ['DCPIP', 'biuret', 'iodine', 'ethanol emulsion'], 'DCPIP loses its blue colour.'),
    W('Describe the ethanol emulsion test on milk and its result.', ['mix with ethanol then water', 'milky white emulsion']),
    W('Which test needs heat, and what colour shows a positive result?', ['Benedict’s', 'green to brick red'])]);
  ex('ch-eg', '45', 'Nutrition, plants and humans', 'Food tests', 'A food gives purple with biuret.', [
    T('Which nutrient is present?', 'Protein'),
    W('How would you compare the vitamin C in two juices with DCPIP?', ['same volume of DCPIP', 'count drops to lose the colour; fewer drops means more vitamin C']),
    T('Which solution turns blue-black with starch?', 'Iodine')]);
  lesson('celldeep', 'cellbasics', 'Inside the cell', { EGCSE: '3.0', IGCSE: '2', CAPS: 'Gr 10 cells' },
    ['An electron microscope shows far more detail than a light microscope.', 'Each organelle has its own job.', 'Stem cells can divide and become other kinds of cell.'],
    [['Which makes proteins?', 'ribosome', 'lysosome', 'vacuole', 'centriole', 'Ribosomes make proteins.'], ['Who first used the word cell?', 'Robert Hooke', 'Rudolf Virchow', 'Gregor Mendel', 'Charles Darwin', 'He saw them in cork.']],
    ['Give one reason why ribosomes cannot be seen with a light microscope.', 'They are too small. A light microscope cannot separate detail that small, so an electron microscope is needed.', ['too small', 'electron microscope needed']]);
  ex('ce-10', '10', 'Cells', 'Organelles', 'An electron micrograph shows a liver cell.', [
    W('State the job of the Golgi body and of a lysosome.', ['Golgi: packages proteins', 'lysosome: digests worn parts']),
    W('Write the THREE ideas of cell theory.', ['living things are made of cells', 'cell is the basic unit', 'cells come from cells'], 3),
    W('A nucleus is 30 mm wide in a picture at 3000 times. Find its real width in micrometres.', ['30 ÷ 3000 = 0.01 mm', '10 µm'])]);
  ex('ce-10m', '10', 'Mitosis', 'Dividing cells', 'A cell is dividing.', [
    T('What joins the two chromatids?', 'Centromere'),
    W('Distinguish between mitosis and cytokinesis.', ['mitosis: nucleus divides', 'cytokinesis: cytoplasm divides']),
    W('Explain why radiotherapy can treat cancer.', ['damages DNA', 'dividing cells die'])]);
  ex('ce-9', '9', 'Cells', 'Stem cells', 'A news story tells of a bone marrow transplant.', [
    T('What can stem cells do that most cells cannot?', 'Divide and become other kinds of cell'),
    MC('Which organelle holds DNA?', ['nucleus', 'ribosome', 'vacuole', 'cell wall'], 'The nucleus.'),
    W('Name TWO parts found in plant cells but not animal cells.', ['cell wall', 'chloroplast', 'large vacuole'], 2)]);
  ex('ce-eg', '45', 'Cell structure', 'Microscopes', 'Two pictures show the same liver cell.', [
    W('State ONE advantage of each kind of microscope.', ['light: can see living cells, cheap', 'electron: much more detail']),
    T('Name the cell that makes mucus.', 'Goblet cell'),
    W('Explain why a liver cell has many mitochondria.', ['needs much energy', 'respiration'])]);
  lesson('movementdeep', 'osmosis', 'Membranes and carriers', { IGCSE: '3', CAPS: 'Gr 10 cells' },
    ['Warmer particles have more kinetic energy and diffuse faster.', 'Small molecules pass through dialysis tubing. Large ones do not.', 'Carrier proteins use energy to move particles against a gradient.'],
    [['Which passes through dialysis tubing?', 'glucose', 'starch', 'protein', 'a whole cell', 'It is small.'], ['Active transport needs…', 'energy from respiration', 'no membrane', 'light only', 'equal concentrations', 'It goes against the gradient.']],
    ['Explain why diffusion is faster in warm water.', 'The particles have more kinetic energy, so they move faster and spread out sooner.', ['more kinetic energy', 'move faster']]);
  ex('mv-ig', 'ig', '3 Movement into and out of cells', 'A tubing bag', 'A bag of dialysis tubing holds starch solution and sits in iodine solution.', [
    W('State and explain the colour change inside the bag.', ['turns blue-black', 'iodine is small and diffuses in']),
    W('Explain why the outside stays orange-brown.', ['starch molecules too large to pass out']),
    W('Describe how a carrier protein moves ions into a root hair.', ['ion joins protein', 'protein changes shape using energy'])]);
  lesson('photodeep', 'photosynthesis', 'Photosynthesis experiments', { IGCSE: '6', CAPS: 'Gr 11 photosynthesis' },
    ['Hydrogencarbonate indicator shows the carbon dioxide balance.', 'The light phase makes ATP. The dark phase builds glucose.', 'A leaf must be destarched before a fair starch test.'],
    [['In the dark the indicator goes…', 'yellow', 'purple', 'blue-black', 'colourless', 'Only respiration happens.'], ['Where is the dark phase?', 'stroma', 'cell wall', 'vacuole', 'nucleus', 'In the chloroplast.']],
    ['Explain why the indicator turns purple in bright light.', 'Photosynthesis is faster than respiration, so the plant takes carbon dioxide out of the water.', ['photosynthesis faster than respiration', 'carbon dioxide removed']]);
  ex('ph-11', '11', 'Photosynthesis', 'Pondweed', 'Three tubes of indicator with pondweed are left in bright light, dim light and dark.', [
    W('State the colour expected in the dark and in bright light.', ['dark: yellow', 'bright: purple']),
    W('Explain the need for a tube with no pondweed.', ['control', 'shows the plant causes the change']),
    W('Name the products of the light phase used in the dark phase.', ['ATP', 'hydrogen carriers'])]);
  ex('ph-ig', 'ig', '6 Plant nutrition', 'Starch test', 'A leaf is tested for starch.', [
    W('Explain why the leaf is boiled and then warmed in ethanol.', ['boiling stops reactions / breaks membranes', 'ethanol removes chlorophyll']),
    T('Which gas is taken in by photosynthesis?', 'Carbon dioxide'),
    MC('Which is made to attract insects?', ['nectar', 'cellulose', 'starch', 'nitrate'], 'Nectar is a sugar solution.')]);
  lesson('plantdeep', 'transpiration', 'Water and sugar in plants', { EGCSE: '7.1', IGCSE: '8', CAPS: 'Gr 10 support and transport' },
    ['Transpiration pull lifts most of the water.', 'Phloem carries sugar from source to sink.', 'Annual rings show how a stem grew each year.'],
    [['Water molecules stick together. This is…', 'cohesion', 'osmosis', 'diffusion', 'guttation', 'It keeps the column whole.'], ['Xylem walls are made strong by…', 'lignin', 'starch', 'protein', 'fat', 'Lignin.']],
    ['Explain how water reaches the top of a tree.', 'Water evaporates from the leaves. This pulls water up the xylem. Cohesion keeps the column unbroken.', ['evaporation', 'pull', 'cohesion']]);
  ex('pl-10', '10', 'Support and transport in plants', 'A tree stump', 'A stump shows many rings.', [
    T('What is growth in the width of a stem called?', 'Secondary thickening'),
    W('Explain why some rings are narrower than others.', ['less water or colder that year', 'less growth']),
    W('Distinguish between guttation and transpiration.', ['guttation: liquid drops', 'transpiration: water vapour'])]);
  ex('pl-ig', 'ig', '8 Transport in plants', 'A potometer', 'The bubble moves 50 mm in a tube 1 mm wide.', [
    W('Calculate the volume of water taken up.', ['π × 0.5² × 50', '39.3 mm³']),
    W('State and explain the effect of wind.', ['faster uptake', 'water vapour blown away so steeper gradient']),
    T('Name the tissue that carries sucrose.', 'Phloem')]);
  ex('pl-10t', '10', 'Plant and animal tissues', 'Tissues', 'A table lists tissues and their uses.', [
    T('Which plant tissue stores food in thin-walled cells?', 'Parenchyma'),
    W('Give ONE use of stem cells and ONE ethical concern.', ['repair tissue', 'use of embryos']),
    W('State ONE safety check for donated blood.', ['tested for HIV or hepatitis', 'matched blood group'], 1)]);
  lesson('flowers', 'plantrepro', 'Flowers and seeds', { EGCSE: '13', IGCSE: '16', CAPS: 'Gr 7 and 11' },
    ['Stamens are male parts and the carpel is female.', 'Pollination moves pollen. Fertilisation joins the nuclei.', 'Ferns use spores. Gymnosperms and angiosperms make seeds.'],
    [['The ovary becomes the…', 'fruit', 'seed', 'petal', 'pollen', 'The ovule becomes the seed.'], ['Which plants have no seeds?', 'ferns', 'pines', 'maize', 'proteas', 'Ferns make spores.']],
    ['Give two ways a wind-pollinated flower is suited to its job.', 'It has anthers that hang outside and makes much light pollen. Its stigma is feathery to catch pollen.', ['anthers outside', 'light pollen', 'feathery stigma']]);
  ex('fl-ig', 'ig', '16 Reproduction', 'A flower', 'A drawing shows a flower cut in half.', [
    W('Name the male and female parts.', ['stamen: anther and filament', 'carpel: stigma, style, ovary']),
    W('Distinguish between pollination and fertilisation.', ['pollination: pollen to stigma', 'fertilisation: nuclei join']),
    T('What does an ovule become?', 'Seed')]);
  ex('fl-eg', '45', 'Reproduction, birth control, HIV and STIs', 'Maize', 'Maize is pollinated by the wind.', [
    W('Describe TWO features of its flowers.', ['no bright petals', 'anthers hang outside', 'feathery stigma', 'much pollen'], 2),
    W('Explain why cross-pollination gives more variation.', ['genes from two parents']),
    W('Name TWO parts of a seed and their jobs.', ['radicle: root', 'plumule: shoot', 'cotyledon: food store'], 2)]);
  ex('fl-7', '7', 'Sexual reproduction', 'Seeds', 'A bean is opened.', [
    T('Which part grows into the root?', 'Radicle'),
    W('Give ONE job of petals and ONE of sepals.', ['petals attract insects', 'sepals protect the bud']),
    MC('Where is pollen made?', ['anther', 'stigma', 'ovary', 'sepal'], 'In the anther.')]);
  ex('fl-11', '11', 'Plant diversity and reproduction', 'Plant groups', 'A class sorts a moss, a fern, a pine and a protea.', [
    W('Which have true leaves and roots?', ['fern, pine, protea']),
    W('Distinguish between gymnosperms and angiosperms.', ['gymnosperms: seeds in cones', 'angiosperms: flowers and fruit']),
    T('What is a species found in only one area called?', 'Endemic')]);
  lesson('tropismdeep', 'tropism', 'Testing plant responses', { EGCSE: '11.4', CAPS: 'Gr 12 plant responses' },
    ['A turning klinostat removes the one-sided pull of gravity.', 'The shoot tip makes auxin. It holds back side buds.', 'Some weed killers are artificial hormones.'],
    [['On a turning klinostat a root grows…', 'straight', 'upwards', 'in circles', 'downwards', 'Gravity acts evenly.'], ['Pinching off the top bud gives…', 'more side branches', 'a taller stem', 'no roots', 'no leaves', 'Apical dominance ends.']],
    ['Explain how a synthetic auxin can control weeds.', 'It makes broad-leaved weeds grow in an uncontrolled way, so they die. Grass crops are less affected.', ['uncontrolled growth', 'weeds die, grass crops less affected']]);
  ex('tr-12', '12', 'Plant responses', 'A klinostat', 'Seedlings grow on a still and a turning klinostat.', [
    W('State the result on each.', ['still: root down, shoot up', 'turning: straight']),
    W('Explain apical dominance.', ['auxin from the top bud', 'stops side buds growing']),
    W('Name TWO plant defences.', ['thorns', 'chemicals', 'hairs'], 2)]);
  ex('tr-eg', '45', 'Hormones, tropisms, nerves, homeostasis, drugs', 'Hormones on farms', 'A farmer sprays a maize field.', [
    T('What kind of substance is a hormone weed killer?', 'Synthetic auxin'),
    W('Give ONE benefit and ONE concern of hormones in food production.', ['less waste or better yield', 'effect on health or wildlife']),
    MC('Which gas ripens fruit?', ['ethene', 'oxygen', 'nitrogen', 'helium'], 'Ethene.')]);
  lesson('foodwebdeep', 'foodweb', 'Webs and pyramids', { EGCSE: '16', IGCSE: '19', CAPS: 'Gr 8 and 10 ecosystems' },
    ['Arrows in a food web point to the eater.', 'About a tenth of the energy passes to the next level.', 'Matter cycles. Energy flows one way.'],
    [['A vulture is a…', 'scavenger', 'producer', 'herbivore', 'decomposer', 'It eats dead animals.'], ['Which pyramid can never be upside down?', 'energy', 'numbers', 'biomass', 'none of them', 'Energy is lost at each step.']],
    ['Explain why food chains are short.', 'Energy is lost at each level as heat, waste and uneaten parts. Little is left for a higher level.', ['energy lost each level', 'too little left']]);
  ex('fw-ig', 'ig', '19 Organisms and their environment', 'A savanna', 'Grass is eaten by impala, which are eaten by lions.', [
    W('If the grass holds 10,000 kJ, how much reaches the lions?', ['1000 kJ to impala', '100 kJ to lions']),
    T('Name the trophic level of the impala.', 'Primary consumer'),
    W('Explain the effect of removing the lions.', ['impala increase', 'grass overgrazed'])]);
  ex('fw-eg', '45', 'Energy flow, food webs, nutrient cycles', 'A tree', 'One tree feeds thousands of caterpillars, eaten by birds.', [
    W('Sketch or describe the pyramid of numbers.', ['narrow base of one tree', 'wide level of caterpillars']),
    W('State how the pyramid of energy differs.', ['widest at the producer']),
    W('Name TWO processes that return carbon dioxide to the air.', ['respiration', 'combustion', 'decomposition'], 2)]);
  ex('fw-8', '8', 'Ecosystems', 'Who eats what', 'A list: lion, eagle, frog, bee-eater, pig.', [
    T('What do we call an animal that eats insects?', 'Insectivore'),
    T('What do we call an animal that eats plants and animals?', 'Omnivore'),
    W('Name TWO dangers to an ecosystem.', ['drought', 'floods', 'poaching', 'pollution'], 2)]);
  ex('fw-10', '10', 'Biosphere to ecosystems', 'Water', 'A diagram shows the water cycle.', [
    W('Name the process that turns vapour into cloud drops.', ['condensation']),
    W('Name TWO ways water enters the air.', ['evaporation', 'transpiration']),
    MC('Producers are at trophic level…', ['1', '2', '3', '4'], 'They are the first level.')]);
  ex('fw-5', '5', 'Food chains', 'At the farm', 'A farm has cows, cats and pigs.', [
    T('What is an animal that eats only plants?', 'Herbivore'),
    W('Name an animal that eats both plants and meat.', ['pig or person']),
    MC('A cat is a…', ['carnivore', 'herbivore', 'plant', 'producer'], 'It eats meat.')]);
  ex('fw-6', '6', 'Ecosystems and food webs', 'A dead log', 'A log rots on the ground.', [
    T('What goes back into the soil when it rots?', 'Nutrients'),
    W('Name TWO things that help it rot.', ['fungi', 'bacteria or germs', 'worms or insects'], 2),
    W('Name ONE threat to a forest.', ['fire', 'cutting trees', 'drought'], 1)]);
  lesson('populationdeep', 'population', 'How populations grow', { IGCSE: '19', CAPS: 'Gr 11 population ecology' },
    ['Births, deaths, immigration and emigration change numbers.', 'Logistic growth levels off at the carrying capacity.', 'Species compete, help, use or eat each other.'],
    [['In the stationary phase…', 'births equal deaths', 'there are no births', 'all die', 'growth is fastest', 'The numbers stay level.'], ['Both gain in…', 'mutualism', 'parasitism', 'predation', 'competition', 'Both benefit.']],
    ['Explain why growth slows as a population gets big.', 'Food, space and light run short and waste builds up, so deaths rise and births fall.', ['resources run short', 'deaths rise or births fall']]);
  ex('po-11', '11', 'Population ecology', 'Counting tortoises', 'A student marks 40 tortoises, later catches 50, of which 10 are marked.', [
    W('Estimate the population.', ['40 × 50 ÷ 10', '200']),
    W('Give TWO things this method assumes.', ['marks do not come off', 'marked mix back in', 'no births, deaths or migration'], 2),
    W('Explain competitive exclusion.', ['two species with the same niche', 'one is pushed out'])]);
  ex('po-ig', 'ig', '19 Organisms and their environment', 'Bacteria in a flask', 'The number of bacteria is plotted over time.', [
    W('Name the four phases of the curve.', ['lag', 'exponential', 'stationary', 'death'], 4),
    W('Explain the death phase.', ['food used up', 'toxic waste builds up']),
    T('What shape is the curve before the death phase?', 'Sigmoid or S-shaped')]);
  ex('po-7', '7', 'Biosphere', 'Earth', 'A picture shows rock, a lake, air and animals.', [
    T('Which sphere is the rock and soil?', 'Lithosphere'),
    T('Which sphere is the water?', 'Hydrosphere'),
    W('Name THREE life processes.', ['growth', 'reproduction', 'feeding', 'moving', 'excretion', 'sensing'], 3)]);
  lesson('biomes', 'biomes', 'Biomes of southern Africa', { CAPS: 'Gr 10 biosphere to ecosystems' },
    ['Climate, soil and slope set which plants grow.', 'In the south, north-facing slopes are warmer and drier.', 'South Africa has nine biomes. Savanna is the largest.'],
    [['Which biome has winter rain and proteas?', 'fynbos', 'savanna', 'grassland', 'forest', 'Fynbos.'], ['Higher places are usually…', 'cooler', 'warmer', 'the same', 'wetter always', 'Air cools with height.']],
    ['Explain why two sides of a hill can have different plants.', 'The north side gets more direct sun, so it is warmer and drier than the south side. Different plants suit each.', ['more sun on north side', 'different temperature or water']]);
  ex('bm-10', '10', 'Biosphere to ecosystems', 'A hillside', 'A class studies a hill near Pietermaritzburg.', [
    W('Which slope is warmer, and why?', ['north-facing', 'receives more direct sun']),
    W('Name TWO soil factors to measure.', ['pH', 'humus', 'texture', 'water content'], 2),
    W('Give ONE good and ONE bad effect of ecotourism.', ['jobs or money', 'damage or disturbance'])]);
  lesson('impact', 'pollution', 'People and nature', { EGCSE: '17, 18', IGCSE: '20', CAPS: 'Gr 11 and 12 human impact' },
    ['Farming, mining and towns remove habitats.', 'A catch bigger than fish can breed ends in collapse.', 'Alien plants are controlled by cutting, spraying or biological control.'],
    [['Which protects young fish?', 'larger net mesh', 'smaller net mesh', 'more boats', 'no quota', 'Young fish swim through.'], ['Water hyacinth is…', 'an alien invasive plant', 'a native tree', 'a fish', 'a fertiliser', 'It chokes dams.']],
    ['Explain one harm of monoculture.', 'One crop over a large area gives little habitat and lets pests spread fast, so more spraying is needed.', ['less habitat or variety', 'pests spread']]);
  ex('hi-ig', 'ig', '20 Human influences on ecosystems', 'A fishery', 'Catches from a lake have fallen for ten years.', [
    W('Suggest TWO measures to protect the fish.', ['quotas', 'mesh size', 'closed season', 'protected area'], 2),
    W('Explain how removing trees causes flooding.', ['soil washes away', 'less water absorbed or rivers fill with silt']),
    W('State why plastic is a problem.', ['non-biodegradable', 'harms animals'])]);
  ex('hi-11', '11', 'Human impact', 'A dam', 'A dam is covered in water hyacinth.', [
    W('Explain how this harms fish.', ['blocks light', 'oxygen falls']),
    W('Compare biological and chemical control.', ['biological: chosen organism, slow', 'chemical: fast, may harm other life']),
    W('Calculate the carbon dioxide from 100 kWh and 20 litres of petrol.', ['100 × 1 + 20 × 2.3', '146 kg'])]);
  ex('hi-12', '12', 'Human impact (taught in Gr 11)', 'Land use', 'A region loses grazing land each year.', [
    T('What is the name for land turning into desert?', 'Desertification'),
    W('Name TWO causes.', ['overgrazing', 'drought', 'cutting plants'], 2),
    W('Explain how rooibos can be used sustainably.', ['farm it or limit harvest', 'share benefits'])]);
  ex('hi-egb', '45', 'Biodiversity', 'A new housing estate', 'Wetland is filled in for houses.', [
    W('Give TWO causes of loss of biodiversity.', ['habitat change', 'alien species', 'fire', 'pollution'], 2),
    T('What is loss of topsoil by wind or water called?', 'Soil erosion')]);
  ex('hi-egp', '45', 'Pollution', 'City air', 'Traffic is heavy in a town.', [
    T('Name a gas from engines that causes acid rain.', 'Oxides of nitrogen'),
    W('Give ONE effect of acid rain.', ['harms plants or lakes or buildings'], 1),
    W('Why is coal a non-renewable resource?', ['used faster than it forms'])]);
  ex('hi-egc', '45', 'Conservation', 'Rhino', 'A reserve protects rhino.', [
    W('Give TWO ways to conserve rare animals.', ['protected areas', 'anti-poaching', 'captive breeding', 'education'], 2),
    W('Explain why captive breeding helps.', ['increases numbers', 'can return to wild'])]);
  lesson('classifydeep', 'classify', 'Sorting living things', { EGCSE: '2', CAPS: 'Gr 10 and 11 diversity' },
    ['We sort living things into seven levels.', 'Animals differ in shape, gut and blood.', 'Some live in only one place.'],
    [['Which comes just after class?', 'order', 'family', 'genus', 'phylum', 'Order comes before family.'], ['Which has no backbone?', 'snail', 'frog', 'snake', 'bird', 'A snail is a mollusc.']],
    ['How do indigenous and endemic differ?', 'Indigenous means it belongs in a place by nature. Endemic means it lives there and nowhere else.', ['belongs naturally', 'found nowhere else']]);
  ex('cy-eg', '45', 'Classification', 'Sorting', 'A table lists a lion, a roundworm and a snail.', [
    W('Write the levels from class to genus in order.', ['class', 'order', 'family', 'genus']),
    T('To which group does the roundworm belong?', 'Nematodes'),
    T('To which group does the snail belong?', 'Molluscs')]);
  ex('cy-11', '11', 'Animal diversity', 'Body plans', 'A flatworm and an insect are compared.', [
    W('Define cephalisation.', ['sense organs and nerves in a head']),
    W('Distinguish between an open and a closed blood system.', ['open: blood bathes organs', 'closed: blood stays in vessels']),
    MC('A jellyfish has…', ['radial symmetry', 'bilateral symmetry', 'a backbone', 'jointed legs'], 'Radial.')]);
  ex('cy-7', '7', 'Biodiversity', 'Garden animals', 'A learner finds a beetle, a snail and a pine cone.', [
    T('What is the hard outer skeleton of a beetle called?', 'Exoskeleton'),
    W('Name the group of the snail and of the pine tree.', ['mollusc', 'gymnosperm']),
    MC('Who began the two-part naming system?', ['Linnaeus', 'Darwin', 'Hooke', 'Mendel'], 'Carl Linnaeus.')]);
  ex('cy-5', '5', 'Plants and animals on Earth', 'In the veld', 'A class sees an aloe, a tortoise and a worm.', [
    T('What do we call an animal with no backbone?', 'Invertebrate'),
    W('What does indigenous mean?', ['belongs in this place by nature']),
    MC('Which has a backbone?', ['tortoise', 'worm', 'snail', 'spider'], 'A tortoise is a vertebrate.')]);
  ex('cy-4', '4', 'Structures of plants and animals', 'Coats', 'Animals have different coats.', [
    W('Name the covering of a bird and a fish.', ['bird: feathers', 'fish: scales']),
    T('What covers a dog?', 'Fur or hair'),
    W('Give ONE job of a body covering.', ['protects', 'keeps warm', 'keeps water in'], 1)]);
  lesson('lifehistorydeep', 'lifehistory', 'Deep time', { CAPS: 'Gr 10 history of life' },
    ['The eras are Palaeozoic, Mesozoic and Cenozoic.', 'Radiometric dating uses half-lives.', 'Continental drift explains matching fossils far apart.'],
    [['Dinosaurs lived in the…', 'Mesozoic', 'Cenozoic', 'Palaeozoic', 'present day', 'The Mesozoic era.'], ['Carbon-14 can date…', 'a bone 10,000 years old', 'a dinosaur bone', 'volcanic rock', 'a meteorite', 'Its limit is about 50,000 years.']],
    ['Explain how Lystrosaurus fossils support continental drift.', 'It could not cross wide oceans, yet its fossils are in Africa, India and Antarctica. So these lands were once joined.', ['could not cross ocean', 'land once joined']]);
  ex('lh-10', '10', 'History of life', 'Karoo rocks', 'Fossils of Lystrosaurus and Glossopteris are found in the Karoo.', [
    W('A sample has a quarter of its carbon-14 left. How old is it?', ['two half-lives', '11,460 years']),
    W('Name the THREE eras, oldest first.', ['Palaeozoic', 'Mesozoic', 'Cenozoic'], 3),
    W('Explain what a transitional fossil shows.', ['features of two groups', 'link in evolution'])]);
  lesson('humanevodeep', 'humanevo', 'Fossils of southern Africa', { CAPS: 'Gr 12 human evolution' },
    ['Humans and chimpanzees share an ancestor.', 'South African sites hold many early fossils.', 'Skulls show brain size growing and faces getting flatter.'],
    [['Who described the Taung child?', 'Raymond Dart', 'Robert Broom', 'Lee Berger', 'Phillip Tobias', 'Dart, in 1924.'], ['Where was Australopithecus sediba found?', 'Malapa', 'Olduvai', 'Laetoli', 'Hadar', 'At Malapa.']],
    ['Describe two ways an Australopithecus skull differs from a human skull.', 'It has a much smaller brain case and jaws that stick out. The brow is heavier.', ['smaller brain', 'prognathous', 'brow or chin']]);
  ex('he-12', '12', 'Human evolution', 'The Cradle', 'A table gives fossil sites and dates.', [
    T('What does prognathism mean?', 'Jaws that stick out'),
    W('Name TWO South African sites and a fossil from each.', ['Sterkfontein: Mrs Ples or Little Foot', 'Taung: Taung child', 'Malapa: sediba', 'Rising Star: naledi'], 2),
    W('Explain what the forward position of the hole for the spinal cord shows.', ['head balanced on top', 'walked upright'])]);
  lesson('selectiondeep', 'selection', 'How species form', { CAPS: 'Gr 12 natural selection', IGCSE: '18' },
    ['Isolated populations can become different species.', 'Courtship, season and infertile hybrids keep species apart.', 'Populations evolve. Single organisms do not.'],
    [['A mule is…', 'an infertile hybrid', 'a new species', 'a mutation', 'a clone', 'It cannot breed.'], ['Galápagos finches differ mainly in…', 'beak shape', 'number of legs', 'blood type', 'number of eyes', 'Beaks suit different food.']],
    ['Explain how a barrier can lead to two species.', 'The groups cannot breed with each other. Selection and mutation change each differently, until they cannot give fertile offspring.', ['no gene flow', 'different selection', 'no fertile offspring']]);
  ex('sl-12', '12', 'Evolution', 'Island birds', 'Birds on two islands differ in beak and song.', [
    W('Explain how the song can keep the two apart.', ['courtship differs', 'they do not mate']),
    W('Distinguish between gradual change and punctuated equilibrium.', ['gradual: slow steady change', 'punctuated: long stable times then rapid change']),
    T('What is the study of where living things are found?', 'Biogeography')]);
  ex('sl-ig', 'ig', '18 Variation and selection', 'A desert plant', 'A plant has thick waxy leaves.', [
    W('Define adaptive feature.', ['inherited feature', 'helps survival and reproduction']),
    W('Explain how it could become common.', ['variation', 'those with it survive and pass on alleles']),
    MC('What changes through natural selection?', ['a population', 'one organism in its life', 'a rock', 'the weather'], 'Populations evolve.')]);
  lesson('dnadeep', 'dna', 'The story of DNA', { CAPS: 'Gr 12 DNA: code of life', IGCSE: '17' },
    ['A nucleotide has a phosphate, a sugar and a base.', 'Franklin, Wilkins, Watson and Crick all played a part.', 'A child’s DNA bands come from the two parents.'],
    [['A nucleotide is made of phosphate, sugar and…', 'a base', 'a fat', 'an amino acid', 'a vitamin', 'A base.'], ['Whose X-ray pictures showed a helix?', 'Rosalind Franklin', 'Charles Darwin', 'Gregor Mendel', 'Robert Hooke', 'Franklin.']],
    ['Explain how DNA bands can show that a man is not the father.', 'A child gets each band from the mother or the father. A band in the child that neither the mother nor the man has means he is not the father.', ['band from mother or father', 'unmatched band']]);
  ex('dn-12', '12', 'DNA: the code of life', 'The model', 'DNA was described in 1953.', [
    T('Name the THREE parts of a nucleotide in one line.', 'Phosphate, sugar, base'),
    W('State the contribution of Franklin and of Watson and Crick.', ['Franklin: X-ray pictures', 'Watson and Crick: double helix model']),
    W('Give ONE use of non-coding DNA.', ['controls genes', 'makes RNA'], 1)]);
  ex('dn-eg', '45', 'Inheritance, variation and selection', 'Family traits', 'A farmer keeps pure-breeding white maize.', [
    W('What does pure-breeding mean?', ['two identical alleles / offspring the same']),
    T('Name one cancer for which family history raises risk in men.', 'Prostate cancer'),
    W('Calculate the number of chromosome mixes for 2 pairs.', ['2²', '4'])]);
  lesson('foodkeeping', 'foodprocess', 'Keeping food', { CAPS: 'Gr 6 food processing' },
    ['Germs make food go bad.', 'They need warmth and water.', 'Freezing, drying and pickling make food last.'],
    [['Which takes water out?', 'drying', 'boiling', 'washing', 'cutting', 'Germs need water.'], ['Pickling uses…', 'vinegar', 'air', 'light', 'sand', 'Vinegar is acid.']],
    ['Why does food last in a freezer?', 'It is very cold, so germs cannot grow.', ['very cold', 'germs stop growing']]);
  ex('fk-6', '6', 'Food processing', 'Saving food', 'Gogo has many mangoes and much milk.', [
    W('Name TWO ways to keep the mangoes.', ['dry', 'freeze', 'pickle'], 2),
    T('What local food is made by fermenting milk?', 'Emasi'),
    W('Which spoils first: warm wet food or cold dry food?', ['warm wet food'])]);
  ex('he-12v', '12', 'Human evolution', 'Views on origins', 'A class talks about where humans come from.', [
    W('Name ONE view on origins that is not a scientific theory.', ['creationism', 'intelligent design', 'a religious creation account'], 1),
    W('Explain why evolution is a scientific theory.', ['tested with evidence', 'fossils or DNA can support or disprove it']),
    T('Name ONE kind of evidence for human evolution.', 'Fossils or DNA')]);
  // number the parts
  for (const q of N) { q.grade = q.grade || '12'; q.parts.forEach((p, i) => { p.n = (N.indexOf(q) + 1) + '.' + (i + 1); p.m = p.m || 1; }); }
})();
