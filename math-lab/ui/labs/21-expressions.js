ML.lab({ id: 'expressions', area: 'alg', title: WORDS['math.511'],
  about: WORDS['math.512'],
  in: [['a', 'a', 1, -50, 50], ['b', 'b', 3, -50, 50], ['c', 'c', 1, -50, 50], ['d', 'd', -5, -50, 50], ['x', WORDS['math.513'], 2, -100, 100]],
  run: v => { const { f, poly, term } = ML.u, { a, b, c, d, x } = v, br = (p, q) => '(' + (term(p, 'x', true) || '') + (p ? term(q, '') : f(q)) + ')';
    const P = [a * c, a * d + b * c, b * d];
    return { say: [br(a, b) + br(c, d) + ' = ' + poly(P) + '.', 'At x = ' + f(x) + WORDS['math.514'] + f((a * x + b) * (c * x + d)) + WORDS['math.515'] + f(P[0] * x * x + P[1] * x + P[2]) + '.'],
      table: { head: ['×', term(c, 'x', true) || '0', f(d)], rows: [[term(a, 'x', true) || '0', term(a * c, 'x²', true) || '0', term(a * d, 'x', true) || '0'], [f(b), term(b * c, 'x', true) || '0', f(b * d)]] } };
  },
  steps: [WORDS['math.516'], WORDS['math.517'], WORDS['math.518'], WORDS['math.519'], WORDS['math.520']],
  cp: [['Expand (x + 3)(x − 5).', ['x² − 2x − 15', 'x² + 2x − 15', 'x² − 15', 'x² − 2x + 15']], ['Simplify 3a + 2b − a + 5b.', ['2a + 7b', '4a + 7b', '9ab', '2a + 3b']]],
  qs: [WORDS['math.521'],
    WORDS['math.522'],
    WORDS['math.523'],
    WORDS['math.524'],
    WORDS['math.525'],
    WORDS['math.526'],
    WORDS['math.527'],
    WORDS['math.528'],
    WORDS['math.529'],
    WORDS['math.530']] });
