ML.lab({ id: 'area', area: 'meas', title: WORDS['math.1237'],
  about: WORDS['math.1238'],
  in: [['s', 'Shape', ['rectangle', 'triangle', 'circle', 'parallelogram', 'trapezium', 'sector', 'rectangle with a semicircle']], ['a', WORDS['math.1239'], 7, 0.1, 1000, 'any'], ['b', WORDS['math.1240'], 5, 0.1, 1000, 'any'], ['c', WORDS['math.1241'], 3, 0.1, 1000, 'any'], ['t', WORDS['math.1242'], 90, 1, 360]],
  run: v => { const { f } = ML.u, { s, a, b, c, t } = v, PI = Math.PI; let A, P, how, items, box = [-1, -1, a + 1, b + 1];
    if (s === 'rectangle') { A = a * b; P = 2 * (a + b); how = WORDS['math.1243']; items = [['rect', 0, 0, a, b]]; }
    if (s === 'triangle') { A = a * b / 2; P = a + Math.hypot(a / 2, b) * 2; how = WORDS['math.1244']; items = [['poly', [[0, 0], [a, 0], [a / 2, b]]], ['line', a / 2, 0, a / 2, b, 'd']]; }
    if (s === 'circle') { A = PI * a * a; P = 2 * PI * a; how = WORDS['math.1245']; items = [['circle', 0, 0, a, 's'], ['line', 0, 0, a, 0]]; box = [-a * 1.1, -a * 1.1, a * 1.1, a * 1.1]; }
    if (s === 'parallelogram') { const off = b / 2; A = a * b; P = 2 * (a + Math.hypot(off, b)); how = WORDS['math.1246']; items = [['poly', [[0, 0], [a, 0], [a + off, b], [off, b]]], ['line', off, 0, off, b, 'd']]; box = [-1, -1, a + off + 1, b + 1]; }
    if (s === 'trapezium') { const off = (a - c) / 2; A = (a + c) * b / 2; P = a + c + 2 * Math.hypot(off, b); how = WORDS['math.1247']; const lo = Math.min(0, off); items = [['poly', [[0, 0], [a, 0], [off + c, b], [off, b]]]]; box = [lo - 1, -1, Math.max(a, off + c) + 1, b + 1]; }
    if (s === 'sector') { A = t / 360 * PI * a * a; const arc = t / 360 * 2 * PI * a; P = t === 360 ? arc : arc + 2 * a; how = WORDS['math.1248'] + f(arc, 3) + '. Area = θ/360 × πr².'; items = [['sector', 0, 0, a, 0, t]]; box = [-a * 1.1, -a * 1.1, a * 1.1, a * 1.1]; }
    if (s === 'rectangle with a semicircle') { A = a * b + PI * b * b / 8; P = 2 * a + b + PI * b / 2; how = WORDS['math.1249']; items = [['rect', 0, 0, a, b], ['sector', a, b / 2, b / 2, -90, 90]]; box = [-1, -1, a + b / 2 + 1, b + 1]; }
    const w = box[2] - box[0], h = box[3] - box[1]; if (h > w) { box[0] -= (h - w) / 2; box[2] += (h - w) / 2; } if (w > 3 * h) { box[1] -= (w / 3 - h) / 2; box[3] += (w / 3 - h) / 2; }
    return { say: ['Area = ' + f(A, 2) + WORDS['math.1250'], 'Perimeter = ' + f(P, 2) + ' units.', how], svg: { box, alt: s, items } };
  },
  steps: [WORDS['math.1251'], WORDS['math.1252'], WORDS['math.1253'], WORDS['math.1254'], WORDS['math.1255'], WORDS['math.1256']],
  cp: [[WORDS['math.1257'], ['24', '20', '10', '12']], [WORDS['math.1258'], ['20', '24', '10', '28']]],
  qs: [WORDS['math.1259'],
    WORDS['math.1260'],
    WORDS['math.1261'],
    WORDS['math.1262'],
    WORDS['math.1263'],
    WORDS['math.1264'],
    WORDS['math.1265'],
    WORDS['math.1266'],
    WORDS['math.1267'],
    WORDS['math.1268'],
    WORDS['math.1269'],
    WORDS['math.1270'],
    WORDS['math.1271'],
    WORDS['math.1272']] });
