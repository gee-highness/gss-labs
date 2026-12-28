ML.lab({ id: 'series', area: 'alg', title: WORDS['math.486'],
  about: WORDS['math.487'],
  in: [['kind', 'Type', ['geometric', 'arithmetic']], ['a', WORDS['math.488'], 8, -1000, 1000, 'any'], ['d', WORDS['math.489'], 0.5, -10, 10, 'any'], ['n', WORDS['math.490'], 8, 1, 60]],
  run: v => { const { f } = ML.u, { a, d, n, kind } = v, geo = kind === 'geometric';
    const T = Array.from({ length: n }, (_, i) => geo ? a * d ** i : a + i * d), S = []; T.reduce((s, x) => (S.push(s + x), s + x), 0);
    const say = ['Term ' + n + ' is ' + f(T[n - 1], 4) + '.', WORDS['math.491'] + n + ' terms: ' + f(S[n - 1], 4) + '.'];
    if (geo) say.push(Math.abs(d) < 1 ? WORDS['math.492'] + f(a / (1 - d), 4) + '.' : WORDS['math.493']);
    return { say, line: { series: [{ name: 'Sum so far', ys: S, xs: S.map((_, i) => i + 1) }], o: { xlabel: WORDS['math.494'], label: WORDS['math.495'], xmax: Math.max(n, 2) } } };
  },
  steps: [WORDS['math.496'], WORDS['math.497'], WORDS['math.498'], WORDS['math.499'], WORDS['math.500'], WORDS['math.501']],
  cp: [['1 + 2 + 3 + … + 100 =', ['5 050', '5 000', '10 100', '4 950']], [WORDS['math.502'], ['8 + 4 + 2 + …', '2 + 4 + 8 + …', '1 + 1 + 1 + …', '3 + 6 + 9 + …']]],
  qs: [WORDS['math.503'],
    WORDS['math.504'],
    WORDS['math.505'],
    WORDS['math.506'],
    WORDS['math.507'],
    WORDS['math.508'],
    WORDS['math.509'],
    WORDS['math.510']] });
