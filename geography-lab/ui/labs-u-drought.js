(function () {
  const M = window.GEO_MODEL;
  geoLab('drought', WORDS['geography.1597'], { eswatini: WORDS['geography.1598'], caps: WORDS['geography.1599'] }, geoUnit('drought', {
    intro: WORDS['geography.1600'],
    model: body => geoCalc(body, [['dr-s', WORDS['geography.1601'], 60, 0, 300], ['dr-c', WORDS['geography.1602'], 150, 10, 300], ['dr-r', WORDS['geography.1603'], 20, 0, 1000], ['dr-e', WORDS['geography.1604'], 100, 0, 1000]], (s, c, r, e) => { if (s > c) return WORDS['geography.1605']; const n = M.soilMonth(s, r, e, c); return [`Water left: ${n.toFixed(0)} mm.`, n < c * 0.25 ? WORDS['geography.1606'] : WORDS['geography.1607']]; }),
    cards: [
      [WORDS['geography.1608'], [WORDS['geography.1609'], WORDS['geography.1610']]],
      [WORDS['geography.1611'], [WORDS['geography.1612'], WORDS['geography.1613'], WORDS['geography.1614']]],
      [WORDS['geography.1615'], [WORDS['geography.1616'], WORDS['geography.1617']]]
    ],
    source: WORDS['geography.1618'],
    check: [[WORDS['geography.1619'], [WORDS['geography.1620'], WORDS['geography.1621'], WORDS['geography.1622'], 'a flood']], [WORDS['geography.1623'], [WORDS['geography.1624'], WORDS['geography.1625'], WORDS['geography.1626'], WORDS['geography.1627']]]],
    lesson: { title: 'Drought', both: 1, notes: [WORDS['geography.1628'], WORDS['geography.1629'], WORDS['geography.1630']], quiz: [[WORDS['geography.1631'], WORDS['geography.1632'], [WORDS['geography.1633'], WORDS['geography.1634'], 'ice']], [WORDS['geography.1635'], 'Sahel', ['Amazon', WORDS['geography.1636'], 'Alps']], [WORDS['geography.1637'], 'zero', ['100 mm', 'half', 'capacity']]] },
    exams: [
      ['x-dr1', 3, [WORDS['geography.1638']], 'Difference', WORDS['geography.1639'], [WORDS['geography.1640'], WORDS['geography.1641'], WORDS['geography.1642']]],
      ['x-dr2', 3, [WORDS['geography.1638']], 'Causes', WORDS['geography.1643'], ['Overgrazing (1)', 'Deforestation (1)', WORDS['geography.1644']]],
      ['x-dr3', 3, [WORDS['geography.1638']], 'Response', WORDS['geography.1645'], [WORDS['geography.1646'], WORDS['geography.1647'], WORDS['geography.1648']]]
    ]
  }));
})();
