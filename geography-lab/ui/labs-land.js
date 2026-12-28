// Landscape labs: earthquakes (USGS), rivers (SCS curve number and triangular unit hydrograph).
(function () {
  const { h, field, num, canvas, lineChart, table, note, out, button, C, $ } = window.GEO;
  geoLab('quakes', WORDS['geography.415'], { eswatini: WORDS['geography.416'], caps: WORDS['geography.417'] }, body => {
    body.append(h('p', {}, WORDS['geography.418']));
    const cv = canvas('eq-cv', 720, 360, WORDS['geography.419']), o = out(), y0 = field('eq-y0', WORDS['geography.420'], 'number', 2000, { min: 2000, max: 2025, step: 1 }), y1 = field('eq-y1', WORDS['geography.421'], 'number', 2025, { min: 2000, max: 2025, step: 1 }), mg = field('eq-m', WORDS['geography.422'], 'number', 6, { min: 6, max: 9, step: 0.1 });
    body.append(h('div', { class: 'row' }, y0, y1, mg), h('div', { class: 'mapwrap' }, cv), o); let W, Q;
    const draw = () => { const a = num('eq-y0'), b = num('eq-y1'), m = num('eq-m'), ev = Q.events.filter(e => e[4] >= a && e[4] <= b && e[3] >= m); geoWorld.draw(cv, W, x => { ev.forEach(e => { const [px, py] = geoWorld.px(cv, e[0], e[1]), d = e[2]; x.fillStyle = (d < 70 ? '#d4493f' : d < 300 ? '#e08a00' : '#0053d6') + 'b0'; x.beginPath(); x.arc(px, py, 1.5 + (e[3] - 5.5) * 1.8, 0, 7); x.fill(); }); });
      const shallow = ev.filter(e => e[2] < 70).length, big = ev.filter(e => e[3] >= 8).length; o.replaceChildren(h('div', { text: ev.length + WORDS['geography.423'] + shallow + WORDS['geography.424'] + big + WORDS['geography.425'] }), h('div', { style: 'overflow-x:auto' }, table([WORDS['geography.426'], WORDS['geography.427'], WORDS['geography.428']], [[WORDS['geography.429'], WORDS['geography.430'], WORDS['geography.431']], [WORDS['geography.432'], WORDS['geography.433'], WORDS['geography.434']], [WORDS['geography.435'], WORDS['geography.436'], WORDS['geography.437']]])), note('Earthquakes: ' + Q.source + '. Eswatini lies far from a plate edge, so it feels only small tremors.')); };
    Promise.all([geoData('world'), geoData('quakes')]).then(([w, q]) => { W = w; Q = q; draw(); for (const i of ['eq-y0', 'eq-y1', 'eq-m']) $(i).oninput = draw; }).catch(e => { o.textContent = String(e); });
  });

  // Rivers: SCS curve-number runoff and a triangular unit hydrograph (standard hydrology methods, simplified).
  const CN = { forest: 55, grass: 69, farm: 78, urban: 92 };
  function flood(p) { // p: rain mm, area km2, urban%, forest%, farm%, slope 0..1, wet 0|1 -> time series of discharge m3/s
    const u = p.urban / 100, f = p.forest / 100, fm = p.farm / 100, g = Math.max(0, 1 - u - f - fm); let cn = u * CN.urban + f * CN.forest + fm * CN.farm + g * CN.grass; if (p.wet) cn = Math.min(98, cn + (100 - cn) * 0.3);
    const S = 25400 / cn - 254, Q = p.rain > 0.2 * S ? Math.pow(p.rain - 0.2 * S, 2) / (p.rain + 0.8 * S) : 0; // runoff depth, mm
    const tp = Math.max(1, 8 - 4 * u - 3 * p.slope + 2 * f), qp = 0.208 * p.area * Q / tp, ts = [], qs = []; // peak m3/s
    for (let t = 0; t <= 36; t += 0.5) { let q = 0; if (t <= tp) q = qp * t / tp; else if (t <= 2.67 * tp) q = qp * (2.67 * tp - t) / (1.67 * tp); ts.push(t); qs.push(Math.max(0, q)); }
    return { cn, Q, tp, qp, ts, qs };
  }
  geoLab('rivers', WORDS['geography.438'], { eswatini: WORDS['geography.439'], caps: WORDS['geography.440'] }, body => {
    body.append(h('p', {}, WORDS['geography.441']));
    const row = (id, l, v, o) => field(id, l, 'number', v, o), cv = canvas('rv-cv', 720, 280, WORDS['geography.442']), o = out();
    body.append(h('div', { class: 'row' }, row('rv-rain', WORDS['geography.443'], 80, { min: 10, max: 300 }), row('rv-area', WORDS['geography.444'], 120, { min: 1, max: 2000 }), row('rv-urb', WORDS['geography.445'], 40, { min: 0, max: 100 }), row('rv-for', 'Forest (%)', 10, { min: 0, max: 100 }), row('rv-farm', 'Farmland (%)', 20, { min: 0, max: 100 }), row('rv-slope', WORDS['geography.446'], 0.5, { min: 0, max: 1, step: 0.1 }), field('rv-wet', WORDS['geography.447'], 'check', false), row('rv-bank', WORDS['geography.448'], 60, { min: 1, max: 2000 })), cv, o);
    const run = () => { const rd = id => num(id), p = { rain: rd('rv-rain'), area: rd('rv-area'), urban: rd('rv-urb'), forest: rd('rv-for'), farm: rd('rv-farm'), slope: rd('rv-slope'), wet: $('rv-wet').checked ? 1 : 0 }, base = flood(Object.assign({}, p, { urban: 0, forest: 60, farm: 10, wet: 0 })), now = flood(p), bank = rd('rv-bank');
      lineChart(cv, [{ name: 'natural catchment (60% forest, no town)', color: GEO.C.green, xs: base.ts, ys: base.qs, dash: [5, 4] }, { name: 'your catchment', color: GEO.C.red, xs: now.ts, ys: now.qs, width: 3 }, { name: 'bankfull flow', color: '#666', xs: [0, 36], ys: [bank, bank], dash: [2, 3] }], { xlabel: WORDS['geography.449'], ymin: 0 });
      const over = now.ts.filter((t, i) => now.qs[i] > bank).length * 0.5; o.replaceChildren(h('div', { text: WORDS['geography.450'] + now.qp.toFixed(0) + WORDS['geography.451'] + base.qp.toFixed(0) + WORDS['geography.452'] + now.tp.toFixed(1) + WORDS['geography.453'] + base.tp.toFixed(1) + WORDS['geography.454'] + now.Q.toFixed(0) + WORDS['geography.455'] + p.rain + WORDS['geography.456'] + now.cn.toFixed(0) + ').' }), h('div', { text: over > 0 ? WORDS['geography.457'] + over.toFixed(1) + WORDS['geography.458'] : WORDS['geography.459'] }), note(WORDS['geography.460'])); };
    body.querySelectorAll('input').forEach(i => i.oninput = run); run();
  });
})();
