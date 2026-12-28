PL.lab({ id: 'heatflow', area: 'energy', title: WORDS['physics.1426'],
  about: WORDS['physics.1427'],
  safety: WORDS['physics.1428'],
  leaves: WORDS['physics.1429'],
  in: [['mat', WORDS['physics.1430'], ['brick', 'wood', 'glass', 'glass wool', 'concrete']], ['A', WORDS['physics.1290'], 10, 0.1, 10000, 0.1], ['dT', WORDS['physics.1431'], 15, 0, 500, 1], ['d', WORDS['physics.1432'], 20, 0.3, 500, 0.1], ['tin', WORDS['physics.1433'], ['dull black', WORDS['physics.1434']]], ['time', WORDS['physics.1435'], ['day', 'night']]],
  run: v => { const { f } = PL.u, k = { brick: 0.6, wood: 0.15, glass: 1, 'glass wool': 0.04, concrete: 1.4 }[v.mat], P = k * v.A * v.dT / (v.d / 100);
    return { say: [WORDS['physics.1436'] + f(P, 0) + ' W (k = ' + k + ').', WORDS['physics.1437'], 'The ' + v.tin + ' tin ' + (v.tin === 'dull black' ? WORDS['physics.1438'] : WORDS['physics.1439']), v.time === 'day' ? WORDS['physics.1440'] : WORDS['physics.1441']] };
  },
  steps: [WORDS['physics.1442'], WORDS['physics.1443'], WORDS['physics.1444'], WORDS['physics.1445'], WORDS['physics.1446'], WORDS['physics.1447']],
  cp: [[WORDS['physics.1448'], ['radiation', 'conduction', 'convection', WORDS['physics.1449']]], [WORDS['physics.1450'], [WORDS['physics.1451'], WORDS['physics.1452'], WORDS['physics.1453'], WORDS['physics.1454']]]],
  qs: [WORDS['physics.1455'],
    WORDS['physics.1456'],
    WORDS['physics.1457'],
    WORDS['physics.1458'],
    WORDS['physics.1459'],
    WORDS['physics.1460'],
    WORDS['physics.1461'],
    WORDS['physics.1462'],
    WORDS['physics.1463']] });
