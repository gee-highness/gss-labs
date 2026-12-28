// Wave 3: ecology and human impact.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, GLART = window.GLART, { p, list, art, txt, shape, line, arrow, paint } = G;
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const M = window.GL_MODELS = window.GL_MODELS || {};
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });

  // foodwebdeep: about a tenth of the energy passes on at each step
  const energyAt = (plantKj, steps) => plantKj * 0.1 ** steps;
  M.foodweb = { energyAt };
  G.deepen('foodweb', body => G.parts(body, 'fw-part', [
    [WORDS['genome.5742'], box => {
      const d = GLART('foodweb'), NODES = { gra: 1, aca: 1, hop: 1, imp: 1, liz: 1, haw: 1, lio: 1 };
      box.append(d);
      G.choose(box, 'fw-r', 'Remove', [['none', 'nothing'], ['gra', 'grass'], ['hop', 'grasshopper'], ['liz', 'lizard'], ['imp', 'impala'], ['lio', 'lion']], k => { d.focus(k === 'none' ? [] : Object.keys(NODES).filter(j => j !== k));
        return p({ none: WORDS['genome.5743'], gra: WORDS['genome.5744'], hop: WORDS['genome.5745'], liz: WORDS['genome.5746'], imp: WORDS['genome.5747'], lio: WORDS['genome.5748'] }[k]); });
      box.append(table(['Word', 'Meaning'], [['Herbivore', WORDS['genome.5749']], ['Carnivore', WORDS['genome.5750']], ['Omnivore', WORDS['genome.5751']], ['Insectivore', WORDS['genome.5752']], ['Scavenger', WORDS['genome.5753']], [WORDS['genome.5754'], WORDS['genome.5755']], [WORDS['genome.5756'], WORDS['genome.5757']]]));
    }],
    [WORDS['genome.5758'], box => {
      box.append(field('fw-pe', WORDS['genome.5759'], 'number', 10000, { min: 0, max: 1000000, step: 1000 }));
      const o = out(), run = () => { const e = num('fw-pe'); o.replaceChildren(table(['Level', WORDS['genome.5760']], ['producers', 'herbivores', WORDS['genome.5761'], WORDS['genome.5762']].map((n, i) => [n, f(energyAt(e, i), 1)])), p(WORDS['genome.5763'])); };
      box.append(GLH.button(WORDS['genome.4688'], run), o, note(WORDS['genome.5764'])); run();
      G.choose(box, 'fw-pp', 'Pyramid', [['n', WORDS['genome.5765']], ['b', WORDS['genome.5766']], ['e', WORDS['genome.5767']]], k => { 
        return [GLART('pyramid', { v: k }), p({ n: WORDS['genome.5768'], b: WORDS['genome.5769'], e: WORDS['genome.5770'] }[k])]; });
      box.append(p(WORDS['genome.5771']));
    }],
    ['Cycles', box => G.choose(box, 'fw-c', 'Cycle', [['w', 'Water'], ['c', 'Carbon'], ['n', 'Nutrients']], k => G.list({ w: [WORDS['genome.5772'], WORDS['genome.5773'], WORDS['genome.5774'], WORDS['genome.5775']], c: [WORDS['genome.5776'], WORDS['genome.5777'], WORDS['genome.5778'], WORDS['genome.5779']], n: [WORDS['genome.5780'], WORDS['genome.5781'], WORDS['genome.5782'], WORDS['genome.5783']] }[k], 'ol'))],
    [WORDS['genome.5784'], box => box.append(table(['Threat', 'Effect'], [['Drought', WORDS['genome.5785']], ['Floods', WORDS['genome.5786']], ['Poaching', WORDS['genome.5787']], ['Overharvesting', WORDS['genome.5788']], [WORDS['genome.5789'], WORDS['genome.5790']]]), p(WORDS['genome.5791']))],
  ], WORDS['genome.5792']));
  G.deepen('foodchain', body => G.parts(body, 'fn-part', [[WORDS['genome.5793'], box => box.append(table(['Name', 'Eats', 'Example'], [['Herbivore', 'plants', 'cow'], ['Carnivore', 'animals', 'lion'], ['Omnivore', 'both', 'pig']]))]], 'Eaters'));
  G.deepen('ecosystem', body => G.parts(body, 'ec-part', [[WORDS['genome.5794'], box => box.append(p(WORDS['genome.5795']), p(WORDS['genome.5796']))], ['Threats', box => box.append(p(WORDS['genome.5797']), G.list(['Fire.', WORDS['genome.5798'], WORDS['genome.5799'], WORDS['genome.5800'], WORDS['genome.5801']]))]], WORDS['genome.5802']));

  // populationdeep
  const logistic = (r, n, k) => r * n * (1 - n / k), markRecapture = (first, second, marked) => first * second / marked;
  M.population = { logistic, markRecapture };
  G.deepen('population', body => G.parts(body, 'po-part', [
    [WORDS['genome.5803'], box => {
      box.append(p(WORDS['genome.5804']), h('div', { class: 'row' }, field('po-r', WORDS['genome.5805'], 'number', 0.5, { min: 0, max: 1, step: 0.05 }), field('po-k', WORDS['genome.5806'], 'number', 1000, { min: 100, max: 100000, step: 100 }), field('po-n', WORDS['genome.5807'], 'number', 10, { min: 0, max: 100000, step: 10 })));
      const o = out(), cv = canvas('po-cv', 700, 220, WORDS['genome.5808']);
      const run = () => { const r = num('po-r'), k = num('po-k'), n0 = num('po-n'), xs = Array.from({ length: 31 }, (_, i) => i), lg = [n0], ge = [n0];
        for (let t = 1; t <= 30; t++) { lg.push(Math.max(0, lg[t - 1] + logistic(r, lg[t - 1], k))); ge.push(ge[t - 1] * (1 + r)); }
        lineChart(cv, [{ name: 'with limits (logistic)', color: C.blue, xs, ys: lg, width: 2 }, { name: 'no limits (geometric)', color: C.red, xs, ys: ge, width: 2 }], { ymin: 0, ymax: Math.max(k * 1.4, n0 * 1.1), xmax: 30, xlabel: 'time' });
        o.replaceChildren(p(n0 === 0 ? WORDS['genome.5809'] : WORDS['genome.5810'] + f(k / 2, 0) + '), at ' + f(logistic(r, k / 2, k), 0) + WORDS['genome.5811'] + f(k, 0) + '.')); };
      box.append(GLH.button('Grow', run), o, cv, table(['Phase', WORDS['genome.4886']], [[WORDS['genome.5812'], WORDS['genome.5813']], [WORDS['genome.5814'], WORDS['genome.5815']], [WORDS['genome.5816'], WORDS['genome.3216']], [WORDS['genome.5817'], WORDS['genome.5818']]]), p(WORDS['genome.5819'])); box._show = run; run();
    }],
    [WORDS['genome.5820'], box => {
      box.append(p(WORDS['genome.5821']), h('div', { class: 'row' }, field('po-a', WORDS['genome.5822'], 'number', 40, { min: 0, max: 10000, step: 1 }), field('po-b', WORDS['genome.5823'], 'number', 50, { min: 0, max: 10000, step: 1 }), field('po-c', WORDS['genome.5824'], 'number', 10, { min: 0, max: 10000, step: 1 })));
      const o = out(), run = () => { const a = num('po-a'), b = num('po-b'), c = num('po-c'); o.replaceChildren(p(c === 0 ? WORDS['genome.5825'] : c > a || c > b ? WORDS['genome.5826'] : 'Estimate: ' + a + ' × ' + b + ' ÷ ' + c + ' = ' + f(markRecapture(a, b, c), 0) + ' animals.')); };
      box.append(GLH.button('Estimate', run), o, note(WORDS['genome.5827'])); run();
    }],
    [WORDS['genome.5828'], box => G.choose(box, 'po-i', 'Relationship', [['inter', WORDS['genome.5829']], ['intra', WORDS['genome.5830']], ['excl', WORDS['genome.5831']], ['part', WORDS['genome.5832']], ['mut', 'Mutualism'], ['com', 'Commensalism'], ['par', 'Parasitism'], ['pred', WORDS['genome.5833']], ['cull', 'Culling']], k => p({
      inter: WORDS['genome.5834'], intra: WORDS['genome.5835'], excl: WORDS['genome.5836'], part: WORDS['genome.5837'],
      mut: WORDS['genome.5838'], com: WORDS['genome.5839'], par: WORDS['genome.5840'], pred: WORDS['genome.5841'], cull: WORDS['genome.5842'] }[k]))],
    [WORDS['genome.5843'], box => G.steps(box, [['Pioneers', WORDS['genome.5844']], ['Grasses', WORDS['genome.5845']], ['Shrubs', WORDS['genome.5846']], ['Climax', WORDS['genome.5847']]])],
    [WORDS['genome.5848'], box => box.append(table(['Sphere', WORDS['genome.4993']], [['Lithosphere', WORDS['genome.5849']], ['Hydrosphere', 'water'], ['Atmosphere', 'air'], ['Biosphere', WORDS['genome.5850']]]), p(WORDS['genome.5851']))],
  ], WORDS['genome.5852']));

  // biomes
  lab('biomes', WORDS['genome.5853'], WORDS['genome.5854'], body => {
    body.append(p(WORDS['genome.5855']));
    G.parts(body, 'bm-part', [
      [WORDS['genome.5856'], box => G.choose(box, 'bm-b', 'Biome', [['sav', 'Savanna'], ['gra', 'Grassland'], ['fyn', 'Fynbos'], ['nk', WORDS['genome.5857']], ['sk', WORDS['genome.5858']], ['for', 'Forest'], ['des', 'Desert'], ['thi', WORDS['genome.5859']], ['coa', WORDS['genome.5860']]], k => {
        const d = { sav: [WORDS['genome.5861'], WORDS['genome.5862']], gra: [WORDS['genome.5863'], WORDS['genome.5864']], fyn: [WORDS['genome.5865'], WORDS['genome.5866']], nk: [WORDS['genome.5867'], WORDS['genome.5868']], sk: [WORDS['genome.5869'], WORDS['genome.5870']], for: [WORDS['genome.5871'], WORDS['genome.5872']], des: [WORDS['genome.5873'], WORDS['genome.5874']], thi: [WORDS['genome.5875'], WORDS['genome.5876']], coa: [WORDS['genome.5877'], WORDS['genome.5878']] }[k];
        return table(['Climate', 'Plants'], [d]); })],
      [WORDS['genome.5879'], box => {
        box.append(GLART('hill'));
        box.append(p(WORDS['genome.5880']), table(['Factor', 'Effect'], [['Aspect', WORDS['genome.5881']], ['Slope', WORDS['genome.5882']], ['Altitude', WORDS['genome.5883']]]));
        box.append(field('bm-a', WORDS['genome.5884'], 'number', 1000, { min: 0, max: 3500, step: 100 }));
        const o = out(), run = () => o.replaceChildren(p('About ' + f(22 - 6.5 * num('bm-a') / 1000, 1) + WORDS['genome.5885'])); box.append(GLH.button(WORDS['genome.4688'], run), o); run();
      }],
      [WORDS['genome.5886'], box => box.append(table(['Measure', 'Tool', WORDS['genome.5887']], [[WORDS['genome.5888'], WORDS['genome.5889'], WORDS['genome.5890']], [WORDS['genome.5891'], WORDS['genome.5892'], WORDS['genome.5893']], [WORDS['genome.5894'], WORDS['genome.5895'], WORDS['genome.5896']], [WORDS['genome.5897'], WORDS['genome.5898'], WORDS['genome.5899']], [WORDS['genome.5900'], WORDS['genome.5901'], WORDS['genome.5902']], ['Wind', 'anemometer', WORDS['genome.5903']]]))],
      ['Ecotourism', box => box.append(p(WORDS['genome.5904']), table(['Good', 'Risk'], [[WORDS['genome.5905'], WORDS['genome.5906']], [WORDS['genome.5907'], WORDS['genome.5908']]]))],
    ]);
  });
  // impact: fish left = fish + breeding - catch
  const nextFish = (fish, catchT, k, r) => Math.max(0, fish + r * fish * (1 - fish / k) - catchT), carbon = (kwh, litres) => kwh * 1 + litres * 2.3;
  M.pollution = { nextFish, carbon };
  G.deepen('pollution', body => G.parts(body, 'im2-part', [
    [WORDS['genome.5909'], box => {
      box.append(p(WORDS['genome.5910']), field('hi-c', WORDS['genome.5911'], 'number', 80, { min: 0, max: 500, step: 10 }));
      const o = out(), cv = canvas('hi-cv', 700, 200, WORDS['genome.5912']);
      const run = () => { const c = num('hi-c'), ys = [700]; for (let t = 1; t <= 30; t++) ys.push(nextFish(ys[t - 1], c, 1000, 0.4));
        lineChart(cv, [{ name: 'fish (tonnes)', color: C.blue, xs: ys.map((_, i) => i), ys, width: 2 }], { ymin: 0, ymax: 1000, xmax: 30, xlabel: 'years' });
        o.replaceChildren(p(c > 100 ? WORDS['genome.5913'] : WORDS['genome.5914'])); };
      box.append(GLH.button(WORDS['genome.5915'], run), o, cv, p(WORDS['genome.5916'])); box._show = run; run();
    }],
    [WORDS['genome.5917'], box => {
      box.append(p(WORDS['genome.5918']), h('div', { class: 'row' }, field('hi-k', WORDS['genome.5919'], 'number', 200, { min: 0, max: 10000, step: 10 }), field('hi-l', WORDS['genome.5920'], 'number', 40, { min: 0, max: 2000, step: 5 })));
      const o = out(), run = () => { const e = num('hi-k'), l = num('hi-l'); o.replaceChildren(p('About ' + f(carbon(e, l), 0) + WORDS['genome.5921'] + f(e, 0) + WORDS['genome.5922'] + f(2.3 * l, 0) + WORDS['genome.5923'])); };
      box.append(GLH.button(WORDS['genome.5924'], run), o, note(WORDS['genome.5925'])); run();
    }],
    [WORDS['genome.5926'], box => G.choose(box, 'hi-t', 'Problem', [['mono', 'Monoculture'], ['live', WORDS['genome.5927']], ['graze', 'Overgrazing'], ['des', 'Desertification'], ['soil', WORDS['genome.5928']], ['fire', WORDS['genome.5929']], ['water', WORDS['genome.5930']], ['heat', WORDS['genome.5931']], ['waste', WORDS['genome.5932']]], k => p({
      mono: WORDS['genome.5933'], live: WORDS['genome.5934'],
      graze: WORDS['genome.5935'], des: WORDS['genome.5936'], soil: WORDS['genome.5937'],
      fire: WORDS['genome.5938'], water: WORDS['genome.5939'],
      heat: WORDS['genome.5940'], waste: WORDS['genome.5941'] }[k]))],
    [WORDS['genome.5942'], box => box.append(table(['Matter', 'Facts'], [[WORDS['genome.3327'], WORDS['genome.5943']], [WORDS['genome.5944'], WORDS['genome.5945']], ['Plastic', WORDS['genome.5946']], [WORDS['genome.5947'], WORDS['genome.5948']], [WORDS['genome.5949'], WORDS['genome.5950']]]))],
    [WORDS['genome.5951'], box => box.append(p(WORDS['genome.5952']), table(['Control', 'How', WORDS['genome.5953']], [['Mechanical', WORDS['genome.5954'], WORDS['genome.5955']], ['Chemical', WORDS['genome.5956'], WORDS['genome.5957']], [WORDS['genome.5958'], WORDS['genome.5959'], WORDS['genome.5960']]]),
      p(WORDS['genome.5961']))],
    [WORDS['genome.5962'], box => box.append(table(['Method', WORDS['genome.4558']], [[WORDS['genome.5963'], WORDS['genome.5964']], [WORDS['genome.5965'], WORDS['genome.5966']], [WORDS['genome.5967'], WORDS['genome.5968']], [WORDS['genome.5969'], WORDS['genome.5970']], [WORDS['genome.838'], WORDS['genome.5971']], ['Education', WORDS['genome.5972']]]))],
  ], WORDS['genome.5973']));
})();
