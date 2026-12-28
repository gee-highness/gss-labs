ML.lab({ id: 'admodulus', area: 'alg', title: WORDS['math.2056'],
  about: WORDS['math.2057'],
  in: [['a', WORDS['math.2058'], 2, -100, 100, 'any'], ['b', 'b', -3, -1000, 1000, 'any'], ['c', 'c', 7, -1000, 1000, 'any'], ['k', WORDS['math.2059'], 3, 0.001, 1000, 'any'], ['n', 'n', 2, -10, 10, 'any']],
  run: v => { const { f, need } = ML.u, { a, b, c, k, n } = v; need(a !== 0, WORDS['math.2060']); need(k > 0, WORDS['math.2061']);
    const s = c < 0 ? WORDS['math.2062'] : c === 0 ? WORDS['math.2063'] + f(-b / a, 3) + '.' : 'x = ' + f((-c - b) / a, 3) + ' or x = ' + f((c - b) / a, 3) + (a < 0 ? WORDS['math.2064'] : '.');
    return { say: [s, 'For y = ' + f(k) + WORDS['math.2065'] + f(n) + ': lg y = ' + f(n) + ' lg x + ' + f(Math.log10(k), 3) + '.', WORDS['math.2066']] };
  },
  steps: [WORDS['math.2067'], WORDS['math.2068'], WORDS['math.2069'], WORDS['math.2070'], WORDS['math.2071'], WORDS['math.2072']],
  cp: [[WORDS['math.2073'], ['0', '1', '2', '4']], [WORDS['math.2074'], [WORDS['math.2075'], 'y against x', WORDS['math.2076'], WORDS['math.2077']]]],
  qs: [
    WORDS['math.2078'],
    WORDS['math.2079'],
    WORDS['math.2080'],
    WORDS['math.2081'],
    WORDS['math.2082'],
    WORDS['math.2083']] });
