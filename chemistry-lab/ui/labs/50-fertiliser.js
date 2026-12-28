CL.lab({ id: 'fertiliser', area: 'earth', title: WORDS['chemistry.1546'],
  about: WORDS['chemistry.1547'],
  safety: WORDS['chemistry.1548'], haz: [WORDS['chemistry.119'], WORDS['chemistry.805'], WORDS['chemistry.1126'], WORDS['chemistry.1549']],
  leaves: WORDS['chemistry.1550'],
  in: [['do', WORDS['chemistry.207'], ['Haber process', 'contact process', 'Ostwald process', 'read a bag']], ['T', WORDS['chemistry.1551'], ['the usual', 'much hotter', 'much cooler']], ['n', WORDS['chemistry.1552'], 3, 0, 20, 1], ['p', 'P number', 1, 0, 20, 1], ['k', 'K number', 5, 0, 20, 1], ['pc', WORDS['chemistry.1553'], 22, 1, 60, 1], ['bag', WORDS['chemistry.1554'], 50, 1, 1000, 1]],
  only: { T: ['Haber process', 'contact process', 'Ostwald process'], n: ['read a bag'], p: ['read a bag'], k: ['read a bag'], pc: ['read a bag'], bag: ['read a bag'] },
  run: v => { const { f } = CL.u;
    if (v.do === 'read a bag') { const s = v.n + v.p + v.k; CL.u.need(s > 0, WORDS['chemistry.1555']); const part = x => v.pc / 100 * x / s * v.bag;
      return { say: ['Label ' + v.n + ':' + v.p + ':' + v.k + ' (' + v.pc + '). In ' + f(v.bag) + ' kg:', 'Nitrogen ' + f(+part(v.n).toFixed(3)) + WORDS['chemistry.1556'] + f(+part(v.p).toFixed(3)) + WORDS['chemistry.1557'] + f(+part(v.k).toFixed(3)) + ' kg.', WORDS['chemistry.1558']] }; }
    const P = { 'Haber process': ['N2 + H2 -> NH3', WORDS['chemistry.1559'], 'ammonia'], 'contact process': [WORDS['chemistry.1560'], WORDS['chemistry.1561'], WORDS['chemistry.1562']], 'Ostwald process': [WORDS['chemistry.1563'], WORDS['chemistry.1564'], WORDS['chemistry.1565']] }[v.do];
    const t = v.do === 'Ostwald process' ? { 'the usual': WORDS['chemistry.1566'], 'much hotter': WORDS['chemistry.1567'], 'much cooler': WORDS['chemistry.1568'] }[v.T] : { 'the usual': WORDS['chemistry.1569'], 'much hotter': WORDS['chemistry.1570'], 'much cooler': WORDS['chemistry.1571'] }[v.T];
    return { say: [CL.chem.balance(P[0]).text, 'Conditions: ' + P[1] + '. It makes ' + P[2] + '.', t] };
  },
  steps: [WORDS['chemistry.1572'], WORDS['chemistry.1573'], WORDS['chemistry.1574'], WORDS['chemistry.1575'], WORDS['chemistry.1576'], WORDS['chemistry.1577']],
  cp: [[WORDS['chemistry.1578'], ['N, P and K', 'N, O and C', WORDS['chemistry.1579'], WORDS['chemistry.1580']]], [WORDS['chemistry.1581'], ['iron', 'platinum', 'copper', 'yeast']]],
  qs: [WORDS['chemistry.1582'],
    WORDS['chemistry.1583'],
    WORDS['chemistry.1584'],
    WORDS['chemistry.1585'],
    WORDS['chemistry.1586'],
    WORDS['chemistry.1587']] });
