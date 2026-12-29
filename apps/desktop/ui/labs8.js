// Stage 1 (EGCSE 6884), the rest of biology: cells, classification, circulation, excretion, control, plant responses, reproduction, ecology.
(function () {
  const { h, field, num, val, canvas, prep, lineChart, bars, table, note, out, button, $, C } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const list = (items, tag) => h(tag || 'ul', {}, items.map(t => h('li', { text: t })));
  // the question stays on screen, the right choice is marked, then Next
  const answer = (o, question, choices, right, why, next) => { const msg = h('p', { role: 'status' }), row = h('div', { class: 'row' });
    for (const c of choices) row.append(h('button', { class: 'opt', text: c, onclick: e => { if (row.dataset.done) return; row.dataset.done = '1'; const good = c === right; e.currentTarget.classList.add(good ? 'ok' : 'bad'); [...row.children].find(x => x.textContent === right).classList.add('ok'); msg.textContent = (good ? 'Yes. ' : WORDS['genome.6829'] + right + '”. ') + why; const b = button('Next', () => next(good)); o.append(b); b.focus(); } }));
    o.replaceChildren(h('p', {}, h('b', { text: question })), row, msg); };
  window.GL_ANSWER = answer;
  const pick = (id, label, opts) => field(id, label, 'select', opts[0][0], { options: opts });

  lab('cellbasics', WORDS['genome.711'], WORDS['genome.6830'], body => {
    const PARTS = [[WORDS['genome.718'], WORDS['genome.6831'], 1, 1, 1], ['Cytoplasm', WORDS['genome.6832'], 1, 1, 1], ['Nucleus', WORDS['genome.6833'], 1, 1, 0], [WORDS['genome.6834'], WORDS['genome.6835'], 0, 0, 1], ['Mitochondria', WORDS['genome.6836'], 1, 1, 0], ['Ribosomes', WORDS['genome.138'], 1, 1, 1], [WORDS['genome.717'], WORDS['genome.6837'], 0, 1, 1], ['Chloroplasts', 'photosynthesis', 0, 1, 0], [WORDS['genome.6838'], WORDS['genome.6839'], 0, 1, 0]];
    body.append(h('p', {}, WORDS['genome.6840']), pick('cb-t', 'Cell', [['2', WORDS['genome.5503']], ['3', WORDS['genome.5504']], ['4', 'Bacterium']]));
    const o = out(), run = () => { const i = +val('cb-t'); o.replaceChildren(table(['Part', WORDS['genome.4558']], PARTS.filter(p => p[i]).map(p => [p[0], p[1]]))); };
    $('cb-t') || 0; body.append(o, h('h4', { text: WORDS['genome.6841'] }), list(['Movement', 'Respiration', 'Sensitivity', 'Growth', 'Reproduction', 'Excretion', 'Nutrition']),
      h('h4', { text: WORDS['genome.3593'] }), list([WORDS['genome.6842'], WORDS['genome.6843'], WORDS['genome.6844'], WORDS['genome.6845'], WORDS['genome.6846']], 'ol'));
    body.querySelector('#cb-t').onchange = run; run();
  });

  const KINDS = { 'Lion': 'Mammal', 'Frog': 'Amphibian', 'Crocodile': 'Reptile', 'Ostrich': 'Bird', 'Tilapia': 'Fish', 'Grasshopper': 'Insect', 'Spider': 'Arachnid', 'Crab': 'Crustacean', 'Millipede': 'Myriapod' };
  const KEY = [[WORDS['genome.6847'], 1, 2], [WORDS['genome.6848'], 'Mammal', 3], [WORDS['genome.6849'], 'Insect', 6], [WORDS['genome.6850'], 'Bird', 4], [WORDS['genome.6851'], 'Reptile', 5], [WORDS['genome.6852'], 'Fish', 'Amphibian'], [WORDS['genome.6853'], 'Arachnid', 7], [WORDS['genome.6854'], 'Crustacean', 'Myriapod']];
  lab('classify', WORDS['genome.6855'], WORDS['genome.6856'], body => {
    body.append(h('p', {}, WORDS['genome.6857']), pick('cl-a', 'Animal', Object.keys(KINDS).map(k => [k, k])));
    const o = out(); let at;
    const step = () => { const q = KEY[at]; const go = n => { if (typeof n === 'number') { at = n; step(); } else o.replaceChildren(h('p', { text: n === KINDS[val('cl-a')] ? 'Right: a ' + val('cl-a').toLowerCase() + WORDS['genome.6858'] + n + '.' : WORDS['genome.6859'] + n + WORDS['genome.6860'] + val('cl-a').toLowerCase() + '. Start again and look at each question.' }), button(WORDS['genome.6861'], start)); };
      o.replaceChildren(h('p', { text: q[0] }), h('div', { class: 'row' }, button('Yes', () => go(q[1])), button('No', () => go(q[2])))); };
    const start = () => { at = 0; step(); };
    body.append(o, h('h4', { text: WORDS['genome.6862'] }), h('ul', {}, [WORDS['genome.6863'], WORDS['genome.6864'], WORDS['genome.6865']].map(x => h('li', { text: x }))), h('h4', { text: WORDS['genome.6866'] }), list(['Animals', 'Plants', 'Fungi', 'Protoctists', WORDS['genome.6867']]), h('p', { text: WORDS['genome.6868'] }));
    body.querySelector('#cl-a').onchange = start; start();
  });

  lab('heart', WORDS['genome.739'], WORDS['genome.6869'], body => {
    body.append(h('p', {}, WORDS['genome.6870']),
      h('div', { class: 'row' }, field('he-r', WORDS['genome.6871'], 'number', 70, { min: 30, max: 220, step: 1 }), field('he-s', WORDS['genome.6872'], 'number', 70, { min: 30, max: 200, step: 5 })));
    const o = out(), cv = canvas('he-cv', 700, 220, WORDS['genome.6873']);
    const run = () => { const r = num('he-r'), s = num('he-s'); o.replaceChildren(h('p', { text: WORDS['genome.6874'] + f(r * s / 1000, 1) + WORDS['genome.6875'] }));
      const xs = Array.from({ length: 191 }, (_, i) => 30 + i); lineChart(cv, [{ name: 'litres per minute', color: C.red, xs, ys: xs.map(x => x * s / 1000), width: 2 }], { ymin: 0, xmax: 220, xlabel: WORDS['genome.6876'] }); };
    body.append(o, cv, h('h4', { text: WORDS['genome.6878'] }), list([WORDS['genome.6879'], WORDS['genome.6880'], WORDS['genome.6881'], WORDS['genome.6882']], 'ol'),
      h('h4', { text: WORDS['genome.6883'] }), table(['Part', WORDS['genome.6884']], [['Artery', WORDS['genome.6885']], ['Vein', WORDS['genome.6886']], ['Capillary', WORDS['genome.6887']], [WORDS['genome.6888'], WORDS['genome.6889']], [WORDS['genome.6890'], WORDS['genome.6891']], ['Platelets', WORDS['genome.6892']], ['Plasma', WORDS['genome.6893']]]),
      note(WORDS['genome.6894'])); run();
    KIT_TOUCH.follow(body, WORDS['genome.8719'], run);
  });

  lab('kidney', WORDS['genome.6895'], WORDS['genome.6896'], body => {
    body.append(h('p', {}, WORDS['genome.6897']),
      h('div', { class: 'row' }, field('ki-w', WORDS['genome.6898'], 'number', 2.5, { min: 0, max: 8, step: 0.1 }), field('ki-s', WORDS['genome.6899'], 'number', 0.5, { min: 0, max: 6, step: 0.1 })));
    const o = out(), run = () => { const w = num('ki-w'), s = num('ki-s'), u = w - s - 0.7, urine = Math.max(0.5, u);
      o.replaceChildren(h('p', { text: 'About ' + f(urine, 1) + WORDS['genome.6900'] + (u < 0.5 ? WORDS['genome.6901'] : urine > 2 ? WORDS['genome.6902'] : WORDS['genome.6903']) })); };
    body.append(o, note(WORDS['genome.6905']),
      h('h4', { text: WORDS['genome.6906'] }), table(['Substance', WORDS['genome.6907'], WORDS['genome.6908']], [['Glucose', 'yes', WORDS['genome.6909']], ['Water', 'yes', WORDS['genome.6910']], ['Salts', 'yes', WORDS['genome.6911']], ['Urea', 'yes', WORDS['genome.6912']], [WORDS['genome.6913'], WORDS['genome.6914'], WORDS['genome.6915']]]),
      h('p', { text: WORDS['genome.6916'] })); run();
    KIT_TOUCH.follow(body, WORDS['genome.8720'], run);
  });

  lab('control', WORDS['genome.6917'], WORDS['genome.6918'], body => {
    body.append(h('p', {}, WORDS['genome.6919']));
    const r = out(), times = []; let timer = 0, at = 0;
    const b = button(WORDS['genome.6920'], () => {
      if (at) { const t = Math.round(performance.now() - at); at = 0; times.push(t); b.textContent = WORDS['genome.6920']; r.textContent = t + WORDS['genome.6921'] + times.length + ': ' + Math.round(times.reduce((a, x) => a + x) / times.length) + ' ms.'; }
      else if (timer) { clearTimeout(timer); timer = 0; b.textContent = WORDS['genome.6920']; r.textContent = WORDS['genome.6922']; }
      else { b.textContent = 'Wait…'; r.textContent = ''; timer = setTimeout(() => { timer = 0; at = performance.now(); b.textContent = WORDS['genome.6923']; }, 1000 + Math.random() * 2500); }
    });
    body.append(b, r, h('h4', { text: WORDS['genome.5012'] }), list([WORDS['genome.6924'], WORDS['genome.6925'], WORDS['genome.5014'], WORDS['genome.6926'], WORDS['genome.5018'], WORDS['genome.6927']], 'ol'),
      h('h4', { text: WORDS['genome.6928'] }), field('co-g', WORDS['genome.6929'], 'number', 60, { min: 0, max: 200, step: 5 }));
    const o = out(), cv = canvas('co-cv', 700, 220, WORDS['genome.6930']);
    const run = () => { const g = num('co-g'), xs = Array.from({ length: 181 }, (_, i) => i), y = t => 5 + g / 25 * (t / 35) * Math.exp(1 - t / 35);
      lineChart(cv, [{ name: 'blood glucose (mmol per litre)', color: C.purple, xs, ys: xs.map(y), width: 2 }], { ymin: 0, ymax: 15, xmax: 180, xlabel: WORDS['genome.6931'] });
      o.textContent = WORDS['genome.6932'] + f(y(35), 1) + WORDS['genome.6933']; };
    body.append(button(WORDS['genome.6934'], run), o, cv, note(WORDS['genome.6935']),
      h('h4', { text: WORDS['genome.6936'] }), table(['', 'Nerves', 'Hormones'], [['Signal', WORDS['genome.6937'], WORDS['genome.6938']], ['Speed', WORDS['genome.6939'], 'slower'], ['Lasts', WORDS['genome.6940'], 'longer']]),
      h('h4', { text: WORDS['genome.6941'] }), list([WORDS['genome.6942'], WORDS['genome.6943']])); run();
  });

  lab('tropism', WORDS['genome.6944'], WORDS['genome.6945'], body => {
    body.append(h('p', {}, WORDS['genome.6946']),
      h('div', { class: 'row' }, pick('tp-s', WORDS['genome.6947'], [['r', WORDS['genome.6948']], ['l', WORDS['genome.6949']], ['t', 'above'], ['n', WORDS['genome.6950']]]), pick('tp-c', WORDS['genome.789'], [['on', WORDS['genome.6951']], ['cap', WORDS['genome.6952']], ['off', WORDS['genome.6953']]]), field('tp-h', 'Hours', 'number', 24, { min: 0, max: 72, step: 1 })));
    const o = out(), cv = h('div');
    const run = () => { const s = val('tp-s'), c = val('tp-c'), hr = num('tp-h'), dir = s === 'r' ? 1 : s === 'l' ? -1 : 0, a = c === 'on' ? dir * 60 * (1 - Math.exp(-hr / 18)) : 0;
      cv.replaceChildren(GLART('potted', { bud: true, tip: c === 'cap' ? 'foil' : c === 'off' ? 'cut' : '', pale: s === 'n', size: c === 'off' ? .6 : Math.min(1.2, .6 + hr * (s === 'n' ? .012 : .007)), lean: a / 60, sun: dir }));
      o.textContent = c === 'off' ? WORDS['genome.6954'] : c === 'cap' ? WORDS['genome.6955'] : s === 'n' ? WORDS['genome.6956'] : dir ? WORDS['genome.6957'] + f(Math.abs(a), 0) + WORDS['genome.6958'] : WORDS['genome.6959']; };
    body.append(button(WORDS['genome.6960'], run), o, cv, note(WORDS['genome.6961']), h('p', { text: WORDS['genome.6962'] }));
    for (const id of ['tp-s', 'tp-c']) body.querySelector('#' + id).onchange = run; run();
  });

  lab('reproduction', WORDS['genome.6963'], WORDS['genome.6964'], body => {
    body.append(h('p', {}, WORDS['genome.6965']), field('rp-d', WORDS['genome.6966'], 'number', 14, { min: 1, max: 28, step: 1 }));
    const o = out(), cv = canvas('rp-cv', 700, 220, WORDS['genome.6967']);
    const bump = (d, m, w) => Math.exp(-(((d - m) / w) ** 2));
    const run = () => { const d = num('rp-d') | 0;
      o.textContent = 'Day ' + d + ': ' + (d <= 5 ? WORDS['genome.6968'] : d < 13 ? WORDS['genome.6969'] : d <= 15 ? WORDS['genome.6970'] : WORDS['genome.6971']);
      const xs = Array.from({ length: 28 }, (_, i) => i + 1), line = (name, color, fn) => ({ name, color, xs, ys: xs.map(fn), width: 2 });
      lineChart(cv, [line('oestrogen', C.blue, x => 10 + 80 * bump(x, 12, 3) + 30 * bump(x, 21, 5)), line('LH', C.red, x => 8 + 90 * bump(x, 13.5, 1)), line('progesterone', C.orange, x => 5 + 75 * bump(x, 21, 4)), { name: 'your day', color: '#999', xs: [d, d], ys: [0, 100], dash: [4, 4] }], { ymin: 0, ymax: 100, xmax: 28, xlabel: 'day' }); };
    body.append(o, cv, note(WORDS['genome.6973']),
      h('h4', { text: WORDS['genome.6974'] }), list([WORDS['genome.6975'], WORDS['genome.6976'], WORDS['genome.6977'], WORDS['genome.6978']], 'ol'),
      h('h4', { text: WORDS['genome.5274'] }), table(['Method', WORDS['genome.6979']], [['Abstinence', 'yes'], ['Condom', WORDS['genome.6980']], [WORDS['genome.6981'], 'no'], [WORDS['genome.6982'], 'no'], ['Sterilisation', 'no']]),
      h('h4', { text: WORDS['genome.6983'] }), list([WORDS['genome.6984'], WORDS['genome.6985'], WORDS['genome.6986'], WORDS['genome.6987']])); run();
    KIT_TOUCH.follow(body, 'rp-d', run);
  });

  lab('foodweb', WORDS['genome.6988'], WORDS['genome.6989'], body => {
    body.append(h('p', {}, WORDS['genome.6990']),
      h('div', { class: 'row' }, field('fw-e', WORDS['genome.6991'], 'number', 20000, { min: 100, max: 100000, step: 100 }), field('fw-p', WORDS['genome.6992'], 'number', 10, { min: 1, max: 20, step: 1 })));
    const o = out(), cv = canvas('fw-cv', 700, 240, WORDS['genome.6993']);
    const run = () => { const e = num('fw-e'), p = num('fw-p') / 100, v = [0, 1, 2, 3].map(i => e * p ** i);
      bars(cv, ['grass', 'grasshopper', 'frog', 'snake'], [{ name: 'energy (kJ per m² a year)', color: C.green, values: v }]);
      o.textContent = WORDS['genome.6994'] + f(v[3], 2) + WORDS['genome.6995'] + f(e, 0) + WORDS['genome.6996']; };
    body.append(o, cv, h('h4', { text: WORDS['genome.6998'] }), list([WORDS['genome.6999'], WORDS['genome.7000'], WORDS['genome.7001'], WORDS['genome.7002']]),
      h('h4', { text: WORDS['genome.7003'] }), list([WORDS['genome.7004'], WORDS['genome.7005'], WORDS['genome.7006']]),
      h('h4', { text: WORDS['genome.7007'] }), list([WORDS['genome.7008'], WORDS['genome.7009'], WORDS['genome.7010']])); run();
    KIT_TOUCH.follow(body, WORDS['genome.8721'], run);
  });

  lab('pollution', WORDS['genome.7011'], WORDS['genome.7012'], body => {
    body.append(h('p', {}, WORDS['genome.7013']), field('po-f', WORDS['genome.7014'], 'number', 4, { min: 0, max: 10, step: 1 }));
    const o = out(), cv = canvas('po-cv', 700, 220, WORDS['genome.7015']), algae = x => 100 / (1 + Math.exp((5 - x) / 1.2)), oxy = x => 9 - 8 * algae(x) / 100;
    const run = () => { const v = num('po-f'), xs = Array.from({ length: 101 }, (_, i) => i / 10);
      lineChart(cv, [{ name: 'oxygen (mg per litre)', color: C.blue, xs, ys: xs.map(oxy), width: 2 }, { name: 'algae (0 to 10)', color: C.green, xs, ys: xs.map(x => algae(x) / 10), width: 2 }, { name: 'your pond', color: '#999', xs: [v, v], ys: [0, 10], dash: [4, 4] }], { ymin: 0, ymax: 10, xmax: 10, xlabel: 'fertiliser' });
      o.textContent = WORDS['genome.7016'] + f(oxy(v), 1) + WORDS['genome.7017'] + (oxy(v) < 4 ? WORDS['genome.7018'] : WORDS['genome.7019']); };
    body.append(o, cv, note(WORDS['genome.7021']), h('h4', { text: WORDS['genome.7022'] }), h('div', { class: 'row' }, field('po-n', WORDS['genome.7023'], 'number', 36, { min: 0, max: 10000, step: 1 }), field('po-q', WORDS['genome.7024'], 'number', 12, { min: 1, max: 100, step: 1 }), field('po-a', WORDS['genome.7025'], 'number', 500, { min: 1, max: 100000, step: 1 })));
    const s = out(), est = () => { s.textContent = 'Estimate: ' + f(num('po-n') / num('po-q') * num('po-a'), 0) + WORDS['genome.7026']; };
    body.append(s, h('h4', { text: WORDS['genome.7028'] }), h('ul', {}, [WORDS['genome.7029'], WORDS['genome.7030'], WORDS['genome.7031']].map(x => h('li', { text: x }))), h('h4', { text: WORDS['genome.7032'] }), list([WORDS['genome.7033'], WORDS['genome.7034'], WORDS['genome.7035'], WORDS['genome.7036']])); run(); est();
    KIT_TOUCH.follow(body, 'po-f', run);
    KIT_TOUCH.follow(body, WORDS['genome.8722'], est);
  });
})();
