CL.lab({ id: 'galvanic', area: 'metal', title: WORDS['chemistry.1235'],
  about: WORDS['chemistry.1236'],
  safety: WORDS['chemistry.1237'], haz: [WORDS['chemistry.1020'], WORDS['chemistry.1125']],
  leaves: WORDS['chemistry.1238'],
  in: [['a', WORDS['chemistry.1239'], ['Zn', 'Mg', 'Al', 'Fe', 'Ni', 'Sn', 'Pb', 'Cu', 'Ag']], ['b', WORDS['chemistry.1240'], ['Cu', 'Ag', 'Pb', 'Sn', 'Ni', 'Fe', 'Al', 'Zn', 'Mg']]],
  run: v => { const E = { Mg: [-2.36, '2+'], Al: [-1.66, '3+'], Zn: [-0.76, '2+'], Fe: [-0.44, '2+'], Ni: [-0.27, '2+'], Sn: [-0.14, '2+'], Pb: [-0.13, '2+'], Cu: [0.34, '2+'], Ag: [0.80, '+'] }, { f } = CL.u;
    CL.u.need(v.a !== v.b, WORDS['chemistry.1241']);
    const [an, cat] = E[v.a][0] < E[v.b][0] ? [v.a, v.b] : [v.b, v.a], ion = m => m + { '+': '⁺', '2+': '²⁺', '3+': '³⁺' }[E[m][1]], s = x => (x > 0 ? '+' : x < 0 ? '−' : '') + f(Math.abs(x), 2);
    const emf = +(E[cat][0] - E[an][0]).toFixed(2);
    return { say: [WORDS['chemistry.1242'] + s(E[cat][0]) + ') − (' + s(E[an][0]) + ') = ' + f(emf, 2) + ' V.', 'Anode (−): ' + an + WORDS['chemistry.1243'] + ion(an) + '. Cathode (+): ' + ion(cat) + WORDS['chemistry.1244'] + cat + '.', WORDS['chemistry.1245'] + an + ' to ' + cat + '. The salt bridge lets ions move and keeps each side neutral.', WORDS['chemistry.1246'] + an + ' | ' + ion(an) + WORDS['chemistry.1247'] + ion(cat) + WORDS['chemistry.1248'] + cat] };
  },
  steps: [WORDS['chemistry.1249'], WORDS['chemistry.1250'], WORDS['chemistry.1251'], WORDS['chemistry.1252'], WORDS['chemistry.1253'], WORDS['chemistry.1254']],
  cp: [[WORDS['chemistry.1255'], ['anode', 'cathode', WORDS['chemistry.1226'], 'voltmeter']], [WORDS['chemistry.1256'], ['0 V', '1 V', '−1 V', '14 V']]],
  qs: [WORDS['chemistry.1257'],
    WORDS['chemistry.1258'],
    WORDS['chemistry.1259'],
    WORDS['chemistry.1260'],
    WORDS['chemistry.1261'],
    WORDS['chemistry.1262']] });
