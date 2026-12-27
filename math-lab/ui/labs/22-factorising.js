ML.lab({ id: 'factorising', area: 'alg', title: 'Factorising and algebraic fractions',
  about: 'Choose a quadratic ax² + bx + c. See its factors and completed square.',
  in: [['a', 'a', 1, -30, 30], ['b', 'b', 5, -200, 200], ['c', 'c', 6, -500, 500]],
  run: v => { const { f, poly, gcd, term, need } = ML.u, { a, b, c } = v; need(a !== 0, 'a cannot be 0 in a quadratic. Choose another a.');
    const D = b * b - 4 * a * c, r = Math.sqrt(Math.abs(D)), say = [];
    if (D >= 0 && Number.isInteger(r)) {
      const k = gcd(gcd(a, b), c) * (a < 0 ? -1 : 1), A = a / k, B = b / k, rr = r / Math.abs(k);
      const lin = num => { const g = gcd(2 * A, num) || 1; return [2 * A / g, -num / g]; };
      const [p1, q1] = lin(-B + rr), [p2, q2] = lin(-B - rr), br = (p, q) => q ? '(' + term(p, 'x', true) + term(q, '') + ')' : term(p, 'x', true);
      say.push(poly([a, b, c]) + ' = ' + (k === 1 ? '' : k === -1 ? '−' : f(k)) + br(p1, q1) + br(p2, q2));
    } else say.push(poly([a, b, c]) + ' does not factorise with whole numbers.');
    const p = b / (2 * a), q = c - b * b / (4 * a);
    say.push('Completed square: ' + (a === 1 ? '' : f(a)) + '(x' + (p ? (p > 0 ? ' + ' : ' − ') + f(Math.abs(p), 4) : '') + ')²' + (q ? (q > 0 ? ' + ' : ' − ') + f(Math.abs(q), 4) : ''));
    return { say };
  },
  steps: ['First take out any common factor.', 'x² − 9 is a difference of squares: (x − 3)(x + 3).', 'For x² + bx + c, find two numbers that multiply to c and add to b.', 'a³ − b³ = (a − b)(a² + ab + b²).', 'In a fraction, factorise first. Then cancel whole factors only.'],
  cp: [['Factorise x² + 5x + 6.', ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x − 2)(x − 3)', '(x + 5)(x + 1)']], ['Factorise x² − 16.', ['(x − 4)(x + 4)', '(x − 4)²', '(x + 4)²', '(x − 8)(x + 2)']]],
  qs: ['factorise|9 E I|Factorise 12x²y − 18xy².|6xy(2x − 3y)|The highest common factor is 6xy',
    'factorise|9 E I|Factorise 25a² − 49.|(5a − 7)(5a + 7)|Difference of two squares',
    'factorise|9 E I|Factorise x² − 3x − 28.|(x − 7)(x + 4)|Product −28 and sum −3',
    'factorise|E I|Factorise 3x² + 11x − 4.|(3x − 1)(x + 4)|Product 3 × −4 = −12, sum 11;Split 11x into 12x − x',
    'factorcubes|10|Factorise x³ − 27.|(x − 3)(x² + 3x + 9)|Difference of cubes with b = 3',
    'factorcubes|10|Factorise ax + ay − 2x − 2y.|(a − 2)(x + y)|Group in pairs: a(x + y) − 2(x + y)',
    'square|I|Write x² + 8x + 3 in the form (x + p)² + q.|(x + 4)² − 13|Half of 8 is 4;3 − 16',
    'square|I|Write 2x² − 12x + 7 in completed square form.|2(x − 3)² − 11|2(x² − 6x) + 7;2(x − 3)² − 18 + 7',
    'algfrac|9 E I|Simplify (x² − 9)/(x² + 3x).|(x − 3)/x|Top: (x − 3)(x + 3);Bottom: x(x + 3)',
    'algfrac|E I|Write as one fraction: x/3 + (x − 4)/2.|(5x − 12)/6|Common denominator 6;2x + 3x − 12',
    'algfrac|10|Simplify (x³ − 8)/(x − 2).|x² + 2x + 4|x³ − 8 = (x − 2)(x² + 2x + 4)'] });
