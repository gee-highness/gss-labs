// Wave 2: cells, chemistry and plants.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, { p, list, art, txt, shape, line, arrow, paint } = G;
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const M = window.GL_MODELS = window.GL_MODELS || {};

  // enzymedeep: rate doubles (Q10 = 2) for each 10 °C until heat changes the enzyme's shape
  const rate = (t, q10) => q10 ** ((t - 37) / 10) / (1 + Math.exp((t - 45) / 2.5));
  M.enzyme = { rate };
  G.deepen('enzyme', body => G.parts(body, 'ez-part', [
    ['Collisions and shape', box => {
      box.append(p('An enzyme is a protein that works as a biological catalyst. A catalyst speeds up a reaction and is not used up.'));
      G.steps(box, [['Moving', 'Enzyme and substrate molecules move about. Warmer molecules have more kinetic energy.'], ['Collision', 'They must collide. An effective collision brings the substrate into the active site.'], ['Fit', 'The active site has a complementary shape to the substrate. Together they form an enzyme-substrate complex.'], ['Product', 'The reaction happens and the products leave. The enzyme is free to work again.']]);
      box.append(p('This is specificity: each enzyme acts on only one substrate, or a few very similar ones.'));
    }],
    ['Temperature', box => {
      box.append(field('ez-t', 'Temperature (°C)', 'number', 37, { min: 0, max: 80, step: 1 }));
      const o = out(), cv = canvas('ez-cv', 700, 220, 'Model reaction rate against temperature');
      const run = () => { const t = num('ez-t'), r = rate(t, 2) / rate(37, 2), xs = Array.from({ length: 81 }, (_, i) => i);
        o.replaceChildren(p(f(100 * r, 0) + '% of the rate at 37 °C. ' + (t < 30 ? 'Cold: slow movement and few collisions. The enzyme is not harmed.' : t <= 42 ? 'Warm: many effective collisions.' : 'Hot: the active site changes shape. The enzyme is denatured, and the substrate no longer fits.')));
        lineChart(cv, [{ name: 'rate (% of rate at 37 °C)', color: C.red, xs, ys: xs.map(x => 100 * rate(x, 2) / rate(37, 2)), width: 2 }], { ymin: 0, xmax: 80, xlabel: '°C' }); };
      box.append(GLH.button('Run the reaction', run), o, cv, note('A model of a human enzyme. Some enzymes work best at much higher temperatures.')); box._show = run; run();
    }],
    ['Washing powder', box => {
      box.append(p('A biological washing powder contains enzymes that digest stains. Proteases digest protein, lipases digest fat and amylases digest starch.'));
      box.append(h('div', { class: 'row' }, field('ez-s', 'Stain', 'select', 'egg', { options: [['egg', 'Egg or blood'], ['oil', 'Grease'], ['pap', 'Porridge']] }), field('ez-w', 'Water temperature (°C)', 'number', 40, { min: 0, max: 100, step: 5 }), field('ez-b', 'Biological powder', 'check', true)));
      const o = out(), run = () => { const t = num('ez-w'), en = { egg: 'protease', oil: 'lipase', pap: 'amylase' }[GLH.val('ez-s')];
        o.replaceChildren(p(!GLH.val('ez-b') ? 'With no enzymes, the powder relies on detergent and heat alone.' : t >= 60 ? 'Too hot: the ' + en + ' is denatured and does not help.' : t < 25 ? 'The ' + en + ' works, but slowly in cold water.' : 'The ' + en + ' breaks the stain into small soluble pieces that wash away.')); };
      box.append(GLH.button('Wash', run), o, note('For a fair test, use the same stain, amount of powder, water and time.')); run();
    }],
    ['Uses of enzymes and microbes', box => box.append(table(['Product', 'How it is made'], [['Fruit juice', 'pectinase breaks cell walls, giving more and clearer juice'], ['Lactose-free milk', 'lactase splits lactose'], ['Beer and bread (brewing and baking)', 'yeast respires without oxygen'], ['Mycoprotein', 'a fungus grown in a fermenter gives a protein food'], ['Penicillin', 'a mould grown in a fermenter']]),
      p('A fermenter is a large tank. Temperature, pH, oxygen and food are controlled so the microbes grow well. Sterile conditions keep other microbes out.'))],
  ], 'Enzymes at work'));
  G.deepen('biotech', body => G.parts(body, 'bt-part', [
    ['Cut and join DNA', box => G.steps(box, [['Cut', 'A restriction enzyme cuts out the wanted gene. It leaves short single-stranded ends called sticky ends.'], ['Open the plasmid', 'The same enzyme cuts a plasmid, a small ring of bacterial DNA. Its sticky ends match the gene’s.'], ['Join', 'DNA ligase joins them. This is recombinant DNA.'], ['Into bacteria', 'The plasmid is put into bacteria.'], ['Grow', 'The bacteria multiply in a fermenter and make the protein, such as human insulin.']])],
    ['Changed crops', box => box.append(table(['Change', 'Why', 'Worry'], [['Insect-resistant crops (such as Bt maize and cotton)', 'the plant makes a protein that kills some insect pests, so less spraying', 'pests may become resistant'], ['Herbicide-resistant crops', 'weeds can be sprayed without killing the crop', 'resistant weeds, heavy spraying'], ['Golden rice: better nutrition', 'the grain makes beta-carotene, which the body turns into vitamin A', 'acceptance, cost, and rules for growing it']]))],
  ], 'Genetic modification'));

  // chemdeep
  G.deepen('chemlife', body => G.parts(body, 'ch-part', [
    ['Sugars and chains', box => G.choose(box, 'ch-s', 'Join', [['g', 'One glucose'], ['m', 'Glucose + glucose'], ['s', 'Glucose + fructose'], ['l', 'Glucose + galactose'], ['st', 'Very many glucose']], k => {
      const d = { g: ['monosaccharide (single sugar)', 'glucose', 'none'], m: ['disaccharide (double sugar)', 'maltose', 'one water released'], s: ['disaccharide', 'sucrose', 'one water released'], l: ['disaccharide', 'lactose', 'one water released'], st: ['polysaccharide', 'starch (plants), glycogen (animals) or cellulose (cell walls)', 'one water for each join'] }[k];
      return table(['Type', 'Name', 'Water'], [d]); })],
    ['Fats and minerals', box => box.append(table(['Fat', 'Bonds', 'Usually', 'Examples'], [['Saturated', 'no double bonds between carbon atoms', 'solid at room temperature', 'butter, meat fat'], ['Unsaturated', 'one or more double bonds', 'liquid at room temperature', 'sunflower oil, fish oil']]),
      h('h4', { text: 'Minerals' }), table(['Kind', 'Needed in', 'Examples'], [['Macro elements', 'larger amounts', 'calcium, phosphorus, magnesium, potassium, sodium'], ['Micro elements (trace elements)', 'very small amounts', 'iron, iodine, zinc, fluorine']]))],
    ['Five food tests', box => {
      const tube = shape('path', { d: 'M40 10 V110 a20 20 0 0 0 40 0 V10 Z' });
      box.append(art('A test tube that shows the colour of the test result', 120, 140, tube));
      box.append(h('div', { class: 'row' }, field('ch-t', 'Test', 'select', 'i', { options: [['i', 'Iodine (starch)'], ['b', 'Benedict’s (reducing sugar)'], ['u', 'Biuret (protein)'], ['e', 'Ethanol emulsion (fat)'], ['d', 'DCPIP (vitamin C)']] }), field('ch-y', 'The food contains it', 'check', true)));
      const o = out(), run = () => { const k = GLH.val('ch-t'), y = GLH.val('ch-y');
        const d = { i: ['Add iodine solution. No heat.', 'blue-black', '#1f1b4d', 'orange-brown', '#c98a2b'], b: ['Add Benedict’s solution and heat.', 'green, orange or brick red', '#b4532a', 'stays blue', '#3f8fd2'], u: ['Add biuret solution. No heat.', 'purple', '#7d3c98', 'stays blue', '#3f8fd2'], e: ['Shake with ethanol, then pour into water.', 'milky white emulsion', '#f4f4f4', 'stays clear', '#dbeef7'], d: ['Add the food juice drop by drop to blue DCPIP.', 'DCPIP turns colourless', '#f7f3e3', 'stays blue', '#1f4fd2'] }[k];
        tube.setAttribute('fill', y ? d[2] : d[4]); o.replaceChildren(p(d[0]), p('Result: ' + (y ? d[1] : d[3]) + '.')); };
      box.querySelectorAll('select,input').forEach(e => e.onchange = run); box.append(o); run();
      box.append(p('Sucrose gives no colour change with Benedict’s solution. Wear eye protection and heat in a water bath.'));
    }],
  ], 'Food chemistry'));

  // celldeep
  const magnification = (imageMm, realMm) => imageMm / realMm;
  M.cell = { magnification };
  G.deepen('cellbasics', body => G.parts(body, 'ce-part', [
    ['Under two microscopes', box => {
      const o = {}, put = (k, el) => (o[k] = el);
      box.append(art('A plant and animal cell drawing with organelles that show or hide with the type of microscope', 340, 220,
        shape('rect', { x: 10, y: 10, width: 320, height: 200, rx: 14, fill: '#eef6e6' }), put('nuc', shape('circle', { cx: 90, cy: 80, r: 34 })), put('nul', shape('circle', { cx: 90, cy: 80, r: 10, fill: '#8aa6cc' })),
        put('vac', shape('ellipse', { cx: 215, cy: 120, rx: 70, ry: 45, fill: '#dff1fb' })), put('chl', shape('ellipse', { cx: 280, cy: 45, rx: 24, ry: 13, fill: '#8cc56b' })), put('mit', shape('ellipse', { cx: 55, cy: 165, rx: 22, ry: 11, fill: '#f0b27a' })),
        put('er', svg('path', { d: 'M130 60 q20 -18 40 0 t40 0 M132 74 q20 -18 40 0 t40 0', fill: 'none', stroke: '#7d3c98', 'stroke-width': 3 })), put('gol', svg('path', { d: 'M120 180 q25 -14 50 0 M124 189 q21 -12 42 0 M128 198 q17 -10 34 0', fill: 'none', stroke: '#b03a2e', 'stroke-width': 4 })),
        put('rib', svg('path', { d: 'M180 50 h.1 M192 56 h.1 M145 90 h.1 M160 92 h.1 M110 140 h.1', stroke: G.INK, 'stroke-width': 4, 'stroke-linecap': 'round' })), put('lys', shape('circle', { cx: 300, cy: 180, r: 11, fill: '#f5b7b1' })), put('cen', svg('path', { d: 'M45 110 h18 M54 101 v18', stroke: G.INK, 'stroke-width': 5 })), txt(70, 36, 'nucleus'), txt(185, 124, 'vacuole'), txt(248, 76, 'chloroplast'), put('t-mit', txt(24, 196, 'mitochondrion')), put('t-er', txt(150, 40, 'ER')), put('t-gol', txt(178, 196, 'Golgi body')), put('t-rib', txt(150, 108, 'ribosomes')), put('t-lys', txt(266, 204, 'lysosome')), put('t-cen', txt(20, 134, 'centrioles'))));
      G.choose(box, 'ce-m', 'Microscope', [['light', 'Light microscope'], ['em', 'Electron microscope']], k => { for (const j of ['er', 'gol', 'rib', 'lys', 'cen', 'mit']) for (const e of [o[j], o['t-' + j]]) e.style.visibility = k === 'em' ? 'visible' : 'hidden';
        return p(k === 'light' ? 'Uses light and magnifies up to about 1500 times. It shows the nucleus, vacuole and chloroplasts. Living cells can be seen.' : 'Uses a beam of electrons and magnifies hundreds of thousands of times. Shows ribosomes and membranes. The specimen must be dead.'); });
      box.append(table(['Organelle', 'Job'], [['Nucleus', 'holds DNA'], ['Nucleolus', 'makes ribosomes'], ['Mitochondria', 'aerobic respiration, in plant and animal cells'], ['Endoplasmic reticulum', 'membranes that move substances; rough ER carries ribosomes'], ['Ribosomes', 'make proteins'], ['Golgi body', 'packages and sends proteins'], ['Lysosome', 'digests worn-out parts'], ['Plastids', 'in plants: chloroplasts, chromoplasts (colour), leucoplasts (stores)'], ['Vacuole', 'large in plants, holds cell sap'], ['Centrioles', 'in animal cells; help in cell division']]),
        note('A drawing with parts of both plant and animal cells, not to scale.'));
    }],
    ['Magnification', box => {
      box.append(p('Magnification = image size ÷ real size. Use the same unit for both.'), h('div', { class: 'row' }, field('ce-i', 'Image size (mm)', 'number', 40, { min: 1, max: 500, step: 1 }), field('ce-r', 'Real size (mm)', 'number', 0.05, { min: 0.001, max: 100, step: 0.001 })));
      const o = out(), run = () => o.replaceChildren(p('Magnification: ' + f(magnification(num('ce-i'), num('ce-r')), 1) + ' times.')); box.append(GLH.button('Work it out', run), o); run();
    }],
    ['History and cell theory', box => box.append(table(['When', 'What happened'], [['1665', 'Robert Hooke saw boxes in cork and called them cells'], ['1670s', 'Antonie van Leeuwenhoek saw living microbes with his own lenses'], ['1838–1839', 'Matthias Schleiden and Theodor Schwann: plants and animals are made of cells'], ['1855', 'Rudolf Virchow: cells come from other cells'], ['1930s', 'the first electron microscopes']]), p('Cell theory says all living things are made of cells. The cell is the basic unit of life. New cells come from existing cells.'))],
    ['Special cells and stem cells', box => box.append(table(['Cell', 'Suited to its job'], [['Liver cell', 'many mitochondria and much endoplasmic reticulum; stores glycogen'], ['Goblet cell', 'makes and releases mucus; many Golgi bodies'], ['Red blood cell', 'no nucleus, full of haemoglobin'], ['Root hair cell', 'long hair gives a large surface']]),
      p('Stem cells are cells that can divide many times and can become other kinds of cell. They are found in embryos, in cord blood and, in smaller numbers, in adult bone marrow. Bone marrow transplants use them. Using embryo stem cells raises ethical questions.'))],
  ], 'Inside the cell'));
  G.deepen('mitosis', body => G.parts(body, 'mi-part', [
    ['Words of division', box => box.append(table(['Word', 'Meaning'], [['Chromatid', 'one of the two identical copies of a chromosome'], ['Centromere', 'where two chromatids are joined'], ['Mitosis', 'division of the nucleus'], ['Cytokinesis', 'division of the cytoplasm into two cells']]), p('When chromatids are pulled apart, each is called a chromosome. In animals the cell pinches in. In plants a new cell wall forms.'))],
    ['Cancer treatments', box => box.append(p('Cancer is cell division out of control, which forms a tumour. Treatments aim to remove or kill the dividing cells.'), table(['Treatment', 'What it does', 'Side effects'], [['Surgery', 'cuts out the tumour', 'pain, healing time'], ['Radiotherapy', 'radiation damages the DNA of cancer cells', 'tiredness, sore skin'], ['Chemotherapy', 'medicines kill fast-dividing cells', 'hair loss, sickness, infections']]))],
  ], 'Division in more detail'));

  // movementdeep
  const netMove = (left, right) => left - right;
  M.osmosis = { netMove };
  G.deepen('osmosis', body => G.parts(body, 'mv-part', [
    ['Particles and heat', box => {
      box.append(h('div', { class: 'row' }, field('mv-l', 'Particles on the left', 'number', 20, { min: 0, max: 40, step: 1 }), field('mv-r', 'Particles on the right', 'number', 5, { min: 0, max: 40, step: 1 }), field('mv-t', 'Temperature (°C)', 'number', 20, { min: 0, max: 60, step: 5 })));
      const g = svg('g', {}), o = out(); box.append(art('Particles on two sides of a membrane', 320, 160, shape('rect', { x: 5, y: 5, width: 310, height: 150, fill: '#fff' }), line(160, 5, 160, 155, { 'stroke-dasharray': '8 6' }), g));
      const run = () => { const l = num('mv-l'), r = num('mv-r'), t = num('mv-t'), dot = (i, x0) => svg('circle', { cx: x0 + (i * 47 % 140), cy: 15 + (i * 31 % 130), r: 5, fill: '#e08a00' });
        g.replaceChildren(...Array.from({ length: l }, (_, i) => dot(i, 12)), ...Array.from({ length: r }, (_, i) => dot(i, 168)));
        const n = netMove(l, r); o.replaceChildren(p((n === 0 ? 'No net movement. Particles still move both ways in equal numbers.' : 'Net diffusion to the ' + (n > 0 ? 'right' : 'left') + ', from higher to lower concentration.')), p('At ' + t + ' °C diffusion is ' + (t > 30 ? 'faster: particles have more kinetic energy.' : t < 10 ? 'slower: particles have less kinetic energy.' : 'at an ordinary speed.'))); };
      box.append(GLH.button('Check the movement', run), o, p('Diffusion needs no energy from respiration.')); run();
    }],
    ['Dialysis tubing', box => box.append(p('Dialysis tubing is a partially permeable membrane. It has tiny holes.'), G.list(['Fill a bag of tubing with starch and glucose solution. Put it in water with iodine.', 'Glucose molecules are small: they pass out into the water.', 'Iodine is small: it passes in, and the starch inside turns blue-black.', 'Starch molecules are too big to pass out.', 'With sugar solution inside and water outside, water moves in by osmosis. The bag swells.'], 'ol'))],
    ['Carrier proteins', box => {
      box.append(p('Active transport moves particles from low to high concentration. A carrier protein in the membrane does it, using energy from respiration.'));
      G.steps(box, [['Join', 'A particle outside joins a carrier protein with a matching shape.'], ['Change shape', 'Energy from respiration changes the shape of the carrier.'], ['Release', 'The particle is let go on the other side, where there is already more of it.']]);
      box.append(p('Root hair cells take in mineral ions this way. The gut takes in glucose this way.'));
    }],
  ], 'Movement in more detail'));

  // photodeep: light 0 to 10. Gas balance = photosynthesis (rises with light, levels off) minus respiration.
  const gas = light => 3 * light / (light + 2) - 1;
  M.photosynthesis = { gas };
  G.deepen('photosynthesis', body => G.parts(body, 'ph-part', [
    ['Pondweed in an indicator', box => {
      const tube = shape('path', { d: 'M40 10 V120 a25 25 0 0 0 50 0 V10 Z' });
      box.append(art('A tube of hydrogencarbonate indicator with pondweed', 130, 160, tube, svg('path', { d: 'M65 140 q-12 -25 0 -45 q12 -20 0 -45 M65 120 l-14 -8 M65 95 l15 -8 M65 70 l-13 -8', stroke: '#1a7f37', 'stroke-width': 4, fill: 'none' })), field('ph-l', 'Light (0 dark to 10 bright)', 'number', 10, { min: 0, max: 10, step: 1 }));
      const o = out(), run = () => { const l = num('ph-l'), g = gas(l); tube.setAttribute('fill', g > 0.3 ? '#d7bde2' : g < -0.3 ? '#f9e79f' : '#f5b7b1');
        o.replaceChildren(p(g > 0.3 ? 'Purple: photosynthesis takes in more carbon dioxide than respiration gives out.' : g < -0.3 ? 'Yellow: respiration gives out more carbon dioxide than photosynthesis takes in.' : 'Red: the two are in balance.'), p('The plant respires all the time, in light and in dark.')); };
      box.append(GLH.button('Check the tube', run), o, note('Start with red indicator. A model: real tubes take time to change.')); run();
    }],
    ['Two stages', box => box.append(table(['Stage', 'Where', 'What happens'], [['Light phase (light-dependent)', 'membranes (grana) of the chloroplast', 'light energy splits water, oxygen is given off, ATP and hydrogen carriers are made'], ['Dark phase (light-independent)', 'stroma of the chloroplast', 'carbon dioxide is built into glucose using that ATP and hydrogen']]), p('The dark phase does not need darkness. It just does not use light directly.'), p('Some of the sugar is used to make nectar, which attracts pollinators.'))],
    ['Testing a leaf for starch', box => G.steps(box, [['Destarch', 'Keep the plant in the dark for two days so its starch is used up.'], ['Light', 'Put it in light for several hours.'], ['Boil', 'Boil a leaf in water to stop reactions.'], ['Remove green', 'Warm the leaf in ethanol in a water bath, with no flame near.'], ['Rinse and test', 'Rinse in warm water and add iodine. Blue-black shows starch.']])],
  ], 'Experiments'));

  // plantdeep: potometer volume = pi x radius squared x distance
  const water = (boreMm, distMm) => Math.PI * (boreMm / 2) ** 2 * distMm;
  M.transpiration = { water };
  G.deepen('transpiration', body => G.parts(body, 'pl-part', [
    ['Pulling water up', box => {
      G.steps(box, [['Evaporation', 'Water evaporates from the walls of mesophyll cells and diffuses out through the stomata.'], ['Transpiration pull', 'Leaf cells draw water from the xylem to replace it. This pulls on the water below.'], ['Cohesion', 'Water molecules stick to each other (cohesion), so the column does not break. They also stick to the xylem walls.'], ['Roots', 'The pull draws water across the root cortex into the xylem. Root hairs take in more from the soil by osmosis.']]);
      box.append(table(['Force', 'Size of effect'], [['Transpiration pull', 'does most of the lifting'], ['Root pressure', 'small: the root pushes water up a little'], ['Capillarity', 'small: water creeps up narrow tubes']]), p('Xylem walls are strengthened with lignin, so the tubes do not collapse.'), p('Guttation is drops of liquid water pushed out at leaf edges, often on cool humid mornings. Transpiration loses water vapour.'));
    }],
    ['Potometer', box => {
      box.append(p('A potometer measures how fast a shoot takes up water, from the movement of an air bubble.'), h('div', { class: 'row' }, field('pl-b', 'Width inside the tube (mm)', 'number', 1, { min: 0.2, max: 5, step: 0.1 }), field('pl-d', 'Distance the bubble moved (mm)', 'number', 50, { min: 0, max: 500, step: 1 }), field('pl-m', 'Minutes', 'number', 5, { min: 1, max: 60, step: 1 })));
      const o = out(), run = () => { const v = water(num('pl-b'), num('pl-d')); o.replaceChildren(p('Water taken up: ' + f(v, 1) + ' mm³, or ' + f(v / num('pl-m'), 1) + ' mm³ a minute. Volume = π × radius² × distance.')); };
      box.append(GLH.button('Work it out', run), o, note('Uptake is close to the water lost, but not the same: some is kept by the plant.')); run();
    }],
    ['Source to sink', box => G.choose(box, 'pl-s', 'Season', [['sum', 'Summer'], ['spr', 'Spring']], k => [p(k === 'sum' ? 'Leaves are the source: they make sugar. Sugar travels in the phloem to the sinks, such as roots, fruits and growing tips.' : 'Stores in roots or stems are now the source. Sugar travels up in the phloem to the buds and young leaves, which are the sinks.'), p('This movement is translocation. A systemic pesticide is taken into the plant and carried in its tubes, so insects that feed on it are poisoned.')])],
    ['Wood and support', box => box.append(art('A cut tree stem with annual rings', 200, 200, ...[90, 72, 56, 42, 28, 14].map((r, i) => shape('circle', { cx: 100, cy: 100, r, fill: i % 2 ? '#e8c999' : '#c99a5b' }))), p('Secondary thickening is growth in width. A layer of dividing cells, the cambium, adds new xylem inside and new phloem outside.'), p('Wide pale wood grows in a wet season and narrow dark wood in a dry one. Each pair is one annual ring, so rings tell the age and the good and bad years.'), p('Young stems are held up mainly by turgid cells. Woody stems are held up by lignified xylem.'))],
  ], 'Transport and support'));
  G.deepen('tissues', body => G.parts(body, 'ti-part', [
    ['Plant and animal tissues', box => box.append(table(['Plant tissue', 'Job'], [['Parenchyma', 'thin-walled cells for storage and filling'], ['Collenchyma', 'living support with thicker corners'], ['Sclerenchyma', 'dead, thick walls for strength'], ['Meristem', 'cells that divide, at tips and in the cambium']]), table(['Animal tissue', 'Job'], [['Epithelium', 'covers and lines'], ['Connective', 'joins and supports; blood, bone, cartilage'], ['Muscle', 'contracts'], ['Nerve', 'carries impulses']]))],
    ['Tissues in use', box => box.append(table(['Use', 'What happens', 'Points to discuss'], [['Stem cell research', 'cells that can become many tissues are studied to repair damage', 'use of embryos; most treatments are still research'], ['IVF', 'egg and sperm join in a laboratory', 'cost, extra embryos'], ['Blood transfusion', 'blood or blood parts from a donor are given', 'blood must match and be tested for infections'], ['Traditional healers', 'many people use plant and animal materials with their knowledge', 'respect this knowledge; safety and doses need testing, and some species are over-collected']]), note('For learning only. No claim is made that any remedy cures.'))],
  ], 'More on tissues'));

  // flowers
  const selfPollination = (samePlant) => samePlant;
  M.flowers = { selfPollination };
  G.deepen('plantrepro', body => G.parts(body, 'fl-part', [
    ['Take a flower apart', box => {
      const o = {}, put = (k, el) => (o[k] = el);
      box.append(art('A flower: petals, sepals, stamens with anther and filament, and a carpel with stigma, style, ovary and ovule', 320, 250,
        put('pet', shape('path', { d: 'M160 190 Q30 160 45 60 Q120 75 160 190 Q200 75 275 60 Q290 160 160 190 Z', fill: '#f5b7b1' })), put('sep', shape('path', { d: 'M160 205 Q105 215 90 175 Q135 172 160 195 Q185 172 230 175 Q215 215 160 205 Z', fill: '#8cc56b' })),
        put('sta', svg('path', { d: 'M145 185 L105 75 M175 185 L215 75', stroke: G.INK, 'stroke-width': 4, fill: 'none' })), shape('ellipse', { cx: 103, cy: 68, rx: 11, ry: 15, fill: '#f4d03f' }), shape('ellipse', { cx: 217, cy: 68, rx: 11, ry: 15, fill: '#f4d03f' }),
        put('car', shape('path', { d: 'M150 60 h20 l-6 8 v80 q22 14 20 36 q-24 16 -48 0 q-2 -22 20 -36 v-80 Z', fill: '#a9d18e' })), put('ovu', shape('circle', { cx: 160, cy: 172, r: 8, fill: '#fff' })),
        txt(8, 40, 'petal'), line(36, 44, 62, 70), txt(10, 215, 'sepal'), line(46, 210, 100, 190), txt(58, 30, 'anther'), line(82, 34, 100, 56), txt(60, 130, 'filament'), line(108, 126, 124, 128), txt(182, 46, 'stigma'), line(182, 48, 168, 62), txt(128, 18, 'style'), line(146, 22, 159, 96), txt(230, 190, 'ovary'), line(228, 186, 184, 178), txt(222, 235, 'ovule'), line(222, 228, 165, 175)));
      G.choose(box, 'fl-p', 'Part', [['pet', 'Petals'], ['sep', 'Sepals'], ['sta', 'Stamens'], ['car', 'Carpel'], ['ovu', 'Ovule']], k => p({ pet: 'Petals attract pollinators with colour, scent and nectar.', sep: 'Sepals protect the flower bud.', sta: 'Stamens are the male parts. The anther makes pollen; the filament holds it up.', car: 'The carpel is the female part: stigma catches pollen, the style joins it to the ovary.', ovu: 'The ovule holds the female gamete. After fertilisation it becomes a seed, and the ovary becomes the fruit.' }[k]));
    }],
    ['Pollination', box => {
      box.append(table(['', 'Wind-pollinated', 'Insect-pollinated', 'Bird-pollinated'], [['Petals', 'small, dull or none', 'large, coloured, scented', 'strong tubes, often red or orange'], ['Pollen', 'much, light, smooth', 'less, sticky or spiky', 'sticky'], ['Stigma', 'feathery, hangs out', 'inside, sticky', 'inside, firm'], ['Nectar', 'none', 'yes', 'a lot'], ['Example', 'maize, grasses', 'sunflower', 'aloe, protea (sunbirds)']]),
        p('A grass flower hangs its anthers outside and has no bright petals, so the wind can carry its pollen.'));
      G.choose(box, 'fl-s', 'Pollen moves', [['same', 'on the same flower'], ['plant', 'to another flower on the same plant'], ['other', 'to a flower on another plant of the species']], k => p(k === 'other' ? 'Cross-pollination. It mixes genes, giving more variation.' : 'Self-pollination. It works with one plant, but gives less variation.'));
    }],
    ['From pollen to seed', box => {
      G.steps(box, [['Pollination', 'Pollen lands on the stigma.'], ['Pollen tube', 'A tube grows down the style to the ovule.'], ['Fertilisation', 'The male nucleus travels down the tube and joins the female nucleus.'], ['Seed and fruit', 'The ovule becomes the seed and the ovary becomes the fruit.']]);
      box.append(table(['Seed part', 'Job'], [['Testa (seed coat)', 'protects'], ['Radicle', 'becomes the root'], ['Plumule', 'becomes the shoot'], ['Cotyledons', 'food store'], ['Endosperm', 'a food store in seeds such as maize']]));
    }],
    ['Plant groups', box => box.append(table(['Group', 'Leaves and roots', 'Makes', 'Examples'], [['Bryophytes (mosses)', 'no true leaves or roots', 'spores', 'moss'], ['Pteridophytes (ferns)', 'true leaves and roots', 'spores', 'ferns'], ['Gymnosperms', 'true leaves and roots', 'seeds in cones, not in fruit', 'pine, cycad, yellowwood'], ['Angiosperms (flowering plants)', 'true leaves and roots', 'flowers, and seeds inside fruit', 'maize, protea']]),
      p('An endemic species lives in only one area and nowhere else. Many fynbos plants are endemic to South Africa.'))],
  ], 'Flowers, seeds and groups'));

  // tropismdeep
  G.deepen('tropism', body => G.parts(body, 'tr-part', [
    ['Klinostat', box => {
      const root = svg('path', { d: '', stroke: '#8a5a2b', 'stroke-width': 7, fill: 'none' }), shoot = svg('path', { d: '', stroke: '#1a7f37', 'stroke-width': 7, fill: 'none' });
      box.append(art('A seedling held on its side, still or slowly turning', 260, 200, root, shoot, shape('circle', { cx: 130, cy: 100, r: 14, fill: '#d9b98a' }), txt(10, 190, 'gravity ↓')));
      G.choose(box, 'tr-k', 'The klinostat is', [['off', 'switched off'], ['on', 'slowly turning']], k => { root.setAttribute('d', k === 'off' ? 'M118 104 Q75 108 62 175' : 'M118 100 H30'); shoot.setAttribute('d', k === 'off' ? 'M142 96 Q185 92 198 25' : 'M142 100 H230');
        return p(k === 'off' ? 'Gravity acts from one side all the time. Auxin gathers on the lower side. The shoot bends up and the root bends down.' : 'Each side is down for the same time, so auxin stays even. Root and shoot grow straight. A klinostat removes the one-sided effect of gravity.'); });
      box.append(p('This response to gravity is gravitropism, which CAPS calls geotropism.'));
    }],
    ['Auxin and the tip', box => G.choose(box, 'tr-t', 'Treatment of the shoot tip', [['whole', 'Whole tip, light from one side'], ['cut', 'Tip cut off'], ['cap', 'Tip covered with foil'], ['bud', 'Top bud of a plant pinched off']], k => p({
      whole: 'Auxin from the tip moves to the shaded side. Cells there grow longer, so the shoot bends to the light.', cut: 'No tip, so no auxin from it. The shoot grows very little and does not bend.', cap: 'The tip cannot sense the light, so the shoot grows straight.',
      bud: 'The top bud makes auxin that holds back the side buds: apical dominance. Without it, side branches grow and the plant gets bushy.' }[k]))],
    ['Hormones in farming', box => box.append(table(['Use', 'How'], [['Weed killer (weed control)', 'a synthetic auxin makes broad-leaved weeds grow out of control and die, while grass crops such as maize are less affected'], ['Rooting powder', 'auxin helps cuttings grow roots'], ['Ripening fruit', 'ethene gas ripens bananas and tomatoes after transport'], ['Seedless fruit', 'hormones make fruit grow without fertilisation']]), p('Using hormones in food production saves waste and money. Some people worry about their effect on health and wildlife, so their use is controlled by law.'))],
    ['Defences', box => box.append(table(['Defence', 'Example'], [['Thorns and spines', 'acacia thorns, aloe spines stop animals eating them'], ['Chemicals', 'bitter or poisonous substances such as tannins'], ['Hairs and waxy layers', 'make it hard for insects to feed']]))],
  ], 'Plant responses'));
})();
