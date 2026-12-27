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
})();
