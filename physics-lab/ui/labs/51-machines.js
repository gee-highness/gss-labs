PL.lab({ id: 'machines', area: 'mech', title: WORDS['physics.1784'],
  about: WORDS['physics.1785'],
  safety: WORDS['physics.1786'],
  leaves: WORDS['physics.1787'],
  in: [['m', 'Machine', ['lever', 'pulley system', 'ramp', 'gears']], ['L', WORDS['physics.1226'], 400, 1, 100000, 1], ['a', WORDS['physics.1788'], 4, 1, 200, 1], ['b', WORDS['physics.1789'], 1, 1, 200, 1], ['eff', WORDS['physics.1790'], 100, 10, 100, 1]],
  run: v => { const { f, need } = PL.u, ma = v.m === 'pulley system' ? v.a : v.a / v.b; need(v.m !== 'ramp' || v.b < v.a, WORDS['physics.1791']); const E = v.L / (ma * v.eff / 100);
    return { say: [WORDS['physics.1792'] + f(ma, 2) + '.', WORDS['physics.1793'] + f(E, 1) + WORDS['physics.1794'] + f(v.L / E, 2) + '.', WORDS['physics.1795'] + f(ma, 2) + WORDS['physics.1796'] + (v.m === 'gears' ? WORDS['physics.1797'] + f(1 / ma, 2) + WORDS['physics.1798'] : ''), WORDS['physics.1799']] };
  },
  steps: [WORDS['physics.1800'], WORDS['physics.1801'], WORDS['physics.1802'], WORDS['physics.1803'], WORDS['physics.1804'], WORDS['physics.1805'], WORDS['physics.1806']],
  cp: [[WORDS['physics.1807'], [WORDS['physics.1808'], WORDS['physics.1809'], WORDS['physics.1810'], WORDS['physics.1811']]], [WORDS['physics.1812'], [WORDS['physics.1813'], WORDS['physics.1814'], WORDS['physics.1815'], WORDS['physics.1816']]]],
  qs: [WORDS['physics.1817'],
    WORDS['physics.1818'],
    WORDS['physics.1819'],
    WORDS['physics.1820']] });
