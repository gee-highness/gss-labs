(function () {
  const { h, canvas, table } = window.GEO, M = window.GEO_MODEL;
  const KINDS = ['Line graph', 'Bar graph', 'Compound bar graph', 'Histogram', 'Pie chart', 'Doughnut graph', 'Pictogram', 'Scatter graph', 'Dispersion graph', 'Triangular graph', 'Radial graph', 'Kite graph', 'Choropleth map', 'Isoline map', 'Flow line map', 'Desire line map', WORDS['geography.2044']];
  const USE = [[WORDS['geography.2045'], WORDS['geography.13']], [WORDS['geography.2046'], WORDS['geography.2047']], [WORDS['geography.2048'], WORDS['geography.2049']], [WORDS['geography.2050'], WORDS['geography.2051']], [WORDS['geography.2052'], WORDS['geography.2053']], [WORDS['geography.2054'], WORDS['geography.2055']], [WORDS['geography.2056'], WORDS['geography.2057']], [WORDS['geography.2058'], WORDS['geography.2059']], [WORDS['geography.2060'], WORDS['geography.2061']], [WORDS['geography.2062'], WORDS['geography.2063']], [WORDS['geography.2064'], WORDS['geography.2065']], [WORDS['geography.2066'], WORDS['geography.2067']], [WORDS['geography.2068'], WORDS['geography.2069']], [WORDS['geography.2070'], WORDS['geography.2071']], [WORDS['geography.2072'], WORDS['geography.2073']], [WORDS['geography.2074'], WORDS['geography.2075']], [WORDS['geography.2076'], WORDS['geography.2077']]];
  function sketch(cv, k) {
    const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 200); x.strokeStyle = '#333'; x.lineWidth = 2; x.fillStyle = '#2f7de1';
    const axes = () => { x.beginPath(); x.moveTo(30, 10); x.lineTo(30, 175); x.lineTo(285, 175); x.stroke(); }, line = p => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }, box = (a, b, c, d, f) => { x.fillStyle = f || '#2f7de1'; x.fillRect(a, b, c, d); }, dot = (a, b, r, f) => { x.fillStyle = f || '#2f7de1'; x.beginPath(); x.arc(a, b, r || 4, 0, 7); x.fill(); };
    const V = [60, 100, 80, 140, 110];
    if (k === 'Line graph') { axes(); line(V.map((v, i) => [50 + i * 55, 175 - v])); }
    else if (k === 'Bar graph' || k === 'Histogram') { axes(); const gap = k === 'Histogram' ? 0 : 14; V.forEach((v, i) => { box(32 + i * 50, 175 - v, 50 - gap - 1, v); }); }
    else if (k === 'Compound bar graph') { axes(); [[50, 60, 30], [70, 40, 40], [30, 50, 80]].forEach((s, i) => { let y = 175; s.forEach((v, j) => { y -= v; box(60 + i * 75, y, 40, v, ['#2f7de1', '#e08a00', '#1a9850'][j]); }); }); }
    else if (k === 'Pie chart' || k === 'Doughnut graph') { let a = -Math.PI / 2; [0.5, 0.3, 0.2].forEach((s, i) => { x.beginPath(); x.moveTo(150, 100); x.arc(150, 100, 80, a, a += s * 2 * Math.PI); x.closePath(); x.fillStyle = ['#2f7de1', '#e08a00', '#1a9850'][i]; x.fill(); }); if (k === 'Doughnut graph') dot(150, 100, 40, '#fff'); }
    else if (k === 'Pictogram') [5, 3, 4].forEach((n, i) => { for (let j = 0; j < n; j++) { const a = 40 + j * 45, b = 35 + i * 55; box(a, b + 10, 24, 18); x.beginPath(); x.moveTo(a - 3, b + 10); x.lineTo(a + 12, b); x.lineTo(a + 27, b + 10); x.fill(); } });
    else if (k === 'Scatter graph') { axes(); [[50, 150], [80, 140], [100, 110], [130, 115], [160, 90], [190, 70], [220, 75], [250, 40]].forEach(p => dot(...p)); }
    else if (k === 'Dispersion graph') { axes(); [20, 45, 60, 65, 72, 80, 84, 90, 110, 150].forEach((v, i) => dot(80 + (i % 2) * 8, 175 - v)); [50, 90, 95, 100, 104, 108, 115, 120, 125].forEach((v, i) => dot(200 + (i % 2) * 8, 175 - v)); }
    else if (k === 'Triangular graph') { line([[60, 175], [240, 175], [150, 20], [60, 175]]); x.lineWidth = 0.5; [1, 2, 3].forEach(i => { const t = i / 4; line([[60 + 90 * t, 175 - 155 * t], [240 - 90 * t, 175 - 155 * t]]); line([[60 + 180 * t, 175], [150 + 90 * t, 20 + 155 * t]]); line([[240 - 180 * t, 175], [150 - 90 * t, 20 + 155 * t]]); }); dot(140, 120, 6, '#c0392b'); }
    else if (k === 'Radial graph') [30, 50, 80, 40, 20, 60, 45, 35].forEach((v, i) => { const a = i * Math.PI / 4 - Math.PI / 2; x.beginPath(); x.moveTo(150, 100); x.arc(150, 100, v, a - 0.3, a + 0.3); x.closePath(); x.fillStyle = '#2f7de1'; x.fill(); });
    else if (k === 'Kite graph') { x.beginPath(); const w = [2, 10, 30, 45, 25, 8, 2]; w.forEach((v, i) => i ? x.lineTo(30 + i * 40, 100 - v) : x.moveTo(30, 100 - v)); for (let i = 6; i >= 0; i--) x.lineTo(30 + i * 40, 100 + w[i]); x.fill(); }
    else if (k === 'Choropleth map') ['#cfe0fb', '#8fb4f0', '#2f7de1', '#8fb4f0', '#143d7a', '#cfe0fb'].forEach((c, i) => { box(30 + (i % 3) * 82, 20 + Math.floor(i / 3) * 82, 80, 80, c); });
    else if (k === 'Isoline map') [30, 55, 80].forEach((r, i) => { x.beginPath(); x.ellipse(150, 100, r * 1.6, r, 0, 0, 7); x.stroke(); x.fillStyle = '#000'; x.fillText(String(30 - i * 10), 150 + r * 1.6 - 4, 100); });
    else if (k === 'Flow line map') { [[40, 40, 12], [260, 50, 5], [70, 170, 3], [250, 160, 8]].forEach(([a, b, w]) => { x.lineWidth = w; line([[a, b], [150, 100]]); }); dot(150, 100, 10, '#c0392b'); }
    else if (k === 'Desire line map') { x.lineWidth = 1; [[40, 40], [60, 90], [90, 25], [260, 50], [70, 170], [200, 180], [250, 130]].forEach(p => { line([p, [150, 100]]); dot(...p, 3); }); dot(150, 100, 10, '#c0392b'); }
    else { x.fillStyle = '#cfe0fb'; x.beginPath(); [[60, 50], [160, 20], [255, 70], [230, 160], [120, 185], [40, 130]].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.fill(); dot(150, 100, 10, '#c0392b'); }
  }
  geoExtend('graphs', {
    title: WORDS['geography.2078'],
    model: body => {
      const cv = canvas('gr2-cv', 300, 200, WORDS['geography.2079']), say = h('p', { role: 'status' }), s = h('select', { id: 'gr2-kind' }, ...KINDS.map((k, i) => h('option', { value: i, text: k })));
      const draw = () => { const i = +s.value; sketch(cv, KINDS[i]); cv.setAttribute('aria-label', WORDS['geography.2080'] + KINDS[i].toLowerCase()); say.textContent = KINDS[i] + ' shows ' + USE[i][0] + '. Example: ' + USE[i][1] + '.'; };
      s.onchange = draw; body.append(h('label', {}, 'Type ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
      body.append(h('h4', { text: WORDS['geography.2081'] }));
      geoCalc(body, [['gr2-part', 'Part', 25, 0, 1000000], ['gr2-all', 'Total', 100, 1, 1000000]], (p, t) => p > t ? WORDS['geography.2082'] : `Angle: ${M.graphAngle(p, t).toFixed(1)}°.`);
    },
    cards: [
      [WORDS['geography.2083'], [WORDS['geography.2084'], WORDS['geography.2085'], WORDS['geography.2086'], WORDS['geography.2087'], WORDS['geography.2088']]],
      [WORDS['geography.2089'], KINDS.map((k, i) => k + ': ' + USE[i][0] + '.')],
      [WORDS['geography.2090'], [WORDS['geography.2091'], WORDS['geography.2092'], WORDS['geography.2093'], WORDS['geography.2094']]],
      [WORDS['geography.2095'], [WORDS['geography.2096'], WORDS['geography.2097'], WORDS['geography.2098']]],
      [WORDS['geography.2099'], [WORDS['geography.2100'], WORDS['geography.2101'], WORDS['geography.2102']]]
    ],
    lesson: { title: WORDS['geography.2103'], both: 1, notes: [WORDS['geography.2104'], WORDS['geography.2105'], WORDS['geography.2106']], quiz: [['25% of a pie chart is', '90°', ['25°', '45°', '120°']], [WORDS['geography.2107'], WORDS['geography.2108'], [WORDS['geography.2109'], WORDS['geography.2110'], WORDS['geography.2111']]], [WORDS['geography.2112'], 'histogram', [WORDS['geography.2113'], 'pictogram', WORDS['geography.2114']]]] },
    exams: [
      ['x-gp1', 3, [WORDS['geography.2115'], WORDS['geography.1878']], WORDS['geography.2116'], WORDS['geography.2117'], [WORDS['geography.2118'], WORDS['geography.2119'], WORDS['geography.2120']]],
      ['x-gp2', 3, [WORDS['geography.2115']], 'Pie chart', WORDS['geography.2121'], [WORDS['geography.2122'], WORDS['geography.2123'], '= 90° (1)']],
      ['x-gp3', 3, [WORDS['geography.2115']], WORDS['geography.2124'], WORDS['geography.2125'], [WORDS['geography.2126'], WORDS['geography.2127'], WORDS['geography.2128']]],
      ['x-gp4', 3, [WORDS['geography.2129']], 'Conclusion', WORDS['geography.2130'], [WORDS['geography.2131'], WORDS['geography.2132'], WORDS['geography.2133']]],
      ['x-gp5', 3, [WORDS['geography.2129']], 'Evaluate', WORDS['geography.2134'], [WORDS['geography.2135'], WORDS['geography.2136'], WORDS['geography.2137']]],
      ['x-gp6', 3, [WORDS['geography.2129']], 'Recommendations', WORDS['geography.2138'], [WORDS['geography.2139'], WORDS['geography.2140'], WORDS['geography.2141']]],
      ['x-gp7', 3, [WORDS['geography.1878']], WORDS['geography.2142'], WORDS['geography.2143'], [WORDS['geography.2144'], WORDS['geography.2145'], WORDS['geography.2146']]]
    ]
  });
})();
