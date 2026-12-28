ML.lab({ id: 'probability', area: 'data', title: 'Probability',
  about: WORDS['math.1555'],
  in: [['ex', 'Experiment', ['roll an even number', 'roll a six', 'toss heads', 'spin red on 1 of 4']], ['n', WORDS['math.1556'], 100, 1, 100000], ['seed', WORDS['math.1557'], 7, 1, 100000]],
  run: v => { const { f, frac } = ML.u, P = { 'roll an even number': [3, 6], 'roll a six': [1, 6], 'toss heads': [1, 2], 'spin red on 1 of 4': [1, 4] }[v.ex], p = P[0] / P[1];
    let s = v.seed % 2147483646 || 1; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647; let hit = 0; const xs = [], ys = [], step = Math.max(1, Math.floor(v.n / 100));
    for (let i = 1; i <= v.n; i++) { if (rnd() < p) hit++; if (i % step === 0 || i === v.n) { xs.push(i); ys.push(hit / i); } }
    return { say: ['Theory: P = ' + frac(P[0], P[1]) + ' = ' + f(p, 4) + '. P(not) = ' + frac(P[1] - P[0], P[1]) + '.', 'In ' + f(v.n) + WORDS['math.1558'] + f(hit) + WORDS['math.1559'] + f(hit / v.n, 4) + '.', WORDS['math.1560'] + f(v.n * p, 1) + '.'],
      line: { series: [{ name: 'Relative frequency', xs, ys }, { name: 'Theory', xs: [0, v.n], ys: [p, p], dash: [5, 4] }], o: { xlabel: 'Trials', label: WORDS['math.1561'], ymin: 0, ymax: 1, xmax: v.n } } };
  },
  steps: [WORDS['math.1562'], WORDS['math.1563'], 'P(not A) = 1 − P(A).', WORDS['math.1564'], WORDS['math.1565'], WORDS['math.1566']],
  cp: [[WORDS['math.1567'], ['1/2', '1/3', '1/6', '2/3']], [WORDS['math.1568'], ['0.7', '0.3', '1.3', '0']]],
  qs: [WORDS['math.1569'],
    WORDS['math.1570'],
    WORDS['math.1571'],
    WORDS['math.1572'],
    WORDS['math.1573'],
    WORDS['math.1574'],
    WORDS['math.1575'],
    WORDS['math.1576'],
    WORDS['math.1577'],
    WORDS['math.1578'],
    WORDS['math.1579']] });
