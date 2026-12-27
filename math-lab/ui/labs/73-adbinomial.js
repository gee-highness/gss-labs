ML.lab({ id: 'adbinomial', area: 'alg', title: 'The binomial theorem',
  about: 'Expand (a + bx) to a whole power and read off any term.',
  in: [['a', 'a', 1, -20, 20], ['b', 'b', 2, -20, 20], ['n', 'Power n', 4, 0, 12]],
  run: v => { const { f, need, sup } = ML.u, { a, b, n } = v; need([a, b, n].every(Number.isInteger) && n >= 0 && n <= 12, 'Use whole numbers, with n from 0 to 12.');
    let c = 1; const rows = [];
    for (let r = 0; r <= n; r++) { rows.push([f(r), f(c), f(c * a ** (n - r) * b ** r)]); c = c * (n - r) / (r + 1); }
    return { say: ['(' + f(a) + ' + ' + f(b) + 'x)' + sup(n) + ' has ' + f(n + 1) + ' terms.'], table: { head: ['Power of x', 'Binomial number', 'Coefficient'], rows } };
  },
  steps: ['The binomial numbers come from nCr.', 'nCr = n! ÷ (r! × (n − r)!).', '(a + b)ⁿ has n + 1 terms.', 'The term with xʳ in (a + bx)ⁿ is nCr aⁿ⁻ʳ bʳ xʳ.', 'The powers of a fall as the powers of b rise.'],
  cp: [['The number of terms in (1 + x)⁶ is', ['7', '6', '5', '12']], ['4C2 equals', ['6', '8', '4', '12']]],
  qs: [
    'adbinomial|A|Find the coefficient of x² in (1 + x)⁵.|10|5C2',
    'adbinomial|A|Find the coefficient of x in (2 + x)⁴.|32|4 × 2³',
    'adbinomial|A|Find the coefficient of x³ in (1 − 2x)⁴.|−32|4C3 = 4;4 × (−2)³'] });
