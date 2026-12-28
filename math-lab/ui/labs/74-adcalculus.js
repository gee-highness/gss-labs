ML.lab({ id: 'adcalculus', area: 'func', title: WORDS['math.2097'],
  about: WORDS['math.2098'],
  in: [['a', 'a', 1, -100, 100, 'any'], ['b', 'b', -6, -100, 100, 'any'], ['c', 'c', 9, -100, 100, 'any'], ['t', WORDS['math.2099'], 2, 0, 1000, 'any']],
  run: v => { const { f, need } = ML.u, { a, b, c, t } = v; need(t >= 0, WORDS['math.2100']);
    const s = a * t ** 3 + b * t * t + c * t, vel = 3 * a * t * t + 2 * b * t + c, acc = 6 * a * t + 2 * b;
    return { say: ['At t = ' + f(t) + ': displacement ' + f(s, 3) + ' m, velocity ' + f(vel, 3) + ' m/s, acceleration ' + f(acc, 3) + ' m/s².', Math.abs(vel) < 1e-9 ? WORDS['math.2101'] : WORDS['math.2102']] };
  },
  steps: [WORDS['math.2103'], WORDS['math.2104'], WORDS['math.2105'], WORDS['math.2106'], WORDS['math.2107'], WORDS['math.2108'], WORDS['math.2109']],
  cp: [[WORDS['math.2110'], ['cos x', '−cos x', 'sin x', 'tan x']], [WORDS['math.2111'], ['v = 0', 's = 0', 'a = 0', 't = 1']]],
  qs: [
    WORDS['math.2112'],
    WORDS['math.2113'],
    WORDS['math.2114'],
    WORDS['math.2115'],
    WORDS['math.2116'],
    WORDS['math.2117'],
    WORDS['math.2118'],
    WORDS['math.2119'],
    WORDS['math.2120'],
    WORDS['math.2121'],
    WORDS['math.2122'],
    WORDS['math.2123']] });
