PL.lab({ id: 'fuelpower', area: 'energy', title: WORDS['physics.1686'],
  about: WORDS['physics.1687'],
  safety: WORDS['physics.1688'],
  leaves: WORDS['physics.1689'],
  in: [['what', WORDS['physics.785'], ['a hydro station', WORDS['physics.1690']]], ['eff', WORDS['physics.1691'], 90, 10, 95, 1], ['h', WORDS['physics.1692'], 50, 1, 1000, 1], ['Q', WORDS['physics.1693'], 100, 0, 10000, 1], ['coal', WORDS['physics.1694'], 3000, 0, 40000, 50], ['hydro', WORDS['physics.1695'], 500, 0, 40000, 50], ['sun', WORDS['physics.1696'], 800, 0, 40000, 50], ['wind', WORDS['physics.1697'], 400, 0, 40000, 50], ['nuc', WORDS['physics.1698'], 500, 0, 40000, 50]],
  only: { eff: ['a hydro station'], h: ['a hydro station'], Q: ['a hydro station'], coal: [WORDS['physics.1690']], hydro: [WORDS['physics.1690']], sun: [WORDS['physics.1690']], wind: [WORDS['physics.1690']], nuc: [WORDS['physics.1690']] },
  run: v => { const { f } = PL.u, facts = WORDS['physics.1699'];
    if (v.what === 'a hydro station') { const P = v.eff / 100 * 1000 * 9.8 * v.Q * v.h / 1e6; return { say: [WORDS['physics.1700'] + f(P, 2) + ' MW.', WORDS['physics.1701'], facts] }; }
    const hrs = [0, 3, 6, 9, 12, 15, 18, 21, 24], dem = [3200, 3000, 4200, 4800, 4500, 4600, 5800, 4800, 3300], solar = [0, 0, 0.1, 0.7, 1, 0.6, 0.05, 0, 0], sup = hrs.map((_, i) => v.coal + v.hydro + v.wind + v.nuc + v.sun * solar[i]), short = hrs.filter((_, i) => sup[i] < dem[i]);
    return { say: [short.length ? WORDS['physics.1702'] + short.map(h => h + ':00').join(', ') + '. Some areas must be switched off in turn (load-shedding).' : WORDS['physics.1703'], facts], line: { series: [{ name: 'Demand in MW', xs: hrs, ys: dem }, { name: 'Supply in MW', xs: hrs, ys: sup }], o: { xlabel: WORDS['physics.1704'], label: WORDS['physics.1705'], ymin: 0 } } };
  },
  steps: [WORDS['physics.1706'], WORDS['physics.1707'], WORDS['physics.1708'], WORDS['physics.1709'], WORDS['physics.1710'], WORDS['physics.1711']],
  cp: [[WORDS['physics.1712'], ['coal', 'wind', 'sunlight', WORDS['physics.1713']]], [WORDS['physics.1714'], [WORDS['physics.1715'], WORDS['physics.1716'], WORDS['physics.1717'], WORDS['physics.1718']]]],
  qs: [WORDS['physics.1719'],
    WORDS['physics.1720'],
    WORDS['physics.1721'],
    WORDS['physics.1722'],
    WORDS['physics.1723'],
    WORDS['physics.1724'],
    WORDS['physics.1725'],
    WORDS['physics.1726'],
    WORDS['physics.1727']] });
