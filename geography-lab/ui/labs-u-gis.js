(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoExtend('gis', {
    title: WORDS['geography.1890'],
    model: body => {
      body.append(h('p', {}, WORDS['geography.1891']));
      const cv = canvas('gi2-cv', 400, 200, WORDS['geography.1892']), s = h('select', { id: 'gi-cell' }, ...[['0', WORDS['geography.1893']], ['10', WORDS['geography.1894']], ['25', WORDS['geography.1895']], ['50', WORDS['geography.1896']]].map(([v, t]) => h('option', { value: v, text: t })));
      const pts = [[10, 30], [90, 60], [150, 130], [240, 110], [310, 160], [390, 175]];
      const draw = () => { const x = cv.getContext('2d'), c = +s.value; x.fillStyle = '#f4f1e1'; x.fillRect(0, 0, 400, 200);
        if (c) { x.fillStyle = '#2f7de1'; const seen = new Set(); for (let i = 1; i < pts.length; i++) for (let t = 0; t <= 1; t += 0.01) seen.add(Math.floor((pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t) / c) + ',' + Math.floor((pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t) / c)); for (const k of seen) { const [a, b] = k.split(',').map(Number); x.fillRect(a * c, b * c, c - 1, c - 1); } }
        else { x.strokeStyle = '#2f7de1'; x.lineWidth = 3; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); x.fillStyle = '#c0392b'; for (const [a, b] of pts) { x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); } } };
      s.onchange = draw; body.append(h('label', {}, WORDS['geography.1897'], h('br'), s), h('div', { class: 'mapwrap' }, cv)); draw();
      body.append(h('h4', { text: WORDS['geography.1898'] }), h('p', {}, WORDS['geography.1899']));
      geoCalc(body, [['gi-len', WORDS['geography.1900'], 1, 0, 1000], ['gi-w', WORDS['geography.1901'], 100, 0, 5000]], (l, w) => `Buffer area: about ${M.bufferKm2(l, w).toFixed(3)} km², counting the rounded ends.`);
      body.append(h('h4', { text: WORDS['geography.1902'] }));
      const PLOTS = [['Plot A', 'maize', 4], ['Plot B', WORDS['geography.1903'], 12], ['Plot C', 'maize', 1], ['Plot D', 'grazing', 20]];
      geoPick(body, 'gi-q', 'Query', [[WORDS['geography.1904'], () => true], [WORDS['geography.1905'], p => p[1] === 'maize'], [WORDS['geography.1906'], p => p[2] > 3], [WORDS['geography.1907'], p => p[1] === 'maize' && p[2] > 3]], ([, f]) => window.GEO.table(['Plot', 'Use', 'Hectares'], PLOTS.filter(f)));
    },
    cards: [
      [WORDS['geography.1908'], [WORDS['geography.1909'], WORDS['geography.1910'], WORDS['geography.1911'], WORDS['geography.1912']]],
      [WORDS['geography.1913'], [WORDS['geography.1914'], WORDS['geography.1915'], WORDS['geography.1916'], WORDS['geography.1917']]],
      [WORDS['geography.1918'], [WORDS['geography.1919'], WORDS['geography.1920'], WORDS['geography.1921']]],
      [WORDS['geography.1922'], [WORDS['geography.1923'], WORDS['geography.1924'], WORDS['geography.1925'], WORDS['geography.1926']]],
      [WORDS['geography.1927'], [WORDS['geography.1928'], WORDS['geography.1929']]]
    ],
    lesson: { title: WORDS['geography.1930'], notes: [WORDS['geography.1931'], WORDS['geography.1932'], WORDS['geography.1933']], quiz: [[WORDS['geography.1934'], WORDS['geography.1935'], [WORDS['geography.1936'], WORDS['geography.1937'], 'a buffer']], [WORDS['geography.1938'], WORDS['geography.1939'], [WORDS['geography.1940'], 'a node', 'a buffer']], [WORDS['geography.1941'], 'a buffer', ['a query', 'a pixel', 'a key']]] },
    exams: [
      ['x-gi1', 3, [WORDS['geography.1942']], WORDS['geography.1943'], WORDS['geography.1944'], [WORDS['geography.1945'], WORDS['geography.1946'], WORDS['geography.1947']]],
      ['x-gi2', 3, [WORDS['geography.1452']], 'Resolution', WORDS['geography.1948'], [WORDS['geography.1949'], WORDS['geography.1950'], WORDS['geography.1951']]],
      ['x-gi3', 3, [WORDS['geography.1457']], 'Buffering', WORDS['geography.1952'], [WORDS['geography.1953'], WORDS['geography.1954'], WORDS['geography.1955']]],
      ['x-gi4', 3, [WORDS['geography.1457']], WORDS['geography.1956'], WORDS['geography.1957'], [WORDS['geography.1958'], WORDS['geography.1959'], WORDS['geography.1960']]]
    ]
  });
})();
