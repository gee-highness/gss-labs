ML.lab({ id: 'pythagoras', area: 'trig', title: 'Pythagoras',
  about: WORDS['math.1318'],
  in: [['a', 'Side a', 3, 0.1, 10000, 'any'], ['b', 'Side b', 4, 0.1, 10000, 'any'], ['c', WORDS['math.1319'], 5, 0.1, 20000, 'any']],
  run: v => { const { f } = ML.u, { a, b, c } = v, h = Math.hypot(a, b), [x, y, z] = [a, b, c].slice().sort((p, q) => p - q), right = Math.abs(x * x + y * y - z * z) < 1e-9 * z * z;
    return { say: [WORDS['math.1320'] + f(a * a) + ' + ' + f(b * b) + ') = ' + f(h, 4) + '.', f(a) + ', ' + f(b) + ' and ' + f(c) + (right ? WORDS['math.1321'] : x + y <= z ? WORDS['math.1322'] : WORDS['math.1323'])], svg: { box: [-h * 0.15, -h * 0.15, Math.max(a, b) * 1.3, Math.max(b, a / 2) * 1.2], alt: WORDS['math.1324'], items: [['poly', [[0, 0], [a, 0], [0, b]]], ['rect', 0, 0, h * 0.06, h * 0.06, 'l'], ['text', a / 2, -h * 0.09, 'a'], ['text', -h * 0.07, b / 2, 'b'], ['text', a / 2 + h * 0.05, b / 2 + h * 0.03, 'c']] } };
  },
  steps: [WORDS['math.1325'], WORDS['math.1326'], WORDS['math.1327'], WORDS['math.1328'], WORDS['math.1329']],
  cp: [[WORDS['math.1330'], ['5', '7', '25', '1']], [WORDS['math.1331'], ['5, 12, 13', '4, 5, 6', '2, 3, 4', '6, 7, 8']]],
  qs: [WORDS['math.1332'],
    WORDS['math.1333'],
    WORDS['math.1334'],
    WORDS['math.1335'],
    WORDS['math.1336']] });
