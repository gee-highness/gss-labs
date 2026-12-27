ML.lab({ id: 'powers', area: 'num', title: 'Powers, roots and standard form',
  about: 'Change the base and the powers. See the laws of exponents work.',
  in: [['a', 'Base', 2, 1, 20], ['m', 'First power', 3, -10, 10], ['n', 'Second power', 4, -10, 10], ['x', 'Number to put in standard form', 45000, -1000000000, 1000000000, 'any']],
  run: v => { const { f, sup } = ML.u, { a, m, n, x } = v, P = k => k < 0 ? '1/' + f(a ** -k) : f(a ** k);
    let e = x ? Math.floor(Math.log10(Math.abs(x))) : 0, c = +(x / 10 ** e).toPrecision(10); if (Math.abs(c) >= 10) { c /= 10; e++; }
    return { say: [f(x) + ' = ' + f(c) + ' × 10' + sup(e) + ' in standard form.'],
      table: { head: ['Power', 'Value'], rows: [[a + sup(m), P(m)], [a + sup(m) + ' × ' + a + sup(n) + ' = ' + a + sup(m + n), P(m + n)], [a + sup(m) + ' ÷ ' + a + sup(n) + ' = ' + a + sup(m - n), P(m - n)], ['(' + a + sup(m) + ')' + sup(n) + ' = ' + a + sup(m * n), f(a ** (m * n), 8)], [a + sup(0), '1'], ['√' + a, f(Math.sqrt(a), 4)], ['∛' + a, f(Math.cbrt(a), 4)]] } };
  },
  steps: ['2³ means 2 × 2 × 2.', 'To multiply powers of one base, add the exponents.', 'To divide them, subtract the exponents.', 'A negative exponent means one over: 2⁻³ = 1/8.', 'A fraction exponent is a root: 8^(1/3) = 2.', 'Standard form is a number from 1 up to 10, times a power of 10.'],
  cp: [['2³ × 2⁴ =', ['2⁷', '2¹²', '4⁷', '4¹²']], ['45 000 in standard form is', ['4.5 × 10⁴', '45 × 10³', '4.5 × 10³', '0.45 × 10⁵']]],
  qs: ['indexform|7|Write 5 × 5 × 5 × 5 in exponential form and give its value.|5⁴ = 625|Four factors of 5',
    'roots|7 8 E I|Find √144 + ∛27.|15|√144 = 12;∛27 = 3',
    'roots|8 E I|Find √(9/49).|3/7|Take the root of the top and bottom',
    'indexlaws|7 8|Simplify (3²)³ and give the value.|729|(3²)³ = 3⁶',
    'indexlaws|8 E I|Simplify 2x³ × 5x⁴ ÷ x².|10x⁵|Multiply 2 and 5;Add 3 and 4, then take away 2',
    'indexlaws|8|Find the square root of 36a⁶.|6a³|√36 = 6;Halve the exponent',
    'indexneg|9 E I|Find the value of 5⁻² as a fraction.|1/25|5⁻² = 1 ÷ 5²',
    'indexneg|9 E I|Calculate 4⁰ + 2⁻³ as a decimal.|1.125|4⁰ = 1;2⁻³ = 0.125',
    'indexfrac|10 11 E I|Find the value of 27^(2/3).|9|Cube root of 27 is 3;3² = 9',
    'indexfrac|10 11 E I|Find the value of 16^(−3/4) as a fraction.|1/8|Fourth root of 16 is 2;2³ = 8, and the minus gives one over',
    'sciform|7 8 E I|Write 3 560 000 in standard form.|3.56 × 10⁶|Move the point 6 places',
    'sciform|9 E I|Write 0.00042 in standard form.|4.2 × 10⁻⁴|Move the point 4 places the other way',
    'sciform|9 E I|Calculate (4 × 10⁵) × (3 × 10⁻²). Give standard form.|1.2 × 10⁴|4 × 3 = 12 and 10⁵⁻² = 10³;12 × 10³ = 1.2 × 10⁴'] });
