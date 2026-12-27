ML.lab({ id: 'cubics', area: 'alg', title: 'Cubic polynomials',
  about: 'Choose a cubic. Test a value and see the remainder.',
  in: [['b', 'b in x³ + bx² + cx + d', -6, -20, 20], ['c', 'c', 11, -100, 100], ['d', 'd', -6, -100, 100], ['k', 'Test the factor (x − k)', 1, -20, 20]],
  run: v => { const { f, poly, range, term } = ML.u, { b, c, d, k } = v, P = x => x ** 3 + b * x * x + c * x + d, br = k ? '(x ' + (k > 0 ? '− ' + k : '+ ' + -k) + ')' : 'x';
    const roots = []; for (let r = -120; r <= 120; r++) if (P(r) === 0) roots.push(r);
    const say = ['f(x) = ' + poly([1, b, c, d]) + '.', 'f(' + f(k) + ') = ' + f(P(k)) + ', so ' + br + (P(k) === 0 ? ' is a factor.' : ' is not a factor. The remainder is ' + f(P(k)) + '.'), roots.length ? 'Whole-number roots: ' + roots.join(', ') + '.' : 'There are no whole-number roots.'];
    const D = 4 * b * b - 12 * c, tp = D > 0 ? [(-2 * b - Math.sqrt(D)) / 6, (-2 * b + Math.sqrt(D)) / 6] : [];
    say.push(tp.length ? 'Turning points near x = ' + f(tp[0], 2) + ' and x = ' + f(tp[1], 2) + '.' : 'There are no turning points.');
    const mid = -b / 3, w = tp.length ? Math.max(2, (tp[1] - tp[0]) * 1.3) : 3, pts = range(mid - w, mid + w, 60).map(x => [x, P(x)]), ys = pts.map(p => p[1]), lo = Math.min(0, ...ys), hi = Math.max(0, ...ys);
    return { say, svg: { box: [mid - w, lo, mid + w, hi], tall: 300, grid: true, alt: 'Graph of the cubic', items: [['path', pts], ...tp.map(x => ['dot', x, P(x)])] } };
  },
  steps: ['A cubic has x³ as its highest power.', 'The remainder when f(x) is divided by (x − a) is f(a).', 'If f(a) = 0, then (x − a) is a factor.', 'Find one factor, then factorise the quadratic left over.', 'To sketch: find the intercepts and the turning points.'],
  cp: [['The remainder when x³ + 1 is divided by (x − 2) is', ['9', '7', '−7', '3']], ['(x + 1) is a factor of f(x) if', ['f(−1) = 0', 'f(1) = 0', 'f(0) = 1', 'f(0) = −1']]],
  qs: ['factorthm|12|Find the remainder when 2x³ − x² + 4x − 5 is divided by (x − 1).|0|f(1) = 2 − 1 + 4 − 5',
    'factorthm|12|Factorise x³ − 6x² + 11x − 6 fully.|(x − 1)(x − 2)(x − 3)|f(1) = 0;x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6);Factorise the quadratic',
    'factorthm|12|Find p if (x − 2) is a factor of x³ + px − 4.|−2|f(2) = 8 + 2p − 4 = 0',
    'cubic|12 I|Where does y = (x + 2)(x − 1)(x − 4) cut the y-axis?|8|Put x = 0: 2 × (−1) × (−4)',
    'cubic|12 I|Find the x values of the turning points of y = x³ − 3x² − 9x.|x = −1 and x = 3|3x² − 6x − 9 = 0;(x − 3)(x + 1) = 0',
    'cubic|12|Where is the point of inflection of y = x³ − 3x²? Give x.|1|The second derivative 6x − 6 is 0'] });
