ML.lab({ id: 'cubics', area: 'alg', title: WORDS['math.780'],
  about: WORDS['math.781'],
  in: [['b', WORDS['math.782'], -6, -20, 20], ['c', 'c', 11, -100, 100], ['d', 'd', -6, -100, 100], ['k', WORDS['math.783'], 1, -20, 20]],
  run: v => { const { f, poly, range, term } = ML.u, { b, c, d, k } = v, P = x => x ** 3 + b * x * x + c * x + d, br = k ? '(x ' + (k > 0 ? '− ' + k : '+ ' + -k) + ')' : 'x';
    const roots = []; for (let r = -120; r <= 120; r++) if (P(r) === 0) roots.push(r);
    const say = ['f(x) = ' + poly([1, b, c, d]) + '.', 'f(' + f(k) + ') = ' + f(P(k)) + ', so ' + br + (P(k) === 0 ? WORDS['math.784'] : WORDS['math.785'] + f(P(k)) + '.'), roots.length ? WORDS['math.786'] + roots.join(', ') + '.' : WORDS['math.787']];
    const D = 4 * b * b - 12 * c, tp = D > 0 ? [(-2 * b - Math.sqrt(D)) / 6, (-2 * b + Math.sqrt(D)) / 6] : [];
    say.push(tp.length ? WORDS['math.788'] + f(tp[0], 2) + ' and x = ' + f(tp[1], 2) + '.' : WORDS['math.789']);
    const mid = -b / 3, w = tp.length ? Math.max(2, (tp[1] - tp[0]) * 1.3) : 3, pts = range(mid - w, mid + w, 60).map(x => [x, P(x)]), ys = pts.map(p => p[1]), lo = Math.min(0, ...ys), hi = Math.max(0, ...ys);
    return { say, svg: { box: [mid - w, lo, mid + w, hi], tall: 300, grid: true, alt: WORDS['math.790'], items: [['path', pts], ...tp.map(x => ['dot', x, P(x)])] } };
  },
  steps: [WORDS['math.791'], WORDS['math.792'], WORDS['math.793'], WORDS['math.794'], WORDS['math.795']],
  cp: [[WORDS['math.796'], ['9', '7', '−7', '3']], [WORDS['math.797'], ['f(−1) = 0', 'f(1) = 0', 'f(0) = 1', 'f(0) = −1']]],
  qs: [WORDS['math.798'],
    WORDS['math.799'],
    WORDS['math.800'],
    WORDS['math.801'],
    WORDS['math.802'],
    WORDS['math.803']] });
