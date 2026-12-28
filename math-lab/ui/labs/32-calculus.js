ML.lab({ id: 'calculus', area: 'alg', title: WORDS['math.804'],
  about: WORDS['math.805'],
  in: [['a', WORDS['math.806'], 0, -10, 10, 'any'], ['b', 'b', 1, -20, 20, 'any'], ['c', 'c', 0, -50, 50, 'any'], ['d', 'd', 0, -50, 50, 'any'], ['x', WORDS['math.807'], 3, -10, 10, 'any'], ['h', WORDS['math.808'], 0.001, 0.000001, 2, 'any']],
  run: v => { const { f, poly, range, term } = ML.u, { a, b, c, d, x, h } = v, F = t => a * t ** 3 + b * t * t + c * t + d, m = 3 * a * x * x + 2 * b * x + c, y = F(x), k = y - m * x;
    const say = ['f(x) = ' + poly([a, b, c, d]) + ', so f′(x) = ' + poly([3 * a, 2 * b, c]) + '.', '(f(x + h) − f(x)) ÷ h = ' + f((F(x + h) - y) / h, 4) + '. As h gets smaller it tends to ' + f(m, 4) + '.', WORDS['math.809'] + f(x) + ': ' + (m ? 'y = ' + (term(+m.toFixed(4), 'x', true)) + (k ? term(+k.toFixed(4), '') : '') : 'y = ' + f(k, 4)) + '.'];
    const A = 3 * a, B = 2 * b; const sp = A ? (B * B - 4 * A * c > 0 ? [(-B - Math.sqrt(B * B - 4 * A * c)) / (2 * A), (-B + Math.sqrt(B * B - 4 * A * c)) / (2 * A)].sort((p, q) => p - q) : []) : B ? [-c / B] : [];
    say.push(sp.length ? WORDS['math.810'] + sp.map(s => '(' + f(s, 3) + ' ; ' + f(F(s), 3) + ') ' + (6 * a * s + 2 * b > 0 ? 'minimum' : 'maximum')).join(', ') + '.' : WORDS['math.811']);
    const pts = range(x - 5, x + 5, 80).map(t => [t, F(t)]), ys = pts.map(p => p[1]), lo = Math.min(0, ...ys), hi = Math.max(1, ...ys);
    return { say, svg: { box: [x - 5, lo, x + 5, hi], tall: 300, grid: true, alt: WORDS['math.812'], items: [['path', pts], ['line', x - 2, y - 2 * m, x + 2, y + 2 * m, 'l'], ['dot', x, y]] } };
  },
  steps: [WORDS['math.813'], WORDS['math.814'], WORDS['math.815'], WORDS['math.816'], WORDS['math.817'], WORDS['math.818']],
  cp: [[WORDS['math.819'], ['3x²', '3x', 'x²', '2x³']], [WORDS['math.820'], ['6', '9', '3', '2']]],
  qs: [WORDS['math.821'],
    WORDS['math.822'],
    WORDS['math.823'],
    WORDS['math.824'],
    WORDS['math.825'],
    WORDS['math.826'],
    WORDS['math.827'],
    WORDS['math.828'],
    WORDS['math.829'],
    WORDS['math.830']] });
