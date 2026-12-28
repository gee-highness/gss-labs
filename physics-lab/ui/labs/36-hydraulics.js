PL.lab({ id: 'hydraulics', area: 'mech', title: WORDS['physics.1286'],
  about: WORDS['physics.1287'],
  leaves: WORDS['physics.1288'],
  in: [['what', 'Try', [WORDS['physics.1289'], 'dive in a dam', 'hydraulic jack', 'thick and thin liquids']], ['F', WORDS['physics.1164'], 100, 0, 1000000, 1], ['A', WORDS['physics.1290'], 0.01, 0.0001, 100, 0.0001], ['h', WORDS['physics.1291'], 10, 0, 11000, 0.1], ['A2', WORDS['physics.1292'], 0.5, 0.001, 100, 0.001], ['liq', 'Liquid', ['water', 'motor oil', 'honey']]],
  only: { F: [WORDS['physics.1289'], 'hydraulic jack'], A: [WORDS['physics.1289'], 'hydraulic jack'], h: ['dive in a dam'], A2: ['hydraulic jack'], liq: ['thick and thin liquids'] },
  run: v => { const { f } = PL.u;
    if (v.what === 'dive in a dam') { const p = 1000 * 9.8 * v.h; return { say: [WORDS['physics.1293'] + f(v.h, 1) + ' = ' + f(p, 0) + ' Pa.', WORDS['physics.1294'] + f(p + 101300, 0) + ' Pa.', WORDS['physics.1295']] }; }
    if (v.what === 'thick and thin liquids') { const eta = { water: 0.001, 'motor oil': 0.2, honey: 10 }[v.liq]; return { say: [WORDS['physics.1296'] + v.liq + WORDS['physics.1297'] + eta + ' Pa·s.', WORDS['physics.1298'], WORDS['physics.1299']] }; }
    const p = v.F / v.A;
    if (v.what === 'hydraulic jack') return { say: ['Pressure = F ÷ A = ' + f(p, 1) + WORDS['physics.1300'], WORDS['physics.1301'] + f(p * v.A2, 1) + ' N.', WORDS['physics.1302']] };
    return { say: ['Pressure = F ÷ A = ' + f(p, 1) + ' Pa.', WORDS['physics.1303']] };
  },
  steps: [WORDS['physics.1304'], WORDS['physics.1305'], WORDS['physics.1306'], WORDS['physics.1307'], WORDS['physics.1308']],
  cp: [[WORDS['physics.1309'], [WORDS['physics.1310'], WORDS['physics.1311'], WORDS['physics.1312'], WORDS['physics.1313']]], [WORDS['physics.1314'], [WORDS['physics.1315'], WORDS['physics.1316'], WORDS['physics.1317'], WORDS['physics.966']]]],
  qs: [WORDS['physics.1318'],
    WORDS['physics.1319'],
    WORDS['physics.1320'],
    WORDS['physics.1321'],
    WORDS['physics.1322']] });
