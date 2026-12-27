ML.lab({ id: 'quadratics', area: 'alg', title: 'Quadratic equations and inequalities',
  about: 'Choose a, b and c. See the roots and the graph.',
  in: [['a', 'a', 1, -20, 20], ['b', 'b', -5, -100, 100], ['c', 'c', 6, -100, 100]],
  run: v => { const { f, poly, need, range } = ML.u, { a, b, c } = v; need(a !== 0, 'a cannot be 0 in a quadratic. Choose another a.');
    const D = b * b - 4 * a * c, say = ['Discriminant b² − 4ac = ' + f(D) + '.'], y = x => a * x * x + b * x + c, h = -b / (2 * a);
    let r = [];
    if (D < 0) say.push('There are no real roots.');
    else { r = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q);
      say.push(D === 0 ? 'One repeated root: x = ' + f(r[0], 4) + '.' : 'Two roots: x = ' + f(r[0], 4) + ' or x = ' + f(r[1], 4) + '.', Number.isInteger(Math.sqrt(D)) ? 'The roots are rational.' : 'The roots are irrational.'); }
    if (D > 0) { const [p, q] = [f(r[0], 4), f(r[1], 4)]; say.push(poly([a, b, c]) + ' < 0 when ' + (a > 0 ? p + ' < x < ' + q : 'x < ' + p + ' or x > ' + q) + '.'); }
    const w = D > 0 ? Math.max(3, r[1] - r[0]) : 4, ys = range(h - w, h + w, 40).map(x => [x, y(x)]), vs = ys.map(p => p[1]), lo = Math.min(0, ...vs), hi = Math.max(0, ...vs);
    return { say, svg: { box: [h - w, lo - (hi - lo) / 10, h + w, hi + (hi - lo) / 10], tall: 300, grid: true, alt: 'Graph of the quadratic', items: [['path', ys], ...r.map(x => ['dot', x, 0])] } };
  },
  steps: ['A quadratic equation has an x² term.', 'Factorise, then set each bracket to 0.', 'Or use x = (−b ± √(b² − 4ac)) ÷ 2a.', 'The discriminant b² − 4ac tells the nature of the roots.', 'For an inequality, find the roots, then test the parts between them.'],
  cp: [['Solve x² − 5x + 6 = 0.', ['x = 2 or x = 3', 'x = −2 or x = −3', 'x = 1 or x = 6', 'x = 5 or x = 6']], ['If b² − 4ac < 0 the roots are', ['non-real', 'equal', 'rational', 'two different real numbers']]],
  qs: ['quadratic|9|Solve (x − 4)(x + 7) = 0.|x = 4 or x = −7|A product is 0 when a factor is 0;x − 4 = 0 or x + 7 = 0',
    'quadratic|9 10 E I|Solve x² + 2x − 24 = 0.|x = −6 or x = 4|(x + 6)(x − 4) = 0',
    'quadratic|10 E I|Solve 2x² − 7x + 3 = 0.|x = 0.5 or x = 3|(2x − 1)(x − 3) = 0',
    'quadratic|E I|Solve x² + 4x − 1 = 0, to 2 decimal places.|x = −4.24 or x = 0.24|x = (−4 ± √20) ÷ 2',
    'quadratic|E|Two numbers differ by 3 and multiply to 70. Find the positive pair.|7 and 10|x(x + 3) = 70;x² + 3x − 70 = 0;(x + 10)(x − 7) = 0',
    'nature|11|Find k if x² − 6x + k = 0 has equal roots.|k = 9|36 − 4k = 0',
    'nature|11|Describe the roots of x² + x + 1 = 0.|non-real|b² − 4ac = 1 − 4 = −3',
    'nature|11|Are the roots of 2x² − 5x − 3 = 0 rational? Give the discriminant.|49, so rational|25 + 24 = 49;49 is a perfect square, so yes',
    'quadineq|11|Solve x² − x − 12 ≤ 0.|−3 ≤ x ≤ 4|(x − 4)(x + 3) ≤ 0;The graph is below the axis between the roots',
    'quadineq|11|Solve x² > 25.|x < −5 or x > 5|(x − 5)(x + 5) > 0;Outside the roots'] });
