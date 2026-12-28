(function () {
  const M = window.GEO_MODEL;
  geoLab('economy', WORDS['geography.1649'], { eswatini: WORDS['geography.1650'], caps: WORDS['geography.1651'] }, geoUnit('economy', {
    intro: WORDS['geography.1652'],
    model: body => geoCalc(body, [['ec-s', WORDS['geography.1653'], 100, 0, 1000000000], ['ec-a', WORDS['geography.1654'], 0.8, 0, 0.95, 0.05]], (s, a) => { const m = M.multiplier(a); return [`Multiplier: ${m.toFixed(2)}.`, `Total effect: about R${Math.round(s * m).toLocaleString()}.`]; }),
    cards: [
      [WORDS['geography.1655'], [WORDS['geography.1656'], WORDS['geography.1657'], WORDS['geography.1658']]],
      ['Measuring', [WORDS['geography.1659'], WORDS['geography.1660'], WORDS['geography.1661'], WORDS['geography.1662']]],
      [WORDS['geography.1663'], [WORDS['geography.1664'], WORDS['geography.1665'], WORDS['geography.1666'], WORDS['geography.1667'], WORDS['geography.1668']]]
    ],
    source: WORDS['geography.1669'],
    check: [[WORDS['geography.1670'], [WORDS['geography.1671'], 'GDP', 'multiplier', 'tax']], [WORDS['geography.1672'], [WORDS['geography.1673'], WORDS['geography.1674'], WORDS['geography.1675'], WORDS['geography.1676']]]],
    lesson: { title: WORDS['geography.1677'], both: 1, notes: [WORDS['geography.1678'], WORDS['geography.1679'], WORDS['geography.1680']], quiz: [[WORDS['geography.1681'], '2', ['0.5', '5', '50']], [WORDS['geography.1682'], 'quaternary', ['primary', 'secondary', 'informal']], [WORDS['geography.1683'], 'deficit', ['surplus', 'multiplier', 'bloc']]] },
    exams: [
      ['x-ec1', 3, [WORDS['geography.1684']], WORDS['geography.1685'], WORDS['geography.1686'], [WORDS['geography.1687'], WORDS['geography.1688'], WORDS['geography.1689']]],
      ['x-ec2', 3, [WORDS['geography.1684']], 'Balance', WORDS['geography.1690'], ['90 − 100 (1)', '−R10 billion (1)', 'A deficit (1)']],
      ['x-ec3', 3, [WORDS['geography.1684']], 'Multiplier', WORDS['geography.1691'], ['1 ÷ (1 − 0.75) (1)', '= 4 (1)', WORDS['geography.1692']]],
      ['x-ec4', 3, [WORDS['geography.1693']], 'Features', WORDS['geography.1694'], [WORDS['geography.1695'], WORDS['geography.1696'], WORDS['geography.1697']]],
      ['x-ec5', 3, [WORDS['geography.1693']], 'Reasons', WORDS['geography.1698'], [WORDS['geography.1699'], WORDS['geography.1700'], WORDS['geography.1701']]],
      ['x-ec6', 3, [WORDS['geography.1693']], 'Support', WORDS['geography.1702'], [WORDS['geography.1703'], WORDS['geography.1704'], WORDS['geography.1705']]]
    ]
  }));
})();
