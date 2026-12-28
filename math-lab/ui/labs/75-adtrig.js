ML.lab({ id: 'adtrig', area: 'trig', title: WORDS['math.2124'],
  about: WORDS['math.2125'],
  in: [['x', WORDS['math.951'], 30, -360, 360, 'any'], ['A', 'A', 3, -100, 100, 'any'], ['B', 'B', 2, 1, 20], ['C', 'C', 1, -100, 100, 'any']],
  run: v => { const { f, need } = ML.u, { x, A, B, C } = v; need(B > 0, WORDS['math.2126']);
    const r = x * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), q = (n, d) => Math.abs(d) < 1e-12 ? WORDS['math.390'] : f(n / d, 4);
    return { say: ['y = ' + f(A) + ' sin(' + f(B) + 'x) + ' + f(C) + ': amplitude ' + f(Math.abs(A)) + ', period ' + f(360 / B, 2) + ' degrees.'],
      table: { head: ['Ratio', 'Value'], rows: [['sin', q(s, 1)], ['cos', q(c, 1)], ['tan', q(s, c)], ['sec', q(1, c)], ['cosec', q(1, s)], ['cot', q(c, s)]] } };
  },
  steps: [WORDS['math.2127'], WORDS['math.2128'], WORDS['math.2129'], WORDS['math.2130'], WORDS['math.2131'], WORDS['math.2132']],
  cp: [[WORDS['math.2133'], ['1 ÷ cos x', '1 ÷ sin x', '1 ÷ tan x', WORDS['math.2134']]], [WORDS['math.1388'], ['180°', '360°', '720°', '90°']]],
  qs: [
    WORDS['math.2135'],
    WORDS['math.2136'],
    WORDS['math.2137']] });
