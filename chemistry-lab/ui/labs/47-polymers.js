CL.lab({ id: 'polymers', area: 'carbon', title: 'Plastics',
  about: WORDS['chemistry.1427'],
  safety: WORDS['chemistry.1428'],
  leaves: WORDS['chemistry.1429'],
  in: [['m', 'Monomer', ['ethene (poly(ethene))', 'chloroethene (PVC)', 'propene (poly(propene))', 'diol + diacid (polyester)', 'diamine + diacid (nylon)', 'amino acids (protein)']], ['n', WORDS['chemistry.1430'], 1000, 2, 1000000, 100], ['M', WORDS['chemistry.1431'], 28000, 28, 100000000, 1000]],
  only: { M: ['ethene (poly(ethene))'] },
  run: v => { const { f } = CL.u, add = { 'ethene (poly(ethene))': ['–CH₂–CH₂–', 28, WORDS['chemistry.1432']], 'chloroethene (PVC)': ['–CH₂–CHCl–', 62.5, WORDS['chemistry.1433']], 'propene (poly(propene))': ['–CH₂–CH(CH₃)–', 42, WORDS['chemistry.1434']] }[v.m], waste = WORDS['chemistry.1435'];
    if (add) { const say = [WORDS['chemistry.1436'] + add[0] + '. Used for ' + add[2] + '.', f(v.n) + WORDS['chemistry.1437'] + f(v.n * add[1]) + ' g/mol.']; if (v.m.startsWith('ethene')) say.push(WORDS['chemistry.1438'] + f(v.M) + WORDS['chemistry.1439'] + f(+(v.M / 28).toFixed(1)) + WORDS['chemistry.1440']); return { say: [...say, waste] }; }
    const C = { 'diol + diacid (polyester)': [WORDS['chemistry.1441'], WORDS['chemistry.1442']], 'diamine + diacid (nylon)': [WORDS['chemistry.1443'], WORDS['chemistry.1444']], 'amino acids (protein)': [WORDS['chemistry.1445'], WORDS['chemistry.1446']] }[v.m];
    return { say: [WORDS['chemistry.1447'], WORDS['chemistry.1448'] + C[0] + '. Found in or used for ' + C[1] + '.', f(v.n) + WORDS['chemistry.1449'] + f(v.n - 1) + WORDS['chemistry.1450'], waste] };
  },
  steps: [WORDS['chemistry.1451'], WORDS['chemistry.1452'], WORDS['chemistry.1453'], WORDS['chemistry.1454'], WORDS['chemistry.1455'], WORDS['chemistry.1456']],
  cp: [[WORDS['chemistry.1457'], ['ethene', 'ethane', 'ethanol', 'propene']], [WORDS['chemistry.1458'], [WORDS['chemistry.1459'], WORDS['chemistry.1460'], 'a metal', WORDS['chemistry.1461']]]],
  qs: [WORDS['chemistry.1462'],
    WORDS['chemistry.1463'],
    WORDS['chemistry.1464'],
    WORDS['chemistry.1465'],
    WORDS['chemistry.1466'],
    WORDS['chemistry.1467'],
    WORDS['chemistry.1468']] });
