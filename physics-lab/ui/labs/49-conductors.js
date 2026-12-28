PL.lab({ id: 'conductors', area: 'elec', title: WORDS['physics.1728'],
  about: WORDS['physics.1729'],
  safety: WORDS['physics.1730'],
  leaves: WORDS['physics.1731'],
  in: [['thing', WORDS['physics.1732'], ['iron nail', 'copper coin', 'pencil lead (graphite)', 'plastic ruler', 'dry wood', 'glass', 'rubber', 'salt water', 'tap water']]],
  run: v => { const { f } = PL.u, R = { 'iron nail': 0.1, 'copper coin': 0.01, 'pencil lead (graphite)': 20, 'plastic ruler': 1e12, 'dry wood': 1e10, glass: 1e12, rubber: 1e13, 'salt water': 100, 'tap water': 3000 }[v.thing];
    const s = PL.sim.circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 3 }, { id: 'L', type: 'R', a: 'p', b: 'm', value: 6 }, { id: 'x', type: 'R', a: 'm', b: 'n', value: R }]), I = Math.abs(s.i.L);
    return { say: [I > 0.05 ? WORDS['physics.1733'] + v.thing + WORDS['physics.1734'] : I > 0.0005 ? WORDS['physics.1735'] + v.thing + WORDS['physics.1736'] : WORDS['physics.1737'] + v.thing + WORDS['physics.1738'], WORDS['physics.1739'] + f(I, 4) + ' A.'] };
  },
  steps: [WORDS['physics.1740'], WORDS['physics.1741'], WORDS['physics.1742'], WORDS['physics.1743'], WORDS['physics.1744']],
  cp: [[WORDS['physics.1745'], ['rubber', 'copper', 'iron', 'graphite']], [WORDS['physics.1746'], [WORDS['physics.1747'], WORDS['physics.1748'], WORDS['physics.1749'], WORDS['physics.1750']]]],
  qs: [WORDS['physics.1751'],
    WORDS['physics.1752'],
    WORDS['physics.1753'],
    WORDS['physics.1754']] });
