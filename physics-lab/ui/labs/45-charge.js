PL.lab({ id: 'charge', area: 'elec', title: WORDS['physics.1591'],
  about: WORDS['physics.1592'],
  safety: WORDS['physics.1593'],
  leaves: WORDS['physics.1594'],
  in: [['q1', WORDS['physics.1595'], 6, -100, 100, 0.1], ['q2', WORDS['physics.1596'], -2, -100, 100, 0.1], ['rod', WORDS['physics.1597'], ['wool', 'nothing']], ['tank', WORDS['physics.1598'], ['earth wire joined', WORDS['physics.1599']]]],
  run: v => { const { f } = PL.u, each = (v.q1 + v.q2) / 2, moved = Math.abs(v.q1 - each) * 1e-9 / 1.6e-19;
    return { say: [WORDS['physics.1600'] + f(v.q1, 1) + ' + ' + f(v.q2, 1) + ') ÷ 2 = ' + f(each, 2) + ' nC.', WORDS['physics.1601'] + moved.toExponential(2) + '.', v.rod === 'wool' ? WORDS['physics.1602'] : WORDS['physics.1603'], v.tank === 'earth wire joined' ? WORDS['physics.1604'] : WORDS['physics.1605']] };
  },
  steps: [WORDS['physics.1606'], WORDS['physics.1607'], WORDS['physics.1608'], WORDS['physics.1609'], WORDS['physics.1610'], WORDS['physics.1611']],
  cp: [[WORDS['physics.1612'], ['negative', 'positive', 'neutral', 'magnetic']], [WORDS['physics.1613'], ['repel', 'attract', WORDS['physics.966'], 'join']]],
  qs: [WORDS['physics.1614'],
    WORDS['physics.1615'],
    WORDS['physics.1616'],
    WORDS['physics.1617'],
    WORDS['physics.1618'],
    WORDS['physics.1619'],
    WORDS['physics.1620']] });
