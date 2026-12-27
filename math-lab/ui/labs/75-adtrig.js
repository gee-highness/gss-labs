ML.lab({ id: 'adtrig', area: 'trig', title: 'Six trigonometric functions',
  about: 'See all six ratios for an angle, and the size and period of y = A sin(Bx) + C.',
  in: [['x', 'Angle in degrees', 30, -360, 360, 'any'], ['A', 'A', 3, -100, 100, 'any'], ['B', 'B', 2, 1, 20], ['C', 'C', 1, -100, 100, 'any']],
  run: v => { const { f, need } = ML.u, { x, A, B, C } = v; need(B > 0, 'B must be more than 0.');
    const r = x * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), q = (n, d) => Math.abs(d) < 1e-12 ? 'not defined' : f(n / d, 4);
    return { say: ['y = ' + f(A) + ' sin(' + f(B) + 'x) + ' + f(C) + ': amplitude ' + f(Math.abs(A)) + ', period ' + f(360 / B, 2) + ' degrees.'],
      table: { head: ['Ratio', 'Value'], rows: [['sin', q(s, 1)], ['cos', q(c, 1)], ['tan', q(s, c)], ['sec', q(1, c)], ['cosec', q(1, s)], ['cot', q(c, s)]] } };
  },
  steps: ['sec x = 1 ÷ cos x.', 'cosec x = 1 ÷ sin x.', 'cot x = 1 ÷ tan x.', 'sec² x = 1 + tan² x.', 'cosec² x = 1 + cot² x.', 'y = A sin Bx + C has amplitude |A| and period 360° ÷ B.'],
  cp: [['sec x is', ['1 ÷ cos x', '1 ÷ sin x', '1 ÷ tan x', 'cos x ÷ sin x']], ['The period of y = sin 2x is', ['180°', '360°', '720°', '90°']]],
  qs: [
    'adsix|A|Find the value of sec 60°.|2|1 ÷ cos 60°',
    'adsix|A|If tan x = 3, find sec² x.|10|1 + 9',
    'adsix|A|What is the period, in degrees, of y = 4 cos 3x?|120|360 ÷ 3'] });
