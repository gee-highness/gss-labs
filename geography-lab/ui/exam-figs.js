// Exam questions that read a figure. Each keeps the numbers that draw it (data), and test_answers.mjs works the answer out again from them.
// Climate and age figures are the bundled datasets; maps, hydrographs and landforms are made-up teaching figures.
(function () {
  const D = window.GEO_FIG_DATA, E = window.GEO_UNIT_EXAMS, S = (t, a, ...k) => window.GEO.svg(t, a, ...k), INK = '#13212d', MON = 'January February March April May June July August September October November December'.split(' ');
  const art = (label, w, h, ...k) => () => S('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': label, style: 'max-width:460px;width:100%;background:#fff;display:block;margin:8px 0' }, ...k.flat());
  const t = (x, y, s, a) => S('text', Object.assign({ x, y, fill: INK, 'font-size': 12 }, a || {}), s);
  const l = (x1, y1, x2, y2, a) => S('line', Object.assign({ x1, y1, x2, y2, stroke: INK, 'stroke-width': 1.5 }, a || {}));
  const rect = (x, y, w, h, f) => S('rect', { x, y, width: w, height: h, fill: f, stroke: INK });
  const add = (id, topics, title, q, ms, data, fig) => E.push({ id, marks: 3, topics, title, q, ms, data, fig, lab: 'figures' });
  const k = (p, n) => n.split('|').map(x => p + ' ' + x), sum = a => a.reduce((x, y) => x + y, 0), top = a => a.indexOf(Math.max(...a)), low = a => a.indexOf(Math.min(...a)), tied = (a, i) => MON.filter((m, n) => a[n] === a[i]).join(' or ');

  // climate graphs
  const climT = [['EG Weather and climate (no weather station or clouds)'], ['C5 Weather, climate and vegetation'], ['C8 Climate regions'], ["C11 Africa's weather and climate"]];
  D.climate.forEach((p, i) => {
    const peak = Math.ceil(Math.max(...p.rain) / 50) * 50 || 50, ry = v => 170 - v / peak * 150, ty = v => 170 - (v + 10) / 50 * 150;
    const fig = art(`Climate graph of ${p.name}. Rain in mm, January to December: ${p.rain.join(', ')}. Temperature in °C: ${p.temp.join(', ')}.`, 340, 190,
      [0, 0.5, 1].map(f => [l(34, ry(peak * f), 310, ry(peak * f), { stroke: '#ccd' }), t(2, ry(peak * f) + 4, String(Math.round(peak * f)))]), [-10, 15, 40].map(v => t(315, ty(v) + 4, v + '°')),
      p.rain.map((v, m) => rect(38 + m * 22.5, ry(v), 16, 170 - ry(v), '#7fa8e8')), S('polyline', { points: p.temp.map((v, m) => `${46 + m * 22.5},${ty(v)}`).join(' '), fill: 'none', stroke: '#c0392b', 'stroke-width': 2.5 }),
      MON.map((m, n) => t(42 + n * 22.5, 184, m[0])), t(2, 12, 'mm'), t(318, 12, '°C'));
    const kind = i % 3, range = (Math.max(...p.temp) - Math.min(...p.temp)).toFixed(1), w = top(p.rain), d = low(p.rain);
    add('fg-cl' + i, climT[i % 4], 'Climate graph: ' + p.name,
      `Study the climate graph of ${p.name}. ` + ['Which month is wettest, and which is driest? Give the wettest month\u2019s rain.', 'Find the annual temperature range and say when the hottest month is.', 'Find the total rain of the three wettest months, then describe the rain season.'][kind],
      kind === 0 ? [`Wettest: ${tied(p.rain, w)} (1)`, `Driest: ${tied(p.rain, d)} (1)`, `About ${p.rain[w]} mm (1)`] : kind === 1 ? [`Range about ${range} °C (1)`, `Hottest month: ${MON[top(p.temp)]} (1)`, 'Range is hottest month minus coolest (1)'] : [`About ${sum([...p.rain].sort((a, b) => b - a).slice(0, 3))} mm (1)`, `Wettest month ${MON[w]} (1)`, 'A clear statement of when the rain falls (1)'],
      { type: 'climate', kind, rain: p.rain, temp: p.temp, place: p.name }, fig);
  });
  // age structure
  const ageT = [['IG 6 Changing populations'], ['EG Population'], ['C10 Population distribution and structure'], ['C7 Population growth']];
  D.age.forEach((c, i) => {
    const bars = [['0 to 14', c.u15], ['15 to 64', c.w], ['65 and over', c.o65]], dep = Math.round((c.u15 + c.o65) / c.w * 100);
    add('fg-ag' + i, ageT[i % 4], 'Age structure: ' + c.name, `Figure: age groups in ${c.name}, 2023. Work out the dependency ratio and say which dependent group is larger.`,
      [`(${c.u15} + ${c.o65}) ÷ ${c.w} × 100 (1)`, `About ${dep} dependants for every 100 of working age (1)`, `${c.u15 > c.o65 ? 'The young' : 'The old'} group is larger (1)`], { type: 'age', u15: c.u15, w: c.w, o65: c.o65, place: c.name },
      art(`Bar chart of age groups in ${c.name}: ${bars.map(b => b[0] + ' ' + b[1] + ' per cent').join(', ')}.`, 340, 100, bars.map(([n, v], j) => [t(2, 26 + j * 30, n), rect(92, 12 + j * 30, v * 3, 20, '#9ccc9c'), t(96 + v * 3, 26 + j * 30, v + '%')]), []));
  });
  // storm hydrographs (made-up)
  const hydT = [['IG 1 Changing river environments'], ['EG River processes and landforms'], ['C10 Floods'], ['C12 Drainage systems'], ['C12 Catchment and river management']];
  for (let i = 0; i < 16; i++) {
    const rainAt = 2 + i % 3, lag = 3 + (i * 5) % 7, peak = 40 + 10 * ((i * 3) % 9), base = 10, peakAt = rainAt + lag, q = h => Math.round(h < rainAt + 1 ? base : h <= peakAt ? base + (peak - base) * (h - rainAt - 1) / (peakAt - rainAt - 1) : Math.max(base, peak - (peak - base) * (h - peakAt) / (lag + 3)));
    const hrs = [...Array(24).keys()], x = h => 36 + h * 12, y = v => 170 - v / 130 * 150;
    add('fg-hy' + i, hydT[i % 5], 'Storm hydrograph ' + (i + 1), `Study storm hydrograph ${i + 1}. Find the peak discharge and the lag time from the rain to the peak.`,
      [`Peak ${peak} cubic metres a second (1)`, `Peak rain at hour ${rainAt}, peak flow at hour ${peakAt} (1)`, `Lag time ${lag} hours (1)`], { type: 'hydro', rainAt, flow: hrs.map(q) },
      art(`Storm hydrograph. Heaviest rain at hour ${rainAt}. River flow each hour from hour 0: ${hrs.map(q).join(', ')} cubic metres a second.`, 340, 195,
        l(36, 170, 320, 170), l(36, 20, 36, 170), [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130].map(v => [v % 20 ? '' : t(8, y(v) + 4, String(v)), l(36, y(v), 320, y(v), { stroke: '#dde' })]), hrs.map(h => l(x(h), 170, x(h), h % 2 ? 173 : 176)), rect(x(rainAt) - 4, 20, 8, 30, '#4a78c2'), t(x(rainAt) + 7, 32, 'rain'),
        S('polyline', { points: hrs.map(h => `${x(h)},${y(q(h))}`).join(' '), fill: 'none', stroke: '#1d5fa8', 'stroke-width': 2.5 }), hrs.filter(h => h % 2 === 0).map(h => t(x(h), 186, String(h), { 'text-anchor': 'middle', 'font-size': 10 })), t(150, 195, 'hours'), t(2, 12, 'm³/s')));
  }
  // contour maps (made-up hills)
  const conT = [['EG Relief'], ['C9 Topographic and orthophoto maps'], ['C11 Map skills'], ['C12 Map skills and GIS'], ['C7 Local maps']];
  for (let i = 0; i < 16; i++) {
    const step = [10, 20, 50, 100][i % 4], low0 = step * (3 + i % 5), n = 3 + i % 3, ring = 1 + i % n, steep = ['east', 'west', 'north', 'south'][(i + Math.floor(i / 4)) % 4];
    const [dx, dy] = { east: [1, 0], west: [-1, 0], north: [0, -1], south: [0, 1] }[steep], ell = j => ({ cx: 150 + dx * j * 14, cy: 100 + dy * j * 9, rx: 130 - j * 24, ry: 85 - j * 16 });
    add('fg-ct' + i, conT[i % 5], 'Contour map ' + (i + 1), `Contour map ${i + 1} shows a hill. Give the contour interval, the height at point A, and the steeper side.`,
      [`Interval ${step} m (1)`, `A is at ${low0 + ring * step} m (1)`, `The ${steep} side is steeper, as its lines are closer (1)`], { type: 'contour', heights: [...Array(n + 1).keys()].map(j => low0 + j * step), at: ring, centres: [...Array(n + 1).keys()].map(j => [ell(j).cx, ell(j).cy]) },
      art(`Contour map with north at the top. Rings from the outside in are labelled ${low0} m and ${low0 + step} m; the others have no number. There are ${n + 1} rings. Point A is on ring ${ring + 1} from the outside. Gaps between rings: north ${16 + dy * 9}, south ${16 - dy * 9}, east ${24 - dx * 14}, west ${24 + dx * 14} units.`, 300, 200,
        [...Array(n + 1).keys()].map(j => S('ellipse', Object.assign(ell(j), { fill: 'none', stroke: '#8a5a2b', 'stroke-width': 1.5 }))),
        [0, 1].map(j => t(ell(j).cx - dx * ell(j).rx - 8, ell(j).cy - dy * ell(j).ry + 4, String(low0 + j * step), { stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' })),
        S('circle', { cx: ell(ring).cx + (dy ? ell(ring).rx : 0), cy: ell(ring).cy + (dx ? -ell(ring).ry : 0), r: 3.5, fill: INK }), t(ell(ring).cx + (dy ? ell(ring).rx + 6 : -4), ell(ring).cy + (dx ? -ell(ring).ry - 6 : 4), 'A', { 'font-weight': 700 }), t(280, 16, 'N ↑', { 'text-anchor': 'end' })));
  }
  // weather maps (made-up, southern hemisphere)
  const synT = [['C10 Synoptic weather maps'], ['C12 Mid-latitude cyclones'], ['C12 Tropical cyclones'], ['C12 Subtropical anticyclones']];
  for (let i = 0; i < 10; i++) {
    const high = i % 4 === 3 || (i % 4 === 0 && i % 8 === 0), step = 4, mid = high ? 1028 - (i % 3) * 4 : 992 + (i % 3) * 4, ps = [mid, mid + (high ? -step : step), mid + (high ? -2 * step : 2 * step)];
    add('fg-sy' + i, synT[i % 4], 'Weather map ' + (i + 1), `Weather map ${i + 1} is in the southern hemisphere. Name the pressure system at X, give the pressure interval, and say which way the wind turns round it.`,
      [`A ${high ? 'high' : 'low'} pressure system (1)`, `Interval ${step} hPa (1)`, `Winds turn ${high ? 'anticlockwise' : 'clockwise'} (1)`], { type: 'synoptic', ps },
      art(`Weather map with three closed isobars around point X: ${ps[0]} hPa nearest X, then ${ps[1]} hPa, then ${ps[2]} hPa.`, 300, 200, ps.map((v, j) => [S('ellipse', { cx: 150, cy: 100, rx: 35 + j * 45, ry: 24 + j * 30, fill: 'none', stroke: INK }), t(150, 100 - (24 + j * 30) + 4, String(v), { 'text-anchor': 'middle', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' })]), t(150, 105, 'X', { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 16 })));
  }
  // land-use rings (the concentric model)
  const zones = [['central business district', 'shops and offices'], ['zone of transition', 'old factories and poor housing'], ['working-class housing', 'small older houses'], ['middle-class housing', 'larger houses with gardens'], ['commuter zone', 'villages and new estates']];
  const urbT = [['EG Urban settlements'], ['C12 Urban hierarchy, structure and growth'], ['C8 Settlement'], ['C12 Study of settlements']];
  zones.forEach(([name, use], i) => [0, 1].forEach(v => {
    add(`fg-lu${i}${v}`, urbT[(i + v * 2) % 4], 'Land-use model ' + (i * 2 + v + 1), `Model ${i * 2 + v + 1} shows rings of land use, numbered from the centre. ${v ? 'Name ring' : 'What is found in ring'} ${i + 1}, and ${i ? 'explain its land value compared with the centre' : 'say why land costs most there'}.`,
      [`Ring ${i + 1} is the ${name} (1)`, `${use[0].toUpperCase() + use.slice(1)} (1)`, i ? 'Land is cheaper than in the centre because it is less accessible (1)' : 'It is the most accessible place, so land costs most (1)'], { type: 'landuse', ring: i + 1, v },
      art('A model town drawn as five rings, numbered 1 at the centre to 5 at the edge.', 260, 260, [4, 3, 2, 1, 0].map(j => S('circle', { cx: 130, cy: 130, r: 25 + j * 25, fill: ['#e8a', '#ebc', '#cde', '#cec', '#eee'][j], stroke: INK })), [0, 1, 2, 3, 4].map(j => t(130, j ? 134 - j * 25 - 12 : 134, String(j + 1), { 'text-anchor': 'middle', 'font-weight': 700 }))));
  }));
  // landform sketches
  const bend = () => [S('path', { d: 'M10 160 C90 160 80 40 150 40 S210 160 290 160', fill: 'none', stroke: '#4a90d9', 'stroke-width': 26 })];
  const cliff = () => [rect(0, 110, 300, 90, '#9cc3ea'), S('path', { d: 'M0 30H120V110H0Z', fill: '#c9b48a', stroke: INK }), S('path', { d: 'M82 110a18 26 0 0 1 36 0Z', fill: '#9cc3ea', stroke: INK }), rect(170, 55, 26, 55, '#c9b48a'), rect(235, 92, 30, 18, '#c9b48a')];
  const marks = [['A', 150, 22], ['B', 150, 66]], coast = [['A', 100, 100], ['B', 183, 48], ['C', 250, 86]];
  const lf = (id, topics, n, q, ms, data, parts, pts, label) => add(id, topics, 'Landform sketch ' + n, `Sketch ${n}: ${q}`, ms, data, art(label, 300, 200, parts(), pts.map(([s, x, y]) => t(x, y, s, { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 15, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }))));
  const bl = 'A river bend seen from above. A is just outside the bend, B just inside it.', cl = 'A coast seen from the sea. A is an opening at the foot of the cliff, B a tall pillar of rock in the sea, C a low rock in the sea.';
  const RT = ['IG 1 Changing river environments'], RT2 = ['EG River processes and landforms'], CT = ['IG 2 Changing coastal environments'], CT2 = ['EG Marine processes'];
  [RT, RT2].forEach((tp, i) => {
    lf('fg-ri' + i + 'a', tp, 1 + i * 3, 'at which letter is the river bank worn away, and why?', ['At A, the outside of the bend (1)', 'The water flows fastest there (1)', 'Fast water erodes the bank (1)'], { type: 'bend', ask: 'erosion' }, bend, marks, bl);
    lf('fg-ri' + i + 'b', tp, 2 + i * 3, 'at which letter is material dropped, and why?', ['At B, the inside of the bend (1)', 'The water flows slowly there (1)', 'Slow water cannot carry its load, so it deposits (1)'], { type: 'bend', ask: 'deposit' }, bend, marks, bl);
    lf('fg-ri' + i + 'c', tp, 3 + i * 3, 'what happens to this bend over many years?', ['The outer bank wears back (1)', 'The neck narrows and the river may cut through (1)', 'An ox-bow lake is left (1)'], { type: 'bend', ask: 'oxbow' }, bend, marks, bl);
  });
  [CT, CT2].forEach((tp, i) => ['A', 'B', 'C'].forEach((s, j) => lf(`fg-co${i}${j}`, tp, 7 + i * 3 + j, `name the landform at ${s} and say how it formed.`, [['A cave (1)', 'Waves attack a weak crack (1)', 'The crack is widened by hydraulic action and abrasion (1)'], ['A stack (1)', 'An arch formed through a headland (1)', 'The roof of the arch fell (1)'], ['A stump (1)', 'A stack was worn at its base (1)', 'It collapsed, leaving a low rock (1)']][j], { type: 'coast', letter: s }, cliff, coast, cl)));
  // shaded maps of an imaginary country
  const chT = [['C4 Map skills'], ['C6 Map skills: world'], ['C9 Development issues'], ['IG 8 Development'], ['C11 Concept of development']], shade = v => v < 50 ? '#e8f0fa' : v < 100 ? '#9dbbe6' : '#4f7fc4';
  for (let i = 0; i < 10; i++) {
    const v = [...'PQRSTU'].map((_, j) => 10 + ((i + 2) * (j + 3) * 37) % 180 + j / 10).map(Math.round), a = top(v), b = low(v), name = 'PQRSTU';
    add('fg-ch' + i, chT[i % 5], 'Shaded map ' + (i + 1), `Map ${i + 1} shows people per square kilometre in an imaginary country. Name the most and least crowded districts and work out the difference.`,
      [`Most crowded: ${name[a]} (1)`, `Least crowded: ${name[b]} (1)`, `Difference ${v[a] - v[b]} people per square kilometre (1)`], { type: 'shaded', v },
      art(`Map of six districts with people per square kilometre: ${v.map((n, j) => name[j] + ' ' + n).join(', ')}.`, 300, 200, v.map((n, j) => { const x = 10 + (j % 3) * 94, y = 10 + Math.floor(j / 3) * 92; return [rect(x, y, 92, 90, shade(n)), t(x + 46, y + 42, name[j], { 'text-anchor': 'middle', 'font-weight': 700, 'font-size': 15, stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' }), t(x + 46, y + 62, String(n), { 'text-anchor': 'middle', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' })]; })));
  }
})();
