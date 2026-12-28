// People and places labs 2: migration, settlement, energy, food and agriculture, hazard risk. Data: worldbank.json (World Bank WDI, CC BY 4.0), climate.json.
(function () {
  const { h, field, num, canvas, lineChart, bars, table, note, out, button, C, $, fmt } = window.GEO;
  const wire = (body, f) => { body.querySelectorAll('input,select').forEach(i => { i.oninput = f; i.onchange = f; }); f(); };
  const ctryList = D => Object.entries(D.countries).map(([iso, c]) => ({ iso, ...c })).sort((a, b) => a.name.localeCompare(b.name));
  const pick = (D, def) => { const s = h('select', { 'aria-label': 'Country' }); ctryList(D).forEach(c => s.append(new Option(c.name, c.iso))); s.value = D.countries[def] ? def : 'ZAF'; return s; };
  const lv = (c, k) => c.latest && c.latest[k] ? c.latest[k] : null, yr = (a, u) => a ? a[0] + (u || '') + ' (' + a[1] + ')' : WORDS['geography.876'];

  geoLab('migration', WORDS['geography.877'], { eswatini: WORDS['geography.878'], caps: WORDS['geography.879'] }, body => {
    body.append(h('p', {}, WORDS['geography.880']));
    const o = out(), o2 = out(), cv = canvas('mg-cv', 640, 260, WORDS['geography.881']);
    body.append(h('div', { class: 'row' }, field('mg-a', WORDS['geography.882'], 'number', 800, { min: 1, step: 10 }), field('mg-b', WORDS['geography.883'], 'number', 200, { min: 1, step: 10 }), field('mg-d', WORDS['geography.884'], 'number', 100, { min: 1, step: 5 }), field('mg-d2', WORDS['geography.885'], 'number', 200, { min: 1, step: 5 })), o, h('h4', { text: WORDS['geography.886'] }), cv, o2);
    wire(body, () => { const a = num('mg-a'), b = num('mg-b'), d = num('mg-d'), d2 = num('mg-d2'), f = a * b / (d * d), f2 = a * b / (d2 * d2); o.replaceChildren(h('div', { text: WORDS['geography.887'] + d + ' km: ' + f.toFixed(2) + '. At ' + d2 + ' km: ' + f2.toFixed(2) + '. Moving from ' + d + WORDS['geography.888'] + d2 + WORDS['geography.889'] + (f2 / f).toFixed(2) + (d2 > d ? WORDS['geography.890'] : '.') }), note(WORDS['geography.891'])); });
    geoData('worldbank').then(D => { const L = ctryList(D).filter(c => lv(c, 'netmig') && c.data['2023'] && c.data['2023'].pop > 1e6).sort((a, b) => lv(b, 'netmig')[0] - lv(a, 'netmig')[0]), top = L.slice(0, 6), bot = L.slice(-6), sel = [...top, ...bot];
      bars(cv, sel.map(c => c.name.replace(/, .*/, '')), [{ name: 'net migration (thousands of people)', color: C.teal, values: sel.map(c => lv(c, 'netmig')[0] / 1000) }], { ymax: Math.max(...sel.map(c => Math.abs(lv(c, 'netmig')[0] / 1000))) * 1.1, ymin: -Math.max(...sel.map(c => Math.abs(lv(c, 'netmig')[0] / 1000))) * 1.1, label: WORDS['geography.892'], yfmt: v => Math.round(v) });
      const sw = D.countries.SWZ; o2.replaceChildren(h('div', { text: WORDS['geography.893'] + (lv(sw, 'netmig') ? Math.round(lv(sw, 'netmig')[0]) + WORDS['geography.894'] + lv(sw, 'netmig')[1] : WORDS['geography.895']) + '. Urban share of population ' + (sw.data['2023'].urban || '?') + WORDS['geography.896'] }), note(WORDS['geography.897'])); });
  });

  geoLab('settlement', WORDS['geography.898'], { eswatini: WORDS['geography.899'], caps: WORDS['geography.900'] }, body => {
    body.append(h('p', {}, WORDS['geography.901']));
    const o = out(), o2 = out(), cv = canvas('st-cv', 600, 240, WORDS['geography.902']), ta = field('st-t', WORDS['geography.903'], 'area', '600000\n280000\n190000\n140000\n95000\n72000\n50000', { rows: 7 });
    body.append(h('div', { class: 'row' }, field('st-r', WORDS['geography.904'], 'number', 8, { min: 0.5, step: 0.5 }), field('st-th', WORDS['geography.905'], 'number', 3000, { min: 10, step: 50 }), field('st-d', WORDS['geography.906'], 'number', 40, { min: 1, step: 1 })), o, ta, cv, o2);
    wire(body, () => { const r = num('st-r'), th = num('st-th'), dn = num('st-d'), area = Math.PI * r * r, cust = area * dn; o.replaceChildren(h('div', { text: WORDS['geography.907'] + area.toFixed(0) + WORDS['geography.908'] + Math.round(cust).toLocaleString() + '. ' + (cust >= th ? WORDS['geography.909'] : WORDS['geography.910'] + Math.round(th - cust).toLocaleString() + WORDS['geography.911']) }), note(WORDS['geography.912']));
      const P = $('st-t').value.split(/\s+/).map(Number).filter(x => x > 0), ex = P.map((_, i) => P[0] / (i + 1)); if (!P.length) return; lineChart(cv, [{ name: 'actual towns', color: C.red, xs: P.map((_, i) => i), ys: P, width: 2.5 }, { name: 'rank-size rule', color: '#555', xs: P.map((_, i) => i), ys: ex, dash: [4, 3] }], { xlabel: WORDS['geography.913'], xfmt: v => v + 1, ymin: 0, label: WORDS['geography.914'] });
      const r2 = 1 - P.reduce((a, p, i) => a + (p - ex[i]) ** 2, 0) / P.reduce((a, p) => a + (p - P.reduce((x, y) => x + y, 0) / P.length) ** 2, 0), prim = P[1] ? P[0] / P[1] : 0; o2.replaceChildren(h('div', { text: WORDS['geography.915'] + prim.toFixed(1) + '. ' + (prim > 2.5 ? WORDS['geography.916'] : WORDS['geography.917']) }), h('div', { text: WORDS['geography.918'] + r2.toFixed(2) }), note(WORDS['geography.919'])); });
    body.append(h('h4', { text: WORDS['geography.920'] }), table(['Model', 'Idea', WORDS['geography.921']], [[WORDS['geography.922'], WORDS['geography.923'], WORDS['geography.924']], [WORDS['geography.925'], WORDS['geography.926'], WORDS['geography.927']], [WORDS['geography.928'], WORDS['geography.929'], WORDS['geography.930']]]), note(WORDS['geography.931']));
  });

  geoLab('energy', WORDS['geography.932'], { eswatini: WORDS['geography.933'], caps: WORDS['geography.934'] }, body => {
    body.append(h('p', {}, WORDS['geography.935']));
    const o = out(), cv = canvas('en-cv', 640, 320, WORDS['geography.936']);
    const holder = h('div'); body.append(holder, cv, o);
    geoData('worldbank').then(D => { const sel = pick(D, 'SWZ'); holder.append(h('label', {}, 'Country ', sel)); const L = ctryList(D).filter(c => lv(c, 'energy') && c.data['2023'] && c.data['2023'].gdp);
      const draw = () => { const x = window.KIT.ctx(cv); x.clearRect(0, 0, cv.width, 320); const Lm = 50, T = 24, W = cv.width - 68, Hh = 252, gx = v => Lm + (Math.log10(v) - 2.5) / 2.5 * W, ey = v => T + Hh - Math.log10(v) / 4.5 * Hh * (4.5 / 4.5) + 0; const py = v => T + Hh - (Math.log10(Math.max(v, 10)) - 1.5) / 3.5 * Hh;
        x.strokeStyle = '#999'; x.strokeRect(Lm, T, W, Hh); x.fillStyle = '#444'; x.font = '12px sans-serif'; window.KIT.ticks(x, [500, 1000, 5000, 20000, 100000].map(v => ['$' + (v >= 1000 ? v / 1000 + 'k' : v), gx(v)]), 292); [500, 1000, 5000, 20000, 100000].forEach(v => { x.strokeStyle = '#eee'; x.beginPath(); x.moveTo(gx(v), T); x.lineTo(gx(v), T + Hh); x.stroke(); }); [100, 1000, 10000].forEach(v => { x.fillText(String(v), 6, py(v) + 4); x.beginPath(); x.moveTo(Lm, py(v)); x.lineTo(Lm + W, py(v)); x.stroke(); }); x.fillText(WORDS['geography.937'], Lm, 312); x.fillText(WORDS['geography.938'], 6, 14);
        L.forEach(c => { x.fillStyle = c.iso === sel.value ? '#d4493f' : '#0053d666'; x.beginPath(); x.arc(gx(c.data['2023'].gdp), py(lv(c, 'energy')[0]), c.iso === sel.value ? 7 : 3, 0, 7); x.fill(); });
        const c = D.countries[sel.value], e = lv(c, 'energy'), g = c.data['2023'] && c.data['2023'].gdp; const xs = L.map(k => Math.log10(k.data['2023'].gdp)), ys = L.map(k => Math.log10(lv(k, 'energy')[0])), mx = xs.reduce((a, b) => a + b, 0) / xs.length, my = ys.reduce((a, b) => a + b, 0) / ys.length, r = xs.reduce((a, v, i) => a + (v - mx) * (ys[i] - my), 0) / Math.sqrt(xs.reduce((a, v) => a + (v - mx) ** 2, 0) * ys.reduce((a, v) => a + (v - my) ** 2, 0));
        o.replaceChildren(h('div', { text: c.name + WORDS['geography.939'] + yr(e, ' kg') + WORDS['geography.940'] + (g ? '$' + Math.round(g).toLocaleString() : 'n/a') + WORDS['geography.941'] + yr(lv(c, 'elec'), '%') + WORDS['geography.942'] + yr(lv(c, 'renew'), '%') + '.' }), h('div', { text: 'Across ' + L.length + WORDS['geography.943'] + r.toFixed(2) + WORDS['geography.944'] }), note(WORDS['geography.945'])); };
      sel.onchange = draw; draw(); });
    body.append(table(['Type', 'Examples', 'Renewable?'], [[WORDS['geography.946'], WORDS['geography.947'], WORDS['geography.948']], ['Hydro', WORDS['geography.949'], WORDS['geography.950']], [WORDS['geography.951'], WORDS['geography.952'], WORDS['geography.953']], ['Biomass', WORDS['geography.954'], WORDS['geography.955']]]));
  });

  geoLab('food', WORDS['geography.956'], { eswatini: WORDS['geography.957'], caps: WORDS['geography.958'] }, body => {
    body.append(h('p', {}, WORDS['geography.959']));
    const o = out(), o2 = out(), cv = canvas('fd-cv', 640, 260, WORDS['geography.960']), sp = h('select', { 'aria-label': 'Place' }), sc = h('select', { 'aria-label': WORDS['geography.961'] });
    body.append(h('label', {}, 'Place ', sp), cv, o, h('label', {}, 'Country ', sc), o2);
    const MON = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    Promise.all([geoData('climate'), geoData('worldbank')]).then(([K, D]) => { K.places.forEach((p, i) => sp.append(new Option(p.name + ', ' + p.country, i))); ctryList(D).forEach(c => sc.append(new Option(c.name, c.iso))); sc.value = 'SWZ'; sp.value = K.places.findIndex(p => p.name === 'Manzini') >= 0 ? K.places.findIndex(p => p.name === 'Manzini') : 0;
      const go = () => { const p = K.places[+sp.value], grow = p.temp.map((t, i) => t >= 10 && p.rain[i] >= 2 * t), n = grow.filter(Boolean).length; bars(cv, MON, [{ name: 'rain (mm)', color: '#0053d6', values: p.rain }, { name: '2 × temperature (°C)', color: '#e08a00', values: p.temp.map(t => Math.max(0, 2 * t)) }], { ymax: Math.ceil(Math.max(...p.rain, ...p.temp.map(t => 2 * t)) / 50) * 50, label: WORDS['geography.962'] + p.name });
        o.replaceChildren(h('div', { text: p.name + WORDS['geography.963'] + n + (n ? ' (' + MON.map((m, i) => grow[i] ? m : '').join('') + ')' : '') + '. ' + (n >= 5 ? WORDS['geography.964'] : n >= 3 ? WORDS['geography.965'] : WORDS['geography.966']) }), note(window.GEO.placeSrc(p) + WORDS['geography.967']));
        const c = D.countries[sc.value]; o2.replaceChildren(h('div', { text: c.name + ': farmland ' + yr(lv(c, 'agland'), '%') + WORDS['geography.968'] + yr(lv(c, 'agrgdp'), '%') + WORDS['geography.969'] + yr(lv(c, 'agremp'), '%') + WORDS['geography.970'] + yr(lv(c, 'undernourished'), '%') + WORDS['geography.971'] }), note(WORDS['geography.972'])); };
      sp.onchange = go; sc.onchange = go; go(); });
  });

  geoLab('risk', WORDS['geography.973'], { eswatini: WORDS['geography.974'], caps: WORDS['geography.975'] }, body => {
    body.append(h('p', {}, WORDS['geography.976']));
    const o = out(), cv = canvas('rk-cv', 560, 220, WORDS['geography.977']), P = { drought: [4, 5, 4, 2], flood: [4, 3, 3, 3], cyclone: [5, 3, 3, 3], quake: [3, 2, 4, 2] };
    body.append(h('div', { class: 'row' }, field('rk-p', 'Scenario', 'select', 'drought', { options: [['drought', WORDS['geography.978']], ['flood', WORDS['geography.979']], ['cyclone', WORDS['geography.980']], ['quake', 'earthquake']] }), field('rk-h', WORDS['geography.981'], 'number', 4, { min: 1, max: 5 }), field('rk-e', WORDS['geography.982'], 'number', 5, { min: 1, max: 5 }), field('rk-v', WORDS['geography.983'], 'number', 4, { min: 1, max: 5 }), field('rk-c', WORDS['geography.984'], 'number', 2, { min: 1, max: 5 })), cv, o);
    const upd = () => { const h0 = num('rk-h'), e = num('rk-e'), v = num('rk-v'), c = num('rk-c'), r = h0 * e * v / c, c2 = Math.min(5, c + 2), v2 = Math.max(1, v - 1), r2 = h0 * e * v2 / c2, mx = 125;
      bars(cv, ['Now', WORDS['geography.985']], [{ name: 'risk index', color: C.red, values: [r, r2] }], { ymax: Math.max(r, 30) * 1.1, label: WORDS['geography.986'], yfmt: x => Math.round(x) });
      o.replaceChildren(h('div', { text: WORDS['geography.987'] + r.toFixed(0) + ' (' + (r < 10 ? 'low' : r < 40 ? 'moderate' : 'high') + WORDS['geography.988'] + r2.toFixed(0) + '. The hazard itself did not change; people’s risk did.' }), h('div', { text: WORDS['geography.989'] }), note(WORDS['geography.990'])); };
    wire(body, upd);
    $('rk-p').onchange = () => { const v = P[$('rk-p').value]; ['h', 'e', 'v', 'c'].forEach((k, i) => $('rk-' + k).value = v[i]); upd(); };
  });
})();
