// Wave 1: the human body.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, GLART = window.GLART, { p, list, art, txt, shape, line, arrow, paint } = G;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');

  // name, best pH, made in, works in, food it acts on, product. Values are rounded textbook values.
  const ENZ = { amy: ['Salivary amylase', 7, 'salivary glands', 'mouth', 'starch', 'maltose'], pep: ['Pepsin (a protease)', 2, 'stomach wall', 'stomach', 'protein', 'shorter chains of amino acids'],
    pamy: ['Pancreatic amylase', 7, 'pancreas', 'small intestine', 'starch', 'maltose'], mal: ['Maltase', 7, 'lining of the small intestine', 'lining of the small intestine', 'maltose', 'glucose'],
    try: ['Trypsin (a protease)', 8, 'pancreas', 'small intestine', 'protein', 'shorter chains of amino acids'], lip: ['Lipase', 8, 'pancreas', 'small intestine', 'fat', 'fatty acids and glycerol'] };
  // share of top speed at a pH: a bell shape around the best pH, the same width for every enzyme
  const rate = (id, ph, food) => food && food !== ENZ[id][4] ? 0 : Math.exp(-((ph - ENZ[id][1]) ** 2) / 4);
  window.GL_MODELS = Object.assign(window.GL_MODELS || {}, { digestion: { rate, ENZ } });

  lab('digestion', 'The journey of a meal', 'EGCSE 6; IGCSE 7; CAPS Gr 9 and 11', body => {
    body.append(p('Follow one meal through the body. Then test the enzymes, look inside a tooth and a villus, and see where the food goes.'));
    G.parts(body, 'dg-part', [
      ['The journey', box => {
        const d = GLART('gut');
        box.append(d);
        G.steps(box, [
          ['Mouth', 'Ingestion is taking food in. Teeth cut and grind it: this is mechanical digestion, also called physical digestion. Salivary glands add saliva, and its amylase starts to turn starch into maltose.', 'mouth sal'],
          ['Oesophagus', 'Peristalsis pushes the ball of food down. Muscles behind it squeeze and muscles in front relax.', 'oes'],
          ['Stomach', 'Muscles churn the food. Hydrochloric acid kills many germs and gives pepsin the low pH it needs. Pepsin starts to break down protein.', 'sto'],
          ['Duodenum', 'The first part of the small intestine. Bile from the liver, stored in the gall bladder, and juice from the pancreas pour in. Bile emulsifies fat: it breaks big drops into tiny ones. It is not an enzyme. It also neutralises the acid.', 'duo liv gall pan'],
          ['Ileum', 'Amylase, maltase, trypsin and lipase finish chemical digestion: large molecules become small soluble ones. Villi absorb them. Most of the water is taken back in the small intestine too.', 'ile'],
          ['Colon', 'The colon, part of the large intestine, takes back more water and some salts.', 'col'],
          ['Rectum and anus', 'Food that was not digested is stored in the rectum as faeces and leaves through the anus. This is egestion. It is not excretion, which removes waste made by cells.', 'rec anus'],
        ], (i, s) => d.focus(s[2].split(' ')));
        box.append(note('The liver, gall bladder, pancreas and salivary glands help digestion, but food does not pass through them.'));
      }],
      ['Test an enzyme', box => {
        const opts = Object.entries(ENZ).map(([k, v]) => [k, v[0]]);
        box.append(h('div', { class: 'row' }, field('dg-e', 'Enzyme', 'select', 'amy', { options: opts }), field('dg-f', 'Food in the tube', 'select', 'starch', { options: ['starch', 'maltose', 'protein', 'fat'].map(x => [x, x]) }), field('dg-ph', 'pH (1 to 14)', 'number', 7, { min: 1, max: 14, step: 0.5 })));
        const o = out(), cv = canvas('dg-cv', 700, 220, 'Speed of the chosen enzyme at each pH');
        const run = () => { const e = GLH.val('dg-e'), food = GLH.val('dg-f'), ph = num('dg-ph'), z = ENZ[e], r = rate(e, ph, food);
          o.replaceChildren(p(food !== z[4] ? z[0] + ' does not act on ' + food + '. Each enzyme fits only its own substrate; this one acts on ' + z[4] + '.' : r > 0.5 ? 'It works well: ' + z[4] + ' becomes ' + z[5] + '. Speed is ' + f(r * 100, 0) + '% of its best.' : r > 0.05 ? 'It works slowly at pH ' + ph + ': ' + f(r * 100, 0) + '% of its best speed.' : 'Almost nothing happens at pH ' + ph + '. This enzyme works best near pH ' + z[1] + '.'),
            p('Made in: ' + z[2] + '. Works in: ' + z[3] + '.'));
          const xs = Array.from({ length: 131 }, (_, i) => 1 + i / 10); lineChart(cv, [{ name: 'speed (% of best)', color: C.blue, xs, ys: xs.map(x => 100 * rate(e, x, food)), width: 2 }], { ymin: 0, ymax: 100, xmax: 14, xlabel: 'pH' }); };
        box.append(GLH.button('Run the test', run), o, cv, note('A teaching model. The best pH values are rounded and real curves differ.'),
          table(['Enzyme', 'Acts on', 'Makes', 'Best pH, about'], Object.values(ENZ).map(z => [z[0], z[4], z[5], z[1]])));
        box._show = run; run();
      }],
      ['A tooth and a villus', box => {
        box.append(GLART('tooth'),
          table(['Tooth', 'Shape', 'Job'], [['Incisors', 'flat, sharp edge', 'cut'], ['Canines', 'pointed', 'grip and tear'], ['Premolars and molars', 'broad, with bumps', 'crush and grind']]),
          GLART('villus'),
          list(['Millions of villi, each covered in microvilli, give a very large surface.', 'The wall is one cell thick, so the distance to the blood is short.', 'Capillaries take away glucose and amino acids, which keeps the concentration gradient steep.', 'The lacteal takes in fats.']));
      }],
      ['Where the food goes', box => {
        const d = GLART('portal'); box.append(d);
        G.steps(box, [
          ['Absorption', 'Glucose and amino acids pass through the villus wall into blood capillaries. Fatty acids and glycerol enter the lacteal as fat droplets and reach the blood later.', 'v'],
          ['To the liver first', 'The hepatic portal vein carries the blood from the small intestine straight to the liver.', 'l'],
          ['Storing glucose', 'After a meal the hormone insulin makes the liver take in extra glucose and store it as glycogen. Between meals the hormone glucagon turns glycogen back into glucose.', 'l'],
          ['Deamination', 'Extra amino acids cannot be stored. In deamination the liver removes the part with nitrogen and makes urea. The rest is used for energy.', 'l u'],
          ['Assimilation', 'Cells take in and use the food: glucose for respiration, amino acids to build proteins, fats for membranes and stores. This is assimilation.', 'b'],
        ], (i, s) => d.focus(s[2].split(' ')));
      }],
      ['Missing vitamins', box => G.choose(box, 'dg-v', 'What is missing from the diet?', [['c', 'Vitamin C'], ['d', 'Vitamin D'], ['ca', 'Calcium'], ['fe', 'Iron']], k => p({
        c: 'Scurvy: gums bleed and wounds heal slowly. Fresh fruit and vegetables give vitamin C.', d: 'Rickets: a child’s bones stay soft and can bend. Vitamin D, made in skin in sunlight and found in oily fish and eggs, helps the body take in calcium.',
        ca: 'Weak bones and teeth. Milk, small fish eaten with bones and green leaves give calcium.', fe: 'Anaemia: too little haemoglobin, so you feel tired. Meat, beans and dark green leaves give iron.' }[k]))],
    ]);
  });

  // nutritionhealth
  const bmi = (kg, m) => kg / (m * m), acidHours = n => n * 20 / 60;
  window.GL_MODELS.diet = { bmi, acidHours };
  G.deepen('diet', body => G.parts(body, 'nh-part', [
    ['Food shortages and illness', box => G.choose(box, 'nh-m', 'Illness', [['sc', 'Scurvy'], ['ri', 'Rickets'], ['go', 'Goitre'], ['an', 'Anaemia'], ['kw', 'Kwashiorkor'], ['ma', 'Marasmus'], ['co', 'Constipation'], ['ob', 'Obesity']], k => {
      const d = { sc: ['Too little vitamin C', 'Bleeding gums and slow healing.', 'Fruit and vegetables'], ri: ['Too little vitamin D or calcium', 'Soft bones that bend in children.', 'Sunlight on skin, fish, eggs, milk'], go: ['Too little iodine', 'A swelling in the neck: the thyroid gland grows.', 'Iodised salt and sea fish'],
        an: ['Too little iron', 'Tiredness, because the blood carries less oxygen.', 'Meat, beans, dark green leaves'], kw: ['Mainly too little protein', 'Swollen belly and legs, changes to hair and skin.', 'Protein foods, under the care of health workers'], ma: ['Too little food of every kind, especially energy and protein', 'Very thin, weak body with wasted muscles.', 'Feeding under the care of health workers'],
        co: ['Too little fibre or water', 'Hard faeces that are difficult to pass.', 'Whole grains, vegetables, fruit and water'], ob: ['More energy taken in than used, over a long time', 'A large store of body fat, with a higher risk of diabetes and heart disease. Genes, money, sleep and what food is nearby all play a part.', 'A balanced diet and being active'] }[k];
      return [table(['Cause', 'Signs', 'What helps prevent it'], [d]), note(k === 'kw' || k === 'ma' ? 'Both are forms of malnutrition. Malnutrition means a diet with too little, too much or the wrong balance of nutrients.' : 'Malnutrition means a diet with too little, too much or the wrong balance of nutrients.')];
    })],
    ['Energy in and out', box => {
      box.append(p('Energy balance is energy taken in minus energy used. Body mass index (BMI) is mass in kilograms divided by height in metres squared. Try it for a made-up adult.'),
        h('div', { class: 'row' }, field('nh-in', 'Energy eaten in a day (kJ)', 'number', 9000, { min: 0, max: 30000, step: 100 }), field('nh-out', 'Energy used in a day (kJ)', 'number', 9000, { min: 0, max: 30000, step: 100 })),
        h('div', { class: 'row' }, field('nh-kg', 'Mass of the adult (kg)', 'number', 70, { min: 20, max: 250, step: 1 }), field('nh-ht', 'Height (m)', 'number', 1.75, { min: 1, max: 2.3, step: 0.01 })));
      const o = out(), run = () => { const d = num('nh-in') - num('nh-out'), b = bmi(num('nh-kg'), num('nh-ht'));
        o.replaceChildren(p(Math.abs(d) < 200 ? 'Energy in and out are about equal, so body mass stays about the same.' : d > 0 ? f(d, 0) + ' kJ more eaten than used. If this goes on for months, fat is stored.' : f(-d, 0) + ' kJ more used than eaten. If this goes on, body stores are used up.'),
          p('BMI ' + f(b, 1) + ': ' + (b < 18.5 ? 'below the usual adult range.' : b < 25 ? 'in the usual adult range, 18.5 to 24.9.' : b < 30 ? 'above the usual adult range (overweight).' : 'in the range called obesity (30 or more).'))); };
      box.append(GLH.button('Work it out', run), o, note('BMI is a rough screen for adults. It cannot tell muscle from fat and does not suit growing children. This is not advice.')); run();
    }],
    ['Teeth and fluoride', box => {
      box.append(p('Bacteria in plaque turn sugar into acid. The acid dissolves enamel: this is tooth decay, also called dental decay. Fluoride makes enamel harder to dissolve.'),
        h('div', { class: 'row' }, field('nh-s', 'Sweet snacks or drinks a day', 'number', 4, { min: 0, max: 20, step: 1 }), field('nh-fl', 'Fluoride toothpaste', 'check', true)));
      const o = out(), run = () => { const n = num('nh-s'); o.replaceChildren(p('Acid attacks the teeth for about ' + f(acidHours(n), 1) + ' hours a day. ' + (n === 0 ? 'With no sugar between meals there is little acid.' : GLH.val('nh-fl') ? 'Fluoride helps enamel repair itself, but it cannot stop all decay.' : 'Without fluoride the enamel is dissolved more easily.'))); };
      box.append(GLH.button('Check the teeth', run), o, list(['How often you have sugar matters, not only how much.', 'Brushing removes plaque.', 'Too much fluoride while teeth are forming can leave white or brown marks (mottling).']), note('A rough model: about 20 minutes of acid after each sugary snack.')); run();
    }],
    ['Diets and choices', box => {
      box.append(table(['Diet', 'What it means'], [['Vegetarian', 'no meat or fish; often eats eggs and milk'], ['Vegan', 'no food from animals at all, so vitamin B12 must come from fortified food or supplements'], ['Halaal', 'food allowed by Islamic law, with meat slaughtered in a set way and no pork or alcohol'], ['Kosher', 'food allowed by Jewish law, with no pork or shellfish and meat kept apart from milk']]),
        p('Supplements are vitamins, minerals or protein taken as tablets or powder. A balanced diet usually gives enough, and too much of some vitamins can harm.'),
        h('h4', { text: 'Food for some conditions' }), table(['Condition', 'Usual food advice from health workers'], [['Diabetes', 'less sugar, regular meals, high-fibre starches'], ['High blood pressure', 'less salt, more fruit and vegetables'], ['Diarrhoea', 'replace lost water and salts with oral rehydration solution, which is clean water with sugar and salts in set amounts'], ['Food allergy', 'keep that food out; read labels']]),
        note('For learning only. Diarrhoea can be dangerous, above all in small children: go to a clinic.'));
    }],
    ['Eating disorders', box => box.append(p('An eating disorder is an illness of the mind and body, not a choice.'), list(['Anorexia: a person eats far too little and fears gaining weight.', 'Bulimia: a person eats a lot at once, then tries to get rid of it, for example by being sick.']),
      p('Both can badly harm the heart, bones and teeth. People do get better with help. If this is you or a friend, tell a trusted adult, a school counsellor or a clinic.'))],
  ], 'Diet and health'));
  G.deepen('healthyfood', body => G.parts(body, 'hf-part', [
    ['Added things in food', box => box.append(p('Food made in a factory is called processed food. Things may be added to it.'), table(['Additive', 'Why it is added'], [['Preservative', 'stops food going bad'], ['Colouring', 'changes the colour'], ['Flavouring', 'changes the taste'], ['Sweetener', 'makes it sweet']]), p('Read the label to see what is in your food.'))],
    ['Sugar, teeth and body fat', box => box.append(p('Germs in the mouth turn sugar into acid. The acid makes holes. This is tooth decay. Brush your teeth and have fewer sweet things.'), p('Obesity means having so much body fat that health can suffer. Eating well and playing actively help the body.'))],
  ], 'Food and health'));

  // heartdeep
  const cardiac = (rate, mL) => rate * mL / 1000;
  window.GL_MODELS.heart = { cardiac };
  G.deepen('heart', body => G.parts(body, 'hd-part', [
    ['Inside the heart', box => {
      // the owner's right side is on the reader's left
      const pic = h('div'); box.append(pic);
      box.append(note('Right and left mean the sides of the person whose heart it is, so they look swapped. AV is short for atrioventricular.'));
      G.steps(box, [
        ['The heart fills', 'All chambers are relaxed (diastole). Blood flows from the veins into the atria and on into the ventricles. The atrioventricular valves are open. The semilunar valves are shut.', 'svc ivc pveins ra la av'],
        ['Atria contract', 'The pacemaker (the SA node, in the wall of the right atrium) sends a signal. Both atria contract (atrial systole) and push the last blood into the ventricles.', 'ra la av'],
        ['Ventricles contract', 'Both ventricles contract (ventricular systole). Rising pressure pushes the atrioventricular valves shut and the semilunar valves open. Blood leaves in the arteries.', 'rv lv av sl pa aorta'],
      ], (i, s) => { const d = GLART('heart', { v: i === 2 ? 'pump' : 'fill' }); d.focus(s[2].split(' ')); pic.replaceChildren(d); });
      box.append(table(['Valve', 'Where', 'Job'], [['Tricuspid (right atrioventricular)', 'between right atrium and ventricle', 'stops backflow into the atrium'], ['Bicuspid (left atrioventricular)', 'between left atrium and ventricle', 'stops backflow into the atrium'], ['Semilunar', 'start of the pulmonary artery and aorta', 'stops backflow into the ventricles']]),
        p('The septum keeps blood rich in oxygen apart from blood low in oxygen. Valves do not pull: blood pressure pushes them open and shut.'));
    }],
    ['Pulse and exercise', box => {
      box.append(p('Each beat makes a wave in the arteries. You feel it as the pulse. An ECG records the electrical signals of the heart. Cardiac output is heart rate times the volume pumped each beat.'),
        h('div', { class: 'row' }, field('hd-e', 'Effort (0 rest to 10 flat out)', 'number', 0, { min: 0, max: 10, step: 1 })));
      const o = out(), cv = canvas('hd-cv', 700, 200, 'Model ECG trace');
      const run = () => { const e = num('hd-e'), rate = 70 + 11 * e, vol = 70 + 4 * e;
        o.replaceChildren(p('Pulse about ' + rate + ' beats a minute, ' + vol + ' mL a beat: ' + f(cardiac(rate, vol), 1) + ' litres a minute from each side. ' + (e > 4 ? 'Muscles respire faster, so they need more oxygen and glucose.' : '')));
        const bump = (t, at, w, h2) => h2 * Math.exp(-(((t - at) / w) ** 2)), xs = Array.from({ length: 601 }, (_, i) => i / 100), period = 60 / rate;
        lineChart(cv, [{ name: 'ECG (model)', color: C.red, xs, ys: xs.map(x => { const t = (x % period); return bump(t, 0.12, 0.035, 0.15) + bump(t, 0.24, 0.012, 1) - bump(t, 0.27, 0.014, 0.25) + bump(t, 0.45, 0.05, 0.3); }), width: 2 }], { ymin: -0.4, ymax: 1.2, xmax: 6, xlabel: 'seconds' }); };
      box.append(GLH.button('Run the trace', run), o, cv, note('A model trace for an imagined teenager. It is not for reading a real ECG.')); box._show = run; run();
    }],
    ['Two kinds of circulation', box => {
      box.append(GLART('circuits'),
        list(['A fish has a single circulation. Its heart pumps each drop once per trip: heart, gills, body, heart.', 'Mammals have a double circulation. The pulmonary circulation goes to the lungs and back. The systemic circulation goes to the body and back.', 'The second pumping keeps blood pressure high, so blood reaches the body fast.']),
        table(['Vessel', 'Carries blood from… to…'], [['Pulmonary artery', 'heart to lungs (low in oxygen)'], ['Pulmonary vein', 'lungs to heart (rich in oxygen)'], ['Aorta', 'heart to the body'], ['Vena cava', 'body to heart'], ['Renal artery', 'aorta to the kidneys'], ['Renal vein', 'kidneys to the vena cava'], ['Hepatic portal vein', 'small intestine to the liver']]));
    }],
    ['Clotting and defence', box => {
      G.steps(box, [['A cut', 'A blood vessel is damaged and blood escapes.'], ['Platelets', 'Platelets stick at the wound and release chemicals that start clotting.'], ['Fibrin', 'The dissolved protein fibrinogen is turned into fibrin, which is not soluble. Fibrin forms a mesh of threads.'], ['Clot and scab', 'Red cells are trapped in the mesh. The clot dries to a scab, which keeps germs out.']]);
      box.append(table(['White cell', 'What it does'], [['Phagocytes', 'engulf and digest germs (phagocytosis)'], ['Lymphocytes', 'make antibodies']]));
    }],
    ['Tissue fluid and lymph', box => {
      G.steps(box, [['Out of the capillary', 'At the start of a capillary the blood pressure is high. Water and small dissolved substances are pushed out. This is tissue fluid.'], ['Exchange', 'Cells take oxygen and glucose from tissue fluid and put carbon dioxide and waste into it.'], ['Back into the blood', 'Most of the fluid goes back into the capillary.'], ['Lymph', 'The rest drains into lymph vessels and is now called lymph. Valves and body movement move it along.'], ['Lymph nodes', 'Lymph nodes hold many lymphocytes that trap and attack germs. They can swell during an infection.'], ['Home again', 'The lymphatic system empties lymph back into the blood near the neck.']]);
      box.append(p('Red blood cells and most large proteins stay inside the capillary.'));
    }],
    ['Blocked arteries', box => G.choose(box, 'hd-t', 'Show', [['risk', 'What raises the risk'], ['bp', 'Blood pressure'], ['ha', 'Heart attack'], ['stent', 'Stent'], ['bypass', 'Bypass surgery'], ['valve', 'Valve replacement']], k => p({
      risk: 'Some things raise the risk of coronary heart disease. They are smoking, too much saturated fat and salt, and little exercise. Obesity, long stress, high blood pressure and diabetes raise it too. So do older age and family history.',
      bp: 'Blood pressure is the force of blood on artery walls. It is written as two numbers, such as 120/80: during a beat and between beats. High blood pressure often causes no signs, but it damages arteries and the heart. A health worker can measure it.',
      ha: 'A fatty layer narrows a coronary artery. A clot can block it. Heart muscle beyond the block gets no oxygen and is damaged: this is a heart attack. It is an emergency.',
      stent: 'A stent is a small mesh tube. A balloon opens it inside the narrowed artery, and it holds the artery open.',
      bypass: 'In bypass surgery a piece of blood vessel from elsewhere in the body carries blood round the blocked part.',
      valve: 'A valve that leaks or is too stiff can be replaced with a mechanical valve or one made from animal tissue.' }[k]))],
  ], 'Heart, blood and lymph'));

  // immunitydeep
  const bacteria = (hours, mins) => 2 ** (hours * 60 / mins);
  window.GL_MODELS.immunity = { bacteria };
  G.deepen('immunity', body => G.parts(body, 'im-part', [
    ['How germs spread and are stopped', box => {
      box.append(p('A transmissible disease is one that passes from one host to another. A germ that causes disease is a pathogen.'),
        table(['Route', 'Examples'], [['Direct contact', 'touching, blood or other body fluids'], ['Indirect contact', 'infected surfaces, food, water, air, animals']]),
        h('h4', { text: 'Send a germ into the body' }));
      G.choose(box, 'im-way', 'Way in', [['skin', 'Through the skin'], ['nose', 'Breathed in'], ['food', 'Swallowed'], ['cut', 'Through a cut']], k => p({
        skin: 'Unbroken skin is a tough barrier that most germs cannot cross.', nose: 'Hairs in the nose and sticky mucus trap germs. Cilia sweep the mucus up and away from the lungs.',
        food: 'Acid in the stomach kills many germs that are swallowed.', cut: 'The blood clots to close the cut. White cells that reach the area engulf germs and make antibodies.' }[k]));
      box.append(list(['Wash hands with soap after the toilet and before touching food.', 'Keep raw meat apart from cooked food. Cook food well and keep it cold.', 'Use clean water and get rid of waste safely.', 'These habits are food hygiene and personal hygiene.']));
    }],
    ['Antibodies and memory', box => {
      box.append(p('An antigen is a marker on the surface of a germ. Lymphocytes make antibodies. Each antibody has a shape that fits one antigen.'));
      const o = out(), cv = canvas('imm-cv', 700, 220, 'Antibody level after a first and a second infection');
      box.append(field('im-mem', 'Source of protection', 'select', 'active', { options: [['active', 'Active: your own body makes antibodies'], ['passive', 'Passive: ready-made antibodies are given']] }), o, cv);
      const run = () => { const active = GLH.val('im-mem') === 'active', xs = Array.from({ length: 101 }, (_, i) => i);
        const up = (d, at, peak, rise, fall) => d < at ? 0 : peak * (1 - Math.exp(-(d - at) / rise)) * Math.exp(-Math.max(0, d - at - 3 * rise) / fall);
        const ys = xs.map(d => active ? up(d, 3, 30, 5, 18) + up(d, 60, 100, 2, 60) : 70 * Math.exp(-d / 20));
        lineChart(cv, [{ name: 'antibody level (model)', color: C.blue, xs, ys, width: 2 }], { ymin: 0, ymax: 110, xmax: 100, xlabel: 'days' });
        o.replaceChildren(p(active ? 'The germ arrives on day 0 and again on day 60. The second response is faster and bigger, because memory cells were left after the first. Vaccination gives active immunity without the illness.' : 'Ready-made antibodies work at once, but they are used up and broken down. No memory cells are made. A baby gets them across the placenta and in breast milk; anti-venom also works this way.')); };
      box.querySelector('#im-mem').onchange = run; box._show = run; run();
    }],
    ['How fast germs multiply', box => {
      box.append(p('While there is food and space, bacteria can double in a fixed time.'), h('div', { class: 'row' }, field('im-h', 'Hours', 'number', 8, { min: 0, max: 12, step: 1 }), field('im-d', 'Minutes to double', 'number', 20, { min: 15, max: 240, step: 5 })));
      const o = out(), run = () => { const n = bacteria(num('im-h'), num('im-d')); o.replaceChildren(p('One bacterium becomes about ' + (n < 1e6 ? f(n, 0) : n < 1e9 ? f(n / 1e6, 1) + ' million' : f(n / 1e9, 1) + ' billion') + '.'), p('In real life the growth slows when food runs out and waste builds up. Cold slows germs, which is why a fridge helps.')); };
      box.append(GLH.button('Work it out', run), o); run();
    }],
    ['One disease of each kind', box => {
      box.append(GLART('microbes'), table(['Disease', 'Cause', 'How it spreads'], [['Rabies', 'virus', 'bite of an infected animal, often a dog'], ['Cholera', 'bacterium', 'dirty water and food'], ['Anthrax', 'bacterium', 'spores from infected animals, skins or wool'], ['Athlete’s foot', 'fungus', 'damp floors and shared towels'], ['Rust on wheat', 'fungus', 'spores carried by wind'], ['Potato late blight', 'a water mould, not a true fungus or a bacterium', 'spores in wet weather'], ['Bacterial blight', 'bacterium', 'rain splash, seed and tools'], ['Malaria', 'protist', 'mosquito bite']]),
        h('h4', { text: 'Helpful microbes' }), list(['E. coli lives in the gut of healthy people. Most kinds are harmless, but some cause diarrhoea.', 'Yeast ferments sugar to make beer and wine.', 'Bacteria, and for some cheeses moulds, help turn milk into cheese.']));
    }],
    ['Cholera and dehydration', box => {
      G.steps(box, [['Swallowed', 'Cholera bacteria arrive in dirty water or food. Those that pass the stomach acid settle in the small intestine.'], ['Toxin', 'The bacteria release a toxin, which is a poison. It makes cells of the gut wall pump chloride ions into the gut.'], ['Water follows', 'The salt in the gut lowers the water potential there, so water leaves the blood and cells by osmosis.'], ['Dehydration', 'The result is heavy watery diarrhoea. The body loses water and salts fast. This is dehydration.'], ['Treatment', 'Oral rehydration solution puts water and salts back. Cholera can kill quickly, so a sick person needs a clinic at once.']]);
      box.append(note('For learning only. Antibiotics act against bacteria, not viruses, and only a health worker should decide on them.'));
    }],
  ], 'Defence against disease'));

  // breathing
  const airPerMin = (litres, rate) => litres * rate, saToV = side => 6 / side;
  window.GL_MODELS.breathing = { airPerMin, saToV };
  G.deepen('respiration', body => G.parts(body, 'br-part', [
    ['The airways', box => {
      box.append(GLART('lungs'));
      box.append(list(['The epiglottis is a flap that covers the airway when you swallow.', 'The larynx is the voice box. Rings of cartilage hold the trachea open.', 'Goblet cells make mucus that traps dust and germs. Cilia sweep the mucus up to the throat.', 'Alveoli are many, thin, moist and covered in capillaries, so gases diffuse fast.']), GLART('alveoli'));
    }],
    ['Breathing in and out', box => {
      box.append(p('Choose a breath. Muscles move first, then volume changes, then pressure, then air.'));
      G.choose(box, 'br-b', 'Breath', [['in', 'Breathing in'], ['out', 'Breathing out at rest'], ['hard', 'Breathing out hard']], k => table(['What happens', 'Result'], {
        in: [['Outer intercostal muscles', 'contract: ribs move up and out'], ['Diaphragm', 'contracts and flattens'], ['Chest volume', 'gets bigger'], ['Pressure in lungs', 'falls below the air outside'], ['Air', 'flows in']],
        out: [['Intercostal muscles', 'outer ones relax: ribs move down and in'], ['Diaphragm', 'relaxes and domes up'], ['Chest volume', 'gets smaller'], ['Pressure in lungs', 'rises above the air outside'], ['Air', 'flows out']],
        hard: [['Inner intercostal muscles', 'contract and pull the ribs down'], ['Belly muscles', 'contract and push the diaphragm up'], ['Chest volume', 'gets much smaller'], ['Pressure in lungs', 'rises more'], ['Air', 'is forced out']] }[k]));
      box.append(h('div', { class: 'row' }, field('br-d', 'Air in one breath (litres)', 'number', 0.5, { min: 0, max: 5, step: 0.1 }), field('br-r', 'Breaths a minute', 'number', 12, { min: 0, max: 60, step: 1 })));
      const o = out(), run = () => o.replaceChildren(p('Air breathed each minute: ' + f(airPerMin(num('br-d'), num('br-r')), 1) + ' litres (depth × rate).' + (num('br-r') === 0 || num('br-d') === 0 ? ' With no breathing, a person needs rescue breaths at once.' : '')));
      box.append(GLH.button('Work it out', run), o); run();
      box.append(h('h4', { text: 'Air in and out' }), table(['Gas', 'Breathed in', 'Breathed out'], [['Oxygen', 'about 21%', 'about 16%'], ['Carbon dioxide', 'about 0.04%', 'about 4%'], ['Nitrogen', 'about 78%', 'about 78%'], ['Water vapour', 'varies', 'more']]));
    }],
    ['Test the breath', box => G.choose(box, 'br-t', 'Air bubbled through the tube', [['out', 'Breathed-out air'], ['in', 'Room air'], ['plant', 'Air near a plant in bright light']], k => table(['Indicator', 'What you see'], [
      ['Limewater', k === 'out' ? 'turns cloudy (milky) quickly' : k === 'in' ? 'stays clear for a long time' : 'stays clear'], ['Hydrogencarbonate indicator', k === 'out' ? 'turns yellow: more carbon dioxide' : k === 'in' ? 'stays red' : 'turns purple: less carbon dioxide']]))],
    ['Size and surface', box => {
      box.append(p('A living thing takes in oxygen through its surface, but uses it all through its volume. For a cube, surface area divided by volume is 6 divided by the side.'), field('br-s', 'Side of the cube (cm)', 'number', 1, { min: 0.5, max: 100, step: 0.5 }));
      const o = out(), run = () => { const s = num('br-s'); o.replaceChildren(table(['Surface area', 'Volume', 'Surface to volume'], [[f(6 * s * s, 1) + ' cm²', f(s ** 3, 1) + ' cm³', f(saToV(s), 2) + ' : 1']]), p(saToV(s) >= 3 ? 'Small bodies have a lot of surface for their size, so diffusion through the skin can be enough.' : 'Big bodies have little surface for their size. They need gills or lungs and a transport system.')); };
      box.append(GLH.button('Compare', run), o); run();
    }],
    ['Stages of respiration', box => {
      G.steps(box, [['Glycolysis', 'In the cytoplasm one glucose is split into two pyruvate molecules. A net 2 ATP are made. No oxygen is needed.'], ['Krebs cycle', 'With oxygen, pyruvate enters the mitochondria. The Krebs cycle in the matrix releases carbon dioxide and collects hydrogen.'], ['Oxidative phosphorylation', 'On the folded inner membrane the hydrogen is used to make most of the ATP. Oxygen takes the hydrogen at the end and forms water.'], ['Without oxygen', 'Muscles turn pyruvate into lactic acid. Yeast turns it into alcohol and carbon dioxide. Only 2 ATP are made from each glucose.']]);
      box.append(p('ATP is the molecule that carries energy to where the cell uses it.'), list(['Bread: yeast makes carbon dioxide, which makes the dough rise. The alcohol boils off in the oven.', 'Beer and brewing: yeast ferments sugar from grain into alcohol.']));
    }],
    ['Lungs in trouble', box => G.choose(box, 'br-x', 'Show', [['tar', 'Tar'], ['nic', 'Nicotine'], ['co', 'Carbon monoxide'], ['emp', 'Emphysema'], ['br', 'Bronchitis'], ['ca', 'Lung cancer'], ['as', 'Asthma'], ['hay', 'Hay fever'], ['law', 'Smoking laws'], ['alt', 'High altitude'], ['aid', 'Artificial respiration']], k => p({
      tar: 'Tar in smoke coats the lungs, stops cilia and contains chemicals that cause cancer.', nic: 'Nicotine is addictive. It raises heart rate and blood pressure.', co: 'Carbon monoxide joins haemoglobin more strongly than oxygen does, so the blood carries less oxygen.',
      emp: 'In emphysema the walls of the alveoli break down. The surface gets much smaller, so a person is short of breath.', br: 'Bronchitis is swelling of the bronchi with a lot of mucus and a cough. Chronic bronchitis lasts a long time and is often caused by smoking.',
      ca: 'Cells in the lung divide out of control and form a tumour. Smoking is the biggest cause; some people who never smoked also get it.', as: 'In asthma the bronchioles narrow and fill with mucus, often set off by dust, pollen, smoke or cold air. It is treated with medicine from a health worker.',
      hay: 'Hay fever is an allergy to pollen or dust. The nose runs and itches and the eyes water.', law: 'South African law limits smoking in enclosed public places. It bans selling tobacco to people under 18. Laws like this protect people from other people’s smoke.',
      alt: 'High up, the air pressure is lower, so each breath holds less oxygen. You breathe faster. After some weeks the body makes more red blood cells.', aid: 'Rescue breathing blows air into the lungs of a person who is not breathing. Learn it on a first aid course, and call for emergency help.' }[k]))],
  ], 'Breathing and gas exchange'));

  // kidneydeep
  const filtrate = (mLmin, hours) => mLmin * 60 * hours / 1000, takenBack = (filtered, urine) => 100 * (1 - urine / filtered);
  window.GL_MODELS.kidney = { filtrate, takenBack };
  G.deepen('kidney', body => G.parts(body, 'kd-part', [
    ['Kidney and nephron', box => {
      box.append(GLART('kidney'));
      box.append(p('A nephron is one tiny filter. Each kidney has about a million.'));
      const d = GLART('nephron');
      box.append(d);
      G.steps(box, [['Filtration', 'High pressure in a knot of capillaries, the glomerulus, pushes water, glucose, urea and salts into Bowman’s capsule. Blood cells and large proteins stay in the blood.', 'cap glo'], ['Proximal tubule', 'All the glucose, and much of the water and salt, is taken back into the blood. Glucose is moved by active transport.', 'pct'], ['Loop of Henle', 'The loop makes the medulla salty, which helps the kidney save water.', 'loop'], ['Distal tubule', 'Salts and pH are fine-tuned. The hormone aldosterone makes it take back more salt. Some substances are added to the fluid from the blood: this is tubular excretion.', 'dct'], ['Collecting duct', 'The hormone ADH makes the duct let more water back into the blood. What is left is urine, which goes to the pelvis, ureter and bladder.', 'duct']],
        (i, s) => d.focus(s[2].split(' ')));
    }],
    ['How much is filtered', box => {
      box.append(h('div', { class: 'row' }, field('kd-g', 'Filtration rate (mL a minute)', 'number', 125, { min: 0, max: 200, step: 5 }), field('kd-u', 'Urine in a day (litres)', 'number', 1.5, { min: 0.1, max: 20, step: 0.1 })));
      const o = out(), run = () => { const a = filtrate(num('kd-g'), 24), u = num('kd-u'); o.replaceChildren(a <= u ? p('Urine cannot be more than the fluid filtered. ' + (a === 0 ? 'With no filtering the kidneys have failed.' : 'Raise the filtration rate or lower the urine.')) : p('Filtered in a day: ' + f(a, 0) + ' litres. Taken back into the blood: ' + f(a - u, 1) + ' litres, which is ' + f(takenBack(a, u), 1) + '% of what was filtered.')); };
      box.append(GLH.button('Work it out', run), o); run();
      G.choose(box, 'kd-s', 'What happened today?', [['dry', 'Little to drink'], ['wet', 'A lot to drink'], ['salt', 'Very salty food']], k => p({
        dry: 'The pituitary gland releases more ADH. More water is taken back, so there is little, dark urine.', wet: 'Less ADH is released. Less water is taken back, so there is a lot of pale urine.', salt: 'Less aldosterone is released, so more salt leaves in the urine. You feel thirsty, and ADH saves water.' }[k]));
    }],
    ['Kidney failure', box => {
      box.append(table(['', 'Dialysis', 'Transplant'], [['What it is', 'a machine or fluid in the belly cleans the blood through a partly permeable membrane', 'a kidney from a donor is put into the body'], ['Good points', 'does not need a donor', 'more freedom, works all the time'], ['Problems', 'many hours every week, diet limits', 'donors are few; the body may reject it, so drugs are needed']]),
        h('h4', { text: 'What can harm kidneys' }), list(['High blood pressure and diabetes over many years.', 'Kidney stones: hard lumps of salts that form in the kidney and can block the flow of urine.', 'Overusing some painkillers can lead to kidney failure.', 'Bilharzia (schistosomiasis): a worm caught in fresh water with snails. One kind damages the bladder and can harm the kidneys. Blood in the urine is a sign.']),
        note('For learning only. See a health worker about any of these.'));
    }],
    ['Where urea comes from', box => box.append(p('Proteins are digested to amino acids. The body cannot store extra amino acids. In the liver, deamination removes the nitrogen part, which becomes urea. The blood carries urea to the kidneys.'))],
  ], 'Kidney and nephron'));

  // nerves
  const dropTime = cm => Math.sqrt(2 * (cm / 100) / 9.81);
  window.GL_MODELS.nerves = { dropTime };
  lab('nerves', 'Nerves, synapses and the brain', 'EGCSE 11; IGCSE 14; CAPS Gr 12', body => {
    body.append(p('Send a signal along a reflex arc, cross a synapse, look inside the brain and time your reaction.'));
    G.parts(body, 'nv-part', [
      ['A reflex arc', box => {
        const d = GLART('reflex');
        box.append(d);
        G.steps(box, [['Stimulus', 'Your finger touches something hot. A receptor in the skin detects it.', 'r'], ['Sensory neurone', 'An electrical impulse travels to the spinal cord.', 's'], ['Relay neurone', 'In the spinal cord the impulse crosses a synapse to a relay neurone, then another to a motor neurone. The brain is told too, but the reflex does not wait for it.', 'c'], ['Motor neurone', 'The impulse travels out to the muscle.', 'm'], ['Response', 'The effector, a muscle in the arm, contracts and pulls the hand away. A gland can also be an effector.', 'e']], (i, s) => d.focus([s[2]]));
        box.append(table(['Voluntary action', 'Involuntary action'], [['you choose to do it; starts in the brain', 'happens without choosing, such as a reflex or heartbeat']]));
      }],
      ['Across a synapse', box => {
        const pic = h('div');
        box.append(pic);
        G.steps(box, [['Impulse arrives', 'An electrical impulse reaches the end of the first neurone.'], ['Release', 'Vesicles move to the membrane and release a neurotransmitter, a chemical, into the gap.'], ['Across the gap', 'The neurotransmitter diffuses across the synapse and joins receptors with a matching shape.'], ['New impulse', 'A new impulse starts in the second neurone. The chemical is then broken down or taken back.']],
          i => pic.replaceChildren(GLART('synapse', { step: i })));
        box.append(p('Signals pass one way only, because only the first neurone releases the chemical and only the next one has the receptors. Many drugs act at synapses.'));
      }],
      ['Parts of the system', box => G.choose(box, 'nv-s', 'Show', [['cns', 'Central and peripheral'], ['cell', 'A neurone and a nerve'], ['brain', 'The brain'], ['cover', 'Protecting the brain'], ['auto', 'Autonomic nervous system']], k => ({
        cns: () => table(['Part', 'What it is'], [['Central nervous system', 'brain and spinal cord'], ['Peripheral nervous system', 'all the nerves outside them']]),
        cell: () => [GLART('neurone'), table(['Part', 'Job'], [['Neurone', 'one nerve cell'], ['Dendrite', 'carries impulses towards the cell body'], ['Axon', 'carries impulses away from the cell body'], ['Myelin sheath', 'fatty layer that speeds up the impulse'], ['Nerve', 'a bundle of many neurones’ fibres']])],
        brain: () => [GLART('brain'), table(['Part', 'Job'], [['Cerebrum', 'thinking, memory, senses, choosing to move'], ['Corpus callosum', 'joins the left and right halves of the cerebrum'], ['Cerebellum', 'balance and smooth movement'], ['Medulla oblongata', 'breathing and heart rate'], ['Hypothalamus', 'temperature, thirst, controls the pituitary']])],
        cover: () => p('The skull, three membranes called meninges, and a cushion of cerebrospinal fluid protect the brain and spinal cord. Infection of the meninges is meningitis.'),
        auto: () => table(['Organ', 'Sympathetic (“fight or flight”)', 'Parasympathetic (“rest and digest”)'], [['Heart', 'beats faster', 'beats slower'], ['Pupil', 'widens', 'narrows'], ['Gut', 'digestion slows', 'digestion speeds up'], ['Airways', 'widen', 'narrow']]) })[k]())],
      ['Reaction time', box => {
        box.append(p('Ask a friend to drop a ruler between your fingers. Catch it, and read how far it fell. Time = the square root of (2 × distance ÷ 9.81), with distance in metres.'), field('nv-cm', 'Distance the ruler fell (cm)', 'number', 20, { min: 0, max: 100, step: 1 }));
        const o = out(), run = () => { const d = num('nv-cm'); o.replaceChildren(p('Reaction time: ' + f(dropTime(d), 2) + ' seconds.' + (d === 0 ? ' A fall of 0 cm means you were already holding it.' : ''))); };
        box.append(GLH.button('Work it out', run), o, p('For a fair test, keep the same hand, start height and person dropping, repeat at least five times and take the mean.')); run();
      }],
      ['Damage and drugs', box => G.choose(box, 'nv-d', 'Show', [['alz', 'Alzheimer’s disease'], ['ms', 'Multiple sclerosis'], ['inj', 'Brain and spinal injury'], ['drug', 'Drugs that act on the brain']], k => p({
        alz: 'Alzheimer’s disease slowly damages neurones in the brain. Memory and thinking get worse. There is no cure yet.', ms: 'In multiple sclerosis the body’s own defences attack the myelin sheath, so impulses slow down or stop. Signs differ from person to person.',
        inj: 'Damaged neurones in the brain and spinal cord repair very poorly. A broken spinal cord can cause loss of feeling and movement below the injury. Stem cell treatments are being researched and are not yet a cure.',
        drug: 'Dagga, heroin, ecstasy and tik (methamphetamine) change how signals cross synapses. They can cause addiction, harm memory and mood, and some can kill. They are illegal to deal in. For help, speak to a trusted adult, a counsellor or a clinic.' }[k]))],
    ]);
  });

  // eyeear: a simple eye 17 mm deep; power in dioptres = 1/object distance + 1/image distance, in metres
  const eyePower = objM => 1 / 0.017 + (objM === Infinity ? 0 : 1 / objM);
  window.GL_MODELS.eye = { eyePower };
  lab('eyeear', 'The eye and the ear', 'EGCSE 11; IGCSE 14; CAPS Gr 12', body => {
    body.append(p('Focus on near and far things, change the light, correct poor sight, and follow sound into the ear.'));
    G.parts(body, 'ey-part', [
      ['Parts of the eye', box => {
        box.append(GLART('eye'));
        box.append(table(['Part', 'Job'], [['Cornea', 'does most of the bending of light'], ['Iris', 'coloured muscle ring that sets the size of the pupil'], ['Lens', 'fine focus'], ['Retina', 'has light-sensitive cells'], ['Rods', 'see dim light, not colour'], ['Cones', 'see colour in bright light'], ['Fovea', 'spot packed with cones: sharpest sight'], ['Blind spot', 'where the optic nerve leaves; no rods or cones'], ['Optic nerve', 'carries impulses to the brain']]),
          p('Two eyes see slightly different views. The brain joins them to judge distance: binocular vision.'));
      }],
      ['Near and far', box => {
        box.append(field('ey-m', 'Distance to the object (metres)', 'number', 0.25, { min: 0.1, max: 100, step: 0.05 }));
        const pic = h('div'), look = () => pic.replaceChildren(GLART('eye', { v: num('ey-m') < 6 ? 'near' : 'far', pupil: GLH.val('ey-l') === 'dim' ? 'wide' : 'small' }));
        const o = out(), run = () => { const d = num('ey-m'), extra = 1 / d, near = d < 6; if (box.querySelector('#ey-l')) look();
          o.replaceChildren(table(['', 'Now'], [['Ciliary muscles', near ? 'contracted' : 'relaxed'], ['Suspensory ligaments', near ? 'slack' : 'tight'], ['Lens', near ? 'fatter, more rounded' : 'thinner, flatter'], ['Power needed', f(eyePower(d), 1) + ' dioptres']]), p('The eye adds ' + f(extra, 1) + ' dioptres to the ' + f(eyePower(Infinity), 1) + ' used for far things. This change is accommodation.')); };
        box.append(GLH.button('Focus the eye', run), o, note('A simple model of an eye 17 mm from lens to retina.')); run();
        G.choose(box, 'ey-l', 'Light', [['bright', 'Bright light'], ['dim', 'Dim light']], k => { if (box.querySelector('#ey-l') && pic.isConnected) look(); return p(k === 'bright' ? 'Pupil reflex: circular muscles of the iris contract, radial muscles relax, the pupil gets small. Less light protects the retina.' : 'Pupil reflex: radial muscles contract, circular muscles relax, the pupil gets wide. More light reaches the rods.'); }); box.append(pic); look();
      }],
      ['Poor sight', box => {
        const pic = h('div');
        box.append(pic);
        G.choose(box, 'ey-s', 'Eye', [['ok', 'Normal'], ['short', 'Short-sighted'], ['shortfix', 'Short-sighted with a concave lens'], ['long', 'Long-sighted'], ['longfix', 'Long-sighted with a convex lens'], ['ast', 'Astigmatism'], ['cat', 'Cataract']], k => {
          pic.replaceChildren(GLART('sight', { v: k === 'ast' || k === 'cat' ? 'ok' : k }));
          return p({ ok: 'Light from a far object meets exactly on the retina.', short: 'Short sight: far things are blurred. The eyeball is too long or bends light too much, so rays meet in front of the retina.', shortfix: 'A concave (diverging) lens spreads the rays a little first, so they meet on the retina.', long: 'Long sight: near things are blurred. The eyeball is too short or bends light too little, so rays would meet behind the retina.', longfix: 'A convex (converging) lens bends the rays inward, so they meet on the retina.', ast: 'Astigmatism: the cornea is not evenly curved, so parts of the picture are blurred. Special glasses or contact lenses correct it.', cat: 'A cataract is a cloudy lens. Sight becomes misty. An operation can replace the lens with a clear artificial one.' }[k]); });
      }],
      ['The ear', box => {
        const d = GLART('ear'); box.append(d);
        G.steps(box, [['Outer ear', 'The pinna collects sound, which travels down the ear canal.', 'out canal'], ['Eardrum', 'Sound waves make the eardrum vibrate.', 'drum'], ['Middle ear', 'Three small bones, the ossicles (hammer, anvil and stirrup), make the vibrations stronger and pass them to the oval window.', 'oss oval'], ['Inner ear', 'Fluid in the cochlea moves and bends hair cells.', 'coc'], ['To the brain', 'The hair cells start impulses in the auditory nerve. The brain hears them as sound.', 'nerve'], ['Balance', 'The semicircular canals sense turning of the head. The maculae, patches of hair cells beside them, sense its position.', 'semi'], ['Pressure', 'The Eustachian tube joins the middle ear to the throat and keeps the pressure equal on both sides of the eardrum.', 'tube']],
          (i, s) => d.focus(s[2].split(' ')));
      }],
      ['Hearing trouble', box => G.choose(box, 'ey-h', 'Show', [['inf', 'Middle ear infection'], ['grom', 'Grommets'], ['deaf', 'Deafness']], k => p({
        inf: 'Germs from the throat reach the middle ear through the Eustachian tube. Fluid collects, it hurts and hearing is dull. It is common in young children. A health worker should check it.',
        grom: 'Grommets are tiny tubes put in the eardrum. They let air in and fluid drain out. They usually fall out on their own after some months.',
        deaf: 'Deafness can come from wax, a damaged eardrum, stiff ossicles, or damaged hair cells or nerve. Loud noise damages hair cells for good, so protect your ears. Hearing aids, implants and sign language all help people communicate.' }[k]))],
    ]);
  });

  // hormonesdeep: negative feedback pushes back harder the further a value is from its set point
  const correction = (value, set) => -(value - set);
  window.GL_MODELS.control = { correction };
  G.deepen('control', body => G.parts(body, 'hm-part', [
    ['Glands and hormones', box => G.choose(box, 'hm-g', 'Gland', [['pit', 'Pituitary'], ['thy', 'Thyroid'], ['adr', 'Adrenal'], ['pan', 'Pancreas'], ['tes', 'Testes'], ['ova', 'Ovaries']], k => {
      const d = { pit: ['growth hormone, TSH, FSH, LH, ADH (stored there), prolactin', 'bones, thyroid, sex organs, kidneys, breasts', 'Too much growth hormone in childhood causes gigantism; too little causes dwarfism. Prolactin makes the breasts produce milk.'], thy: ['thyroxin', 'most cells', 'Sets the speed of metabolism. Too little (hypothyroidism) causes tiredness and weight gain. Too much (hyperthyroidism) causes weight loss and a fast heart.'], adr: ['adrenaline', 'heart, liver, muscles', 'Prepares the body for action: faster heart and breathing, more glucose in the blood.'], pan: ['insulin and glucagon', 'liver and muscles', 'They keep blood glucose steady.'], tes: ['testosterone', 'many tissues', 'Causes male changes at puberty.'], ova: ['oestrogen and progesterone', 'uterus, breasts', 'Cause female changes at puberty and control the menstrual cycle.'] }[k];
      return [table(['Hormones', 'Target organs'], [[d[0], d[1]]]), p(d[2]), note('A hormone is a chemical made by a gland, carried in the blood, that changes what a target organ does.')];
    })],
    ['Feedback', box => {
      box.append(p('The internal environment is the fluid round the cells. Homeostasis keeps it near a set point. Negative feedback pushes a value back towards the set point.'));
      G.choose(box, 'hm-f', 'What has changed?', [['th+', 'Thyroxin above normal'], ['th-', 'Thyroxin below normal'], ['g+', 'Blood glucose above normal'], ['g-', 'Blood glucose below normal']], k => p({
        'th+': 'The pituitary releases less TSH. The thyroid is told to make less thyroxin, so the level falls back.', 'th-': 'The pituitary releases more TSH. The thyroid makes more thyroxin, so the level rises back.',
        'g+': 'The pancreas releases insulin. The liver and muscles take glucose in and store it as glycogen.', 'g-': 'The pancreas releases glucagon. The liver breaks glycogen down to glucose.' }[k]));
    }],
    ['Warm and cold', box => {
      box.append(field('hm-t', 'Core body temperature (°C)', 'number', 37, { min: 33, max: 42, step: 0.1 }));
      const o = out(), pic = h('div'), run = () => { const t = num('hm-t'), c = correction(t, 37), hot = c < -0.3, cold = c > 0.3;
        pic.replaceChildren(GLART('skin', { v: hot ? 'hot' : cold ? 'cold' : 'ok' })); o.replaceChildren(table(['Part of the skin', 'What it does'], [['Arterioles', hot ? 'widen (vasodilation): more blood near the surface' : cold ? 'narrow (vasoconstriction): less blood near the surface' : 'stay about the same'], ['Sweat glands', hot ? 'make more sweat, which cools as it evaporates' : cold ? 'make very little sweat' : 'make a little sweat'], ['Hair erector muscles', cold ? 'contract: hairs stand up' : 'relaxed: hairs lie flat'], ['Muscles', cold ? 'shiver to release heat' : 'no shivering']]),
          p(t >= 40 || t <= 35 ? 'This is an emergency: the body cannot cope. Get medical help.' : hot ? 'Too hot: the body loses more heat.' : cold ? 'Too cold: the body saves and makes heat.' : 'Close to the set point of about 37 °C.')); };
      box.append(GLH.button('Check the skin', run), pic, o, p('This is thermoregulation. The hypothalamus in the brain is the control centre. Arterioles change width; capillaries do not move up or down.')); run();
    }],
    ['Diabetes', box => box.append(table(['', 'Type 1', 'Type 2'], [['Cause', 'the body’s defences destroy the cells that make insulin', 'cells stop responding well to insulin'], ['Usually starts', 'in childhood or youth', 'in adults, and more in young people now'], ['Linked to', 'genes and the immune system, not sugar eating', 'genes, excess body fat, little exercise, age'], ['Treatment', 'insulin injections, food planning, exercise', 'food, exercise, tablets, sometimes insulin']]), note('For learning only.'))],
    ['Drugs', box => {
      box.append(p('A drug is any substance taken into the body that changes or affects the chemical reactions in the body.'));
      G.choose(box, 'hm-d', 'Drug', [['ab', 'Antibiotics'], ['para', 'Paracetamol'], ['alc', 'Alcohol'], ['tob', 'Tobacco'], ['can', 'Cannabis (dagga)'], ['solv', 'Solvents and glue'], ['her', 'Heroin'], ['perf', 'Performance-enhancing drugs']], k => p({
        ab: 'Antibiotics kill bacteria or stop them growing. They do not work on viruses. Using them when not needed lets resistant bacteria such as MRSA spread.', para: 'Paracetamol eases pain and lowers fever. Too much damages the liver and can kill. Follow the pack and ask a health worker.',
        alc: 'Alcohol slows the brain: slow reactions, poor judgement. Heavy use damages the liver and can harm an unborn baby.', tob: 'Nicotine is addictive. Smoke causes lung disease, cancer and heart disease.', can: 'Cannabis changes mood, memory and reaction time. It can harm mental health, more so in young people.',
        solv: 'Breathing in fumes from glue or solvents can damage the brain, liver and lungs, and can kill suddenly.', her: 'Heroin is very addictive. An overdose stops breathing. Shared needles spread HIV and hepatitis.', perf: 'Some athletes use drugs such as anabolic steroids to build muscle. They are banned in sport and can harm the heart, liver and hormones.' }[k]));
      box.append(p('If you or someone you know needs help with drugs, tell a trusted adult, a counsellor or a clinic.'));
    }],
  ], 'Hormones, balance and drugs'));

  // humanrepro: cycle curves are shapes to compare, not measured values
  const bump = (d, at, w, h2) => h2 * Math.exp(-(((d - at) / w) ** 2));
  const cycle = (d, pregnant) => ({ fsh: 20 + bump(d, 3, 4, 25) + bump(d, 13.5, 1.2, 40), lh: 12 + bump(d, 13.5, 1, 85), oes: 10 + bump(d, 12.5, 2.5, 65) + bump(d, 21, 4, 30), pro: 8 + (pregnant && d > 21 ? 75 : bump(d, 21, 4, 75)) });
  window.GL_MODELS.reproduction = { cycle };
  G.deepen('reproduction', body => G.parts(body, 'rp-part', [
    ['Two systems', box => G.choose(box, 'rp-s', 'System', [['m', 'Male'], ['f', 'Female']], k => [GLART(k === 'm' ? 'male' : 'female'), table(['Part', 'Job'], k === 'm' ? [['Testes', 'make sperm and testosterone'], ['Scrotum', 'bag that holds the testes a little cooler than the body'], ['Epididymis', 'stores sperm while they mature'], ['Sperm duct', 'carries sperm from the testes'], ['Prostate gland and seminal vesicles', 'add fluid with food for sperm: this makes semen'], ['Urethra and penis', 'carry semen out; the urethra also carries urine']] : [['Ovaries', 'make eggs (ova), oestrogen and progesterone'], ['Oviduct', 'where fertilisation usually happens'], ['Uterus', 'where the embryo grows'], ['Cervix', 'the ring of muscle at the opening of the uterus'], ['Vagina', 'receives sperm; the birth canal']]),
      p(k === 'm' ? 'A sperm has a tail to swim and many mitochondria for energy. Its acrosome holds enzymes to get into the egg.' : 'An egg is large, holds a food store in its cytoplasm and has a jelly coat that changes after one sperm enters, so no other can.')])],
    ['Puberty', box => box.append(p('Puberty is the time when the body becomes able to reproduce. It starts at different ages for different people. The changes are called secondary sexual characteristics.'), table(['Boys (testosterone)', 'Girls (oestrogen)'], [['voice deepens', 'breasts grow'], ['hair on face and body', 'hair under arms and between legs'], ['muscles and shoulders grow', 'hips widen'], ['testes make sperm', 'periods begin']]))],
    ['Making gametes', box => {
      box.append(GLART('spermegg'), table(['', 'Spermatogenesis (in the testes)', 'Oogenesis (in the ovaries)'], [['Starts', 'at puberty, then all the time', 'begins before birth, finishes one egg at a time after puberty'], ['Result of meiosis', 'four sperm', 'one large egg and small polar bodies'], ['Number of chromosomes', '23', '23']]),
        p('Making gametes is called gametogenesis. In the ovary an egg matures inside a Graafian follicle. At ovulation the follicle bursts. What is left becomes the corpus luteum, which makes progesterone.'),
        p('Humans use internal fertilisation: sperm meet the egg inside the body, which protects them from drying out.'));
    }],
    ['The 28-day cycle', box => {
      box.append(p('Hormones run the menstrual cycle. 28 days is an average; many healthy cycles are longer or shorter.'), h('div', { class: 'row' }, field('rpd-d', 'Day of the cycle (1 to 28)', 'number', 14, { min: 1, max: 28, step: 1 }), field('rpd-p', 'An embryo implants', 'check', false)));
      const o = out(), cv = canvas('rpd-cv', 700, 240, 'Model hormone levels over one cycle');
      const run = () => { const d = num('rpd-d'), preg = GLH.val('rpd-p'), xs = Array.from({ length: 281 }, (_, i) => i / 10), s = (name, k, color) => ({ name, color, xs, ys: xs.map(x => cycle(x, preg)[k]), width: 2 });
        lineChart(cv, [s('FSH', 'fsh', C.blue), s('LH', 'lh', C.red), s('oestrogen', 'oes', C.green), s('progesterone', 'pro', C.orange)], { ymin: 0, ymax: 110, xmax: 28, xlabel: 'day' });
        o.replaceChildren(p(d <= 5 ? 'Menstruation: the lining of the uterus is shed. FSH starts a follicle growing.' : d < 13 ? 'The follicle makes oestrogen, which rebuilds the lining.' : d <= 14 ? 'A surge of LH releases the egg: ovulation.' : preg ? 'The corpus luteum keeps making progesterone, so the lining stays. No period.' : d < 25 ? 'The corpus luteum makes progesterone, which keeps the lining thick.' : 'With no embryo, progesterone falls and the lining will be shed.')); };
      box.append(GLH.button('Show the day', run), o, cv, note('Shapes only, to compare the timing. These are not measured amounts.')); box._show = run; run();
    }],
    ['From egg to birth', box => {
      G.steps(box, [['Fertilisation', 'A sperm joins the egg in the oviduct. The zygote has 46 chromosomes.'], ['First days', 'The zygote divides by mitosis into a ball of cells, then a hollow ball called a blastocyst.'], ['Implantation', 'The blastocyst sinks into the lining of the uterus.'], ['Placenta', 'The placenta and umbilical cord pass oxygen and food to the baby and take away carbon dioxide and urea. The two bloods do not mix.'], ['Membranes', 'The amnion holds amniotic fluid that cushions the baby. The chorion is the outer membrane and helps form the placenta.'], ['Gestation', 'Pregnancy, or gestation, lasts about 40 weeks from the last period. About 8 weeks after fertilisation the embryo is called a fetus.'], ['Birth', 'Birth has stages, called labour. The cervix widens while the uterus contracts. The waters break, the baby is pushed out, and then the placenta comes out.']]);
      box.append(h('h4', { text: 'Ante-natal care (before birth)' }), list(['Check-ups at a clinic for mother and baby.', 'Balanced food with iron, folic acid and calcium.', 'No alcohol, tobacco or other drugs.', 'Testing and treatment for HIV and other infections.']));
    }],
    ['Birth control', box => G.choose(box, 'rp-c', 'Method', [['con', 'Condom'], ['cap', 'Diaphragm and spermicide'], ['rhy', 'Rhythm'], ['wit', 'Withdrawal'], ['pill', 'Pill'], ['inj', 'Injection'], ['imp', 'Implant'], ['iud', 'Loop (IUD)'], ['vas', 'Vasectomy'], ['lig', 'Tying the oviducts'], ['abs', 'Not having sex']], k => {
      const d = { con: ['barrier: stops sperm reaching the egg', 'Also lowers the risk of HIV and other infections.'], cap: ['a cap covers the cervix; spermicide is a cream that kills sperm', 'No protection against HIV.'], rhy: ['no sex on the days an egg is likely', 'Fails often, because cycles vary.'], wit: ['the penis is taken out before semen is released', 'Fails often. Sperm can leak earlier.'], pill: ['hormones stop ovulation', 'Must be taken as told. No protection against HIV.'], inj: ['hormones stop ovulation for some months', 'No protection against HIV.'], imp: ['a small rod under the skin releases hormones for years', 'No protection against HIV.'], iud: ['a small device in the uterus stops fertilisation or implanting', 'Fitted by a health worker. No protection against HIV.'], vas: ['surgery: the sperm ducts are cut and tied', 'Meant to be permanent. No protection against HIV.'], lig: ['surgery: the oviducts are cut or blocked', 'Meant to be permanent. No protection against HIV.'], abs: ['sperm never meet an egg', 'No risk of pregnancy from sex.'] }[k];
      return [table(['How it works', 'Remember'], [d]), note('Contraception means preventing pregnancy. A clinic can explain each method.')];
    })],
    ['Help to have a baby', box => box.append(table(['Method', 'What it is'], [['Fertility drugs', 'hormones such as FSH that make eggs mature'], ['Artificial insemination', 'sperm are placed in the uterus with a tube'], ['IVF', 'egg and sperm are joined in a laboratory, then the embryo is put into the uterus'], ['Surrogacy', 'a woman carries a baby for another person or couple']]), p('Infertility means not being able to have a child. It can affect either partner.'))],
    ['Infections', box => box.append(table(['Infection', 'Cause', 'Signs and treatment'], [['HIV', 'virus', 'attacks white blood cells; antiretroviral medicine controls it'], ['Gonorrhoea', 'bacterium', 'pain on passing urine, discharge, or no signs; antibiotics'], ['Syphilis', 'bacterium', 'a painless sore, later a rash; antibiotics']]),
      list(['HIV can pass from mother to child in pregnancy, birth or breast milk. Antiretroviral medicine lowers this risk a great deal.', 'Male circumcision lowers a man’s risk of getting HIV from a woman by about 60% (World Health Organization). It does not replace condoms.'])) ],
  ], 'Human reproduction in full'));

  // skeletondeep: a lever balances when effort x its distance = load x its distance
  const effort = (load, loadCm, effortCm) => load * loadCm / effortCm;
  window.GL_MODELS.skeleton = { effort };
  G.deepen('skeleton', body => G.parts(body, 'sk-part', [
    ['Three kinds of skeleton', box => box.append(table(['Skeleton', 'How it works', 'Examples', 'Note'], [['Hydrostatic', 'fluid under pressure inside the body', 'earthworm, jellyfish', 'soft and flexible'], ['Exoskeleton', 'hard case outside', 'insects, crabs', 'must be shed to grow'], ['Endoskeleton', 'bones or cartilage inside', 'fish, frogs, people', 'grows with the body']]),
      h('h4', { text: 'Jobs of the human skeleton' }), list(['Support.', 'Protection: the skull, ribs and backbone.', 'Movement, with muscles.', 'Making blood cells in red bone marrow.', 'It stores minerals such as calcium and phosphate.'])) ],
    ['Joints', box => {
      const pic = h('div'); let bent = false;
      box.append(pic);
      G.choose(box, 'sk-j', 'Joint', [['ball', 'Ball and socket'], ['hinge', 'Hinge'], ['pivot', 'Pivot'], ['glide', 'Gliding']], k => {
        const d = { ball: ['moves in all directions', 'shoulder, hip'], hinge: ['bends one way, like a door', 'elbow, knee'], pivot: ['turns round', 'top of the neck'], glide: ['flat surfaces slide a little', 'wrist, ankle'] }[k]; bent = false;
        const look = () => pic.replaceChildren(GLART('joint', { v: k, on: bent })); look();
        return [table(['Movement', 'Where'], [[d[0], d[1]]]), GLH.button('Move the joint', () => { bent = !bent; look(); })];
      });
      box.append(list(['Cartilage covers the ends of bones and cuts friction.', 'Synovial fluid oils the joint.', 'Ligaments join bone to bone. Tendons join muscle to bone.', 'The shoulder blades and collar bones hold the arms. The hip bones (pelvis) hold the legs and carry the body’s weight.']));
    }],
    ['Muscle', box => {
      const d = GLART('musclefibre'); box.append(d);
      G.steps(box, [['Muscle', 'A muscle is made of bundles of muscle fibres.', 'mus ten'], ['Fibre', 'Each fibre is one long cell with many nuclei and many mitochondria.', 'fib'], ['Myofibril', 'Inside a fibre are many thin rods called myofibrils.', 'myo'], ['Filaments', 'Each myofibril has thin filaments of actin and thick ones of myosin. To contract, they slide past each other, using energy from ATP.', 'thin thick']], (i, s) => d.focus(s[2].split(' ')));
      box.append(p('Muscles can only pull, never push. So they work in pairs. To bend the elbow the biceps contracts and the triceps relaxes. To straighten it, they swap.'));
    }],
    ['Lift with the arm', box => {
      const arm = h('div'); box.append(arm); G.choose(box, 'skd-a', 'Arm', [['bent', 'Bent up'], ['straight', 'Lowered']], k => { arm.replaceChildren(GLART('elbow', { v: k })); return p(k === 'bent' ? 'The biceps is short and fat: it has contracted. The triceps is relaxed.' : 'The biceps is long and thin. The weight of the forearm, or the triceps, pulls the arm down.'); });
      box.append(h('div', { class: 'row' }, field('skd-l', 'Weight held in the hand (N)', 'number', 20, { min: 0, max: 200, step: 5 }), field('skd-ld', 'Hand to elbow (cm)', 'number', 32, { min: 20, max: 50, step: 1 }), field('sk-ed', 'Biceps to elbow (cm)', 'number', 4, { min: 2, max: 8, step: 0.5 })));
      const o = out(), run = () => { const e = effort(num('skd-l'), num('skd-ld'), num('sk-ed')); o.replaceChildren(p('The biceps must pull with about ' + f(e, 0) + ' N. Effort × its distance = load × its distance.')); };
      box.append(GLH.button('Work it out', run), o, note('The weight of the arm itself is left out.')); run();
    }],
    ['Bone and joint illness', box => box.append(table(['Illness', 'What happens', 'What helps'], [['Rickets', 'soft, bending bones in children', 'vitamin D and calcium'], ['Osteoporosis', 'thin, weak bones that break easily, mostly in older people', 'calcium, vitamin D and weight-bearing exercise'], ['Arthritis', 'painful, swollen or worn joints', 'care from a health worker; gentle movement']]))],
  ], 'Skeletons, joints and muscles'));
  G.deepen('bones', body => G.parts(body, 'bn-part', [['Shoulders and hips', box => box.append(p('Two flat shoulder blades sit on your back. They hold your arms. Your hip bones make a strong ring. They hold your legs and carry your weight.'), p('Feel your own shoulder blade move when you lift your arm.'))]], 'Find more bones'));

  lab('bodysystems', 'Body systems at a glance', 'CAPS Gr 9', body => {
    const SYS = { dig: ['Digestive system', 'breaks food down and absorbs it', 'mouth, stomach, liver, pancreas, intestines', 'Ulcers: sores in the lining of the stomach or gut, often caused by a germ or some painkillers. Anorexia: an eating disorder.'],
      circ: ['Circulatory system', 'carries oxygen, food and waste', 'heart, blood vessels, blood', 'High blood pressure: it strains the heart and arteries.'], resp: ['Respiratory system', 'takes in oxygen and gives out carbon dioxide', 'nose, trachea, lungs', 'Asthma, bronchitis and lung cancer. Smoking raises the risk of the last two.'],
      musc: ['Skeleton and muscles', 'support, protect and move', 'bones, joints, muscles', 'Rickets, arthritis and osteoporosis.'], exc: ['Excretory system', 'removes waste made by the body', 'kidneys, bladder, skin, lungs', 'Kidney stones: hard lumps that can block urine.'],
      ctrl: ['Nervous and hormone systems', 'control and coordinate', 'brain, nerves, glands such as the pancreas and thyroid', 'Deafness and short sight affect the senses. Diabetes affects hormones.'], rep: ['Reproductive system', 'makes new people', 'ovaries, uterus, testes', 'Infertility: not being able to have a child. Foetal alcohol syndrome: harm to a baby caused by alcohol during pregnancy.'] };
    body.append(p('Choose a system to see its organs, its job and health problems. The pancreas belongs to two systems: it makes digestive juice and it makes hormones.'));
    G.parts(body, 'bs-part', [['Explore', box => {
      const d = GLART('systems'); box.append(d);
      G.choose(box, 'bs-s', 'System', Object.entries(SYS).map(([k, v]) => [k, v[0]]), k => { d.focus([k]); const s = SYS[k]; return [table(['Job', 'Main organs'], [[s[1], s[2]]]), p(s[3])]; });
    }]]);
  });
})();
