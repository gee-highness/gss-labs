(function () {
  const { h } = window.GEO, M = window.GEO_MODEL;
  geoExtend('fieldwork', {
    title: WORDS['geography.1835'],
    model: body => {
      body.append(h('p', {}, WORDS['geography.1836']));
      geoCalc(body, [['fws-a', WORDS['geography.1837'], 600, 0, 1000000, 1], ['fws-b', WORDS['geography.1838'], 400, 0, 1000000, 1], ['fws-n', WORDS['geography.1839'], 50, 0, 10000, 1]], (a, b, n) => { if (n > a + b) return WORDS['geography.1840']; const [p, q] = M.strata([a, b], n); return `Ask ${p} from group 1 and ${q} from group 2.`; });
    },
    cards: [
      [WORDS['geography.1841'], [WORDS['geography.1842'], WORDS['geography.1843'], WORDS['geography.1844']]],
      [WORDS['geography.1845'], [WORDS['geography.1846'], WORDS['geography.1847']]],
      [WORDS['geography.1848'], [WORDS['geography.1849'], WORDS['geography.1850'], WORDS['geography.1851']]],
      ['Methods', [WORDS['geography.1852'], WORDS['geography.1853'], WORDS['geography.1854']]],
      [WORDS['geography.1855'], [WORDS['geography.1856'], WORDS['geography.1857']]]
    ],
    lesson: { title: WORDS['geography.1858'], both: 1, notes: [WORDS['geography.1859'], WORDS['geography.1860'], WORDS['geography.1861']], quiz: [[WORDS['geography.1862'], WORDS['geography.1863'], [WORDS['geography.1864'], WORDS['geography.1865'], WORDS['geography.1866']]], [WORDS['geography.1867'], WORDS['geography.1866'], [WORDS['geography.1868'], WORDS['geography.1869'], WORDS['geography.1870']]], [WORDS['geography.1871'], 'a hypothesis', ['a limitation', 'a conclusion', 'a questionnaire']]] },
    exams: [
      ['x-fw1', 3, [WORDS['geography.1872']], WORDS['geography.1873'], WORDS['geography.1874'], [WORDS['geography.1875'], WORDS['geography.1876'], WORDS['geography.1877']]],
      ['x-fw2', 4, [WORDS['geography.1872'], WORDS['geography.1878']], WORDS['geography.1879'], WORDS['geography.1880'], ['Total 500 (1)', '24 girls (1)', '16 boys (1)', WORDS['geography.1881']]],
      ['x-fw3', 3, [WORDS['geography.1872']], 'Planning', WORDS['geography.1882'], [WORDS['geography.1883'], WORDS['geography.1884'], WORDS['geography.1885']]],
      ['x-fw4', 3, [WORDS['geography.1878']], 'Sampling', WORDS['geography.1886'], [WORDS['geography.1887'], WORDS['geography.1888'], WORDS['geography.1889']]]
    ]
  });
})();
