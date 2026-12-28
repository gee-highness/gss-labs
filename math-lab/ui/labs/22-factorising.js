ML.lab({ id: 'factorising', area: 'alg', title: WORDS['math.531'],
  about: WORDS['math.532'],
  in: [['a', 'a', 1, -30, 30], ['b', 'b', 5, -200, 200], ['c', 'c', 6, -500, 500]],
  run: v => { const { f, poly, gcd, term, need } = ML.u, { a, b, c } = v; need(a !== 0, WORDS['math.533']);
    const D = b * b - 4 * a * c, r = Math.sqrt(Math.abs(D)), say = [];
    if (D >= 0 && Number.isInteger(r)) {
      const k = gcd(gcd(a, b), c) * (a < 0 ? -1 : 1), A = a / k, B = b / k, rr = r / Math.abs(k);
      const lin = num => { const g = gcd(2 * A, num) || 1; return [2 * A / g, -num / g]; };
      const [p1, q1] = lin(-B + rr), [p2, q2] = lin(-B - rr), br = (p, q) => q ? '(' + term(p, 'x', true) + term(q, '') + ')' : term(p, 'x', true);
      say.push(poly([a, b, c]) + ' = ' + (k === 1 ? '' : k === -1 ? '−' : f(k)) + br(p1, q1) + br(p2, q2));
    } else say.push(poly([a, b, c]) + WORDS['math.534']);
    const p = b / (2 * a), q = c - b * b / (4 * a);
    say.push(WORDS['math.535'] + (a === 1 ? '' : f(a)) + '(x' + (p ? (p > 0 ? ' + ' : ' − ') + f(Math.abs(p), 4) : '') + ')²' + (q ? (q > 0 ? ' + ' : ' − ') + f(Math.abs(q), 4) : ''));
    return { say };
  },
  steps: [WORDS['math.536'], WORDS['math.537'], WORDS['math.538'], 'a³ − b³ = (a − b)(a² + ab + b²).', WORDS['math.539']],
  cp: [['Factorise x² + 5x + 6.', ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x − 2)(x − 3)', '(x + 5)(x + 1)']], ['Factorise x² − 16.', ['(x − 4)(x + 4)', '(x − 4)²', '(x + 4)²', '(x − 8)(x + 2)']]],
  qs: [WORDS['math.540'],
    WORDS['math.541'],
    WORDS['math.542'],
    WORDS['math.543'],
    WORDS['math.544'],
    WORDS['math.545'],
    WORDS['math.546'],
    WORDS['math.547'],
    WORDS['math.548'],
    WORDS['math.549'],
    WORDS['math.550']] });
