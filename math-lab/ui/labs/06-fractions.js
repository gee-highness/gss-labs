ML.lab({ id: 'fractions', area: 'num', title: WORDS['math.119'],
  about: WORDS['math.120'],
  in: [['a', WORDS['math.121'], 2, 0, 100], ['b', WORDS['math.122'], 3, 1, 100], ['c', WORDS['math.123'], 3, 0, 100], ['d', WORDS['math.124'], 4, 1, 100], ['n', WORDS['math.125'], 24, 0, 100000]],
  run: v => { const { f, frac, need } = ML.u, { a, b, c, d, n } = v; need(b !== 0 && d !== 0, WORDS['math.126']);
    const x = a / b, y = c / d, sign = Math.abs(x - y) < 1e-12 ? WORDS['math.127'] : x < y ? WORDS['math.128'] : WORDS['math.129'];
    const bar = (p, q, yy) => [['rect', 0, yy, 1, 0.6, 'l'], ['rect', 0, yy, Math.min(1, p / q), 0.6, 's'], ...(q <= 24 ? Array.from({ length: q - 1 }, (_, i) => ['line', (i + 1) / q, yy, (i + 1) / q, yy + 0.6]) : [])];
    return { say: [a + '/' + b + ' ' + sign + ' ' + c + '/' + d + '.', a + '/' + b + ' of ' + f(n) + ' = ' + f(a * n / b, 2) + '.', WORDS['math.130'] + [2, 3, 4].map(k => a * k + '/' + b * k).join(', ') + '. Simplest form: ' + frac(a, b) + '. Decimal: ' + f(x, 4) + '. Percentage: ' + f(100 * x, 2) + '%.'],
      svg: { box: [-0.02, -0.1, 1.02, 1.6], tall: 130, alt: WORDS['math.131'], items: [...bar(a, b, 0.9), ...bar(c, d, 0)] } };
  },
  steps: [WORDS['math.132'], WORDS['math.133'], WORDS['math.134'], WORDS['math.135'], WORDS['math.136']],
  cp: [[WORDS['math.137'], ['4/8', '2/3', '3/5', '1/4']], [WORDS['math.138'], ['15', '12', '16', '5']]],
  qs: [WORDS['math.139'],
    WORDS['math.140'],
    WORDS['math.141'],
    WORDS['math.142'],
    WORDS['math.143'],
    WORDS['math.144'],
    WORDS['math.145'],
    WORDS['math.146'],
    WORDS['math.147']] });
