// Stage 2 (CAPS and IEB Grades 10 to 12): the life sciences topics EGCSE does not need.
(function () {
  const { h, field, num, val, canvas, prep, lineChart, bars, table, note, out, button, C } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const list = (items, tag) => h(tag || 'ul', {}, items.map(t => h('li', { text: t })));
  const head = t => h('h4', { text: t });
  // a drop-down whose choice rewrites the text below it
  const chooser = (body, id, label, data, show) => { const o = out(), sel = field(id, label, 'select', Object.keys(data)[0], { options: Object.keys(data).map(k => [k, k]) }); body.append(sel, o); const s = sel.querySelector('select'), run = () => o.replaceChildren(...[].concat(show(data[s.value], s.value))); s.onchange = run; run(); };
  const p = text => h('p', { text });

  lab('chemlife', WORDS['genome.7037'], WORDS['genome.5854'], body => {
    body.append(p(WORDS['genome.7038']));
    const T = { 'Bread': [1, 0, 0, 0], 'Glucose drink': [0, 1, 0, 0], 'Egg white': [0, 0, 1, 0], 'Cooking oil': [0, 0, 0, 1], 'Milk': [0, 1, 1, 1], 'Pure water': [0, 0, 0, 0] };
    chooser(body, 'cm-s', 'Sample', T, v => table([WORDS['genome.7039'], 'Result'], [[WORDS['genome.7040'], v[0] ? 'blue-black' : WORDS['genome.7041']], [WORDS['genome.7042'], v[1] ? WORDS['genome.7043'] : WORDS['genome.5495']], [WORDS['genome.7044'], v[2] ? 'purple' : WORDS['genome.5495']], [WORDS['genome.7045'], v[3] ? WORDS['genome.7046'] : WORDS['genome.4922']]]));
    body.append(head(WORDS['genome.7047']), table(['Group', WORDS['genome.7048'], WORDS['genome.7049']], [['Carbohydrates', WORDS['genome.872'], WORDS['genome.7050']], ['Lipids', WORDS['genome.7051'], WORDS['genome.7052']], ['Proteins', WORDS['genome.365'], WORDS['genome.7053']], [WORDS['genome.7054'], 'nucleotides', WORDS['genome.7055']]]),
      p(WORDS['genome.7056']));
  });

  lab('mitosis', WORDS['genome.7057'], WORDS['genome.5854'], body => {
    body.append(p(WORDS['genome.7058']));
    const cv = h('div');
    const S = { 'Interphase': WORDS['genome.7059'], 'Prophase': WORDS['genome.7060'], 'Metaphase': WORDS['genome.7061'], 'Anaphase': WORDS['genome.7062'], 'Telophase': WORDS['genome.7063'] };
    const draw = k => cv.replaceChildren(GLART('mitosis', { v: Object.keys(S).indexOf(k) }));
    chooser(body, 'mi-s', 'Stage', S, (t, k) => { draw(k); return p(t); }); body.querySelector('#mi-s').parentNode.after(cv);
    body.append(head(WORDS['genome.7064']), h('div', { class: 'row' }, field('mi-d', WORDS['genome.7065'], 'number', 12, { min: 0, max: 10000, step: 1 }), field('mi-n', WORDS['genome.7066'], 'number', 100, { min: 1, max: 10000, step: 1 })));
    const o = out(), run = () => { const d = num('mi-d'), n = num('mi-n'); o.textContent = d > n ? WORDS['genome.7067'] : WORDS['genome.7068'] + f(d / n * 100, 1) + WORDS['genome.7069']; };
    body.append(button(WORDS['genome.7070'], run), o); run();
  });

  lab('tissues', WORDS['genome.7071'], WORDS['genome.5854'], body => {
    body.append(p(WORDS['genome.7072']));
    chooser(body, 'ti-s', 'Tissue', { 'Xylem': ['plant', WORDS['genome.7073'], WORDS['genome.7074']], 'Phloem': ['plant', WORDS['genome.7075'], WORDS['genome.7076']], 'Meristem': ['plant', WORDS['genome.7077'], WORDS['genome.7078']], 'Collenchyma': ['plant', WORDS['genome.7079'], WORDS['genome.7080']], 'Sclerenchyma': ['plant', WORDS['genome.7081'], WORDS['genome.7082']], 'Epithelium': ['animal', WORDS['genome.7083'], WORDS['genome.5647']], 'Muscle': ['animal', WORDS['genome.7084'], 'movement'], 'Nervous': ['animal', WORDS['genome.7085'], WORDS['genome.5649']], 'Connective': ['animal', WORDS['genome.7086'], WORDS['genome.7087']] },
      v => [p(WORDS['genome.7088'] + v[0] + 's. Structure: ' + v[1] + '. Job: ' + v[2] + '.')]);
    body.append(head(WORDS['genome.7089']), list([WORDS['genome.7090'], WORDS['genome.7091'], WORDS['genome.7092'], WORDS['genome.7093'], WORDS['genome.7094'], WORDS['genome.7095']], 'ol'),
      head(WORDS['genome.7096']), table(['', WORDS['genome.7097'], WORDS['genome.7098']], [['Xylem', WORDS['genome.7099'], WORDS['genome.7100']], ['Phloem', WORDS['genome.7101'], WORDS['genome.7102']], ['Extra', WORDS['genome.7103'], WORDS['genome.7104']]]));
  });

  lab('skeleton', WORDS['genome.7105'], WORDS['genome.5854'], body => {
    body.append(p(WORDS['genome.7106']),
      h('div', { class: 'row' }, field('sk-m', WORDS['genome.7107'], 'number', 5, { min: 0, max: 100, step: 0.5 }), field('sk-l', WORDS['genome.7108'], 'number', 35, { min: 15, max: 60, step: 1 }), field('sk-d', WORDS['genome.7109'], 'number', 4, { min: 2, max: 10, step: 0.5 })));
    const o = out(), run = () => { const m = num('sk-m'), l = num('sk-l'), d = num('sk-d'), w = m * 9.8; o.textContent = WORDS['genome.7110'] + f(w, 0) + WORDS['genome.7111'] + f(w * l / d, 0) + ' N, ' + f(l / d, 1) + WORDS['genome.7112']; };
    body.append(o, note(WORDS['genome.7114']), head('Parts'), table(['Part', 'Job'], [[WORDS['genome.7115'], WORDS['genome.7116']], [WORDS['genome.7117'], WORDS['genome.7118']], ['Ligament', WORDS['genome.7119']], ['Tendon', WORDS['genome.7120']], ['Cartilage', WORDS['genome.7121']], [WORDS['genome.7122'], WORDS['genome.7123']]]),
      p(WORDS['genome.7124'])); run();
    KIT_TOUCH.follow(body, WORDS['genome.8723'], run);
  });

  lab('immunity', WORDS['genome.7125'], WORDS['genome.4493'], body => {
    body.append(p(WORDS['genome.7126']), field('im-v', WORDS['genome.7127'], 'number', 30, { min: 14, max: 60, step: 1 }));
    const o = out(), cv = canvas('im-cv', 700, 220, WORDS['genome.7128']);
    const hump = (t, rise, size) => t <= 0 ? 0 : size * (t / rise) * Math.exp(1 - t / rise);
    const run = () => { const d = num('im-v'), xs = Array.from({ length: 91 }, (_, i) => i);
      lineChart(cv, [{ name: 'antibody level', color: C.blue, xs, ys: xs.map(t => hump(t, 12, 20) + hump(t - d, 6, 90)), width: 2 }], { ymin: 0, ymax: 110, xmax: 90, xlabel: 'days' });
      o.textContent = WORDS['genome.7129'] + d + WORDS['genome.7130']; };
    body.append(o, cv, note(WORDS['genome.7132']), head('Germs'), table(['Group', WORDS['genome.7133'], WORDS['genome.7134']], [['Virus', WORDS['genome.7135'], 'no'], ['Bacterium', WORDS['genome.7136'], WORDS['genome.7137']], ['Protist', 'malaria', WORDS['genome.7138']], ['Fungus', WORDS['genome.7139'], WORDS['genome.7140']]]),
      p(WORDS['genome.7141'])); run();
    KIT_TOUCH.follow(body, 'im-v', run);
  });

  lab('plantrepro', WORDS['genome.648'], WORDS['genome.4493'], body => {
    chooser(body, 'pr-g', WORDS['genome.7142'], { 'Mosses': ['none', 'spores', WORDS['genome.7143']], 'Ferns': ['yes', 'spores', WORDS['genome.7143']], 'Conifers': ['yes', WORDS['genome.7144'], WORDS['genome.7145']], 'Flowering plants': ['yes', WORDS['genome.7146'], WORDS['genome.7147']] },
      v => table([WORDS['genome.7148'], WORDS['genome.7149'], 'Fertilisation'], [v]));
    body.append(head(WORDS['genome.7150']), list([WORDS['genome.7151'], WORDS['genome.7152'], WORDS['genome.7153'], WORDS['genome.7154'], WORDS['genome.7155']], 'ul'),
      head(WORDS['genome.7156']), h('div', { class: 'row' }, ...[['pr-w', 'Water'], ['pr-o', 'Oxygen'], ['pr-t', 'Warmth']].map(([i, l]) => field(i, l, 'check', true))));
    const o = out(), run = () => { const no = ['water', 'oxygen', 'warmth'].filter((_, i) => !val(['pr-w', 'pr-o', 'pr-t'][i])); o.textContent = no.length ? WORDS['genome.7157'] + no.join(' and ') + '.' : WORDS['genome.7158']; };
    body.append(button(WORDS['genome.7159'], run), o); run();
  });

  lab('animals', WORDS['genome.7160'], WORDS['genome.4493'], body => {
    body.append(p(WORDS['genome.7161']));
    chooser(body, 'an-p', 'Phylum', { 'Porifera (sponges)': ['none', WORDS['genome.7162'], WORDS['genome.7163']], 'Cnidaria (jellyfish)': ['radial', WORDS['genome.5999'], WORDS['genome.6000']], 'Platyhelminthes (flatworms)': ['bilateral', WORDS['genome.7164'], WORDS['genome.6000']], 'Annelida (earthworms)': ['bilateral', WORDS['genome.7165'], WORDS['genome.6003']], 'Arthropoda (insects, crabs)': ['bilateral', WORDS['genome.7165'], WORDS['genome.6003']], 'Chordata (fish to humans)': ['bilateral', WORDS['genome.7165'], WORDS['genome.6003']] },
      v => table(['Symmetry', WORDS['genome.6011'], 'Gut'], [v]));
    body.append(p(WORDS['genome.7166']));
  });

  lab('population', WORDS['genome.7167'], WORDS['genome.7168'], body => {
    body.append(p(WORDS['genome.7169']), h('div', { class: 'row' }, field('pe-n', WORDS['genome.5807'], 'number', 20, { min: 1, max: 10000, step: 1 }), field('pe-r', WORDS['genome.7170'], 'number', 0.5, { min: 0, max: 2, step: 0.05 }), field('pe-k', WORDS['genome.1833'], 'number', 500, { min: 10, max: 100000, step: 10 })));
    const o = out(), cv = canvas('pe-cv', 700, 220, WORDS['genome.7171']);
    const run = () => { const n = num('pe-n'), r = num('pe-r'), k = num('pe-k'), xs = Array.from({ length: 31 }, (_, i) => i), ys = xs.map(t => k / (1 + (k - n) / n * Math.exp(-r * t)));
      lineChart(cv, [{ name: 'population', color: C.green, xs, ys, width: 2 }, { name: 'carrying capacity', color: '#999', xs, ys: xs.map(() => k), dash: [4, 4] }], { ymin: 0, ymax: Math.max(k, n) * 1.1, xmax: 30, xlabel: 'years' }); o.textContent = WORDS['genome.7172'] + f(ys[30], 0) + '.'; };
    body.append(o, cv, head(WORDS['genome.7174']), h('div', { class: 'row' }, field('pe-m', WORDS['genome.7175'], 'number', 40, { min: 1, max: 10000, step: 1 }), field('pe-c', WORDS['genome.7176'], 'number', 50, { min: 1, max: 10000, step: 1 }), field('pe-x', WORDS['genome.7177'], 'number', 8, { min: 0, max: 10000, step: 1 })));
    const s = out(), est = () => { const m = num('pe-m'), c = num('pe-c'), x = num('pe-x'); s.textContent = x > Math.min(m, c) ? WORDS['genome.7178'] : x === 0 ? WORDS['genome.7179'] : 'Estimate: ' + f(m * c / x, 0) + WORDS['genome.7180']; };
    body.append(s, head(WORDS['genome.7182']), list([WORDS['genome.7183'], WORDS['genome.7184'], WORDS['genome.7185'], WORDS['genome.7186']], 'ol')); run(); est();
    KIT_TOUCH.follow(body, WORDS['genome.8724'], run);
    KIT_TOUCH.follow(body, WORDS['genome.8725'], est);
  });

  lab('vertrepro', WORDS['genome.1920'], WORDS['genome.7187'], body => {
    body.append(p(WORDS['genome.7188']));
    chooser(body, 'vr-a', 'Animal', { 'Frog': ['external', WORDS['genome.7189'], 'little'], 'Tilapia': ['external', WORDS['genome.7190'], WORDS['genome.7191']], 'Crocodile': ['internal', WORDS['genome.7192'], WORDS['genome.7193']], 'Chicken': ['internal', WORDS['genome.7192'], WORDS['genome.7194']], 'Puff adder': ['internal', WORDS['genome.7195'], WORDS['genome.7196']], 'Elephant': ['internal', WORDS['genome.7197'], WORDS['genome.7198']] },
      v => table(['Fertilisation', 'Development', WORDS['genome.7199']], [v]));
    body.append(p(WORDS['genome.7200']), head(WORDS['genome.7201']), h('div', { class: 'row' }, field('vr-n', WORDS['genome.7202'], 'number', 2000, { min: 1, max: 1000000, step: 1 }), field('vr-s', WORDS['genome.7203'], 'number', 0.5, { min: 0, max: 100, step: 0.1 })));
    const o = out(), run = () => { o.textContent = 'About ' + f(num('vr-n') * num('vr-s') / 100, 1) + WORDS['genome.7204']; };
    body.append(button(WORDS['genome.7205'], run), o); run();
  });

  lab('humanevo', WORDS['genome.690'], WORDS['genome.7187'], body => {
    body.append(p(WORDS['genome.7206']));
    const cv = canvas('he2-cv', 700, 260, WORDS['genome.7207']);
    bars(cv, ['A. afarensis', 'H. habilis', 'H. erectus', 'Neanderthal', 'H. sapiens'], [{ name: 'brain volume (cm³, approximate)', color: C.teal, values: [450, 610, 900, 1450, 1350] }]);
    body.append(cv, table(['Species', WORDS['genome.7208']], [[WORDS['genome.7209'], WORDS['genome.7210']], [WORDS['genome.7211'], WORDS['genome.7212']], [WORDS['genome.4330'], WORDS['genome.7213']], ['Neanderthals', '400 000 to 40 000'], [WORDS['genome.7214'], '335 000 to 236 000'], [WORDS['genome.6083'], WORDS['genome.7215']]]),
      p(WORDS['genome.7216']), head('Trends'), list([WORDS['genome.7217'], WORDS['genome.7218'], WORDS['genome.7219']]), head('Evidence'), list([WORDS['genome.7220'], WORDS['genome.7221']]));
  });

  lab('senses', WORDS['genome.7222'], WORDS['genome.7187'], body => {
    body.append(p(WORDS['genome.7223']), h('div', { class: 'row' }, field('se-d', WORDS['genome.5092'], 'number', 0.3, { min: 0.1, max: 100, step: 0.1 }), field('se-l', WORDS['genome.7224'], 'number', 8, { min: 0, max: 10, step: 1 })));
    const o = out(), run = () => { const near = num('se-d') < 6, br = num('se-l'); o.textContent = (near ? WORDS['genome.7225'] : WORDS['genome.7226']) + (br > 6 ? WORDS['genome.7227'] : br < 4 ? WORDS['genome.7228'] : WORDS['genome.7229']); };
    body.append(button(WORDS['genome.7230'], run), o, head('Hearing'), list([WORDS['genome.7231'], WORDS['genome.7232'], WORDS['genome.7233'], WORDS['genome.7234']], 'ol'),
      head('Brain'), table(['Part', 'Job'], [['Cerebrum', WORDS['genome.7235']], ['Cerebellum', WORDS['genome.5052']], [WORDS['genome.5053'], WORDS['genome.5054']], ['Hypothalamus', WORDS['genome.7236']]]),
      head('Glands'), table(['Gland', 'Hormone', 'Effect'], [['Pituitary', WORDS['genome.7237'], WORDS['genome.7238']], ['Thyroid', 'thyroxine', WORDS['genome.7239']], ['Adrenal', WORDS['genome.7240'], WORDS['genome.7241']], ['Pancreas', WORDS['genome.7242'], WORDS['genome.7243']], [WORDS['genome.7244'], WORDS['genome.7245'], WORDS['genome.7246']]])); run();
  });
})();
