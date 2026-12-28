ML.lab({ id: 'quadratics', area: 'alg', title: WORDS['math.580'],
  about: WORDS['math.581'],
  in: [['a', 'a', 1, -20, 20], ['b', 'b', -5, -100, 100], ['c', 'c', 6, -100, 100]],
  run: v => { const { f, poly, need, range } = ML.u, { a, b, c } = v; need(a !== 0, WORDS['math.533']);
    const D = b * b - 4 * a * c, say = [WORDS['math.582'] + f(D) + '.'], y = x => a * x * x + b * x + c, h = -b / (2 * a);
    let r = [];
    if (D < 0) say.push(WORDS['math.583']);
    else { r = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q);
      say.push(D === 0 ? WORDS['math.584'] + f(r[0], 4) + '.' : WORDS['math.585'] + f(r[0], 4) + ' or x = ' + f(r[1], 4) + '.', Number.isInteger(Math.sqrt(D)) ? WORDS['math.586'] : WORDS['math.587']); }
    if (D > 0) { const [p, q] = [f(r[0], 4), f(r[1], 4)]; say.push(poly([a, b, c]) + ' < 0 when ' + (a > 0 ? p + ' < x < ' + q : 'x < ' + p + ' or x > ' + q) + '.'); }
    const w = D > 0 ? Math.max(3, r[1] - r[0]) : 4, ys = range(h - w, h + w, 40).map(x => [x, y(x)]), vs = ys.map(p => p[1]), lo = Math.min(0, ...vs), hi = Math.max(0, ...vs);
    return { say, svg: { box: [h - w, lo - (hi - lo) / 10, h + w, hi + (hi - lo) / 10], tall: 300, grid: true, alt: WORDS['math.588'], items: [['path', ys], ...r.map(x => ['dot', x, 0])] } };
  },
  steps: [WORDS['math.589'], WORDS['math.590'], WORDS['math.591'], WORDS['math.592'], WORDS['math.593']],
  cp: [['Solve x² − 5x + 6 = 0.', ['x = 2 or x = 3', 'x = −2 or x = −3', 'x = 1 or x = 6', 'x = 5 or x = 6']], [WORDS['math.594'], ['non-real', 'equal', 'rational', WORDS['math.595']]]],
  qs: [WORDS['math.596'],
    WORDS['math.597'],
    WORDS['math.598'],
    WORDS['math.599'],
    WORDS['math.600'],
    WORDS['math.601'],
    WORDS['math.602'],
    WORDS['math.603'],
    WORDS['math.604'],
    WORDS['math.605']] });
