PL.lab({ id: 'energyforms', area: 'energy', title: WORDS['physics.1649'],
  about: WORDS['physics.1650'],
  safety: WORDS['physics.1651'],
  leaves: WORDS['physics.1652'],
  in: [['thing', 'Choose', ['torch', 'drum', 'wind-up toy', 'cooking fire']], ['J', WORDS['physics.1653'], 100, 1, 10000, 1], ['useful', WORDS['physics.1654'], 10, 0, 10000, 1]],
  run: v => { const { f, need } = PL.u; need(v.useful <= v.J, WORDS['physics.1655']);
    const t = { torch: [WORDS['physics.1656'], 'electricity', WORDS['physics.1657']], drum: [WORDS['physics.1658'], 'movement', WORDS['physics.1659']], 'wind-up toy': [WORDS['physics.1660'], WORDS['physics.1661'], WORDS['physics.1662']], 'cooking fire': ['wood', 'burning', WORDS['physics.1663']] }[v.thing];
    return { say: [WORDS['physics.1664'] + t.join(' → ') + '.', 'In ' + f(v.J, 0) + ' J, out ' + f(v.useful, 0) + WORDS['physics.1665'] + f(v.J - v.useful, 0) + WORDS['physics.1666'], WORDS['physics.1667']], bars: { label: WORDS['physics.1668'], cats: ['In', 'Wanted', WORDS['physics.1669']], series: [{ name: 'J', values: [v.J, v.useful, v.J - v.useful] }] } };
  },
  steps: [WORDS['physics.1670'], WORDS['physics.1671'], WORDS['physics.1672'], WORDS['physics.1673'], WORDS['physics.1674']],
  cp: [[WORDS['physics.1675'], [WORDS['physics.1676'], WORDS['physics.1677'], 'water', WORDS['physics.1678']]], [WORDS['physics.1679'], ['sound', 'electricity', 'food', 'light']]],
  qs: [WORDS['physics.1680'],
    WORDS['physics.1681'],
    WORDS['physics.1682'],
    WORDS['physics.1683'],
    WORDS['physics.1684'],
    WORDS['physics.1685']] });
