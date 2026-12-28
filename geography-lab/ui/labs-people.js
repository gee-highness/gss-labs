// People and places labs. Data: worldbank.json (World Bank WDI, CC BY 4.0).
(function () {
  const { h, field, num, canvas, lineChart, bars, table, note, out, button, C, $ } = window.GEO;
  const trim = s => String(s || '').trim();
  const yearsOf = c => Object.keys(c.data).sort();
  const stage = d => (d.cdr >= 20 ? 1 : d.cbr >= 30 && d.cdr >= 10 ? 2 : d.cbr >= 30 ? 2 : d.cbr >= 20 ? 3 : d.cbr >= 11 ? 4 : 5); // rule of thumb
  const STAGE = { 1: WORDS['geography.839'], 2: WORDS['geography.840'], 3: WORDS['geography.841'], 4: WORDS['geography.842'], 5: WORDS['geography.843'] };
  geoLab('population', WORDS['geography.844'], { eswatini: WORDS['geography.845'], caps: WORDS['geography.846'] }, body => {
    body.append(h('p', {}, WORDS['geography.847']));
    const sel = h('select', { 'aria-label': 'Country' }), yr = h('select', { 'aria-label': 'Year' }), cv = canvas('pp-bars', 720, 200, WORDS['geography.848']), cv2 = canvas('pp-line', 720, 260, WORDS['geography.849']), o = out();
    body.append(h('label', {}, 'Country ', sel), h('label', {}, 'Year ', yr), cv, cv2, o);
    geoData('worldbank').then(D => {
      const list = Object.entries(D.countries).sort((a, b) => a[1].name.localeCompare(b[1].name)); list.forEach(([k, c]) => sel.append(new Option(c.name, k))); sel.value = 'SWZ';
      const fill = () => { const c = D.countries[sel.value], ys = yearsOf(c).filter(y => c.data[y].cbr != null || c.data[y].u15 != null); yr.replaceChildren(...ys.map(y => new Option(y, y))); yr.value = ys.includes('2023') ? '2023' : ys[ys.length - 1]; go(); };
      const go = () => { const c = D.countries[sel.value], d = c.data[yr.value] || {}, ys = yearsOf(c).filter(y => c.data[y].cbr != null && c.data[y].cdr != null);
        bars(cv, ['Under 15', '15 to 64', WORDS['geography.850']], [{ name: 'percent of people', color: C.teal, values: [d.u15 || 0, d.w || 0, d.o65 || 0] }], { ymax: 100, label: WORDS['geography.851'], yfmt: v => Math.round(v) + '%' });
        lineChart(cv2, [{ name: 'births per 1,000 people', color: C.green, xs: ys.map(Number).map(y => y - 1960), ys: ys.map(y => c.data[y].cbr) }, { name: 'deaths per 1,000 people', color: C.red, xs: ys.map(Number).map(y => y - 1960), ys: ys.map(y => c.data[y].cdr) }], { xlabel: 'year', xfmt: v => 1960 + v, ymin: 0, label: WORDS['geography.852'] + c.name });
        o.replaceChildren(h('div', { text: c.name + ' in ' + yr.value + ': population ' + (d.pop ? Math.round(d.pop).toLocaleString() : 'n/a') + ', ' + (d.tfr != null ? d.tfr.toFixed(1) : 'n/a') + WORDS['geography.853'] + (d.life != null ? d.life.toFixed(0) : 'n/a') + ' years, ' + (d.urban != null ? d.urban.toFixed(0) : 'n/a') + WORDS['geography.854'] }), d.cbr != null && d.cdr != null ? h('div', { text: WORDS['geography.855'] + STAGE[stage(d)] + '.' }) : '', note(WORDS['geography.856'] + D.fetched + '. A stage is a simple label. Countries do not all follow the same path.')); };
      sel.onchange = fill; yr.onchange = go; fill();
    }).catch(e => { o.textContent = String(e); });
  });

  geoLab('development', WORDS['geography.857'], { eswatini: WORDS['geography.858'], caps: WORDS['geography.859'] }, body => {
    body.append(h('p', {}, WORDS['geography.860']));
    const cv = canvas('dv-cv', 720, 400, WORDS['geography.861']), yr = h('select', { 'aria-label': 'Year' }), o = out();
    body.append(h('label', {}, 'Year ', yr), h('div', { class: 'mapwrap' }, cv), o);
    geoData('worldbank').then(D => {
      D.years.filter(y => y >= 1990).forEach(y => yr.append(new Option(y, y))); yr.value = 2020; const COL = {}; [WORDS['geography.862'], WORDS['geography.863'], WORDS['geography.864'], WORDS['geography.865'], WORDS['geography.866'], WORDS['geography.867'], WORDS['geography.868']].forEach((r, i) => COL[r] = [C.orange, C.blue, C.green, C.purple, C.teal, '#c2185b', C.red][i]);
      let pts = []; const L = 52, R = 14, T = 12, B = 34, gx = v => L + (Math.log10(v) - 2.4) / 2.9 * (cv.width - L - R), gy = v => T + (85 - v) / 45 * (cv.height - T - B);
      const draw = () => { pts = Object.entries(D.countries).map(([k, c]) => [k, c, c.data[yr.value] || {}]).filter(([, , d]) => d.gdp > 0 && d.life > 0 && d.pop > 0); const x = GEO.prep(cv); x.strokeStyle = '#8886'; x.strokeRect(L, T, cv.width - L - R, cv.height - T - B); x.fillStyle = '#444';
        window.KIT.ticks(x, [500, 1000, 5000, 10000, 50000, 100000].map(v => ['$' + (v >= 1000 ? v / 1000 + 'k' : v), gx(v)]), cv.height - 18); for (let v = 40; v <= 85; v += 10) x.fillText(String(v), 22, gy(v) + 4); x.fillText(WORDS['geography.869'], cv.width / 2 - 80, cv.height - 4); x.save(); x.translate(10, 220); x.rotate(-Math.PI / 2); x.fillText(WORDS['geography.870'], 0, 0); x.restore();
        pts.forEach(([, c, d]) => { x.fillStyle = (COL[trim(c.region)] || '#888') + 'aa'; x.beginPath(); x.arc(gx(d.gdp), gy(Math.min(85, Math.max(40, d.life))), 3 + Math.sqrt(d.pop / 1e6) * 0.5, 0, 7); x.fill(); });
        const xs = pts.map(([, , d]) => Math.log10(d.gdp)), ys = pts.map(([, , d]) => d.life), mx = xs.reduce((a, b) => a + b, 0) / xs.length, my = ys.reduce((a, b) => a + b, 0) / ys.length; let sxy = 0, sxx = 0, syy = 0; xs.forEach((v, i) => { sxy += (v - mx) * (ys[i] - my); sxx += (v - mx) ** 2; syy += (ys[i] - my) ** 2; }); const r = sxy / Math.sqrt(sxx * syy);
        o.replaceChildren(h('div', { text: pts.length + WORDS['geography.871'] + yr.value + '. Correlation between log income and life expectancy: r = ' + r.toFixed(2) + WORDS['geography.872'] }), h('div', { class: 'row' }, ...Object.entries(COL).map(([r2, c]) => h('span', {}, h('b', { style: 'color:' + c, text: '● ' }), r2))), h('p', { text: WORDS['geography.873'] }), note(WORDS['geography.856'] + D.fetched + '. Correlation does not show cause: health, schooling and income help each other.')); };
      cv.onclick = e => { const r = cv.getBoundingClientRect(), X = (e.clientX - r.left) * cv.width / r.width, Y = (e.clientY - r.top) * cv.height / r.height; let best = null, bd = 1e9; pts.forEach(p => { const d = Math.hypot(gx(p[2].gdp) - X, gy(Math.min(85, Math.max(40, p[2].life))) - Y); if (d < bd) { bd = d; best = p; } }); if (best && bd < 22) { const d = best[2]; o.append(h('p', { role: 'status', text: best[1].name + ': income $' + Math.round(d.gdp).toLocaleString() + WORDS['geography.874'] + d.life.toFixed(0) + WORDS['geography.875'] + Math.round(d.pop).toLocaleString() + ', ' + trim(best[1].income) + '.' })); } };
      yr.onchange = draw; draw();
    }).catch(e => { o.textContent = String(e); });
  });
})();
