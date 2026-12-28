PL.lab({ id: 'circular', area: 'mech', title: WORDS['physics.1256'],
  about: WORDS['physics.1257'],
  safety: WORDS['physics.1258'],
  leaves: WORDS['physics.1259'],
  in: [['m', WORDS['physics.228'], 1000, 0.01, 100000, 0.01], ['v', WORDS['physics.1260'], 10, 0, 100, 0.5], ['r', WORDS['physics.1261'], 50, 0.1, 1000, 0.1], ['cut', WORDS['physics.1262'], ['holds', 'is cut']]],
  run: v => { const { f } = PL.u, F = v.m * v.v * v.v / v.r, items = [['circle', 0, 0, 3, 'd'], ['dot', 3, 0], ['line', 3, 0, 3, 2.5, 'a'], ['text', 4.3, 2.6, 'velocity']];
    if (v.cut === 'holds') items.push(['line', 3, 0, 1, 0, 'l'], ['text', 1.2, 0.5, 'force']);
    return { say: v.cut === 'is cut' ? [WORDS['physics.1263'], WORDS['physics.1264'] + f(v.v, 1) + WORDS['physics.1265']] : [WORDS['physics.1266'] + f(F, 2) + ' N.', WORDS['physics.1267'] + f(v.v * v.v / v.r, 2) + ' m/s².', WORDS['physics.1268']], svg: { box: [-6, -4, 6, 4], items, alt: WORDS['physics.1269'] } };
  },
  steps: [WORDS['physics.1270'], WORDS['physics.1271'], WORDS['physics.1272'], WORDS['physics.1273'], WORDS['physics.1274']],
  cp: [[WORDS['physics.1275'], [WORDS['physics.1276'], 'outwards', WORDS['physics.1277'], 'backwards']], [WORDS['physics.1278'], [WORDS['physics.1279'], WORDS['physics.1280'], WORDS['physics.1276'], WORDS['physics.1281']]]],
  qs: [WORDS['physics.1282'],
    WORDS['physics.1283'],
    WORDS['physics.1284'],
    WORDS['physics.1285']] });
