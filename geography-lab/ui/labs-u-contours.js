(function () {
  const M = window.GEO_MODEL;
  geoExtend('contours', {
    title: WORDS['geography.1394'],
    model: body => {
      body.append(window.GEO.h('p', {}, WORDS['geography.1395']));
      geoCalc(body, [['ct-m', WORDS['geography.1396'], 100, 1, 10000], ['ct-h', WORDS['geography.1397'], 50000, 1000, 1000000, 1000]], (m, s) => `Vertical exaggeration: ${+M.exaggeration(1, m, s).toFixed(2)} times.`);
    },
    cardsTitle: WORDS['geography.1255'],
    cards: [
      [WORDS['geography.1398'], [WORDS['geography.1399'], WORDS['geography.1400'], WORDS['geography.1401'], WORDS['geography.1402'], WORDS['geography.1403'], WORDS['geography.1404']]],
      [WORDS['geography.1405'], [WORDS['geography.1406'], WORDS['geography.1407'], WORDS['geography.1408'], WORDS['geography.1409']]],
      [WORDS['geography.1410'], [WORDS['geography.1411'], WORDS['geography.1412'], WORDS['geography.1413'], WORDS['geography.1414']]],
      [WORDS['geography.1415'], [WORDS['geography.1416'], WORDS['geography.1417'], WORDS['geography.1418']]]
    ],
    check: null,
    lesson: { title: WORDS['geography.1419'], both: 1, notes: [WORDS['geography.1420'], WORDS['geography.1421']], quiz: [[WORDS['geography.1422'], 'uphill', ['downhill', 'north', WORDS['geography.1423']]], [WORDS['geography.1424'], 'hachures', ['contours', WORDS['geography.1425'], 'eastings']], [WORDS['geography.1426'], '5 times', ['2 times', '50 times', WORDS['geography.1129']]]] },
    exams: [
      ['x-ct1', 3, [WORDS['geography.1427']], WORDS['geography.1428'], WORDS['geography.1429'], [WORDS['geography.1430'], WORDS['geography.1431'], WORDS['geography.1432']]],
      ['x-ct2', 3, [WORDS['geography.1427']], WORDS['geography.1433'], WORDS['geography.1434'], [WORDS['geography.1435'], WORDS['geography.1436'], WORDS['geography.1437']]],
      ['x-ct3', 3, [WORDS['geography.1427']], 'Gradient', WORDS['geography.1438'], [WORDS['geography.1439'], 'Distance 1500 m (1)', WORDS['geography.1440']]],
      ['x-ct4', 3, [WORDS['geography.1441']], WORDS['geography.1442'], WORDS['geography.1443'], [WORDS['geography.1444'], WORDS['geography.1445'], WORDS['geography.1446']]],
      ['x-ct5', 3, [WORDS['geography.1441']], WORDS['geography.1447'], WORDS['geography.1448'], [WORDS['geography.1449'], WORDS['geography.1450'], WORDS['geography.1451']]],
      ['x-ct6', 3, [WORDS['geography.1441'], WORDS['geography.1452']], WORDS['geography.1453'], WORDS['geography.1454'], [WORDS['geography.1455'], '50 000 ÷ 5000 = 10 times (1)', WORDS['geography.1456']]],
      ['x-ct7', 3, [WORDS['geography.1457']], 'Intervisibility', WORDS['geography.1458'], [WORDS['geography.1459'], WORDS['geography.1460'], WORDS['geography.1461']]]
    ]
  });
})();
