(function () {
  const M = window.GEO_MODEL;
  geoLab('developmentdeep', WORDS['geography.1520'], { eswatini: WORDS['geography.1521'], caps: WORDS['geography.1522'] }, geoUnit('developmentdeep', {
    intro: WORDS['geography.1523'],
    model: body => {
      geoCalc(body, [['dv-l', WORDS['geography.870'], 65, 20, 85], ['dv-e', WORDS['geography.1524'], 12, 0, 18], ['dv-m', WORDS['geography.1525'], 7.5, 0, 15], ['dv-g', WORDS['geography.1526'], 8000, 100, 75000]], (l, e, m, g) => `Human Development Index: ${M.hdi(l, e, m, g).toFixed(3)} (0 is lowest, 1 highest).`);
      geoCalc(body, [['dv-1', WORDS['geography.1527'], 1, 0, 1000000], ['dv-2', 'Person 2', 1, 0, 1000000], ['dv-3', 'Person 3', 1, 0, 1000000], ['dv-4', 'Person 4', 1, 0, 1000000], ['dv-5', 'Person 5', 6, 0, 1000000]], (...x) => [`Mean income: ${(x.reduce((a, b) => a + b, 0) / 5).toFixed(2)}.`, `Gini coefficient for these five: ${M.gini(x).toFixed(2)} (0 is equal).`]);
    },
    cards: [
      ['Indicators', [WORDS['geography.1528'], WORDS['geography.1529'], WORDS['geography.1530'], WORDS['geography.1531']]],
      [WORDS['geography.1532'], [WORDS['geography.1533'], WORDS['geography.1534']]],
      [WORDS['geography.1535'], [WORDS['geography.1536'], WORDS['geography.1537'], WORDS['geography.1538'], WORDS['geography.1539']]],
      [WORDS['geography.1540'], [WORDS['geography.1541']]]
    ],
    source: WORDS['geography.1542'],
    check: [[WORDS['geography.1543'], [WORDS['geography.1544'], WORDS['geography.1545'], WORDS['geography.1546'], WORDS['geography.1547']]], [WORDS['geography.1548'], ['income', 'rainfall', 'area', WORDS['geography.1549']]]],
    lesson: { title: WORDS['geography.1520'], both: 1, notes: [WORDS['geography.1550'], WORDS['geography.1551'], WORDS['geography.1552']], quiz: [[WORDS['geography.1553'], WORDS['geography.1554'], ['literacy', 'GNI', 'Gini']], [WORDS['geography.1555'], WORDS['geography.1556'], [WORDS['geography.1557'], WORDS['geography.1558'], WORDS['geography.1559']]], [WORDS['geography.1560'], 'income', ['land', 'climate', 'votes']]] },
    exams: [
      ['x-dv1', 4, [WORDS['geography.1561'], WORDS['geography.1562']], 'HDI', WORDS['geography.1563'], [WORDS['geography.1564'], 'Schooling (1)', WORDS['geography.1565'], WORDS['geography.1566']]],
      ['x-dv2', 3, [WORDS['geography.1561']], 'Gap', WORDS['geography.1567'], [WORDS['geography.1568'], WORDS['geography.1569'], WORDS['geography.1570']]],
      ['x-dv3', 3, [WORDS['geography.1561']], 'Averages', WORDS['geography.1571'], [WORDS['geography.1572'], WORDS['geography.1573'], WORDS['geography.1574']]],
      ['x-dv4', 3, [WORDS['geography.1562']], 'Gini', WORDS['geography.1575'], [WORDS['geography.1576'], WORDS['geography.1577'], WORDS['geography.1578']]],
      ['x-dv5', 3, [WORDS['geography.1562']], 'Groups', WORDS['geography.1579'], [WORDS['geography.1580'], WORDS['geography.1581'], WORDS['geography.1582']]],
      ['x-dv6', 3, [WORDS['geography.1583'], WORDS['geography.1584']], 'Causes', WORDS['geography.1585'], [WORDS['geography.1586'], WORDS['geography.1587'], WORDS['geography.1588']]],
      ['x-dv7', 3, [WORDS['geography.1583'], WORDS['geography.1584']], 'Women', WORDS['geography.1589'], [WORDS['geography.1590'], WORDS['geography.1591'], WORDS['geography.1592']]],
      ['x-dv8', 3, [WORDS['geography.1583'], WORDS['geography.1584']], 'Stability', WORDS['geography.1593'], [WORDS['geography.1594'], WORDS['geography.1595'], WORDS['geography.1596']]]
    ]
  }));
})();
