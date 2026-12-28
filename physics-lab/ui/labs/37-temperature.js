PL.lab({ id: 'temperature', area: 'energy', title: WORDS['physics.1323'],
  about: WORDS['physics.1324'],
  safety: WORDS['physics.1325'],
  leaves: WORDS['physics.1326'],
  in: [['l0', WORDS['physics.1327'], 2, 0, 50, 0.1], ['l100', WORDS['physics.1328'], 22, 1, 100, 0.1], ['l', WORDS['physics.1329'], 7.4, 0, 120, 0.1], ['mat', WORDS['physics.1330'], ['steel', 'aluminium', 'concrete', 'glass']], ['rise', WORDS['physics.1331'], 30, 0, 200, 1]],
  run: v => { const { f, need } = PL.u; need(v.l100 > v.l0, WORDS['physics.1332']); const t = (v.l - v.l0) / (v.l100 - v.l0) * 100, a = { steel: 12e-6, aluminium: 23e-6, concrete: 12e-6, glass: 9e-6 }[v.mat], dL = a * 30 * v.rise;
    return { say: [WORDS['physics.1333'] + f(t, 1) + ' °C.', WORDS['physics.1334'] + f(t + 273, 1) + ' K.', 'The ' + v.mat + WORDS['physics.1335'] + f(dL * 1000, 2) + WORDS['physics.1336'], WORDS['physics.1337'] + f((v.l100 - v.l0) / 100, 3) + WORDS['physics.1338']] };
  },
  steps: [WORDS['physics.1339'], WORDS['physics.1340'], WORDS['physics.1341'], WORDS['physics.1342'], WORDS['physics.1343'], WORDS['physics.1344']],
  cp: [['0 K is', [WORDS['physics.1345'], WORDS['physics.1346'], WORDS['physics.1347'], WORDS['physics.1348']]], [WORDS['physics.1349'], [WORDS['physics.1350'], WORDS['physics.1351'], WORDS['physics.1352'], WORDS['physics.1353']]]],
  qs: [WORDS['physics.1354'],
    WORDS['physics.1355'],
    WORDS['physics.1356'],
    WORDS['physics.1357'],
    WORDS['physics.1358'],
    WORDS['physics.1359'],
    WORDS['physics.1360']] });
