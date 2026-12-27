ML.lab({ id: 'simultaneous', area: 'alg', title: 'Simultaneous equations',
  about: 'Two equations in x and y. See where their graphs cross.',
  in: [['a', 'a in ax + by = c', 1, -50, 50], ['b', 'b', 1, -50, 50], ['c', 'c', 7, -200, 200], ['d', 'd in dx + ey = f', 1, -50, 50], ['e', 'e', -1, -50, 50], ['g', 'f', 1, -200, 200], ['two', 'Second equation', ['the straight line', 'the parabola y = x²']]],
  run: v => { const { f, poly, term, need, range } = ML.u, { a, b, c, d, e, g } = v, eq = (p, q, r) => ((term(p, 'x', true) + term(q, 'y', !p)) || '0') + ' = ' + f(r);
    need(a || b, 'a and b cannot both be 0.');
    const lineItems = (p, q, r, cls) => q ? ['line', -15, (r + 15 * p) / q, 15, (r - 15 * p) / q, cls] : ['line', r / p, -15, r / p, 15, cls];
    if (v.two !== 'the straight line') {
      need(b, 'For the parabola, choose b that is not 0.'); const D = a * a + 4 * b * c, say = [eq(a, b, c) + ' and y = x²', 'Substitute: ' + poly([b, a, -c]) + ' = 0'];
      const xs = D < 0 ? [] : [...new Set([(-a - Math.sqrt(D)) / (2 * b), (-a + Math.sqrt(D)) / (2 * b)])].sort((p, q) => p - q);
      say.push(xs.length ? 'Solutions: ' + xs.map(x => '(' + f(x, 3) + ' ; ' + f(x * x, 3) + ')').join(' and ') : 'They do not meet, so there is no real solution.');
      return { say, svg: { box: [-8, -10, 8, 20], grid: true, tall: 320, alt: 'Line and parabola', items: [['path', range(-5, 5, 40).map(x => [x, x * x])], lineItems(a, b, c, 'l'), ...xs.map(x => ['dot', x, x * x])] } };
    }
    need(d || e, 'd and e cannot both be 0.'); const det = a * e - b * d, say = [eq(a, b, c) + ' and ' + eq(d, e, g)], items = [lineItems(a, b, c, 'a'), lineItems(d, e, g, 'l')];
    if (det) { const x = (c * e - b * g) / det, y = (a * g - c * d) / det; say.push('Solution: x = ' + f(x, 4) + ' and y = ' + f(y, 4) + '.'); items.push(['dot', x, y]); }
    else say.push((a * g === c * d && b * g === c * e) ? 'The lines are the same: there are many solutions.' : 'The lines are parallel: there is no solution.');
    return { say, svg: { box: [-10, -10, 10, 10], grid: true, alt: 'Two straight lines', items } };
  },
  steps: ['Both equations must be true at the same time.', 'Elimination: add or subtract to remove one letter.', 'Substitution: put one equation into the other.', 'On a graph, the solution is where the lines cross.', 'A line can meet a curve twice, once or not at all.'],
  cp: [['x + y = 7 and x − y = 1. Then', ['x = 4, y = 3', 'x = 3, y = 4', 'x = 6, y = 1', 'x = 8, y = −1']], ['Parallel lines give', ['no solution', 'one solution', 'two solutions', 'the origin']]],
  qs: ['simul|10 E I|Solve 2x + y = 11 and x − y = 4.|x = 5, y = 1|Add: 3x = 15;Then y = x − 4',
    'simul|10 E I|Solve 3x + 2y = 4 and 5x − 3y = 13.|x = 2, y = −1|Times the first by 3 and the second by 2;19x = 38',
    'simul|E I|2 pies and 3 drinks cost R55. 4 pies and 1 drink cost R65. Find the cost of a pie and of a drink.|R14 and R9|2p + 3d = 55 and 4p + d = 65;d = 65 − 4p;−10p = −140',
    'simulquad|11 E I|Solve y = x + 2 and y = x².|(−1 ; 1) and (2 ; 4)|x² − x − 2 = 0;(x − 2)(x + 1) = 0',
    'simulquad|11 E I|Solve x + y = 5 and xy = 6.|x = 2, y = 3 or x = 3, y = 2|y = 5 − x;x² − 5x + 6 = 0',
    'simulquad|11 E I|Solve y = x and y = x² − 6. Give the positive value of x.|3|x² − x − 6 = 0;(x − 3)(x + 2) = 0'] });
