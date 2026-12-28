ML.lab({ id: 'adbinomial', area: 'alg', title: WORDS['math.2084'],
  about: WORDS['math.2085'],
  in: [['a', 'a', 1, -20, 20], ['b', 'b', 2, -20, 20], ['n', 'Power n', 4, 0, 12]],
  run: v => { const { f, need, sup } = ML.u, { a, b, n } = v; need([a, b, n].every(Number.isInteger) && n >= 0 && n <= 12, WORDS['math.2086']);
    let c = 1; const rows = [];
    for (let r = 0; r <= n; r++) { rows.push([f(r), f(c), f(c * a ** (n - r) * b ** r)]); c = c * (n - r) / (r + 1); }
    return { say: ['(' + f(a) + ' + ' + f(b) + 'x)' + sup(n) + ' has ' + f(n + 1) + ' terms.'], table: { head: [WORDS['math.2087'], WORDS['math.2088'], 'Coefficient'], rows } };
  },
  steps: [WORDS['math.2089'], 'nCr = n! ÷ (r! × (n − r)!).', WORDS['math.2090'], WORDS['math.2091'], WORDS['math.2092']],
  cp: [[WORDS['math.2093'], ['7', '6', '5', '12']], ['4C2 equals', ['6', '8', '4', '12']]],
  qs: [
    WORDS['math.2094'],
    WORDS['math.2095'],
    WORDS['math.2096']] });
