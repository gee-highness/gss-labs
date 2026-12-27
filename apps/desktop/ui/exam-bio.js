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
  // number the parts
  for (const q of N) { q.grade = q.grade || '12'; q.parts.forEach((p, i) => { p.n = (N.indexOf(q) + 1) + '.' + (i + 1); p.m = p.m || 1; }); }
})();
