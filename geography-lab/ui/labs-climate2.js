// Climate labs 2: greenhouse effect, pressure and wind, rain shadow, cyclones, warming, biomes. Simple physics, honest labels.
(function () {
  const { h, field, num, canvas, lineChart, bars, table, note, out, button, C, $ } = window.GEO;
  const SIG = 5.670e-8, S0 = 1361;
  const wire = (body, f) => { body.querySelectorAll('input,select').forEach(i => { i.oninput = f; i.onchange = f; }); f(); };

  geoLab('greenhouse', WORDS['geography.309'], { eswatini: WORDS['geography.310'], caps: WORDS['geography.311'] }, body => {
    body.append(h('p', {}, WORDS['geography.312']));
    const o = out(), cv = canvas('gh-cv', 640, 260, WORDS['geography.313']);
    body.append(h('div', { class: 'row' }, field('gh-a', WORDS['geography.314'], 'number', 0.3, { min: 0, max: 0.9, step: 0.01 }), field('gh-e', WORDS['geography.315'], 'number', 0.78, { min: 0, max: 1, step: 0.01 })), o, cv);
    const T = (a, e) => Math.pow(S0 * (1 - a) / (4 * SIG * (1 - e / 2)), 0.25);
    wire(body, () => { const a = num('gh-a'), e = num('gh-e'), t = T(a, e), t0 = T(a, 0), xs = [], ys = []; for (let i = 0; i <= 100; i++) { xs.push(i); ys.push(T(a, i / 100) - 273.15); }
      lineChart(cv, [{ name: 'surface temperature (°C)', color: C.red, xs, ys, width: 2.5 }, { name: 'you are here', color: '#333', xs: [e * 100, e * 100], ys: [ys[0], t - 273.15], dash: [4, 3] }], { xlabel: WORDS['geography.316'], ymin: -30, ymax: 60 });
      o.replaceChildren(h('div', { text: WORDS['geography.317'] + (t0 - 273.15).toFixed(0) + WORDS['geography.318'] + (t - 273.15).toFixed(0) + WORDS['geography.319'] + (t - t0).toFixed(0) + ' °C.' }), h('div', { text: WORDS['geography.320'] })); });
    body.append(note(WORDS['geography.321']));
  });

  geoLab('wind', WORDS['geography.322'], { eswatini: WORDS['geography.323'], caps: WORDS['geography.324'] }, body => {
    body.append(h('p', {}, WORDS['geography.325']));
    const o = out(), cv = canvas('wd-cv', 520, 300, WORDS['geography.326']);
    body.append(h('div', { class: 'row' }, field('wd-lat', WORDS['geography.327'], 'number', -26, { min: -90, max: 90, step: 1 }), field('wd-dp', WORDS['geography.328'], 'number', 4, { min: 0.5, max: 20, step: 0.5 }), field('wd-d', WORDS['geography.329'], 'number', 300, { min: 50, max: 1000, step: 10 })), cv, o);
    wire(body, () => { const lat = num('wd-lat'), dp = num('wd-dp') * 100, d = num('wd-d') * 1000, f = 2 * 7.292e-5 * Math.sin(lat * Math.PI / 180), x = cv.getContext('2d'); x.clearRect(0, 0, 520, 300); x.fillStyle = '#eef3fb'; x.fillRect(0, 0, 520, 300);
      x.strokeStyle = '#2f7de1'; x.lineWidth = 2; x.beginPath(); x.moveTo(20, 50); x.lineTo(500, 50); x.moveTo(20, 250); x.lineTo(500, 250); x.stroke(); x.fillStyle = '#222'; x.font = '13px sans-serif'; x.fillText(WORDS['geography.330'], 20, 40); x.fillText(WORDS['geography.331'], 20, 282);
      const arrow = (x1, y1, x2, y2, col, txt) => { x.strokeStyle = x.fillStyle = col; x.lineWidth = 3; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - 12 * Math.cos(a - .4), y2 - 12 * Math.sin(a - .4)); x.lineTo(x2 - 12 * Math.cos(a + .4), y2 - 12 * Math.sin(a + .4)); x.fill(); x.fillStyle = col; x.textAlign = x2 < x1 ? 'right' : 'left'; x.fillText(txt, x2 + (x2 < x1 ? -8 : 8), y2 + (y2 > y1 ? 0 : y2 < y1 ? 10 : 5)); x.textAlign = 'left'; };
      const sgn = lat >= 0 ? 1 : -1; if (Math.abs(lat) >= 3) arrow(260, 150, 260, 78, '#c23a30', WORDS['geography.332']);
      if (Math.abs(lat) < 3) { o.replaceChildren(h('div', { text: WORDS['geography.333'] })); arrow(260, 190, 260, 110, '#2e7d32', 'wind'); return; }
      const v = dp / (1.2 * Math.abs(f) * d); arrow(260, 150, 260, 222, '#7a6000', WORDS['geography.334']); arrow(260, 150, 260 + sgn * 110, 150, '#2e7d32', 'wind');
      o.replaceChildren(h('div', { text: WORDS['geography.335'] + (f * 1e5).toFixed(2) + WORDS['geography.336'] }), h('div', { text: WORDS['geography.337'] + v.toFixed(1) + ' m/s = ' + (v * 3.6).toFixed(0) + WORDS['geography.338'] }), h('div', { text: lat >= 0 ? WORDS['geography.339'] : WORDS['geography.340'] })); });
    body.append(note(WORDS['geography.341']));
  });

  geoLab('rainshadow', WORDS['geography.342'], { eswatini: WORDS['geography.343'], caps: WORDS['geography.344'] }, body => {
    body.append(h('p', {}, WORDS['geography.345']));
    const o = out(), cv = canvas('rs-cv', 680, 280, WORDS['geography.346']);
    body.append(h('div', { class: 'row' }, field('rs-t', WORDS['geography.347'], 'number', 24, { min: 0, max: 40, step: 1 }), field('rs-rh', WORDS['geography.348'], 'number', 80, { min: 20, max: 100, step: 5 }), field('rs-h', WORDS['geography.349'], 'number', 1800, { min: 200, max: 4000, step: 100 })), cv, o);
    wire(body, () => { const T0 = num('rs-t'), rh = num('rs-rh'), H = num('rs-h'), td = T0 - (100 - rh) / 5, lcl = Math.max(0, 125 * (T0 - td)), dry = 9.8, sat = 5;
      const tAt = (z, up) => up ? (z <= lcl ? T0 - dry * z / 1000 : T0 - dry * lcl / 1000 - sat * (Math.min(z, H) - lcl) / 1000) : null; const tTop = H <= lcl ? T0 - dry * H / 1000 : T0 - dry * lcl / 1000 - sat * (H - lcl) / 1000, tLee = tTop + dry * H / 1000;
      const x = cv.getContext('2d'); x.clearRect(0, 0, 680, 280); x.fillStyle = '#e8f1fb'; x.fillRect(0, 0, 680, 280); const sx = i => 20 + i * 640 / 100, sy = z => 250 - z / 4200 * 230;
      x.fillStyle = '#9a8b6b'; x.beginPath(); x.moveTo(sx(0), 250); x.lineTo(sx(50), sy(H)); x.lineTo(sx(100), 250); x.fill();
      if (lcl < H) { x.strokeStyle = '#888'; x.setLineDash([5, 4]); x.beginPath(); x.moveTo(20, sy(lcl)); x.lineTo(660, sy(lcl)); x.stroke(); x.setLineDash([]); x.fillStyle = '#fff'; x.fillRect(sx(8), sy(H * 0.9), 190, 24); x.fillStyle = '#555'; x.font = '12px sans-serif'; x.fillText(WORDS['geography.350'] + Math.round(lcl) + ' m', sx(8) + 4, sy(H * 0.9) + 16); x.fillStyle = '#2f7de1'; for (let i = 0; i < 26; i++) { const px = sx(22 + (i % 13) * 2), py = sy(lcl + 30) - 16 + Math.floor(i / 13) * 14; x.fillRect(px, py, 2, 9); } }
      x.fillStyle = '#222'; x.font = '13px sans-serif'; x.fillText('wind →', 30, 30); x.fillText('Windward: ' + T0.toFixed(0) + WORDS['geography.351'], 30, 270 - 4 + 0); x.fillText('Top: ' + tTop.toFixed(1) + ' °C', sx(50) - 30, sy(H) - 8); x.fillText('Leeward: ' + tLee.toFixed(1) + ' °C', sx(72), 242);
      o.replaceChildren(h('div', { text: WORDS['geography.352'] + td.toFixed(1) + WORDS['geography.353'] + Math.round(lcl) + ' m. ' + (H > lcl ? WORDS['geography.354'] + Math.round(H - lcl) + WORDS['geography.355'] : WORDS['geography.356']) }), h('div', { text: WORDS['geography.357'] + tLee.toFixed(1) + WORDS['geography.358'] + (tLee - T0).toFixed(1) + WORDS['geography.359'] }), note(WORDS['geography.360'])); });
  });

  geoLab('cyclone', WORDS['geography.361'], { eswatini: WORDS['geography.362'], caps: WORDS['geography.363'] }, body => {
    body.append(h('p', {}, WORDS['geography.364']));
    const o = out(), cv = canvas('cy-cv', 560, 200, WORDS['geography.365']);
    body.append(h('div', { class: 'row' }, field('cy-sst', WORDS['geography.366'], 'number', 28, { min: 15, max: 35, step: 0.5 }), field('cy-lat', WORDS['geography.367'], 'number', 15, { min: 0, max: 40, step: 1 }), field('cy-sh', WORDS['geography.368'], 'number', 5, { min: 0, max: 30, step: 1 }), field('cy-m', WORDS['geography.369'], 'select', 'yes', { options: [['yes', 'yes'], ['no', 'no']] }), field('cy-w', WORDS['geography.370'], 'number', 190, { min: 60, max: 320, step: 5 })), cv, o);
    const cats = [[63, 'Tropical storm'], [119, 'Category 1'], [154, 'Category 2'], [178, 'Category 3'], [209, 'Category 4'], [252, 'Category 5']];
    wire(body, () => { const sst = num('cy-sst'), lat = num('cy-lat'), sh = num('cy-sh'), m = $('cy-m').value === 'yes', w = num('cy-w'), ok = [[sst >= 26.5, WORDS['geography.371'] + (sst >= 26.5 ? 'met' : WORDS['geography.372'])], [lat >= 5, WORDS['geography.373'] + (lat >= 5 ? 'met' : WORDS['geography.372'])], [sh <= 10, WORDS['geography.374'] + (sh <= 10 ? 'met' : WORDS['geography.372'])], [m, WORDS['geography.375'] + (m ? 'met' : WORDS['geography.372'])]];
      let name = WORDS['geography.376']; cats.forEach(c => { if (w >= c[0]) name = c[1]; });
      bars(cv, cats.map(c => c[1].replace('Category ', 'Cat ').replace('Tropical storm', 'TS')), [{ name: 'minimum wind (km/h)', color: C.red, values: cats.map(c => c[0]) }], { ymax: 280, label: WORDS['geography.377'], yfmt: v => Math.round(v) });
      o.replaceChildren(h('ul', {}, ...ok.map(c => h('li', { text: c[1] }))), h('div', { text: ok.every(c => c[0]) ? WORDS['geography.378'] + w + WORDS['geography.379'] + name + '.' : WORDS['geography.380'] }), note(WORDS['geography.381'])); });
  });

  geoLab('warming', WORDS['geography.382'], { eswatini: WORDS['geography.383'], caps: WORDS['geography.384'] }, body => {
    body.append(h('p', {}, WORDS['geography.385']));
    const o = out(), cv = canvas('wm-cv', 640, 260, WORDS['geography.386']);
    body.append(h('div', { class: 'row' }, field('wm-c', WORDS['geography.387'], 'number', 560, { min: 280, max: 1000, step: 10 }), field('wm-l', WORDS['geography.388'], 'number', 0.8, { min: 0.5, max: 1.2, step: 0.05 })), cv, o);
    wire(body, () => { const c = num('wm-c'), l = num('wm-l'), F = 5.35 * Math.log(c / 280), dT = l * F, xs = [], ys = [], lo = [], hi = []; for (let p = 280; p <= 1000; p += 20) { xs.push(p - 280); const f = 5.35 * Math.log(p / 280); ys.push(l * f); lo.push(0.5 * f); hi.push(1.2 * f); }
      lineChart(cv, [{ name: 'your sensitivity', color: C.red, xs, ys, width: 2.5 }, { name: 'low (0.5)', color: '#888', xs, ys: lo, dash: [4, 3] }, { name: 'high (1.2)', color: '#888', xs, ys: hi, dash: [4, 3] }], { xlabel: WORDS['geography.389'], ymin: 0, ymax: 6, label: WORDS['geography.390'] });
      o.replaceChildren(h('div', { text: 'At ' + c + ' ppm (' + (c / 280).toFixed(2) + WORDS['geography.391'] + F.toFixed(1) + WORDS['geography.392'] + dT.toFixed(1) + ' °C.' }), h('div', { text: WORDS['geography.393'] + (l * 5.35 * Math.log(2)).toFixed(1) + WORDS['geography.394'] }), h('div', { text: WORDS['geography.395'] }), note(WORDS['geography.396'])); });
  });

  geoLab('biomes', WORDS['geography.397'], { eswatini: WORDS['geography.398'], caps: WORDS['geography.399'] }, body => {
    body.append(h('p', {}, WORDS['geography.400']));
    const o = out(), cv = canvas('bi-cv', 560, 340, WORDS['geography.401']), sel = h('select', { 'aria-label': 'Place' }, new Option(WORDS['geography.402'], ''));
    body.append(h('label', {}, 'Place ', sel), h('div', { class: 'row' }, field('bi-t', WORDS['geography.403'], 'number', 20, { min: -15, max: 30, step: 1 }), field('bi-r', WORDS['geography.404'], 'number', 800, { min: 0, max: 4000, step: 50 })), cv, o);
    const B = (t, r) => r < 250 ? (t < 5 ? 'polar or cold desert' : 'hot desert') : t < -5 ? 'tundra / polar' : t < 5 ? (r < 600 ? 'tundra and cold steppe' : 'taiga (coniferous forest)') : t < 18 ? (r < 500 ? 'steppe / temperate grassland' : r < 1200 ? 'temperate deciduous forest' : 'temperate rainforest') : r < 600 ? 'semi-desert (scrub)' : r < 1300 ? 'tropical savanna' : r < 2000 ? 'tropical seasonal forest' : 'tropical rainforest';
    const info = { 'tropical savanna': WORDS['geography.405'], 'tropical rainforest': WORDS['geography.406'], 'hot desert': WORDS['geography.407'], 'temperate grassland': WORDS['geography.408'], 'steppe / temperate grassland': WORDS['geography.409'], 'taiga (coniferous forest)': WORDS['geography.410'], 'temperate deciduous forest': WORDS['geography.411'] };
    const draw = () => { const t = num('bi-t'), r = num('bi-r'), x = window.KIT.ctx(cv); x.clearRect(0, 0, cv.width, 340); const L = 44, Tp = 24, W = cv.width - 56, Hh = 280, px = v => L + (v + 15) / 45 * W, py = v => Tp + Hh - v / 4000 * Hh;
      for (let ti = -15; ti < 30; ti += 1.5) for (let ri = 0; ri < 4000; ri += 100) { const nm = B(ti + 0.75, ri + 50), hue = ({ 'polar or cold desert': 200, 'hot desert': 45, 'tundra / polar': 190, 'tundra and cold steppe': 170, 'taiga (coniferous forest)': 150, 'steppe / temperate grassland': 75, 'temperate deciduous forest': 105, 'temperate rainforest': 130, 'semi-desert (scrub)': 55, 'tropical savanna': 60, 'tropical seasonal forest': 120, 'tropical rainforest': 145 })[nm]; x.fillStyle = 'hsl(' + hue + ',55%,' + (nm.includes('desert') ? 78 : 60) + '%)'; x.fillRect(px(ti), py(ri + 100), W / 30 + 0.5, Hh / 40 + 0.5); }
      x.fillStyle = '#222'; x.font = '12px sans-serif'; for (let i = 0; i <= 4; i++) { x.fillText(String(i * 1000), 4, py(i * 1000) + 4); } for (let tt = -15; tt <= 30; tt += 15) x.fillText(tt + ' °C', px(tt) - 12, 324); x.strokeStyle = '#222'; x.lineWidth = 3; x.beginPath(); x.arc(px(t), py(r), 8, 0, 7); x.stroke(); x.lineWidth = 1; x.fillText(WORDS['geography.295'], 4, 14);
      const nm = B(t, r); o.replaceChildren(h('div', { text: WORDS['geography.412'] + nm + '.' }), h('div', { text: info[nm] || WORDS['geography.413'] }), note(WORDS['geography.414'])); };
    wire(body, draw); geoData('climate').then(D => { D.places.forEach((p, i) => sel.append(new Option(p.name + ', ' + p.country, i))); sel.onchange = () => { if (sel.value === '') return; const p = D.places[+sel.value]; $('bi-t').value = (p.temp.reduce((a, b) => a + b, 0) / 12).toFixed(1); $('bi-r').value = Math.round(p.rain.reduce((a, b) => a + b, 0)); draw(); o.append(window.GEO.note(window.GEO.placeSrc(p))); }; });
  });
})();
