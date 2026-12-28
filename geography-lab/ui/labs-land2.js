// Landscape labs 2: tectonic landforms, weathering and slope stability, coasts, soil and erosion risk.
(function () {
  const { h, field, num, canvas, lineChart, bars, table, note, out, button, C, $ } = window.GEO;
  const wire = (body, f) => { body.querySelectorAll('input,select').forEach(i => { i.oninput = f; i.onchange = f; }); f(); };
  const LAY = ['#d9b36c', '#b97b4b', '#9ab36b', '#c79a7e', '#8aa6b8'];

  geoLab('tectonics', WORDS['geography.461'], { eswatini: WORDS['geography.462'], caps: WORDS['geography.463'] }, body => {
    body.append(h('p', {}, WORDS['geography.464']));
    const o = out(), cv = canvas('tc-cv', 640, 300, WORDS['geography.465']);
    body.append(h('div', { class: 'row' }, field('tc-f', 'Force', 'select', 'comp', { options: [['comp', WORDS['geography.466']], ['tens', WORDS['geography.467']], ['shear', WORDS['geography.468']], ['sub', WORDS['geography.469']]] }), field('tc-s', WORDS['geography.470'], 'number', 50, { min: 0, max: 100, step: 5 })), cv, o);
    const INFO = { comp: [WORDS['geography.471'], WORDS['geography.472']], tens: [WORDS['geography.473'], WORDS['geography.474']], shear: [WORDS['geography.475'], WORDS['geography.476']], sub: [WORDS['geography.477'], WORDS['geography.478']] };
    wire(body, () => { const f = $('tc-f').value, s = num('tc-s') / 100, x = cv.getContext('2d'); x.clearRect(0, 0, 640, 300); x.fillStyle = '#e8f1fb'; x.fillRect(0, 0, 640, 300);
      const lay = (off, throw_) => { for (let i = 0; i < 5; i++) { x.fillStyle = LAY[i]; x.beginPath(); for (let px = 0; px <= 640; px += 8) { const y = 130 + i * 34 + off(px, i); px ? x.lineTo(px, y) : x.moveTo(px, y); } for (let px = 640; px >= 0; px -= 8) { const y = 130 + (i + 1) * 34 + off(px, i + 1); x.lineTo(px, y); } x.fill(); } };
      if (f === 'comp') { const A = s * 70; lay((px, i) => -A * Math.sin(px / 640 * 3 * Math.PI) * Math.sin(px / 640 * Math.PI) * (1 - i * 0.08)); if (s > 0.8) { x.strokeStyle = '#222'; x.lineWidth = 3; x.beginPath(); x.moveTo(250, 70); x.lineTo(420, 290); x.stroke(); } }
      else if (f === 'tens') { const t = s * 60; lay((px, i) => px > 230 && px < 410 ? t : (px > 410 ? 0 : 0) + 0); x.strokeStyle = '#222'; x.lineWidth = 3; x.beginPath(); x.moveTo(230, 60); x.lineTo(230 + 30, 300); x.moveTo(410, 60); x.lineTo(410 - 30, 300); x.stroke(); }
      else if (f === 'shear') { x.fillStyle = '#a6c27a'; x.fillRect(0, 100, 640, 180); x.fillStyle = '#8ea866'; x.fillRect(0, 100, 640, 30); x.strokeStyle = '#222'; x.lineWidth = 4; x.beginPath(); x.moveTo(320, 100); x.lineTo(320, 280); x.stroke(); x.fillStyle = '#d4493f'; const m = 10 + s * 60; x.fillRect(320 - 20 - m, 120, 18, 12); x.fillRect(320 + 2 + m, 140, 18, 12); x.fillStyle = '#222'; x.fillText(WORDS['geography.479'] + Math.round(s * 5 * 10) / 10 + WORDS['geography.480'], 20, 30); x.fillStyle = '#9ccc65'; x.fillRect(20, 160, 300 - 20 - m, 16); x.fillRect(320 + m, 190, 300, 16); }
      else { x.fillStyle = '#4a9fe0'; x.fillRect(0, 120, 300, 180); x.fillStyle = '#b97b4b'; x.beginPath(); x.moveTo(300, 120); x.lineTo(640, 120); x.lineTo(640, 300); x.lineTo(300, 300); x.fill(); x.fillStyle = '#6f6f7f'; x.beginPath(); x.moveTo(0, 230); x.lineTo(300, 250); x.lineTo(640, 300); x.lineTo(640, 300); x.lineTo(0, 300); x.fill(); x.fillStyle = '#7a5230'; const vh = 20 + s * 90; x.beginPath(); x.moveTo(430, 120); x.lineTo(480, 120 - vh); x.lineTo(530, 120); x.fill(); if (s > 0.3) { x.fillStyle = '#d4493fcc'; x.beginPath(); x.moveTo(480, 120 - vh); x.lineTo(470, 120 - vh - 40 * s); x.lineTo(500, 120 - vh - 30 * s); x.fill(); } x.fillStyle = '#222'; x.fillText('trench', 285, 240); x.fillText(WORDS['geography.481'], 30, 270); x.fillText(WORDS['geography.482'], 450, 250); }
      o.replaceChildren(h('div', { text: INFO[f][1] + '. ' + INFO[f][0] }), note(WORDS['geography.483'])); });
  });

  geoLab('slope', WORDS['geography.484'], { eswatini: WORDS['geography.485'], caps: WORDS['geography.486'] }, body => {
    body.append(h('p', {}, WORDS['geography.487']));
    const o = out(), cv = canvas('sl-cv', 640, 260, WORDS['geography.488']);
    body.append(h('div', { class: 'row' }, field('sl-b', WORDS['geography.489'], 'number', 30, { min: 5, max: 60, step: 1 }), field('sl-z', WORDS['geography.490'], 'number', 2, { min: 0.5, max: 6, step: 0.5 }), field('sl-m', WORDS['geography.491'], 'number', 0.5, { min: 0, max: 1, step: 0.1 }), field('sl-c', WORDS['geography.492'], 'number', 5, { min: 0, max: 30, step: 1 }), field('sl-p', WORDS['geography.493'], 'number', 32, { min: 15, max: 45, step: 1 })), cv, o);
    const FOS = (b, z, m, c, p) => { const g = 18, gw = 9.81, r = b * Math.PI / 180, u = m * gw * z * Math.cos(r) ** 2; return (c + (g * z * Math.cos(r) ** 2 - u) * Math.tan(p * Math.PI / 180)) / (g * z * Math.sin(r) * Math.cos(r)); };
    wire(body, () => { const b = num('sl-b'), z = num('sl-z'), m = num('sl-m'), c = num('sl-c'), p = num('sl-p'), f = FOS(b, z, m, c, p), xs = [], d = [], w = []; for (let a = 5; a <= 60; a += 1) { xs.push(a - 5); d.push(Math.min(FOS(a, z, 0, c, p), 6)); w.push(Math.min(FOS(a, z, 1, c, p), 6)); }
      lineChart(cv, [{ name: 'dry soil', color: C.green, xs, ys: d, width: 2 }, { name: 'saturated soil', color: C.red, xs, ys: w, width: 2 }, { name: 'FoS = 1 (failure)', color: '#333', xs: [0, 55], ys: [1, 1], dash: [4, 3] }], { xlabel: WORDS['geography.494'], xfmt: v => v + 5, ymin: 0, ymax: 6, label: WORDS['geography.495'] });
      o.replaceChildren(h('div', { text: WORDS['geography.496'] + f.toFixed(2) + ': ' + (f > 1.3 ? 'stable.' : f > 1 ? WORDS['geography.497'] : WORDS['geography.498']) }), h('div', { text: WORDS['geography.499'] }), note(WORDS['geography.500'])); });
  });

  geoLab('coasts', WORDS['geography.501'], { eswatini: WORDS['geography.502'], caps: WORDS['geography.503'] }, body => {
    body.append(h('p', {}, WORDS['geography.504']));
    const o = out(), cv = canvas('co-cv', 640, 240, WORDS['geography.505']), cv2 = canvas('co-cv2', 640, 160, WORDS['geography.506']);
    body.append(h('div', { class: 'row' }, field('co-a', WORDS['geography.507'], 'number', 30, { min: 0, max: 90, step: 5 }), field('co-r', WORDS['geography.508'], 'number', 3, { min: 1, max: 5, step: 1 }), field('co-e', WORDS['geography.509'], 'number', 3, { min: 1, max: 5, step: 1 }), field('co-y', 'Years', 'number', 200, { min: 0, max: 2000, step: 50 })), cv, cv2, o);
    wire(body, () => { const a = num('co-a'), r = num('co-r'), e = num('co-e'), y = num('co-y'), xs = [], ys = []; for (let t = 0; t <= 90; t += 2) { xs.push(t); ys.push(Math.sin(2 * t * Math.PI / 180)); }
      lineChart(cv, [{ name: 'sand moved along the beach (relative)', color: C.teal, xs, ys, width: 2.5 }, { name: 'your angle', color: '#333', xs: [a, a], ys: [0, Math.sin(2 * a * Math.PI / 180)], dash: [4, 3] }], { xlabel: WORDS['geography.510'], ymin: 0, ymax: 1.1, label: WORDS['geography.505'] });
      const rate = e / r, stage = Math.min(4, Math.floor(y * rate / 500)), names = [WORDS['geography.511'], 'Cave', 'Arch', 'Stack', 'Stump'];
      const x = cv2.getContext('2d'); x.clearRect(0, 0, 640, 160); x.fillStyle = '#4a9fe0'; x.fillRect(0, 100, 640, 60); x.fillStyle = '#9a8b6b';
      if (stage === 0) { x.fillRect(100, 40, 130, 70); } else if (stage === 1) { x.fillRect(100, 40, 130, 70); x.fillStyle = '#222'; x.beginPath(); x.arc(165, 100, 18, Math.PI, 0); x.fill(); } else if (stage === 2) { x.fillRect(100, 40, 130, 70); x.fillStyle = '#4a9fe0'; x.beginPath(); x.arc(165, 102, 28, Math.PI, 0); x.fill(); } else if (stage === 3) { x.fillRect(110, 30, 25, 80); } else { x.fillRect(110, 88, 30, 24); }
      x.fillStyle = '#222'; x.font = '14px sans-serif'; x.fillText('After ' + y + ' years: ' + names[stage], 12, 24);
      const peak = Math.abs(a - 45) < 6; o.replaceChildren(h('div', { text: WORDS['geography.512'] + a + WORDS['geography.513'] + Math.round(Math.sin(2 * a * Math.PI / 180) * 100) + WORDS['geography.514'] + (peak ? WORDS['geography.515'] : '.') }), h('div', { text: WORDS['geography.516'] + (rate).toFixed(2) + WORDS['geography.517'] }), note(WORDS['geography.518'])); });
  });

  geoLab('soil', WORDS['geography.519'], { eswatini: WORDS['geography.520'], caps: WORDS['geography.521'] }, body => {
    body.append(h('p', {}, WORDS['geography.522']));
    const o = out(), cv = canvas('so-cv', 560, 220, WORDS['geography.523']);
    body.append(h('div', { class: 'row' }, field('so-r', WORDS['geography.524'], 'number', 800, { min: 100, max: 2500, step: 50 }), field('so-k', WORDS['geography.525'], 'select', '0.25', { options: [['0.10', WORDS['geography.526']], ['0.25', 'loam'], ['0.40', WORDS['geography.527']], ['0.30', WORDS['geography.528']]] }), field('so-s', 'Slope (%)', 'number', 12, { min: 0, max: 60, step: 1 }), field('so-l', WORDS['geography.529'], 'number', 60, { min: 10, max: 300, step: 10 }), field('so-c', 'Cover', 'select', '0.15', { options: [['0.003', WORDS['geography.530']], ['0.04', WORDS['geography.531']], ['0.15', WORDS['geography.532']], ['0.35', WORDS['geography.533']], ['0.6', WORDS['geography.534']]] }), field('so-p', WORDS['geography.535'], 'select', '1', { options: [['1', WORDS['geography.536']], ['0.5', WORDS['geography.537']], ['0.25', WORDS['geography.538']]] })), cv, o);
    const idx = (r, k, s, l, c, p) => (r / 700) * k * Math.sqrt(l / 22.1) * (0.065 + 0.045 * s + 0.0065 * s * s) * c * p;
    wire(body, () => { const r = num('so-r'), k = +$('so-k').value, s = num('so-s'), l = num('so-l'), c = +$('so-c').value, p = +$('so-p').value, v = idx(r, k, s, l, c, p), base = idx(r, k, s, l, 0.003, 1), worst = idx(r, k, s, l, 0.6, 1);
      const cls = v < 0.05 ? 'low' : v < 0.3 ? 'moderate' : v < 1 ? 'high' : WORDS['geography.539']; bars(cv, ['forest/grass', WORDS['geography.540'], WORDS['geography.534']], [{ name: 'relative soil loss', color: C.red, values: [base, v, worst] }], { ymax: Math.max(worst, v, 0.01) * 1.1, label: WORDS['geography.541'], yfmt: x => x.toFixed(2) });
      o.replaceChildren(h('div', { text: WORDS['geography.542'] + cls + '. Your field loses about ' + (v / worst * 100).toFixed(0) + WORDS['geography.543'] }), h('div', { text: WORDS['geography.544'] }), note(WORDS['geography.545'])); });
    body.append(h('h4', { text: WORDS['geography.546'] }), table(['Horizon', WORDS['geography.547']], [['O', WORDS['geography.548']], ['A', WORDS['geography.549']], ['E', WORDS['geography.550']], ['B', WORDS['geography.551']], ['C', WORDS['geography.552']], ['R', WORDS['geography.553']]]));
  });
})();
