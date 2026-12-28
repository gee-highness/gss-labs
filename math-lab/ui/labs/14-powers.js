ML.lab({ id: 'powers', area: 'num', title: WORDS['math.340'],
  about: WORDS['math.341'],
  in: [['a', 'Base', 2, 1, 20], ['m', WORDS['math.342'], 3, -10, 10], ['n', WORDS['math.343'], 4, -10, 10], ['x', WORDS['math.344'], 45000, -1000000000, 1000000000, 'any']],
  run: v => { const { f, sup } = ML.u, { a, m, n, x } = v, P = k => k < 0 ? '1/' + f(a ** -k) : f(a ** k);
    let e = x ? Math.floor(Math.log10(Math.abs(x))) : 0, c = +(x / 10 ** e).toPrecision(10); if (Math.abs(c) >= 10) { c /= 10; e++; }
    return { say: [f(x) + ' = ' + f(c) + ' × 10' + sup(e) + WORDS['math.345']],
      table: { head: ['Power', 'Value'], rows: [[a + sup(m), P(m)], [a + sup(m) + ' × ' + a + sup(n) + ' = ' + a + sup(m + n), P(m + n)], [a + sup(m) + ' ÷ ' + a + sup(n) + ' = ' + a + sup(m - n), P(m - n)], ['(' + a + sup(m) + ')' + sup(n) + ' = ' + a + sup(m * n), f(a ** (m * n), 8)], [a + sup(0), '1'], ['√' + a, f(Math.sqrt(a), 4)], ['∛' + a, f(Math.cbrt(a), 4)]] } };
  },
  steps: ['2³ means 2 × 2 × 2.', WORDS['math.346'], WORDS['math.347'], WORDS['math.348'], WORDS['math.349'], WORDS['math.350']],
  cp: [['2³ × 2⁴ =', ['2⁷', '2¹²', '4⁷', '4¹²']], [WORDS['math.351'], ['4.5 × 10⁴', '45 × 10³', '4.5 × 10³', '0.45 × 10⁵']]],
  qs: [WORDS['math.352'],
    WORDS['math.353'],
    WORDS['math.354'],
    WORDS['math.355'],
    WORDS['math.356'],
    WORDS['math.357'],
    WORDS['math.358'],
    WORDS['math.359'],
    WORDS['math.360'],
    WORDS['math.361'],
    WORDS['math.362'],
    WORDS['math.363'],
    WORDS['math.364']] });
