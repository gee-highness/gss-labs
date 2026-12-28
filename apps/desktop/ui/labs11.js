// Closes the last life sciences gaps: history of life, gas exchange in animals, and Grade 5 and 6 activities in simple words.
(function () {
  const { h, field, num, val, canvas, prep, lineChart, table, note, out, button, C } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');
  const list = (items, tag) => h(tag || 'ul', {}, items.map(t => h('li', { text: t })));
  const head = t => h('h4', { text: t }), p = t => h('p', { text: t });
  const pick = (body, id, label, keys, show) => { const s = field(id, label, 'select', keys[0], { options: keys.map(k => [k, k]) }), o = out(); body.append(s, o); const el = s.querySelector('select'), run = () => o.replaceChildren(...[].concat(show(el.value))); el.onchange = run; run(); };

  lab('lifehistory', WORDS['genome.4462'], WORDS['genome.4463'], body => {
    body.append(p(WORDS['genome.4464']));
    const E = { 'First life (bacteria)': [3500, WORDS['genome.4465']], 'Oxygen builds up in the air': [2400, WORDS['genome.4466']], 'First cells with a nucleus': [1800, WORDS['genome.4467']], 'First animals': [600, WORDS['genome.4468']], 'Cambrian explosion': [539, WORDS['genome.4469']], 'Plants on land': [470, WORDS['genome.4470']], 'Four-legged animals': [375, WORDS['genome.4471']], 'Dinosaurs': [230, WORDS['genome.4472']], 'Mammals': [200, WORDS['genome.4473']], 'Dinosaur extinction': [66, WORDS['genome.4474']], 'Our species': [0.3, WORDS['genome.4475']] };
    const cv = canvas('lh-cv', 700, 90, WORDS['genome.4476']);
    body.append(cv);
    pick(body, 'lh-e', 'Event', Object.keys(E), k => { const [ma, why] = E[k], x = prep(cv), W = cv.width - 40, at = 20 + (1 - ma / 4600) * W; x.fillStyle = '#999'; x.fillRect(20, 42, W, 6); x.fillStyle = C.red; x.beginPath(); x.arc(at, 45, 9, 0, 7); x.fill(); x.fillStyle = '#222'; x.textAlign = 'left'; x.fillText(WORDS['genome.4477'], 20, 72); x.textAlign = 'right'; x.fillText('today', 20 + W, 72); x.textAlign = 'left';
      return p('About ' + (ma < 1 ? f(ma * 1000000, 0) + ' years' : f(ma, 0) + WORDS['genome.4478']) + ' ago. ' + why); });
    body.append(head(WORDS['genome.4479']), list([WORDS['genome.4480'], WORDS['genome.4481'], WORDS['genome.4482'], WORDS['genome.4483'], WORDS['genome.4484']]),
      head(WORDS['genome.4485']), field('lh-c', WORDS['genome.4486'], 'number', 25, { min: 0.2, max: 100, step: 0.1 }));
    const o = out(), run = () => { const c = num('lh-c'); o.textContent = WORDS['genome.4487'] + f(5730 * Math.log(100 / c) / Math.LN2, 0) + WORDS['genome.4488']; };
    body.append(button(WORDS['genome.4489'], run), o, head('Evidence'), list([WORDS['genome.4490'], WORDS['genome.4491'], WORDS['genome.4492']])); run();
  });

  lab('gasexchange', WORDS['genome.498'], WORDS['genome.4493'], body => {
    body.append(p(WORDS['genome.4494']));
    const G = { 'Earthworm': [WORDS['genome.4495'], WORDS['genome.4496']], 'Insect': [WORDS['genome.4497'], WORDS['genome.4498']], 'Fish': ['gills', WORDS['genome.4499']], 'Frog': [WORDS['genome.4500'], WORDS['genome.4501']], 'Bird': [WORDS['genome.4502'], WORDS['genome.4503']], 'Human': [WORDS['genome.4504'], WORDS['genome.4505']] };
    pick(body, 'ge-a', 'Animal', Object.keys(G), k => table(['Surface', WORDS['genome.4506']], [G[k]]));
    body.append(head(WORDS['genome.4507']), p(WORDS['genome.4508']), field('ge-f', WORDS['genome.4509'], 'select', 'counter', { options: [['counter', WORDS['genome.4510']], ['same', WORDS['genome.4511']]] }));
    const o = out(), cv = canvas('ge-cv', 700, 220, WORDS['genome.4512']), s = body.querySelector('#ge-f');
    const run = () => { const c = val('ge-f') === 'counter', xs = Array.from({ length: 101 }, (_, i) => i), water = xs.map(x => c ? 100 - 0.8 * x : 50 + 50 * Math.exp(-x / 20)), blood = xs.map(x => c ? 80 - 0.8 * x : 50 - 50 * Math.exp(-x / 20));
      lineChart(cv, [{ name: 'water', color: C.blue, xs, ys: water, width: 2 }, { name: 'blood', color: C.red, xs, ys: blood, width: 2 }], { ymin: 0, ymax: 100, xmax: 100, xlabel: WORDS['genome.4513'] });
      o.textContent = c ? WORDS['genome.4514'] : WORDS['genome.4515']; };
    s.onchange = run; body.append(o, cv, note(WORDS['genome.4516'])); run();
  });

  // ---------- Grades 5 and 6 ----------
  function quiz(body, items) {
    const o = out(); let i = 0, right = 0;
    const show = () => { if (i === items.length) { o.replaceChildren(p(WORDS['genome.4517'] + right + ' of ' + items.length + '.'), button(WORDS['genome.4381'], () => { i = right = 0; show(); })); return; }
      const [q, opts, why] = items[i];
      GL_ANSWER(o, (i + 1) + ' of ' + items.length + ': ' + q, opts.map(x => [x, Math.random()]).sort((a, b) => a[1] - b[1]).map(x => x[0]), opts[0], why, good => { if (good) right++; i++; show(); }); };
    body.append(o); show();
  }

  lab('bones', WORDS['genome.509'], WORDS['genome.4431'], body => {
    body.append(p(WORDS['genome.4518']));
    quiz(body, [[WORDS['genome.2815'], ['Skull', 'Ribs', 'Hips'], WORDS['genome.4519']], [WORDS['genome.4520'], ['Ribs', 'Skull', 'Fingers'], WORDS['genome.4521']], [WORDS['genome.4522'], ['Spine', 'Kneecap', 'Jaw'], WORDS['genome.4523']], [WORDS['genome.4524'], ['joint', 'muscle', 'nerve'], WORDS['genome.4525']], [WORDS['genome.4526'], ['Muscles', 'Skin', 'Hair'], WORDS['genome.4527']]]);
    body.append(head(WORDS['genome.4528']), list([WORDS['genome.4529'], WORDS['genome.4530'], WORDS['genome.4531']]));
  });

  lab('foodchain', WORDS['genome.4532'], WORDS['genome.4431'], body => {
    body.append(p(WORDS['genome.4533']));
    quiz(body, [[WORDS['genome.4534'], ['grasshopper', 'eagle', 'snake'], WORDS['genome.4535']], [WORDS['genome.4536'], ['frog', 'grass', 'Sun'], WORDS['genome.4537']], [WORDS['genome.4538'], ['snake', 'grass', 'grasshopper'], WORDS['genome.4539']], [WORDS['genome.4540'], ['eagle', 'frog', 'grass'], WORDS['genome.4541']], [WORDS['genome.4542'], ['grass', 'eagle', 'frog'], WORDS['genome.4543']]]);
    body.append(head(WORDS['genome.4544']), p(WORDS['genome.4545']));
  });

  lab('plantfood', WORDS['genome.527'], WORDS['genome.4442'], body => {
    body.append(p(WORDS['genome.4546']), h('div', { class: 'row' }, ...[['pf-l', 'Sunlight'], ['pf-w', 'Water'], ['pf-c', WORDS['genome.884']]].map(([i, t]) => field(i, t, 'check', true))));
    const o = out(), run = () => { const no = [['pf-l', 'sunlight'], ['pf-w', 'water'], ['pf-c', WORDS['genome.1802']]].filter(x => !val(x[0])).map(x => x[1]); o.textContent = no.length ? WORDS['genome.4547'] + no.join(' and ') + '.' : WORDS['genome.4548']; };
    body.append(button(WORDS['genome.4549'], run), o, head(WORDS['genome.4550']), list([WORDS['genome.4551'], WORDS['genome.4552'], WORDS['genome.4553'], WORDS['genome.4554']])); run();
  });

  lab('healthyfood', WORDS['genome.4555'], WORDS['genome.4442'], body => {
    body.append(p(WORDS['genome.4556']), table([WORDS['genome.4557'], WORDS['genome.4558'], 'Examples'], [['Carbohydrates', 'energy', WORDS['genome.4559']], ['Proteins', WORDS['genome.4560'], WORDS['genome.4561']], ['Fats', WORDS['genome.4562'], WORDS['genome.4563']], [WORDS['genome.4564'], 'health', WORDS['genome.4565']], ['Water', WORDS['genome.4566'], WORDS['genome.451']]]));
    quiz(body, [[WORDS['genome.4567'], [WORDS['genome.4568'], 'spinach', 'water'], WORDS['genome.4569']], [WORDS['genome.4570'], ['beans', 'sweets', WORDS['genome.4571']], WORDS['genome.4572']], [WORDS['genome.4573'], ['orange', 'bread', 'butter'], WORDS['genome.4574']], [WORDS['genome.4575'], ['sweets', 'vegetables', 'water'], WORDS['genome.4576']]]);
  });

  lab('ecosystem', WORDS['genome.4577'], WORDS['genome.4442'], body => {
    body.append(p(WORDS['genome.4578']));
    const W = { 'Nothing changes': WORDS['genome.4579'], 'Frogs disappear': WORDS['genome.4580'], 'The plants die': WORDS['genome.4581'], 'The pond dries up': WORDS['genome.4582'], 'Rubbish and poison get in': WORDS['genome.4583'] };
    pick(body, 'ec-c', WORDS['genome.4584'], Object.keys(W), k => p(W[k]));
    body.append(head(WORDS['genome.4585']), table(['Living', 'Non-living'], [[WORDS['genome.4586'], WORDS['genome.4587']]]));
  });
})();
