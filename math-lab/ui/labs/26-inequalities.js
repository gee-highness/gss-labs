ML.lab({ id: 'inequalities', area: 'alg', title: WORDS['math.637'],
  about: WORDS['math.638'],
  in: [['a', 'a', -2, -100, 100], ['b', 'b', 0, -1000, 1000], ['c', 'c', 6, -1000, 1000], ['cap', 'Region: x + y ≤', 10, 1, 1000], ['mx', 'x ≤', 6, 0, 1000], ['p', WORDS['math.639'], 3, 0, 100], ['q', WORDS['math.640'], 2, 0, 100]],
  run: v => { const { f } = ML.u, { a, b, c, cap, mx, p, q } = v, say = [];
    if (!a) say.push(b < c ? WORDS['math.641'] : WORDS['math.642']);
    else say.push(WORDS['math.643'] + (a > 0 ? '<' : '>') + ' ' + f((c - b) / a, 4) + '.' + (a < 0 ? WORDS['math.644'] : ''));
    const m = Math.min(mx, cap), corners = [[0, 0], [m, 0], [m, cap - m], [0, cap]], vals = corners.map(([x, y]) => p * x + q * y), best = Math.max(...vals), at = corners[vals.indexOf(best)];
    say.push(WORDS['math.645'] + f(p) + 'x + ' + f(q) + 'y is ' + f(best) + ' at (' + f(at[0]) + ' ; ' + f(at[1]) + ').');
    return { say, svg: { box: [-cap * 0.1, -cap * 0.1, cap * 1.15, cap * 1.15], grid: true, alt: WORDS['math.646'], items: [['poly', corners], ...corners.map(([x, y]) => ['dot', x, y])] }, table: { head: ['Corner', 'Profit'], rows: corners.map(([x, y], i) => ['(' + f(x) + ' ; ' + f(y) + ')', f(vals[i])]) } };
  },
  steps: [WORDS['math.647'], WORDS['math.648'], WORDS['math.649'], WORDS['math.650'], WORDS['math.651']],
  cp: [['Solve −2x < 6.', ['x > −3', 'x < −3', 'x > 3', 'x < 3']], [WORDS['math.652'], ['y < 2x + 1', 'y ≤ 2x + 1', 'y = 2x + 1', 'y ≥ 2x + 1']]],
  qs: [WORDS['math.653'],
    WORDS['math.654'],
    WORDS['math.655'],
    WORDS['math.656'],
    WORDS['math.657'],
    WORDS['math.658'],
    WORDS['math.659']] });
