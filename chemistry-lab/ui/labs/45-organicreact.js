CL.lab({ id: 'organicreact', area: 'carbon', title: WORDS['chemistry.1357'],
  about: WORDS['chemistry.1358'],
  safety: WORDS['chemistry.1359'], haz: ['bromine', 'hexane', 'hydrogen'],
  leaves: WORDS['chemistry.1360'],
  in: [['r', 'Reaction', ['ethane + bromine (substitution)', 'ethene + bromine (addition)', 'ethene + hydrogen (addition)', 'ethene + steam (addition)', 'bromoethane + NaOH in water (substitution)', 'bromoethane + NaOH in ethanol (elimination)', 'ethanol + acid and heat (dehydration)', 'decane (cracking)', 'propane burning (oxidation)']]],
  run: v => { const R = { 'ethane + bromine (substitution)': [WORDS['chemistry.1361'], WORDS['chemistry.1362'], WORDS['chemistry.1363']], 'ethene + bromine (addition)': [WORDS['chemistry.1364'], WORDS['chemistry.1365'], WORDS['chemistry.1366']], 'ethene + hydrogen (addition)': ['C2H4 + H2 -> C2H6', WORDS['chemistry.1367'], WORDS['chemistry.1368']], 'ethene + steam (addition)': ['C2H4 + H2O -> C2H6O', WORDS['chemistry.1369'], WORDS['chemistry.1370']], 'bromoethane + NaOH in water (substitution)': [WORDS['chemistry.1371'], WORDS['chemistry.1372'], WORDS['chemistry.1373']], 'bromoethane + NaOH in ethanol (elimination)': [WORDS['chemistry.1374'], WORDS['chemistry.1375'], WORDS['chemistry.1376']], 'ethanol + acid and heat (dehydration)': ['C2H6O -> C2H4 + H2O', WORDS['chemistry.1377'], WORDS['chemistry.1378']], 'decane (cracking)': ['C10H22 -> C8H18 + C2H4', WORDS['chemistry.1379'], WORDS['chemistry.1380']], 'propane burning (oxidation)': ['C3H8 + O2 -> CO2 + H2O', WORDS['chemistry.1381'], WORDS['chemistry.1382']] }[v.r];
    return { say: [CL.chem.balance(R[0]).text, 'Conditions: ' + R[1] + '.', R[2]] };
  },
  steps: [WORDS['chemistry.1383'], WORDS['chemistry.1384'], WORDS['chemistry.1385'], WORDS['chemistry.1386'], WORDS['chemistry.1387'], WORDS['chemistry.1388']],
  cp: [[WORDS['chemistry.1389'], ['ethene', 'ethane', 'methane', 'water']], [WORDS['chemistry.1390'], ['cracking', 'addition', 'condensation', 'neutralisation']]],
  qs: [WORDS['chemistry.1391'],
    WORDS['chemistry.1392'],
    WORDS['chemistry.1393'],
    WORDS['chemistry.1394'],
    WORDS['chemistry.1395'],
    WORDS['chemistry.1396'],
    WORDS['chemistry.1397']] });
