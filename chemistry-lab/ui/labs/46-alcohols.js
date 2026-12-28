CL.lab({ id: 'alcohols', area: 'carbon', title: WORDS['chemistry.1398'],
  about: WORDS['chemistry.1399'],
  safety: WORDS['chemistry.1400'], haz: ['ethanol', 'methanol', 'ethanoic acid', WORDS['chemistry.1401']],
  leaves: WORDS['chemistry.1402'],
  in: [['do', WORDS['chemistry.207'], ['ferment glucose', WORDS['chemistry.1403']]], ['g', WORDS['chemistry.1404'], 180, 0, 100000, 10], ['alc', 'Alcohol', ['ethanol', 'methanol', 'propan-1-ol']], ['acid', 'Acid', ['ethanoic acid', 'propanoic acid', 'methanoic acid']]],
  only: { g: ['ferment glucose'], alc: [WORDS['chemistry.1403']], acid: [WORDS['chemistry.1403']] },
  run: v => { const c = CL.chem, { f } = CL.u;
    if (v.do === 'ferment glucose') { const n = v.g / 180; return { say: [c.balance('C6H12O6 -> C2H6O + CO2').text + WORDS['chemistry.1405'], f(v.g) + WORDS['chemistry.1406'] + f(+(n * 92).toFixed(2)) + WORDS['chemistry.1407'] + f(+(n * 88).toFixed(2)) + WORDS['chemistry.1177'], WORDS['chemistry.1408']] }; }
    const a = { ethanol: 2, methanol: 1, 'propan-1-ol': 3 }[v.alc], n = { 'ethanoic acid': 2, 'propanoic acid': 3, 'methanoic acid': 1 }[v.acid], e = c.organic({ kind: 'ester', n, alkyl: a });
    return { say: [v.alc + ' + ' + v.acid + ' ⇌ ' + e.name + ' + water.', 'Ester: ' + e.condensed + ', ' + e.formula + '.', WORDS['chemistry.1409']] };
  },
  steps: [WORDS['chemistry.1410'], WORDS['chemistry.1411'], WORDS['chemistry.1412'], WORDS['chemistry.1413'], WORDS['chemistry.1414'], WORDS['chemistry.1415']],
  cp: [[WORDS['chemistry.1416'], [WORDS['chemistry.838'], 'oxygen', 'hydrogen', 'methane']], [WORDS['chemistry.1417'], [WORDS['chemistry.1418'], WORDS['chemistry.1419'], 'a salt', WORDS['chemistry.1420']]]],
  qs: [WORDS['chemistry.1421'],
    WORDS['chemistry.1422'],
    WORDS['chemistry.1423'],
    WORDS['chemistry.1424'],
    WORDS['chemistry.1425'],
    WORDS['chemistry.1426']] });
