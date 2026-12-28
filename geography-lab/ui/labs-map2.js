// Map skills: scale, grid references and bearings, contours and gradient, GIS overlay, reading aerial images.
// A generated practice map (seeded terrain) stands in for a topographic sheet, so every learner can be given a different map and no copyright is involved.
(function () {
  const { h, field, num, canvas, lineChart, table, note, out, button, C, $ } = window.GEO;
  const N = 50, CELL = 9.6, SIZE = 480, CELLKM = 0.2; // 50x50 cells, each 200 m, so the map is 10 km square
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  function terrain(seed) {
    const r = rng(seed), waves = Array.from({ length: 6 }, () => ({ fx: (r() * 1.6 + 0.5) / 40, fy: (r() * 1.6 + 0.5) / 40, px: r() * 6.28, py: r() * 6.28, a: r() * 0.5 + 0.4 }));
    const hgt = []; let lo = 1e9, hi = -1e9; for (let y = 0; y < N; y++) { hgt[y] = []; for (let x = 0; x < N; x++) { let v = 0; for (const w of waves) v += w.a * Math.sin(x * w.fx * 6.28 + w.px) * Math.cos(y * w.fy * 6.28 + w.py); v += (x - N / 2) * 0.012 + (y - N / 2) * 0.008; hgt[y][x] = v; lo = Math.min(lo, v); hi = Math.max(hi, v); } }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) hgt[y][x] = 100 + (hgt[y][x] - lo) / (hi - lo) * 500; // 100 to 600 m
    // river: from the highest point, follow the steepest descent
    let px = 0, py = 0, best = -1; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (hgt[y][x] > best) { best = hgt[y][x]; px = x; py = y; }
    const hill = [px, py], river = [[px, py]], seen = new Set([px + ',' + py]); for (let i = 0; i < 400; i++) { let nb = null, nv = hgt[py][px]; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const x = px + dx, y = py + dy; if (x < 0 || y < 0 || x >= N || y >= N || seen.has(x + ',' + y)) continue; if (hgt[y][x] < nv) { nv = hgt[y][x]; nb = [x, y]; } } if (!nb) break; px = nb[0]; py = nb[1]; seen.add(px + ',' + py); river.push(nb); if (px === 0 || py === 0 || px === N - 1 || py === N - 1) break; }
    const slope = (x, y) => { const g = (a, b) => hgt[Math.max(0, Math.min(N - 1, b))][Math.max(0, Math.min(N - 1, a))]; return Math.hypot(g(x + 1, y) - g(x - 1, y), g(x, y + 1) - g(x, y - 1)) / (4 * CELLKM * 1000); };
    // features on the flattest, non-river cells in separate corners of the map
    const isRiver = new Set(river.map(c => c.join(','))), feat = [], pick = (name, sym, x0, y0) => { let bc = null, bs = 9; for (let y = y0; y < y0 + 20; y++) for (let x = x0; x < x0 + 20; x++) if (x < N && y < N && !isRiver.has(x + ',' + y)) { const s = slope(x, y); if (s < bs) { bs = s; bc = [x, y]; } } feat.push({ name, sym, x: bc[0], y: bc[1] }); };
    pick('School', 'S', 5, 5); pick('Clinic', '+', 25, 5); pick('Church', '†', 5, 28); pick('Market', 'M', 28, 28);
    return { hgt, river, hill, feat, slope, at: (x, y) => hgt[Math.max(0, Math.min(N - 1, Math.round(y)))][Math.max(0, Math.min(N - 1, Math.round(x)))] };
  }
  function contours(T, x, step) {
    const seg = (a, b, c, d, L) => { const lerp = (v0, v1) => (L - v0) / (v1 - v0); return { t: [a[0], a[1]], b: [c[0], c[1]] }; };
    x.strokeStyle = '#a0522d'; x.lineWidth = 0.8; for (let L = Math.ceil(100 / step) * step; L < 600; L += step) {
      x.beginPath(); for (let y = 0; y < N - 1; y++) for (let xx = 0; xx < N - 1; xx++) {
        const v = [T.hgt[y][xx], T.hgt[y][xx + 1], T.hgt[y + 1][xx + 1], T.hgt[y + 1][xx]], code = (v[0] > L ? 8 : 0) | (v[1] > L ? 4 : 0) | (v[2] > L ? 2 : 0) | (v[3] > L ? 1 : 0); if (code === 0 || code === 15) continue;
        const e = k => [[xx + (L - v[0]) / (v[1] - v[0]), y], [xx + 1, y + (L - v[1]) / (v[2] - v[1])], [xx + (L - v[3]) / (v[2] - v[3]), y + 1], [xx, y + (L - v[0]) / (v[3] - v[0])]][k];
        const T2 = { 1: [[3, 2]], 2: [[2, 1]], 3: [[3, 1]], 4: [[0, 1]], 5: [[0, 3], [2, 1]], 6: [[0, 2]], 7: [[0, 3]], 8: [[0, 3]], 9: [[0, 2]], 10: [[0, 1], [3, 2]], 11: [[0, 1]], 12: [[3, 1]], 13: [[2, 1]], 14: [[3, 2]] }[code];
        for (const [i, j] of T2) { const p = e(i), q = e(j); x.moveTo(p[0] * CELL, p[1] * CELL); x.lineTo(q[0] * CELL, q[1] * CELL); }
      } x.stroke(); }
  }
  function drawMap(cv, T, o) {
    o = o || {}; const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.fillStyle = '#f4f1e1'; x.fillRect(0, 0, SIZE, SIZE);
    if (o.shade) { for (let y = 0; y < N; y++) for (let xx = 0; xx < N; xx++) { const v = o.shade(xx, y); x.fillStyle = 'hsla(' + (120 - v * 120) + ',70%,45%,0.55)'; x.fillRect(xx * CELL, y * CELL, CELL + 0.5, CELL + 0.5); } }
    if (o.contours !== false) contours(T, x, o.step || 20);
    x.strokeStyle = '#2f7de1'; x.lineWidth = 2.5; x.beginPath(); T.river.forEach(([a, b], i) => i ? x.lineTo((a + 0.5) * CELL, (b + 0.5) * CELL) : x.moveTo((a + 0.5) * CELL, (b + 0.5) * CELL)); x.stroke();
    if (o.grid) { x.strokeStyle = '#3a3a3acc'; x.lineWidth = 0.7; x.fillStyle = '#222'; x.font = '10px sans-serif'; for (let i = 0; i <= 10; i++) { const p = i * SIZE / 10; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, SIZE); x.moveTo(0, p); x.lineTo(SIZE, p); x.stroke(); if (i < 10) { x.fillText('0' + i, p + 3, SIZE - 3); x.fillText('0' + i, 2, SIZE - p - 3); } } }
    if (o.features !== false) for (const f of T.feat) { x.fillStyle = '#111'; x.font = WORDS['geography.748']; x.fillText(f.sym, (f.x + 0.5) * CELL - 4, (f.y + 0.5) * CELL + 5); }
    const hx = (T.hill[0] + 0.5) * CELL, hy = (T.hill[1] + 0.5) * CELL; x.fillStyle = '#a0522d'; x.beginPath(); x.moveTo(hx, hy - 7); x.lineTo(hx - 6, hy + 5); x.lineTo(hx + 6, hy + 5); x.fill(); x.fillStyle = '#222'; x.font = '10px sans-serif'; x.fillText(Math.round(T.hgt[T.hill[1]][T.hill[0]]) + ' m', hx + 8, hy + 3);
    if (o.extra) o.extra(x); }
  const cellOf = (cv, e) => { const r = cv.getBoundingClientRect(); return [Math.max(0, Math.min(N - 1, Math.floor((e.clientX - r.left) * cv.width / r.width / CELL))), Math.max(0, Math.min(N - 1, Math.floor((e.clientY - r.top) * cv.height / r.height / CELL)))]; };
  const seedKey = 'geo-seed', seed = () => { try { return +localStorage.getItem(seedKey) || 7; } catch (e) { return 7; } };
  const newSeed = () => { const s = Math.floor(Math.random() * 90000) + 10; try { localStorage.setItem(seedKey, s); } catch (e) { } return s; };
  window.geoTerrain = { terrain, drawMap, cellOf, N, CELL, SIZE, CELLKM, seed, newSeed };

  geoLab('scale', WORDS['geography.749'], { eswatini: WORDS['geography.750'], caps: WORDS['geography.751'] }, body => {
    body.append(h('p', {}, WORDS['geography.752']));
    const o = out(), o2 = out(), cv = canvas('sc-cv', 560, 560, WORDS['geography.753']); let W, pts = [];
    body.append(h('div', { class: 'row' }, field('sc-cm', WORDS['geography.754'], 'number', 4.5, { min: 0, step: 0.1 }), field('sc-sc', 'Scale 1 :', 'number', 50000, { min: 1000, step: 1000 }), field('sc-w', WORDS['geography.755'], 'number', 6, { min: 0.1, step: 0.1 }), field('sc-hh', WORDS['geography.756'], 'number', 4, { min: 0.1, step: 0.1 })), o, h('h4', { text: WORDS['geography.757'] }), h('div', { class: 'mapwrap' }, cv), o2);
    const calc = () => { const cm = num('sc-cm'), s = num('sc-sc'), km = cm * s / 100000, ar = num('sc-w') * num('sc-hh') * s * s / 1e10; o.replaceChildren(h('div', { text: cm + WORDS['geography.758'] + s.toLocaleString() + ' is ' + km.toFixed(2) + WORDS['geography.759'] + (km * 1000).toLocaleString() + ' m).' }), h('div', { text: 'A map ' + num('sc-w') + WORDS['geography.760'] + num('sc-hh') + WORDS['geography.761'] + ar.toFixed(1) + WORDS['geography.762'] })); }; body.querySelectorAll('#sc-cm,#sc-sc,#sc-w,#sc-hh').forEach(i => i.oninput = calc); calc(); body.append(note(WORDS['geography.763']));
    const bb = { lon0: 30.7, lon1: 32.2, lat0: -27.4, lat1: -25.7 }, kx = 111 * Math.cos(26.5 * Math.PI / 180), P = (lon, lat) => [(lon - bb.lon0) / (bb.lon1 - bb.lon0) * cv.width, (bb.lat1 - lat) / (bb.lat1 - bb.lat0) * cv.height], draw = () => { const x = cv.getContext('2d'); x.clearRect(0, 0, 560, 560); x.fillStyle = '#eef5e6'; x.fillRect(0, 0, 560, 560); const c = W.countries.find(k => k.iso === 'SWZ'); x.fillStyle = '#d9d5b8'; x.strokeStyle = '#8a8670'; c.rings.forEach(r => { x.beginPath(); r.forEach(([lo, la], i) => { const [a, b] = P(lo, la); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); x.fill(); x.stroke(); }); pts.forEach(([lo, la]) => { const [a, b] = P(lo, la); x.fillStyle = '#d4493f'; x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }); if (pts.length === 2) { x.strokeStyle = '#d4493f'; x.beginPath(); x.moveTo(...P(...pts[0])); x.lineTo(...P(...pts[1])); x.stroke(); } x.fillStyle = '#222'; x.font = '12px sans-serif'; const bar = 50 / (bb.lon1 - bb.lon0) / kx * cv.width / 1; x.fillRect(20, 535, 50 / kx / (bb.lon1 - bb.lon0) * cv.width, 4); x.fillText('50 km', 20, 528); };
    geoData('world').then(w => { W = w; draw(); cv.onclick = e => { const r = cv.getBoundingClientRect(), X = (e.clientX - r.left) * 560 / r.width, Y = (e.clientY - r.top) * 560 / r.height; pts.push([bb.lon0 + X / 560 * (bb.lon1 - bb.lon0), bb.lat1 - Y / 560 * (bb.lat1 - bb.lat0)]); if (pts.length > 2) pts = [pts[2]]; draw(); if (pts.length === 2) { const d = Math.hypot((pts[1][0] - pts[0][0]) * kx, (pts[1][1] - pts[0][1]) * 111); o2.replaceChildren(h('div', { text: WORDS['geography.764'] + d.toFixed(0) + WORDS['geography.765'] + (d * 100000 / 250000).toFixed(1) + WORDS['geography.766'] + (d * 100000 / 1e6).toFixed(1) + ' cm.' }), note(WORDS['geography.767'])); } else o2.replaceChildren(h('div', { text: WORDS['geography.768'] })); }; }).catch(e => { o2.textContent = String(e); });
  });

  geoLab('gridref', WORDS['geography.769'], { eswatini: WORDS['geography.770'], caps: WORDS['geography.771'] }, body => {
    body.append(h('p', {}, WORDS['geography.772']));
    let T = terrain(seed()), tgt = null, a = null, b = null; const cv = canvas('gr-cv', SIZE, SIZE, WORDS['geography.773']), o = out(), q = h('p', { role: 'status' });
    body.append(button(WORDS['geography.774'], () => { T = terrain(newSeed()); a = b = null; draw(); ask(); }), h('div', { class: 'mapwrap' }, cv), q, o);
    const draw = () => drawMap(cv, T, { grid: true, extra: x => { [a, b].forEach((p, i) => { if (p) { x.fillStyle = i ? '#2e7d32' : '#d4493f'; x.beginPath(); x.arc((p[0] + .5) * CELL, (p[1] + .5) * CELL, 5, 0, 7); x.fill(); } }); if (a && b) { x.strokeStyle = '#d4493f'; x.beginPath(); x.moveTo((a[0] + .5) * CELL, (a[1] + .5) * CELL); x.lineTo((b[0] + .5) * CELL, (b[1] + .5) * CELL); x.stroke(); } } });
    const ref = p => String(Math.floor(p[0] / 5)).padStart(2, '0') + String(Math.floor((N - 1 - p[1]) / 5)).padStart(2, '0');
    const ask = () => { tgt = T.feat[Math.floor(Math.random() * T.feat.length)]; q.textContent = WORDS['geography.775'] + tgt.name + ' (' + tgt.sym + WORDS['geography.776']; };
    const ans = h('input', { 'aria-label': WORDS['geography.777'], size: 6, placeholder: '0000' }), res = h('p', { role: 'status', class: 'hint' }); body.append(h('label', {}, WORDS['geography.778'], ans), ' ', button('Check', () => { res.textContent = ans.value.trim() === ref([tgt.x, tgt.y]) ? 'Correct!' : WORDS['geography.779'] + tgt.name + WORDS['geography.780'] + ref([tgt.x, tgt.y]) + '. Read eastings (across) first, then northings (up).'; }), res,
      h('h4', { text: WORDS['geography.781'] }), note(WORDS['geography.782']));
    cv.onclick = e => { const c = cellOf(cv, e); if (!a || (a && b)) { a = c; b = null; } else b = c; draw(); if (a && !b) { o.replaceChildren(h('div', { text: WORDS['geography.783'] + ref(a) + '. Click B.' })); return; } const dx = b[0] - a[0], dy = a[1] - b[1], br = (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360, d = Math.hypot(dx, dy) * CELLKM; o.replaceChildren(h('div', { text: 'A (square ' + ref(a) + WORDS['geography.784'] + ref(b) + '): bearing ' + String(Math.round(br)).padStart(3, '0') + '°, distance ' + d.toFixed(1) + WORDS['geography.785'] + String(Math.round((br + 180) % 360)).padStart(3, '0') + '°.' })); };
    draw(); ask(); body.append(note(WORDS['geography.786']));
  });

  geoLab('contours', WORDS['geography.787'], { eswatini: WORDS['geography.788'], caps: WORDS['geography.789'] }, body => {
    body.append(h('p', {}, WORDS['geography.790']));
    let T = terrain(seed()), a = null, b = null, step = 20; const cv = canvas('ct-cv', SIZE, SIZE, WORDS['geography.791']), cs = canvas('ct-cs', 600, 220, WORDS['geography.792']), o = out(), st = field('ct-step', WORDS['geography.793'], 'select', '20', { options: [['10', '10 m'], ['20', '20 m'], ['50', '50 m']] });
    body.append(h('div', { class: 'row' }, st, button(WORDS['geography.774'], () => { T = terrain(newSeed()); a = b = null; draw(); })), h('div', { class: 'mapwrap' }, cv), cs, o);
    const draw = () => { step = +$('ct-step').value; drawMap(cv, T, { step, features: false, extra: x => { [a, b].forEach((p, i) => { if (p) { x.fillStyle = i ? '#2e7d32' : '#d4493f'; x.beginPath(); x.arc((p[0] + .5) * CELL, (p[1] + .5) * CELL, 5, 0, 7); x.fill(); x.fillStyle = '#000'; x.fillText(i ? 'B' : 'A', (p[0] + .5) * CELL + 7, (p[1] + .5) * CELL); } }); if (a && b) { x.strokeStyle = '#d4493f'; x.beginPath(); x.moveTo((a[0] + .5) * CELL, (a[1] + .5) * CELL); x.lineTo((b[0] + .5) * CELL, (b[1] + .5) * CELL); x.stroke(); } } }); };
    $('ct-step').onchange = draw; draw();
    cv.onclick = e => { const c = cellOf(cv, e); if (!a || (a && b)) { a = c; b = null; } else b = c; draw(); if (!b) { o.replaceChildren(h('div', { text: WORDS['geography.794'] + Math.round(T.hgt[a[1]][a[0]]) + ' m. Click B.' })); return; }
      const n = 60, d = Math.hypot(b[0] - a[0], b[1] - a[1]) * CELLKM, xs = [], ys = []; for (let i = 0; i <= n; i++) { const t = i / n; xs.push(t * d * 1000); ys.push(T.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)); }
      const ha = ys[0], hb = ys[n], rise = hb - ha, grad = d ? Math.abs(rise) / (d * 1000) : 0; let see = true; for (let i = 1; i < n; i++) if (ys[i] > ha + (hb - ha) * i / n + 1e-6) { see = false; break; }
      lineChart(cs, [{ name: 'land surface (m)', color: '#a0522d', xs, ys, width: 2.5 }, { name: 'line of sight', color: '#666', xs: [0, xs[n]], ys: [ha, hb], dash: [4, 3] }], { xlabel: WORDS['geography.795'], ymin: Math.min(...ys) - 20, ymax: Math.max(...ys) + 20 });
      o.replaceChildren(h('div', { text: 'A is ' + Math.round(ha) + WORDS['geography.796'] + Math.round(hb) + ' m: B is ' + Math.abs(Math.round(rise)) + ' m ' + (rise >= 0 ? 'higher' : 'lower') + ', ' + d.toFixed(1) + WORDS['geography.797'] }), h('div', { text: WORDS['geography.798'] + (grad ? Math.round(1 / grad) : '∞') + ' (' + (grad * 100).toFixed(1) + '%). ' + (grad > 0.1 ? 'Steep.' : grad > 0.04 ? 'Moderate.' : 'Gentle.') }), h('div', { text: see ? WORDS['geography.799'] : WORDS['geography.800'] })); };
    body.append(note(WORDS['geography.801']));
  });

  geoLab('gis', WORDS['geography.802'], { eswatini: WORDS['geography.803'], caps: WORDS['geography.804'] }, body => {
    body.append(h('p', {}, WORDS['geography.805']));
    let T = terrain(seed()); const cv = canvas('gi-cv', SIZE, SIZE, WORDS['geography.806']), o = out(), use = field('gi-use', WORDS['geography.807'], 'select', 'school', { options: [['school', WORDS['geography.808']], ['farm', WORDS['geography.809']], ['dam', WORDS['geography.810']]] });
    const W = { school: { flat: 5, river: 1, road: 4, flood: 5 }, farm: { flat: 3, river: 5, road: 2, flood: 2 }, dam: { flat: 1, river: 5, road: 1, flood: 0 } };
    const sl = ['flat', 'river', 'road', 'flood'].map(k => field('gi-' + k, { flat: WORDS['geography.811'], river: WORDS['geography.812'], road: WORDS['geography.813'], flood: WORDS['geography.814'] }[k] + ' (0 to 5)', 'number', 3, { min: 0, max: 5, step: 1 }));
    body.append(h('div', { class: 'row' }, use, ...sl, button(WORDS['geography.774'], () => { T = terrain(newSeed()); run(); })), h('div', { class: 'mapwrap' }, cv), o);
    const lay = () => { const rv = T.river, dist = (x, y, pts) => Math.min(...pts.map(p => Math.hypot(p[0] - x, p[1] - y))) * CELLKM, feats = T.feat.map(f => [f.x, f.y]); return { flat: (x, y) => Math.max(0, 1 - T.slope(x, y) / 0.15), river: (x, y) => Math.max(0, 1 - dist(x, y, rv) / 3), road: (x, y) => Math.max(0, 1 - dist(x, y, feats) / 4), flood: (x, y) => { const d = dist(x, y, rv), low = T.hgt[y][x] - Math.min(...rv.map(p => T.hgt[p[1]][p[0]])); return d < 0.4 && low < 25 ? 0 : d < 1 && low < 40 ? 0.5 : 1; } }; };
    function run() { const L = lay(), w = ['flat', 'river', 'road', 'flood'].map(k => num('gi-' + k)), tot = w.reduce((a, b) => a + b, 0) || 1, S = []; let best = [0, 0], bv = -1; for (let y = 0; y < N; y++) { S[y] = []; for (let x = 0; x < N; x++) { const v = (w[0] * L.flat(x, y) + w[1] * L.river(x, y) + w[2] * L.road(x, y) + w[3] * L.flood(x, y)) / tot; S[y][x] = v; if (v > bv) { bv = v; best = [x, y]; } } }
      drawMap(cv, T, { shade: (x, y) => S[y][x], step: 50, extra: x => { x.strokeStyle = '#000'; x.lineWidth = 3; x.beginPath(); x.arc((best[0] + .5) * CELL, (best[1] + .5) * CELL, 10, 0, 7); x.stroke(); } });
      o.replaceChildren(h('div', { text: WORDS['geography.815'] + (bv * 100).toFixed(0) + WORDS['geography.816'] + Math.round(T.hgt[best[1]][best[0]]) + ' m, ' + (Math.min(...T.river.map(p => Math.hypot(p[0] - best[0], p[1] - best[1]))) * CELLKM).toFixed(1) + WORDS['geography.817'] }), note(WORDS['geography.818']));
    }
    $('gi-use').onchange = () => { const w = W[$('gi-use').value]; Object.keys(w).forEach(k => $('gi-' + k).value = w[k]); run(); }; body.querySelectorAll('input').forEach(i => i.oninput = run); $('gi-use').onchange();
  });

  // aerial scenes drawn by the app (illustrations, not photographs)
  const SCENES = [
    { name: 'Commercial farmland', draw(x, r) { for (let i = 0; i < 70; i++) { x.fillStyle = ['#c9b458', '#7fa650', '#a9c26b', '#8b6b3a'][i % 4]; x.fillRect((i % 10) * 48, Math.floor(i / 10) * 68, 46, 66); } x.fillStyle = '#7a5230'; x.fillRect(0, 230, 480, 6); }, q: WORDS['geography.819'], ok: WORDS['geography.820'], bad: [WORDS['geography.821'], WORDS['geography.822'], 'a glacier'] },
    { name: 'Planned town', draw(x, r) { x.fillStyle = '#d6d6cf'; x.fillRect(0, 0, 480, 480); for (let gx = 0; gx < 8; gx++) for (let gy = 0; gy < 8; gy++) { x.fillStyle = '#b44'; for (let k = 0; k < 4; k++) x.fillRect(gx * 60 + 8 + (k % 2) * 22, gy * 60 + 8 + Math.floor(k / 2) * 22, 16, 16); } x.fillStyle = '#555'; for (let i = 0; i < 9; i++) { x.fillRect(i * 60 - 3, 0, 6, 480); x.fillRect(0, i * 60 - 3, 480, 6); } }, q: WORDS['geography.823'], ok: WORDS['geography.824'], bad: [WORDS['geography.825'], WORDS['geography.826'], 'wetland'] },
    { name: 'Meandering river', draw(x, r) { x.fillStyle = '#9ccc65'; x.fillRect(0, 0, 480, 480); x.strokeStyle = '#2f7de1'; x.lineWidth = 14; x.beginPath(); for (let t = 0; t <= 480; t += 4) { const y = 240 + 90 * Math.sin(t / 55) * Math.sin(t / 190 + 1); t ? x.lineTo(t, y) : x.moveTo(t, y); } x.stroke(); x.strokeStyle = '#2f7de1'; x.lineWidth = 6; x.beginPath(); x.arc(150, 330, 28, 0, 6.2); x.stroke(); }, q: WORDS['geography.827'], ok: WORDS['geography.828'], bad: [WORDS['geography.829'], 'a waterfall', 'a delta'] },
    { name: 'Delta and coast', draw(x, r) { x.fillStyle = '#9ccc65'; x.fillRect(0, 0, 480, 220); x.fillStyle = '#4a9fe0'; x.fillRect(0, 220, 480, 260); x.strokeStyle = '#2f7de1'; x.lineWidth = 8; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(240, 0); x.quadraticCurveTo(240 + k * 20, 160, 240 + k * 70, 330); x.stroke(); } x.fillStyle = '#c9b57a'; x.beginPath(); x.moveTo(60, 220); x.lineTo(420, 220); x.lineTo(380, 310); x.lineTo(100, 310); x.fill(); }, q: WORDS['geography.830'], ok: 'a delta', bad: ['a gorge', 'a plateau', 'a moraine'] }
  ];
  geoLab('imagery', WORDS['geography.831'], { eswatini: WORDS['geography.832'], caps: WORDS['geography.833'] }, body => {
    body.append(h('p', {}, WORDS['geography.834']));
    const cv = canvas('im-cv', 480, 480, WORDS['geography.835']), o = out(), sel = h('select', { 'aria-label': 'Scene' }, ...SCENES.map((s, i) => new Option(s.name, i))), qa = h('div');
    body.append(h('label', {}, 'Scene ', sel), cv, qa, o);
    const show = () => { const s = SCENES[+sel.value]; s.draw(cv.getContext('2d')); cv.setAttribute('aria-label', WORDS['geography.836'] + s.name); const opts = [s.ok, ...s.bad].sort(() => Math.random() - 0.5); qa.replaceChildren(h('p', { text: s.q + '…' }), ...opts.map(t => button(t, () => { o.replaceChildren(h('div', { text: t === s.ok ? 'Correct: ' + s.ok + '.' : WORDS['geography.837'] + s.ok + '.' })); })));  o.replaceChildren(); };
    sel.onchange = show; show(); body.append(note(WORDS['geography.838']));
  });
})();
