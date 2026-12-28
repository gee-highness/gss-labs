(function () {
  const M = window.GEO_MODEL;
  geoLab('coastmanage', WORDS['geography.1334'], { eswatini: WORDS['geography.1335'], caps: WORDS['geography.1336'] }, geoUnit('coastmanage', {
    intro: WORDS['geography.1337'],
    model: body => {
      geoCalc(body, [['cm-w', WORDS['geography.1338'], 40, 0, 1000], ['cm-g', WORDS['geography.1339'], 10, 0, 1000]], (w, g) => { const r = M.groyne(w, g); return [`Side the sand comes from: ${r.updrift} m.`, `Other side: ${r.downdrift} m.`]; });
      geoPick(body, 'cm-s', WORDS['geography.1340'], [['1 Crack', WORDS['geography.1341']], ['2 Cave', WORDS['geography.1342']], ['3 Arch', WORDS['geography.1343']], ['4 Stack', WORDS['geography.1344']], ['5 Stump', WORDS['geography.1345']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['Waves', [WORDS['geography.1346'], WORDS['geography.1347'], WORDS['geography.1348'], WORDS['geography.1349']]],
      [WORDS['geography.1350'], [WORDS['geography.1351'], WORDS['geography.1352'], WORDS['geography.1353']]],
      [WORDS['geography.1354'], [WORDS['geography.1355'], WORDS['geography.1356']]],
      [WORDS['geography.1357'], [WORDS['geography.1358']]],
      ['Management', [WORDS['geography.1359'], WORDS['geography.1360']]]
    ],
    source: WORDS['geography.1361'],
    check: [[WORDS['geography.1362'], [WORDS['geography.1363'], WORDS['geography.1364'], 'a cliff', 'a coral']], [WORDS['geography.1365'], [WORDS['geography.1366'], WORDS['geography.1367'], 'mining', 'refraction']]],
    lesson: { title: 'Coasts', both: 1, notes: [WORDS['geography.1368'], WORDS['geography.1369'], WORDS['geography.1370']], quiz: [[WORDS['geography.1371'], WORDS['geography.1372'], [WORDS['geography.1373'], WORDS['geography.1374'], 'dunes']], [WORDS['geography.1375'], 'headlands', [WORDS['geography.1376'], 'rivers', 'clouds']], [WORDS['geography.1377'], 'nourishment', ['a groyne', WORDS['geography.1378'], 'refraction']]] },
    exams: [
      ['x-cm1', 4, [WORDS['geography.1379']], 'Spit', WORDS['geography.1380'], [WORDS['geography.1381'], WORDS['geography.1382'], WORDS['geography.1383'], WORDS['geography.1384']]],
      ['x-cm2', 3, [WORDS['geography.1379']], 'Engineering', WORDS['geography.1385'], [WORDS['geography.1386'], WORDS['geography.1387'], WORDS['geography.1388']]],
      ['x-cm3', 3, [WORDS['geography.1379']], WORDS['geography.1389'], WORDS['geography.1390'], [WORDS['geography.1391'], WORDS['geography.1392'], WORDS['geography.1393']]]
    ]
  }));
})();
