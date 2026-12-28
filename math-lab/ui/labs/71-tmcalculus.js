ML.lab({ id: 'tmcalculus', area: 'func', title: WORDS['math.2034'],
  about: WORDS['math.2035'],
  in: [['a', 'a', 1, -100, 100, 'any'], ['b', 'b', 0, -100, 100, 'any'], ['c', 'c', 0, -100, 100, 'any'], ['lo', 'From x =', 0, -100, 100, 'any'], ['hi', 'To x =', 3, -100, 100, 'any'], ['p', WORDS['math.2036'], 5, 0.1, 1000, 'any'], ['q', WORDS['math.2037'], 3, 0.1, 1000, 'any']],
  run: v => { const { f, need } = ML.u, { a, b, c, lo, hi, p, q } = v; need(p > 0 && q > 0, WORDS['math.2038']);
    const F = x => a * x ** 3 / 3 + b * x * x / 2 + c * x;
    return { say: [WORDS['math.2039'] + f(lo) + ' to ' + f(hi) + ' is ' + f(F(hi) - F(lo), 4) + '.', WORDS['math.2040'], 'Ellipse: x²/' + f(p * p, 3) + ' + y²/' + f(q * q, 3) + WORDS['math.2041'] + f(p) + ' and y = ±' + f(q) + '.'] };
  },
  steps: [WORDS['math.2042'], WORDS['math.2043'], WORDS['math.2044'], WORDS['math.2045'], WORDS['math.2046'], WORDS['math.2047']],
  cp: [[WORDS['math.2048'], ['x² + C', '2 + C', '2x² + C', 'x + C']], [WORDS['math.2049'], ['±4', '±16', '±3', '±9']]],
  qs: [
    WORDS['math.2050'],
    WORDS['math.2051'],
    WORDS['math.2052'],
    WORDS['math.2053'],
    WORDS['math.2054'],
    WORDS['math.2055']] });
