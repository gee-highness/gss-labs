// Stage 1 (EGCSE 6884): magnification, movement in and out of cells, photosynthesis.
(function () {
  const { h, field, num, canvas, lineChart, note, out, button, $, C } = GLH;
  const L = window.GL_EXTRA_LABS = window.GL_EXTRA_LABS || [];
  const lab = (id, title, syl, build) => L.push({ id, title, syl, build });
  const f = (v, d) => (+v.toFixed(d)).toLocaleString('en');

  lab('magnify', WORDS['genome.6714'], WORDS['genome.6715'], body => {
    body.append(h('p', {}, WORDS['genome.6716']),
      h('div', { class: 'row' }, field('mg-i', WORDS['genome.5522'], 'number', 40, { min: 0.1, max: 1000, step: 0.1 }), field('mg-m', WORDS['genome.6717'], 'number', 400, { min: 1, max: 1000000, step: 1 })));
    const o = out(), run = () => { const i = num('mg-i'), m = num('mg-m'), a = i / m;
      o.replaceChildren(h('p', { text: WORDS['genome.6718'] + f(i, 1) + ' mm ÷ ' + f(m, 0) + ' = ' + f(a, 6) + ' mm = ' + f(a * 1000, 3) + ' µm.' })); };
    const q = out(); let ask;
    const next = () => { const um = [7, 10, 20, 50, 80, 100][Math.random() * 6 | 0], m = [100, 200, 400, 1000][Math.random() * 4 | 0]; ask = um * m / 1000; q.replaceChildren(h('p', { text: WORDS['genome.6719'] + um + WORDS['genome.6720'] + m + WORDS['genome.6721'] })); };
    body.append(button(WORDS['genome.6722'], run), o, h('h4', { text: WORDS['genome.6723'] }), q, h('div', { class: 'row' }, field('mg-a', WORDS['genome.6724'], 'number', '', { min: 0, max: 1000, step: 0.1 })));
    const r = out();
    body.append(button(WORDS['genome.6725'], () => { const t = $('mg-a').value; r.textContent = t === '' ? WORDS['genome.6726'] : Math.abs(+t - ask) < 0.051 ? WORDS['genome.6727'] : WORDS['genome.6728']; }), button(WORDS['genome.6729'], () => { next(); r.textContent = ''; $('mg-a').value = ''; }), r);
    run(); next();
  });

  // Teaching model: potato cells balance about 0.30 mol/dm³ sucrose; mass change flattens as cells become turgid or plasmolysed.
  const change = c => c < 0.3 ? 18 * (0.3 - c) / 0.3 : -25 * Math.min(1, (c - 0.3) / 0.55);
  lab('osmosis', WORDS['genome.6730'], WORDS['genome.6731'], body => {
    body.append(h('p', {}, WORDS['genome.6732']),
      h('div', { class: 'row' }, field('os-c', WORDS['genome.6733'], 'number', 0.1, { min: 0, max: 1, step: 0.05 }), field('os-m', WORDS['genome.6734'], 'number', 5, { min: 0.5, max: 50, step: 0.1 })));
    const o = out(), cv = canvas('os-cv', 700, 240, WORDS['genome.6735']);
    const run = () => { const c = num('os-c'), m = num('os-m'), p = change(c), now = Math.abs(p) < 1 ? WORDS['genome.6736'] : p > 0 ? WORDS['genome.6737'] : WORDS['genome.6738'];
      o.replaceChildren(h('p', { text: WORDS['genome.6739'] + f(m, 2) + ' g to ' + f(m * (1 + p / 100), 2) + ' g (' + (p > 0 ? '+' : '') + f(p, 1) + WORDS['genome.6740'] + now + '.' }));
      const xs = Array.from({ length: 101 }, (_, i) => i / 100);
      lineChart(cv, [{ name: 'change in mass (%)', color: C.blue, xs, ys: xs.map(change), width: 2 }, { name: 'no change', color: '#999', xs, ys: xs.map(() => 0), dash: [4, 4] }], { ymin: -30, ymax: 25, xmax: 1, xlabel: WORDS['genome.6741'] }); };
    body.append(o, cv, note(WORDS['genome.6743']),
      h('h4', { text: WORDS['genome.6744'] }), h('ul', {}, [WORDS['genome.6745'], WORDS['genome.6746'], WORDS['genome.6747']].map(t => h('li', { text: t }))),
      h('h4', { text: WORDS['genome.6748'] }), h('div', { class: 'row' }, field('os-s', WORDS['genome.6749'], 'number', 2, { min: 0.1, max: 100, step: 0.1 })));
    const s = out(), sa = () => { const a = num('os-s'); s.replaceChildren(h('p', { text: WORDS['genome.6750'] + f(6 * a * a, 2) + WORDS['genome.6751'] + f(a * a * a, 3) + WORDS['genome.6752'] + f(6 / a, 2) + WORDS['genome.6753'] })); };
    body.append(s); run(); sa();
    KIT_TOUCH.follow(body, WORDS['genome.8715'], run);
    KIT_TOUCH.follow(body, 'os-s', sa);
  });

  // Teaching model of limiting factors: the slower of light and carbon dioxide sets the rate, scaled by temperature (enzymes).
  const temp = t => t <= 0 || t >= 45 ? 0 : t <= 30 ? Math.pow(2, (t - 30) / 10) : (45 - t) / 15;
  const rate = (l, c, t) => 100 * temp(t) * Math.min(l / (l + 25) * 1.25, c / (c + 0.04) * 1.375);
  lab('photosynthesis', WORDS['genome.6755'], WORDS['genome.6756'], body => {
    body.append(h('p', {}, WORDS['genome.6757']),
      h('div', { class: 'row' }, field('ph-l', WORDS['genome.6758'], 'number', 30, { min: 0, max: 100, step: 5 }), field('ph-c', WORDS['genome.6759'], 'number', 0.04, { min: 0, max: 0.2, step: 0.01 }), field('ph-t', 'Temperature (°C)', 'number', 25, { min: 0, max: 50, step: 1 })));
    const o = out(), cv = canvas('ph-cv', 700, 240, WORDS['genome.6760']);
    const run = () => { const l = num('ph-l'), c = num('ph-c'), t = num('ph-t'), r = rate(l, c, t), up = [['light', rate(Math.min(100, l + 20), c, t)], [WORDS['genome.1802'], rate(l, c + 0.04, t)], ['temperature', rate(l, c, t + 5)]].sort((a, b) => b[1] - a[1])[0];
      o.replaceChildren(h('p', { text: 'Rate: ' + f(r, 0) + WORDS['genome.6761'] + (up[1] - r > 2 ? WORDS['genome.6762'] + up[0] + '.' : WORDS['genome.6763']) }));
      const xs = Array.from({ length: 101 }, (_, i) => i);
      lineChart(cv, [{ name: 'your carbon dioxide', color: C.green, xs, ys: xs.map(x => rate(x, c, t)), width: 2 }, { name: 'greenhouse, 0.1 % CO₂', color: C.orange, xs, ys: xs.map(x => rate(x, 0.1, t)), dash: [6, 4] }], { ymin: 0, ymax: 105, xmax: 100, xlabel: WORDS['genome.6764'] }); };
    body.append(o, cv, note(WORDS['genome.6766']), h('h4', { text: WORDS['genome.6767'] }), h('ul', {}, [WORDS['genome.6768'], WORDS['genome.6769']].map(x => h('li', { text: x })))); run();
    KIT_TOUCH.follow(body, WORDS['genome.8716'], run);
  });

  // Teaching model of a potometer: each condition multiplies the rate of water uptake.
  const water = (t, hum, wind, light) => 4 * Math.pow(1.6, (t - 20) / 10) * (100 - hum) / 50 * (1 + 0.6 * wind / (wind + 2)) / 1.3 * (0.2 + 0.8 * light / 100);
  lab('transpiration', WORDS['genome.6770'], WORDS['genome.6771'], body => {
    body.append(h('p', {}, WORDS['genome.6772']),
      h('div', { class: 'row' }, field('tr-t', 'Temperature (°C)', 'number', 25, { min: 5, max: 40, step: 1 }), field('tr-h', 'Humidity (%)', 'number', 50, { min: 0, max: 100, step: 5 }), field('tr-w', WORDS['genome.6773'], 'number', 1, { min: 0, max: 10, step: 0.5 }), field('tr-l', 'Light (%)', 'number', 80, { min: 0, max: 100, step: 5 })));
    const o = out(), cv = canvas('tr-cv', 700, 220, WORDS['genome.6774']);
    const run = () => { const t = num('tr-t'), hu = num('tr-h'), w = num('tr-w'), l = num('tr-l'), r = water(t, hu, w, l);
      o.replaceChildren(h('p', { text: WORDS['genome.6775'] + f(r, 1) + WORDS['genome.6776'] + f(r * 10, 0) + WORDS['genome.6777'] + (hu >= 95 ? WORDS['genome.6778'] : l < 20 ? WORDS['genome.6779'] : WORDS['genome.6780']) }));
      const xs = Array.from({ length: 101 }, (_, i) => i);
      lineChart(cv, [{ name: 'your conditions', color: C.blue, xs, ys: xs.map(x => water(t, x, w, l)), width: 2 }, { name: 'no wind', color: C.orange, xs, ys: xs.map(x => water(t, x, 0, l)), dash: [6, 4] }], { ymin: 0, xmax: 100, xlabel: 'humidity (%)' }); };
    body.append(o, cv, note(WORDS['genome.6782']),
      h('h4', { text: WORDS['genome.6783'] }), h('ul', {}, [WORDS['genome.6784'], WORDS['genome.6785']].map(x => h('li', { text: x }))), h('h4', { text: WORDS['genome.6786'] }), h('ul', {}, [WORDS['genome.6787'], WORDS['genome.6788']].map(x => h('li', { text: x })))); run();
    KIT_TOUCH.follow(body, WORDS['genome.8717'], run);
  });

  // Energy and nutrients per 100 g, rounded typical values
  const FOOD = { maize: [WORDS['genome.6789'], 70, 1.7, 0.4, 15], beans: [WORDS['genome.6790'], 127, 8.7, 0.5, 23], spinach: [WORDS['genome.6791'], 25, 3, 0.4, 4], chicken: [WORDS['genome.6792'], 190, 27, 8, 0], milk: [WORDS['genome.6793'], 62, 3.3, 3.3, 4.8], orange: ['Orange', 47, 0.9, 0.1, 12], oil: [WORDS['genome.6794'], 884, 0, 100, 0] };
  lab('diet', WORDS['genome.6795'], WORDS['genome.6796'], body => {
    body.append(h('p', {}, WORDS['genome.6797']),
      h('div', { class: 'row' }, ...Object.entries(FOOD).map(([k, v]) => field('di-' + k, v[0] + ' (grams)', 'number', { maize: 600, beans: 200, spinach: 100, chicken: 100, milk: 250, orange: 150, oil: 20 }[k], { min: 0, max: 3000, step: 10 }))));
    const o = out(), run = () => { const sum = [1, 2, 3, 4].map(i => Object.entries(FOOD).reduce((a, [k, v]) => a + v[i] * num('di-' + k) / 100, 0));
      o.replaceChildren(h('p', { text: 'Energy ' + f(sum[0] * 4.184, 0) + ' kJ (' + f(sum[0], 0) + WORDS['genome.6798'] + f(sum[1], 0) + ' g, fat ' + f(sum[2], 0) + ' g, carbohydrate ' + f(sum[3], 0) + ' g.' }), h('p', { text: num('di-orange') < 50 && num('di-spinach') < 50 ? WORDS['genome.6799'] : WORDS['genome.6800'] })); };
    body.append(button(WORDS['genome.6801'], run), o, note(WORDS['genome.6802']),
      h('h4', { text: WORDS['genome.6803'] }), h('ol', {}, [WORDS['genome.6804'], WORDS['genome.6805'], WORDS['genome.6806'], WORDS['genome.6807']].map(x => h('li', { text: x }))),
      h('h4', { text: WORDS['genome.6808'] }), h('ul', {}, [WORDS['genome.6809'], WORDS['genome.6810']].map(x => h('li', { text: x }))), h('h4', { text: WORDS['genome.2925'] }), h('ul', {}, [WORDS['genome.6811'], WORDS['genome.6812'], WORDS['genome.6813'], WORDS['genome.6814']].map(x => h('li', { text: x })))); run();
  });

  lab('respiration', WORDS['genome.6815'], WORDS['genome.6816'], body => {
    body.append(h('p', {}, WORDS['genome.6817']),
      h('div', { class: 'row' }, field('re-e', WORDS['genome.6818'], 'number', 7, { min: 0, max: 10, step: 1 }), field('re-m', WORDS['genome.6819'], 'number', 4, { min: 1, max: 10, step: 1 })));
    const o = out(), cv = canvas('re-cv', 700, 220, WORDS['genome.6820']);
    const run = () => { const e = num('re-e'), m = num('re-m') | 0, debt = Math.max(0, e - 5) * m, rest = 14, peak = rest + e * 3, back = 2 + debt / 5;
      const xs = Array.from({ length: 201 }, (_, i) => i / 10), y = t => t <= m ? rest + (peak - rest) * (1 - Math.exp(-t * 1.8)) : rest + (peak - rest) * (1 - Math.exp(-m * 1.8)) * Math.exp(-(t - m) * 3 / back);
      lineChart(cv, [{ name: 'breaths per minute', color: C.red, xs, ys: xs.map(y), width: 2 }], { ymin: 0, ymax: 50, xmax: 20, xlabel: 'minutes' });
      o.replaceChildren(h('p', { text: WORDS['genome.6821'] + rest + ' to ' + peak + WORDS['genome.6822'] + (debt ? WORDS['genome.6823'] : WORDS['genome.6824']) })); };
    body.append(o, cv, note(WORDS['genome.6826']),
      h('h4', { text: WORDS['genome.6827'] }), h('p', { text: WORDS['genome.6828'] })); run();
    KIT_TOUCH.follow(body, WORDS['genome.8718'], run);
  });
})();
