CL.lab({ id: 'fuels', area: 'carbon', title: 'Fuels',
  about: WORDS['chemistry.1469'],
  safety: WORDS['chemistry.1470'], haz: [WORDS['chemistry.1062'], 'hexane', 'methanol'],
  leaves: WORDS['chemistry.1471'],
  in: [['do', WORDS['chemistry.207'], ['split crude oil', WORDS['chemistry.1472'], 'biodiesel']], ['n', WORDS['chemistry.1473'], 3, 1, 20, 1], ['air', WORDS['chemistry.1474'], ['plenty', WORDS['chemistry.1475']]]],
  only: { n: [WORDS['chemistry.1472']], air: [WORDS['chemistry.1472']] },
  run: v => { if (v.do === 'split crude oil') return { say: [WORDS['chemistry.1476'], WORDS['chemistry.1477']], table: { head: [WORDS['chemistry.1478'], 'Use'], rows: [[WORDS['chemistry.1479'], WORDS['chemistry.1480']], [WORDS['chemistry.1481'], 'cars'], ['naphtha', WORDS['chemistry.1482']], [WORDS['chemistry.1483'], WORDS['chemistry.1484']], [WORDS['chemistry.1485'], 'trucks'], [WORDS['chemistry.1486'], WORDS['chemistry.1487']], [WORDS['chemistry.1488'], WORDS['chemistry.1489']], ['bitumen', 'roads']] } };
    if (v.do === 'biodiesel') return { say: [WORDS['chemistry.1490'], WORDS['chemistry.1491']] };
    const n = Math.round(v.n), H = 2 * n + 2, f = 'C' + (n > 1 ? n : '') + 'H' + H;
    return { say: v.air === 'plenty' ? [CL.chem.balance(f + ' + O2 -> CO2 + H2O').text, WORDS['chemistry.1492'] + CL.u.f(n + H / 4) + WORDS['chemistry.1493']] : [CL.chem.balance(f + ' + O2 -> CO + H2O').text, WORDS['chemistry.1494']] };
  },
  steps: [WORDS['chemistry.1495'], WORDS['chemistry.1496'], WORDS['chemistry.1497'], WORDS['chemistry.1498'], WORDS['chemistry.1499']],
  cp: [[WORDS['chemistry.1500'], [WORDS['chemistry.1479'], 'bitumen', 'diesel', WORDS['chemistry.1486']]], [WORDS['chemistry.1501'], [WORDS['chemistry.1062'], 'oxygen', WORDS['chemistry.1502'], WORDS['chemistry.1503']]]],
  qs: [WORDS['chemistry.1504'],
    WORDS['chemistry.1505'],
    WORDS['chemistry.1506'],
    WORDS['chemistry.1507'],
    WORDS['chemistry.1508'],
    WORDS['chemistry.1509']] });
