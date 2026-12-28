ML.lab({ id: 'tmnumbers', area: 'num', title: WORDS['math.1976'],
  about: WORDS['math.1977'],
  in: [['n', WORDS['math.3'], 13, 0, 1000000], ['a', WORDS['math.1978'], 3, -1000, 1000, 'any'], ['b', WORDS['math.1979'], 2, -1000, 1000, 'any'], ['c', WORDS['math.1980'], 1, -1000, 1000, 'any'], ['d', WORDS['math.1981'], -4, -1000, 1000, 'any']],
  run: v => { const { f, need } = ML.u, { n, a, b, c, d } = v; need(Number.isInteger(n) && n >= 0 && n <= 1000000, WORDS['math.1982']);
    const z = (x, y) => f(x, 4) + (y < 0 ? ' − ' : ' + ') + f(Math.abs(y), 4) + 'i';
    return { say: [f(n) + WORDS['math.1983'] + n.toString(2) + '.', 'Sum: ' + z(a + c, b + d) + '.', 'Product: ' + z(a * c - b * d, a * d + b * c) + '.', WORDS['math.1984'] + f(Math.hypot(a, b), 3) + '.'] };
  },
  steps: [WORDS['math.1985'], WORDS['math.1986'], WORDS['math.1987'], WORDS['math.1988'], WORDS['math.1989'], WORDS['math.1990']],
  cp: [[WORDS['math.1991'], ['5', '3', '101', '6']], ['i² equals', ['−1', '1', 'i', '0']]],
  qs: [
    WORDS['math.1992'],
    WORDS['math.1993'],
    WORDS['math.1994'],
    WORDS['math.1995'],
    WORDS['math.1996'],
    WORDS['math.1997']] });
