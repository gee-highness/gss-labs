ML.lab({ id: 'simultaneous', area: 'alg', title: WORDS['math.606'],
  about: WORDS['math.607'],
  in: [['a', WORDS['math.608'], 1, -50, 50], ['b', 'b', 1, -50, 50], ['c', 'c', 7, -200, 200], ['d', WORDS['math.609'], 1, -50, 50], ['e', 'e', -1, -50, 50], ['g', 'f', 1, -200, 200], ['two', WORDS['math.610'], ['the straight line', WORDS['math.611']]]],
  run: v => { const { f, poly, term, need, range } = ML.u, { a, b, c, d, e, g } = v, eq = (p, q, r) => ((term(p, 'x', true) + term(q, 'y', !p)) || '0') + ' = ' + f(r);
    need(a || b, WORDS['math.612']);
    const lineItems = (p, q, r, cls) => q ? ['line', -15, (r + 15 * p) / q, 15, (r - 15 * p) / q, cls] : ['line', r / p, -15, r / p, 15, cls];
    if (v.two !== 'the straight line') {
      need(b, WORDS['math.613']); const D = a * a + 4 * b * c, say = [eq(a, b, c) + ' and y = x²', 'Substitute: ' + poly([b, a, -c]) + ' = 0'];
      const xs = D < 0 ? [] : [...new Set([(-a - Math.sqrt(D)) / (2 * b), (-a + Math.sqrt(D)) / (2 * b)])].sort((p, q) => p - q);
      say.push(xs.length ? 'Solutions: ' + xs.map(x => '(' + f(x, 3) + ' ; ' + f(x * x, 3) + ')').join(' and ') : WORDS['math.614']);
      return { say, svg: { box: [-8, -10, 8, 20], grid: true, tall: 320, alt: WORDS['math.615'], items: [['path', range(-5, 5, 40).map(x => [x, x * x])], lineItems(a, b, c, 'l'), ...xs.map(x => ['dot', x, x * x])] } };
    }
    need(d || e, WORDS['math.616']); const det = a * e - b * d, say = [eq(a, b, c) + ' and ' + eq(d, e, g)], items = [lineItems(a, b, c, 'a'), lineItems(d, e, g, 'l')];
    if (det) { const x = (c * e - b * g) / det, y = (a * g - c * d) / det; say.push('Solution: x = ' + f(x, 4) + ' and y = ' + f(y, 4) + '.'); items.push(['dot', x, y]); }
    else say.push((a * g === c * d && b * g === c * e) ? WORDS['math.617'] : WORDS['math.618']);
    return { say, svg: { box: [-10, -10, 10, 10], grid: true, alt: WORDS['math.619'], items } };
  },
  steps: [WORDS['math.620'], WORDS['math.621'], WORDS['math.622'], WORDS['math.623'], WORDS['math.624']],
  cp: [[WORDS['math.625'], ['x = 4, y = 3', 'x = 3, y = 4', 'x = 6, y = 1', 'x = 8, y = −1']], [WORDS['math.626'], [WORDS['math.627'], WORDS['math.628'], WORDS['math.629'], WORDS['math.630']]]],
  qs: [WORDS['math.631'],
    WORDS['math.632'],
    WORDS['math.633'],
    WORDS['math.634'],
    WORDS['math.635'],
    WORDS['math.636']] });
