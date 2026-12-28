// Wave 2: cells, chemistry and plants.
(function () {
  const { h, svg, field, num, canvas, lineChart, table, note, out, C } = GLH, G = window.GLD, GLART = window.GLART, { p, list, art, txt, shape, line, arrow, paint } = G;
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const M = window.GL_MODELS = window.GL_MODELS || {};

  // enzymedeep: rate doubles (Q10 = 2) for each 10 °C until heat changes the enzyme's shape
  const rate = (t, q10) => q10 ** ((t - 37) / 10) / (1 + Math.exp((t - 45) / 2.5));
  M.enzyme = { rate };
  G.deepen('enzyme', body => G.parts(body, 'ez-part', [
    [WORDS['genome.5404'], box => {
      box.append(p(WORDS['genome.5405']));
      const pic = h('div'); box.append(pic); G.steps(box, [['Moving', WORDS['genome.5406']], ['Collision', WORDS['genome.5407']], ['Fit', WORDS['genome.5408']], ['Product', WORDS['genome.5409']]], i => pic.replaceChildren(GLART('enzyme', { v: i })));
      box.append(p(WORDS['genome.5410']));
    }],
    ['Temperature', box => {
      box.append(field('ez-t', 'Temperature (°C)', 'number', 37, { min: 0, max: 80, step: 1 }));
      const o = out(), pic = h('div'), cv = canvas('ez-cv', 700, 220, WORDS['genome.5411']);
      const run = () => { const t = num('ez-t'), r = rate(t, 2) / rate(37, 2), xs = Array.from({ length: 81 }, (_, i) => i);
        o.replaceChildren(p(f(100 * r, 0) + WORDS['genome.5412'] + (t < 30 ? WORDS['genome.5413'] : t <= 42 ? WORDS['genome.5414'] : WORDS['genome.5415'])));
        pic.replaceChildren(GLART('enzyme', { v: t > 42 ? 'hot' : t < 30 ? 1 : 2 })); lineChart(cv, [{ name: 'rate (% of rate at 37 °C)', color: C.red, xs, ys: xs.map(x => 100 * rate(x, 2) / rate(37, 2)), width: 2 }], { ymin: 0, xmax: 80, xlabel: '°C' }); };
      box.append(GLH.button(WORDS['genome.5416'], run), o, pic, cv, note(WORDS['genome.5417'])); box._show = run; run();
    }],
    [WORDS['genome.5418'], box => {
      box.append(p(WORDS['genome.5419']));
      box.append(h('div', { class: 'row' }, field('ez-s', 'Stain', 'select', 'egg', { options: [['egg', WORDS['genome.5420']], ['oil', 'Grease'], ['pap', 'Porridge']] }), field('ez-w', WORDS['genome.5421'], 'number', 40, { min: 0, max: 100, step: 5 }), field('ez-b', WORDS['genome.5422'], 'check', true)));
      const o = out(), run = () => { const t = num('ez-w'), en = { egg: 'protease', oil: 'lipase', pap: 'amylase' }[GLH.val('ez-s')];
        o.replaceChildren(p(!GLH.val('ez-b') ? WORDS['genome.5423'] : t >= 60 ? WORDS['genome.5424'] + en + WORDS['genome.5425'] : t < 25 ? 'The ' + en + WORDS['genome.5426'] : 'The ' + en + WORDS['genome.5427'])); };
      box.append(GLH.button('Wash', run), o, note(WORDS['genome.5428'])); run();
    }],
    [WORDS['genome.5429'], box => box.append(table(['Product', WORDS['genome.5430']], [[WORDS['genome.5431'], WORDS['genome.5432']], [WORDS['genome.5433'], WORDS['genome.5434']], [WORDS['genome.5435'], WORDS['genome.5436']], ['Mycoprotein', WORDS['genome.5437']], ['Penicillin', WORDS['genome.5438']]]),
      p(WORDS['genome.5439']))],
  ], WORDS['genome.5440']));
  G.deepen('biotech', body => G.parts(body, 'bt-part', [
    [WORDS['genome.5441'], box => G.steps(box, [['Cut', WORDS['genome.5442']], [WORDS['genome.5443'], WORDS['genome.5444']], ['Join', WORDS['genome.5445']], [WORDS['genome.4350'], WORDS['genome.5446']], ['Grow', WORDS['genome.5447']]])],
    [WORDS['genome.5448'], box => box.append(table(['Change', 'Why', 'Worry'], [[WORDS['genome.5449'], WORDS['genome.5450'], WORDS['genome.5451']], [WORDS['genome.5452'], WORDS['genome.5453'], WORDS['genome.5454']], [WORDS['genome.5455'], WORDS['genome.5456'], WORDS['genome.5457']]]))],
  ], WORDS['genome.5458']));

  // chemdeep
  G.deepen('chemlife', body => G.parts(body, 'ch-part', [
    [WORDS['genome.5459'], box => G.choose(box, 'ch-s', 'Join', [['g', WORDS['genome.5460']], ['m', WORDS['genome.5461']], ['s', WORDS['genome.5462']], ['l', WORDS['genome.5463']], ['st', WORDS['genome.5464']]], k => {
      const d = { g: [WORDS['genome.5465'], 'glucose', 'none'], m: [WORDS['genome.5466'], 'maltose', WORDS['genome.5467']], s: ['disaccharide', 'sucrose', WORDS['genome.5467']], l: ['disaccharide', 'lactose', WORDS['genome.5467']], st: ['polysaccharide', WORDS['genome.5468'], WORDS['genome.5469']] }[k];
      return table(['Type', 'Name', 'Water'], [d]); })],
    [WORDS['genome.5470'], box => box.append(table(['Fat', 'Bonds', 'Usually', 'Examples'], [['Saturated', WORDS['genome.5471'], WORDS['genome.5472'], WORDS['genome.5473']], ['Unsaturated', WORDS['genome.5474'], WORDS['genome.5475'], WORDS['genome.5476']]]),
      h('h4', { text: 'Minerals' }), table(['Kind', WORDS['genome.5477'], 'Examples'], [[WORDS['genome.5478'], WORDS['genome.5479'], WORDS['genome.5480']], [WORDS['genome.5481'], WORDS['genome.5482'], WORDS['genome.5483']]]))],
    [WORDS['genome.5484'], box => {
      const tube = GLART('tube', { label: WORDS['genome.5485'] }), liq = tube.piece('liq').firstChild;
      box.append(tube);
      box.append(h('div', { class: 'row' }, field('ch-t', 'Test', 'select', 'i', { options: [['i', WORDS['genome.5486']], ['b', WORDS['genome.5487']], ['u', WORDS['genome.5488']], ['e', WORDS['genome.5489']], ['d', WORDS['genome.5490']]] }), field('ch-y', WORDS['genome.5491'], 'check', true)));
      const o = out(), run = () => { const k = GLH.val('ch-t'), y = GLH.val('ch-y');
        const d = { i: [WORDS['genome.5492'], 'blue-black', '#1f1b4d', 'orange-brown', '#c98a2b'], b: [WORDS['genome.5493'], WORDS['genome.5494'], '#b4532a', WORDS['genome.5495'], '#3f8fd2'], u: [WORDS['genome.5496'], 'purple', '#7d3c98', WORDS['genome.5495'], '#3f8fd2'], e: [WORDS['genome.5497'], WORDS['genome.2922'], '#f4f4f4', WORDS['genome.4922'], '#dbeef7'], d: [WORDS['genome.5498'], WORDS['genome.5499'], '#f7f3e3', WORDS['genome.5495'], '#1f4fd2'] }[k];
        liq.setAttribute('fill', y ? d[2] : d[4]); o.replaceChildren(p(d[0]), p('Result: ' + (y ? d[1] : d[3]) + '.')); };
      box.querySelectorAll('select,input').forEach(e => e.onchange = run); box.append(o); run();
      box.append(p(WORDS['genome.5500']));
    }],
  ], WORDS['genome.5501']));

  // celldeep
  const magnification = (imageMm, realMm) => imageMm / realMm;
  M.cell = { magnification };
  G.deepen('cellbasics', body => G.parts(body, 'ce-part', [
    [WORDS['genome.5502'], box => {
      const look = c => pic.replaceChildren(GLART(c || GLH.val('ce-a'), { v: box.querySelector('#ce-m') ? GLH.val('ce-m') : 'light' }));
      const pic = h('div'); box.append(pic); G.choose(box, 'ce-a', 'Cell', [['animalcell', WORDS['genome.5503']], ['plantcell', WORDS['genome.5504']]], k => { look(k); return ''; });
      G.choose(box, 'ce-m', 'Microscope', [['light', WORDS['genome.5505']], ['em', WORDS['genome.5506']]], k => { look();
        return p(k === 'light' ? WORDS['genome.5507'] : WORDS['genome.5508']); });
      box.append(table(['Organelle', 'Job'], [['Nucleus', WORDS['genome.5509']], ['Nucleolus', WORDS['genome.5510']], ['Mitochondria', WORDS['genome.5511']], [WORDS['genome.5512'], WORDS['genome.5513']], ['Ribosomes', WORDS['genome.138']], [WORDS['genome.5514'], WORDS['genome.5515']], ['Lysosome', WORDS['genome.5516']], ['Plastids', WORDS['genome.5517']], ['Vacuole', WORDS['genome.5518']], ['Centrioles', WORDS['genome.5519']]]),
        note(WORDS['genome.5520']));
    }],
    ['Magnification', box => {
      box.append(p(WORDS['genome.5521']), h('div', { class: 'row' }, field('ce-i', WORDS['genome.5522'], 'number', 40, { min: 1, max: 500, step: 1 }), field('ce-r', WORDS['genome.5523'], 'number', 0.05, { min: 0.001, max: 100, step: 0.001 })));
      const o = out(), run = () => o.replaceChildren(p('Magnification: ' + f(magnification(num('ce-i'), num('ce-r')), 1) + ' times.')); box.append(GLH.button(WORDS['genome.4688'], run), o); run();
    }],
    [WORDS['genome.5524'], box => box.append(table(['When', WORDS['genome.5525']], [['1665', WORDS['genome.5526']], ['1670s', WORDS['genome.5527']], ['1838–1839', WORDS['genome.5528']], ['1855', WORDS['genome.5529']], ['1930s', WORDS['genome.5530']]]), p(WORDS['genome.5531']))],
    [WORDS['genome.5532'], box => box.append(table(['Cell', WORDS['genome.5533']], [[WORDS['genome.5534'], WORDS['genome.5535']], [WORDS['genome.2979'], WORDS['genome.5536']], [WORDS['genome.5537'], WORDS['genome.5538']], [WORDS['genome.5539'], WORDS['genome.5540']]]),
      p(WORDS['genome.5541']))],
  ], WORDS['genome.2932']));
  G.deepen('mitosis', body => G.parts(body, 'mi-part', [
    [WORDS['genome.5542'], box => box.append(table(['Word', 'Meaning'], [['Chromatid', WORDS['genome.5543']], ['Centromere', WORDS['genome.5544']], ['Mitosis', WORDS['genome.5545']], ['Cytokinesis', WORDS['genome.5546']]]), p(WORDS['genome.5547']))],
    [WORDS['genome.5548'], box => box.append(p(WORDS['genome.5549']), table(['Treatment', WORDS['genome.4558'], WORDS['genome.5550']], [['Surgery', WORDS['genome.5551'], WORDS['genome.5552']], ['Radiotherapy', WORDS['genome.5553'], WORDS['genome.5554']], ['Chemotherapy', WORDS['genome.5555'], WORDS['genome.5556']]]))],
  ], WORDS['genome.5557']));

  // movementdeep
  const netMove = (left, right) => left - right;
  M.osmosis = { netMove };
  G.deepen('osmosis', body => G.parts(body, 'mv-part', [
    [WORDS['genome.5558'], box => {
      box.append(h('div', { class: 'row' }, field('mv-l', WORDS['genome.5559'], 'number', 20, { min: 0, max: 40, step: 1 }), field('mv-r', WORDS['genome.5560'], 'number', 5, { min: 0, max: 40, step: 1 }), field('mv-t', 'Temperature (°C)', 'number', 20, { min: 0, max: 60, step: 5 })));
      const pic = h('div'), o = out(); box.append(pic);
      const run = () => { const l = num('mv-l'), r = num('mv-r'), t = num('mv-t');
        pic.replaceChildren(GLART('bilayer', { l, r }));
        const n = netMove(l, r); o.replaceChildren(p((n === 0 ? WORDS['genome.5561'] : WORDS['genome.5562'] + (n > 0 ? 'right' : 'left') + WORDS['genome.5563'])), p('At ' + t + WORDS['genome.5564'] + (t > 30 ? WORDS['genome.5565'] : t < 10 ? WORDS['genome.5566'] : WORDS['genome.5567']))); };
      box.append(GLH.button(WORDS['genome.5568'], run), o, p(WORDS['genome.5569'])); run();
    }],
    [WORDS['genome.5570'], box => box.append(p(WORDS['genome.5571']), G.list([WORDS['genome.5572'], WORDS['genome.5573'], WORDS['genome.5574'], WORDS['genome.5575'], WORDS['genome.5576']], 'ol'))],
    [WORDS['genome.5577'], box => {
      box.append(p(WORDS['genome.5578']));
      G.steps(box, [['Join', WORDS['genome.5579']], [WORDS['genome.5580'], WORDS['genome.5581']], ['Release', WORDS['genome.5582']]]);
      box.append(p(WORDS['genome.5583']));
    }],
  ], WORDS['genome.5584']));

  // photodeep: light 0 to 10. Gas balance = photosynthesis (rises with light, levels off) minus respiration.
  const gas = light => 3 * light / (light + 2) - 1;
  M.photosynthesis = { gas };
  G.deepen('photosynthesis', body => G.parts(body, 'ph-part', [
    [WORDS['genome.5585'], box => {
      const tube = GLART('tube', { weed: true, label: WORDS['genome.5586'] }), liq = tube.piece('liq').firstChild;
      box.append(tube, field('phd-l', WORDS['genome.5587'], 'number', 10, { min: 0, max: 10, step: 1 }));
      const o = out(), run = () => { const l = num('phd-l'), g = gas(l); liq.setAttribute('fill', g > 0.3 ? '#d7bde2' : g < -0.3 ? '#f9e79f' : '#f5b7b1');
        o.replaceChildren(p(g > 0.3 ? WORDS['genome.5588'] : g < -0.3 ? WORDS['genome.5589'] : WORDS['genome.5590']), p(WORDS['genome.5591'])); };
      box.append(GLH.button(WORDS['genome.5592'], run), o, note(WORDS['genome.5593'])); run();
    }],
    [WORDS['genome.5594'], box => box.append(GLART('leaf'), table(['Stage', 'Where', WORDS['genome.4886']], [[WORDS['genome.5595'], WORDS['genome.5596'], WORDS['genome.5597']], [WORDS['genome.5598'], WORDS['genome.5599'], WORDS['genome.5600']]]), p(WORDS['genome.5601']), p(WORDS['genome.5602']))],
    [WORDS['genome.5603'], box => G.steps(box, [['Destarch', WORDS['genome.5604']], ['Light', WORDS['genome.5605']], ['Boil', WORDS['genome.5606']], [WORDS['genome.5607'], WORDS['genome.5608']], [WORDS['genome.5609'], WORDS['genome.5610']]])],
  ], 'Experiments'));

  // plantdeep: potometer volume = pi x radius squared x distance
  const water = (boreMm, distMm) => Math.PI * (boreMm / 2) ** 2 * distMm;
  M.transpiration = { water };
  G.deepen('transpiration', body => G.parts(body, 'pl-part', [
    [WORDS['genome.5611'], box => {
      G.steps(box, [['Evaporation', WORDS['genome.5612']], [WORDS['genome.5613'], WORDS['genome.5614']], ['Cohesion', WORDS['genome.5615']], ['Roots', WORDS['genome.5616']]]);
      box.append(table(['Force', WORDS['genome.5617']], [[WORDS['genome.5613'], WORDS['genome.5618']], [WORDS['genome.5619'], WORDS['genome.5620']], ['Capillarity', WORDS['genome.5621']]]), p(WORDS['genome.5622']), p(WORDS['genome.5623']));
    }],
    ['Potometer', box => {
      box.append(GLART('potometer'), p(WORDS['genome.5624']), h('div', { class: 'row' }, field('pl-b', WORDS['genome.5625'], 'number', 1, { min: 0.2, max: 5, step: 0.1 }), field('pl-d', WORDS['genome.5626'], 'number', 50, { min: 0, max: 500, step: 1 }), field('pl-m', 'Minutes', 'number', 5, { min: 1, max: 60, step: 1 })));
      const o = out(), run = () => { const v = water(num('pl-b'), num('pl-d')); o.replaceChildren(p(WORDS['genome.5627'] + f(v, 1) + WORDS['genome.5628'] + f(v / num('pl-m'), 1) + WORDS['genome.5629'])); };
      box.append(GLH.button(WORDS['genome.4688'], run), o, note(WORDS['genome.5630'])); run();
    }],
    [WORDS['genome.5631'], box => G.choose(box, 'pl-s', 'Season', [['sum', 'Summer'], ['spr', 'Spring']], k => [p(k === 'sum' ? WORDS['genome.5632'] : WORDS['genome.5633']), p(WORDS['genome.5634'])])],
    [WORDS['genome.5635'], box => box.append(GLART('trunk'), p(WORDS['genome.5636']), p(WORDS['genome.5637']), p(WORDS['genome.5638']))],
  ], WORDS['genome.5639']));
  G.deepen('tissues', body => G.parts(body, 'ti-part', [
    [WORDS['genome.1699'], box => box.append(GLART('leaf'), p(WORDS['genome.5640']), table([WORDS['genome.5641'], 'Job'], [['Parenchyma', WORDS['genome.5642']], ['Collenchyma', WORDS['genome.5643']], ['Sclerenchyma', WORDS['genome.5644']], ['Meristem', WORDS['genome.5645']]]), table([WORDS['genome.5646'], 'Job'], [['Epithelium', WORDS['genome.5647']], ['Connective', WORDS['genome.5648']], ['Muscle', 'contracts'], ['Nerve', WORDS['genome.5649']]]))],
    [WORDS['genome.5650'], box => box.append(table(['Use', WORDS['genome.4886'], WORDS['genome.5651']], [[WORDS['genome.5652'], WORDS['genome.5653'], WORDS['genome.5654']], ['IVF', WORDS['genome.5655'], WORDS['genome.5656']], [WORDS['genome.5657'], WORDS['genome.5658'], WORDS['genome.5659']], [WORDS['genome.5660'], WORDS['genome.5661'], WORDS['genome.5662']]]), note(WORDS['genome.5663']))],
  ], WORDS['genome.5664']));

  // flowers
  G.deepen('plantrepro', body => G.parts(body, 'fl-part', [
    [WORDS['genome.5665'], box => {
      const d = GLART('flower'); box.append(d);
      G.choose(box, 'fl-p', 'Part', [['pet', 'Petals'], ['sep', 'Sepals'], ['sta', 'Stamens'], ['car', 'Carpel'], ['ovu', 'Ovule']], k => { d.focus({ sta: ['sta', 'ant'], car: ['sti', 'sty', 'ova'] }[k] || [k]); return p({ pet: WORDS['genome.5666'], sep: WORDS['genome.5667'], sta: WORDS['genome.5668'], car: WORDS['genome.5669'], ovu: WORDS['genome.5670'] }[k]); });
    }],
    ['Pollination', box => {
      box.append(table(['', 'Wind-pollinated', 'Insect-pollinated', 'Bird-pollinated'], [['Petals', WORDS['genome.5671'], WORDS['genome.5672'], WORDS['genome.5673']], ['Pollen', WORDS['genome.5674'], WORDS['genome.5675'], 'sticky'], ['Stigma', WORDS['genome.5676'], WORDS['genome.5677'], WORDS['genome.5678']], ['Nectar', 'none', 'yes', 'a lot'], ['Example', WORDS['genome.5679'], 'sunflower', WORDS['genome.5680']]]),
        p(WORDS['genome.5681']));
      G.choose(box, 'fl-s', WORDS['genome.5682'], [['same', WORDS['genome.5683']], ['plant', WORDS['genome.5684']], ['other', WORDS['genome.5685']]], k => p(k === 'other' ? WORDS['genome.5686'] : WORDS['genome.5687']));
    }],
    [WORDS['genome.5688'], box => {
      G.steps(box, [['Pollination', WORDS['genome.5689']], [WORDS['genome.5690'], WORDS['genome.5691']], ['Fertilisation', WORDS['genome.5692']], [WORDS['genome.5693'], WORDS['genome.5694']]]);
      box.append(GLART('seed'), table([WORDS['genome.5695'], 'Job'], [[WORDS['genome.5696'], 'protects'], ['Radicle', WORDS['genome.5697']], ['Plumule', WORDS['genome.5698']], ['Cotyledons', WORDS['genome.657']], ['Endosperm', WORDS['genome.5699']]]));
    }],
    [WORDS['genome.1844'], box => box.append(table(['Group', WORDS['genome.5700'], 'Makes', 'Examples'], [[WORDS['genome.5701'], WORDS['genome.5702'], 'spores', 'moss'], [WORDS['genome.5703'], WORDS['genome.5704'], 'spores', 'ferns'], ['Gymnosperms', WORDS['genome.5704'], WORDS['genome.5705'], WORDS['genome.5706']], [WORDS['genome.5707'], WORDS['genome.5704'], WORDS['genome.5708'], WORDS['genome.5709']]]),
      p(WORDS['genome.5710']))],
  ], WORDS['genome.5711']));

  // tropismdeep
  G.deepen('tropism', body => G.parts(body, 'tr-part', [
    ['Klinostat', box => {
      const pic = h('div');
      box.append(pic);
      G.choose(box, 'tr-k', WORDS['genome.5712'], [['off', WORDS['genome.1464']], ['on', WORDS['genome.5713']]], k => { pic.replaceChildren(GLART('seedling', { v: k }));
        return p(k === 'off' ? WORDS['genome.5714'] : WORDS['genome.5715']); });
      box.append(p(WORDS['genome.5716']));
    }],
    [WORDS['genome.5717'], box => G.choose(box, 'tr-t', WORDS['genome.5718'], [['whole', WORDS['genome.5719']], ['cut', WORDS['genome.5720']], ['cap', WORDS['genome.5721']], ['bud', WORDS['genome.5722']]], k => p({
      whole: WORDS['genome.5723'], cut: WORDS['genome.5724'], cap: WORDS['genome.5725'],
      bud: WORDS['genome.5726'] }[k]))],
    [WORDS['genome.5727'], box => box.append(table(['Use', 'How'], [[WORDS['genome.5728'], WORDS['genome.5729']], [WORDS['genome.5730'], WORDS['genome.5731']], [WORDS['genome.5732'], WORDS['genome.5733']], [WORDS['genome.5734'], WORDS['genome.5735']]]), p(WORDS['genome.5736']))],
    ['Defences', box => box.append(table(['Defence', 'Example'], [[WORDS['genome.5737'], WORDS['genome.5738']], ['Chemicals', WORDS['genome.5739']], [WORDS['genome.5740'], WORDS['genome.5741']]]))],
  ], WORDS['genome.781']));
})();
