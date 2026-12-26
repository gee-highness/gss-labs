// Wave 1: the human body.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, { p, list, art, txt, shape, line, arrow, paint } = G;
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
        const o = {}, put = (k, el) => (o[k] = el);
        const d = art('The alimentary canal: mouth, oesophagus, stomach, small intestine, colon, rectum and anus, with the liver, gall bladder, pancreas and salivary glands beside it', 360, 390,
          put('mouth', shape('ellipse', { cx: 180, cy: 28, rx: 30, ry: 16 })), txt(216, 32, 'mouth'),
          put('sal', shape('ellipse', { cx: 126, cy: 40, rx: 17, ry: 11 })), txt(20, 44, 'salivary glands'),
          put('oes', shape('rect', { x: 172, y: 44, width: 16, height: 78 })), txt(196, 84, 'oesophagus'),
          put('liv', shape('path', { d: 'M60 128 L168 128 L158 160 L70 176 Z' })), txt(72, 146, 'liver'),
          put('sto', shape('path', { d: 'M172 122 h28 q52 6 36 48 q-14 30 -56 18 l2 -18 q30 6 34 -12 q4 -18 -28 -16 Z' })), txt(250, 144, 'stomach'),
          put('gall', shape('ellipse', { cx: 118, cy: 182, rx: 13, ry: 9 })), txt(24, 196, 'gall bladder'),
          put('pan', shape('rect', { x: 188, y: 194, width: 62, height: 14, rx: 7 })), txt(256, 206, 'pancreas'),
          put('duo', shape('path', { d: 'M178 188 q-40 0 -34 24 q4 16 36 14 l0 -12 q-22 2 -22 -6 q0 -8 20 -8 Z' })), txt(64, 220, 'duodenum'),
          put('col', shape('path', { d: 'M104 340 V236 H258 V340 H232 V262 H130 V340 Z' })), txt(264, 260, 'colon'),
          put('ile', shape('path', { d: 'M140 268 h82 v18 h-66 v14 h66 v18 h-66 v14 h50 v16 h-66 Z' })), txt(30, 292, 'ileum'), line(64, 288, 142, 280),
          put('rec', shape('rect', { x: 172, y: 346, width: 18, height: 24 })), txt(196, 362, 'rectum'), put('anus', shape('circle', { cx: 181, cy: 378, r: 7 })), txt(196, 383, 'anus'));
        box.append(d);
        G.steps(box, [
          ['Mouth', 'Ingestion is taking food in. Teeth cut and grind it: this is mechanical digestion, also called physical digestion. Salivary glands add saliva, and its amylase starts to turn starch into maltose.', 'mouth sal'],
          ['Oesophagus', 'Peristalsis pushes the ball of food down. Muscles behind it squeeze and muscles in front relax.', 'oes'],
          ['Stomach', 'Muscles churn the food. Hydrochloric acid kills many germs and gives pepsin the low pH it needs. Pepsin starts to break down protein.', 'sto'],
          ['Duodenum', 'The first part of the small intestine. Bile from the liver, stored in the gall bladder, and juice from the pancreas pour in. Bile emulsifies fat: it breaks big drops into tiny ones. It is not an enzyme. It also neutralises the acid.', 'duo liv gall pan'],
          ['Ileum', 'Amylase, maltase, trypsin and lipase finish chemical digestion: large molecules become small soluble ones. Villi absorb them. Most of the water is taken back in the small intestine too.', 'ile'],
          ['Colon', 'The colon, part of the large intestine, takes back more water and some salts.', 'col'],
          ['Rectum and anus', 'Food that was not digested is stored in the rectum as faeces and leaves through the anus. This is egestion. It is not excretion, which removes waste made by cells.', 'rec anus'],
        ], (i, s) => { const on = s[2].split(' '); for (const k in o) paint(o[k], on.includes(k)); });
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
        box.append(art('A tooth cut down the middle: enamel outside, dentine under it, pulp in the centre, cement round the root', 320, 230,
          shape('path', { d: 'M90 30 q35 -18 70 0 q22 42 -4 78 l-8 100 q-9 14 -16 0 l-7 -70 l-7 70 q-9 14 -16 0 l-8 -100 q-26 -36 -4 -78 Z', fill: '#e8d9b0' }),
          shape('path', { d: 'M90 30 q35 -18 70 0 q18 34 4 64 q-38 -14 -78 0 q-14 -30 4 -64 Z', fill: '#fff' }),
          shape('path', { d: 'M103 48 q22 -10 44 0 q10 30 -6 62 l-5 66 l-8 -60 h-6 l-8 60 l-5 -66 q-16 -32 -6 -62 Z', fill: '#f3e2a9' }),
          shape('path', { d: 'M114 64 q11 -8 22 0 q4 20 -6 40 h-10 q-10 -20 -6 -40 Z', fill: '#e99a9a' }),
          txt(196, 34, 'enamel (hardest)'), line(194, 32, 158, 40), txt(196, 62, 'dentine'), line(194, 60, 147, 56), txt(196, 90, 'pulp: nerves,'), txt(196, 106, 'blood'), line(194, 88, 134, 80), txt(196, 176, 'cement'), line(194, 172, 148, 160), txt(8, 120, 'gum'), line(36, 116, 92, 116)),
          table(['Tooth', 'Shape', 'Job'], [['Incisors', 'flat, sharp edge', 'cut'], ['Canines', 'pointed', 'grip and tear'], ['Premolars and molars', 'broad, with bumps', 'crush and grind']]),
          art('A villus: a thin wall with microvilli, blood capillaries and a lacteal in the middle', 320, 240,
            shape('path', { d: 'M90 220 V80 a50 50 0 0 1 100 0 V220', fill: '#f6dfe0' }),
            svg('path', { d: 'M90 90 h-8 m8 20 h-8 m8 20 h-8 m8 20 h-8 m8 20 h-8 M190 90 h8 m-8 20 h8 m-8 20 h8 m-8 20 h8 m-8 20 h8', stroke: G.INK, 'stroke-width': 2 }),
            svg('path', { d: 'M112 220 V90 q28 -48 56 0 V220', fill: 'none', stroke: '#b3261e', 'stroke-width': 4 }), shape('rect', { x: 133, y: 92, width: 14, height: 128, rx: 7, fill: '#cfe3c1' }),
            txt(206, 70, 'wall one cell thick'), line(204, 68, 184, 74), txt(206, 120, 'microvilli'), line(204, 116, 197, 112), txt(206, 160, 'blood capillary'), line(204, 156, 170, 150), txt(14, 190, 'lacteal'), line(60, 186, 134, 176)),
          list(['Millions of villi, each covered in microvilli, give a very large surface.', 'The wall is one cell thick, so the distance to the blood is short.', 'Capillaries take away glucose and amino acids, which keeps the concentration gradient steep.', 'The lacteal takes in fats.']));
      }],
      ['Where the food goes', box => {
        const o = {}, put = (k, el) => (o[k] = el);
        box.append(art('Glucose and amino acids go from the villus along the hepatic portal vein to the liver, then round the body', 340, 190,
          put('v', shape('rect', { x: 8, y: 70, width: 74, height: 50, rx: 8 })), txt(24, 100, 'villus'), arrow(84, 95, 168, 95), txt(84, 70, 'hepatic portal'), txt(108, 86, 'vein'),
          put('l', shape('rect', { x: 170, y: 70, width: 66, height: 50, rx: 8 })), txt(188, 100, 'liver'), arrow(238, 95, 270, 95),
          put('b', shape('rect', { x: 272, y: 70, width: 62, height: 50, rx: 8 })), txt(284, 92, 'body'), txt(286, 108, 'cells'),
          arrow(203, 122, 203, 150), put('u', shape('rect', { x: 140, y: 152, width: 128, height: 30, rx: 8 })), txt(150, 172, 'urea to kidneys')));
        G.steps(box, [
          ['Absorption', 'Glucose and amino acids pass through the villus wall into blood capillaries. Fatty acids and glycerol enter the lacteal as fat droplets and reach the blood later.', 'v'],
          ['To the liver first', 'The hepatic portal vein carries the blood from the small intestine straight to the liver.', 'l'],
          ['Storing glucose', 'After a meal the hormone insulin makes the liver take in extra glucose and store it as glycogen. Between meals the hormone glucagon turns glycogen back into glucose.', 'l'],
          ['Deamination', 'Extra amino acids cannot be stored. In deamination the liver removes the part with nitrogen and makes urea. The rest is used for energy.', 'l u'],
          ['Assimilation', 'Cells take in and use the food: glucose for respiration, amino acids to build proteins, fats for membranes and stores. This is assimilation.', 'b'],
        ], (i, s) => { for (const k in o) paint(o[k], s[2].split(' ').includes(k)); });
      }],
      ['Missing vitamins', box => G.choose(box, 'dg-v', 'What is missing from the diet?', [['c', 'Vitamin C'], ['d', 'Vitamin D'], ['ca', 'Calcium'], ['fe', 'Iron']], k => p({
        c: 'Scurvy: gums bleed and wounds heal slowly. Fresh fruit and vegetables give vitamin C.', d: 'Rickets: a child’s bones stay soft and can bend. Vitamin D, made in skin in sunlight and found in oily fish and eggs, helps the body take in calcium.',
        ca: 'Weak bones and teeth. Milk, small fish eaten with bones and green leaves give calcium.', fe: 'Anaemia: too little haemoglobin, so you feel tired. Meat, beans and dark green leaves give iron.' }[k]))],
    ]);
  });
})();
