ML.lab({ id: 'trigrules', area: 'trig', title: WORDS['math.1401'],
  about: WORDS['math.1402'],
  in: [['b', 'Side b', 3, 0.1, 1000, 'any'], ['c', 'Side c', 4, 0.1, 1000, 'any'], ['A', WORDS['math.1403'], 90, 1, 179, 'any']],
  run: v => { const { f } = ML.u, { b, c, A } = v, r = A * Math.PI / 180, a = Math.sqrt(Math.max(0, b * b + c * c - 2 * b * c * Math.cos(r)));
    const B = Math.acos(Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)))) * 180 / Math.PI, C = 180 - A - B, x = b * Math.cos(r), y = b * Math.sin(r);
    return { say: [WORDS['math.1404'] + f(a, 3) + '.', WORDS['math.1405'] + f(B, 1) + '°, angle C = ' + f(C, 1) + '°.', WORDS['math.1406'] + f(b * c * Math.sin(r) / 2, 3) + '.'], svg: { box: [Math.min(0, x) - c * 0.1, -c * 0.15, Math.max(c, x) * 1.1, Math.max(y, c / 3) * 1.2], alt: WORDS['math.1407'], items: [['poly', [[0, 0], [c, 0], [x, y]]], ['text', -c * 0.05, -c * 0.09, 'A'], ['text', c * 1.04, -c * 0.09, 'B'], ['text', x, y + c * 0.04, 'C']] } };
  },
  steps: [WORDS['math.1408'], WORDS['math.1409'], WORDS['math.1410'], WORDS['math.1411'], WORDS['math.1412'], WORDS['math.1413']],
  cp: [[WORDS['math.1414'], [WORDS['math.1415'], WORDS['math.1416'], WORDS['math.1417'], WORDS['math.1418']]], [WORDS['math.1419'], [WORDS['math.1420'], WORDS['math.1421'], WORDS['math.1422'], 'a + b + c']]],
  qs: [WORDS['math.1423'],
    WORDS['math.1424'],
    WORDS['math.1425'],
    WORDS['math.1426']] });
