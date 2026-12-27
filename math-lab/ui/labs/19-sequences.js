ML.lab({ id: 'sequences', area: 'alg', title: 'The nth term',
  about: 'Choose a, b and c. See the terms of an² + bn + c and their differences.',
  in: [['a', 'a (of n²)', 1, -100, 100, 'any'], ['b', 'b (of n)', 0, -100, 100, 'any'], ['c', 'c (number)', 2, -100, 100, 'any']],
  run: v => { const { f, poly } = ML.u, { a, b, c } = v, T = [1, 2, 3, 4, 5].map(n => a * n * n + b * n + c), d1 = T.slice(1).map((x, i) => x - T[i]), d2 = d1.slice(1).map((x, i) => x - d1[i]);
    return { say: ['nth term: ' + poly([a, b, c], 'n') + '.', a ? 'The second difference is always ' + f(2 * a) + ', so the pattern is quadratic.' : 'The first difference is always ' + f(b) + ', so the pattern is linear.'],
      table: { head: ['n', 'Term', 'First difference', 'Second difference'], rows: T.map((x, i) => [i + 1, f(x), i ? f(d1[i - 1]) : '', i > 1 ? f(d2[i - 2]) : '']) } };
  },
  steps: ['The nth term is a rule for any position n.', 'If the first difference is constant, the rule is an + b.', 'If the second difference is constant, the rule has n².', 'a is half the second difference.', 'Check the rule with n = 1, 2 and 3.'],
  cp: [['The nth term of 5, 8, 11, 14 is', ['3n + 2', '5n + 3', 'n + 3', '2n + 3']], ['If the second difference is 6, the n² coefficient is', ['3', '6', '12', '2']]],
  qs: ['nthlinear|8 E|Find the nth term of 7, 12, 17, 22.|5n + 2|The difference is 5;7 − 5 = 2',
    'nthlinear|10 E|Find the 50th term of 4, 1, −2, −5.|−143|Tn = 7 − 3n;7 − 150',
    'nthlinear|8 10|Which term of 3, 9, 15, 21 equals 165?|28|Tn = 6n − 3;6n − 3 = 165',
    'nthquad|9 11 E I|Find the nth term of 3, 6, 11, 18.|n² + 2|Second difference is 2, so a = 1;Each term is n² plus 2',
    'nthquad|11 E I|Find the nth term of 4, 13, 26, 43.|2n² + 3n − 1|Second difference 4, so a = 2;Take 2n² away: 2, 5, 8, 11;That is 3n − 1',
    'nthquad|E I|Find the nth term of 2, 9, 28, 65.|n³ + 1|Each term is one more than a cube',
    'nthquad|E I|Find the nth term of 3, 9, 27, 81.|3ⁿ|Each term is 3 times the one before'] });
