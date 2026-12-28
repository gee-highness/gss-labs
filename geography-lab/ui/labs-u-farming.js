(function () {
  const M = window.GEO_MODEL;
  geoLab('farming', WORDS['geography.1706'], { eswatini: WORDS['geography.1707'], caps: WORDS['geography.1708'] }, geoUnit('farming', {
    intro: WORDS['geography.1709'],
    model: body => {
      geoPick(body, 'fm-t', 'Farm', [
        [WORDS['geography.1710'], [WORDS['geography.1711'], WORDS['geography.1712'], WORDS['geography.1713']]],
        [WORDS['geography.1714'], [WORDS['geography.1715'], WORDS['geography.1716'], WORDS['geography.1717']]],
        [WORDS['geography.1718'], [WORDS['geography.1719'], WORDS['geography.1720'], WORDS['geography.1721']]]], ([, a]) => window.GEO.h('ul', {}, ...a.map(t => window.GEO.h('li', { text: t }))));
      body.append(window.GEO.h('h4', { text: WORDS['geography.1722'] }));
      geoCalc(body, [['fm-w', WORDS['geography.1723'], 80, 0, 100], ['fm-n', WORDS['geography.1724'], 50, 0, 100], ['fm-s', WORDS['geography.1725'], 100, 0, 100], ['fm-b', WORDS['geography.1726'], 8, 0, 200], ['fm-p', WORDS['geography.1727'], 5000, 0, 1000000], ['fm-c', WORDS['geography.1728'], 12000, 0, 10000000]], (w, n, s, b, p, c) => { const r = M.farm(w, n, s, b, p, c); return [`Yield: ${r.yield.toFixed(2)} t per hectare.`, `${r.profit < 0 ? 'Loss' : 'Profit'}: ${Math.abs(Math.round(r.profit)).toLocaleString()} per hectare.`]; });
    },
    cards: [
      [WORDS['geography.1729'], [WORDS['geography.1730'], WORDS['geography.1731'], WORDS['geography.1732'], WORDS['geography.1733']]],
      [WORDS['geography.1734'], [WORDS['geography.1735'], WORDS['geography.1736'], WORDS['geography.1737'], WORDS['geography.1738']]],
      [WORDS['geography.1739'], [WORDS['geography.1740'], WORDS['geography.1741']]],
      [WORDS['geography.1742'], [WORDS['geography.1743'], WORDS['geography.1744'], WORDS['geography.1745'], WORDS['geography.1746']]],
      [WORDS['geography.1747'], [WORDS['geography.1748'], WORDS['geography.1749'], WORDS['geography.1750']]],
      [WORDS['geography.1751'], [WORDS['geography.1752'], WORDS['geography.1753'], WORDS['geography.1754'], WORDS['geography.1755'], WORDS['geography.1756']]],
      [WORDS['geography.1757'], [WORDS['geography.1758'], WORDS['geography.1759'], WORDS['geography.1760']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.1761'],
    check: [[WORDS['geography.1762'], [WORDS['geography.1763'], WORDS['geography.1764'], 'aquaponics', 'fishing']], [WORDS['geography.1765'], [WORDS['geography.1766'], WORDS['geography.1767'], WORDS['geography.1768'], WORDS['geography.1769']]]],
    lesson: { title: WORDS['geography.1770'], both: 1, notes: [WORDS['geography.1771'], WORDS['geography.1772'], WORDS['geography.1773']], quiz: [[WORDS['geography.1774'], 'aeroponics', ['hydroponics', 'aquaponics', WORDS['geography.1775']]], [WORDS['geography.1776'], WORDS['geography.1777'], ['overgrazing', WORDS['geography.1778'], WORDS['geography.1779']]], [WORDS['geography.1780'], 'subsistence', ['commercial', 'extensive', 'export']]] },
    exams: [
      ['x-fm1', 3, [WORDS['geography.1781'], WORDS['geography.1782']], WORDS['geography.1783'], WORDS['geography.1784'], [WORDS['geography.1785'], WORDS['geography.1786'], WORDS['geography.1787']]],
      ['x-fm2', 4, [WORDS['geography.1781']], WORDS['geography.1788'], WORDS['geography.1789'], [WORDS['geography.1790'], WORDS['geography.1791'], WORDS['geography.1792'], WORDS['geography.1793']]],
      ['x-fm3', 3, [WORDS['geography.1781']], WORDS['geography.1794'], WORDS['geography.1795'], [WORDS['geography.1796'], WORDS['geography.1797'], WORDS['geography.1798']]],
      ['x-fm4', 4, [WORDS['geography.1782']], WORDS['geography.1799'], WORDS['geography.1800'], [WORDS['geography.1801'], WORDS['geography.1802'], WORDS['geography.1803'], WORDS['geography.1804']]],
      ['x-fm5', 3, [WORDS['geography.1782']], 'Overgrazing', WORDS['geography.1805'], [WORDS['geography.1806'], WORDS['geography.1807'], WORDS['geography.1808']]],
      ['x-fm6', 3, [WORDS['geography.1809']], 'Fishing', WORDS['geography.1810'], [WORDS['geography.1811'], WORDS['geography.1812'], WORDS['geography.1813']]],
      ['x-fm7', 3, [WORDS['geography.1809']], WORDS['geography.1814'], WORDS['geography.1815'], [WORDS['geography.1816'], WORDS['geography.1817'], WORDS['geography.1818']]],
      ['x-fm8', 3, [WORDS['geography.1809']], WORDS['geography.1819'], WORDS['geography.1820'], [WORDS['geography.1821'], WORDS['geography.1822'], WORDS['geography.1823']]],
      ['x-fm9', 3, ['C12 Agriculture'], 'Scale', WORDS['geography.1824'], [WORDS['geography.1825'], WORDS['geography.1826'], WORDS['geography.1827']]],
      ['x-fm10', 3, ['C12 Agriculture'], 'Factors', WORDS['geography.1828'], [WORDS['geography.1829'], WORDS['geography.1830'], WORDS['geography.1831']]],
      ['x-fm11', 3, ['C12 Agriculture'], 'Importance', WORDS['geography.1832'], [WORDS['geography.1833'], 'Jobs (1)', WORDS['geography.1834']]]
    ]
  }));
})();
