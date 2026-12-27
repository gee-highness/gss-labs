ML.lab({ id: 'series', area: 'alg', title: 'Arithmetic and geometric series',
  about: 'Choose a first term and a step or ratio. Watch the sum grow.',
  in: [['kind', 'Type', ['geometric', 'arithmetic']], ['a', 'First term a', 8, -1000, 1000, 'any'], ['d', 'Difference d, or ratio r', 0.5, -10, 10, 'any'], ['n', 'Number of terms n', 8, 1, 60]],
  run: v => { const { f } = ML.u, { a, d, n, kind } = v, geo = kind === 'geometric';
    const T = Array.from({ length: n }, (_, i) => geo ? a * d ** i : a + i * d), S = []; T.reduce((s, x) => (S.push(s + x), s + x), 0);
    const say = ['Term ' + n + ' is ' + f(T[n - 1], 4) + '.', 'Sum of ' + n + ' terms: ' + f(S[n - 1], 4) + '.'];
    if (geo) say.push(Math.abs(d) < 1 ? 'Sum to infinity: a ÷ (1 − r) = ' + f(a / (1 - d), 4) + '.' : 'There is no sum to infinity, because r is not between −1 and 1.');
    return { say, line: { series: [{ name: 'Sum so far', ys: S, xs: S.map((_, i) => i + 1) }], o: { xlabel: 'Number of terms', label: 'Sum against number of terms', xmax: Math.max(n, 2) } } };
  },
  steps: ['An arithmetic sequence adds d each time: Tn = a + (n − 1)d.', 'Its sum is Sn = n/2 (2a + (n − 1)d).', 'A geometric sequence multiplies by r: Tn = arⁿ⁻¹.', 'Its sum is Sn = a(rⁿ − 1) ÷ (r − 1).', 'If −1 < r < 1, the sum to infinity is a ÷ (1 − r).', 'Sigma, Σ, means add up the terms.'],
  cp: [['1 + 2 + 3 + … + 100 =', ['5 050', '5 000', '10 100', '4 950']], ['Which series has a sum to infinity?', ['8 + 4 + 2 + …', '2 + 4 + 8 + …', '1 + 1 + 1 + …', '3 + 6 + 9 + …']]],
  qs: ['arith|12|Find the 30th term of 5, 9, 13, …|121|a = 5 and d = 4;5 + 29 × 4',
    'arith|12|Find the sum of the first 40 terms of 3 + 8 + 13 + …|4 020|a = 3, d = 5;S = 20(6 + 39 × 5)',
    'arith|12|How many terms of 2 + 4 + 6 + … give a sum of 930?|30|n(n + 1) = 930;n² + n − 930 = 0;n = 30 or n = −31',
    'arith|12|Evaluate Σ (2k + 1) from k = 1 to 25.|675|Terms 3, 5, …, 51;25/2 × (3 + 51)',
    'geom|12|Find the 8th term of 3, 6, 12, …|384|a = 3, r = 2;3 × 2⁷',
    'geom|12|Find the sum of the first 6 terms of 4 + 12 + 36 + …|1 456|4(3⁶ − 1) ÷ 2',
    'geom|12|Find the sum to infinity of 18 + 6 + 2 + …|27|r = 1/3;18 ÷ (2/3)',
    'geom|12|For which values of x does 1 + (x − 2) + (x − 2)² + … converge?|1 < x < 3|You need −1 < x − 2 < 1;Add 2 to each part'] });
