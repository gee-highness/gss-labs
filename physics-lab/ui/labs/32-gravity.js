PL.lab({ id: 'gravity', area: 'mech', title: WORDS['physics.1156'],
  about: WORDS['physics.1157'],
  leaves: WORDS['physics.1158'],
  in: [['what', 'Pair', ['Earth and a 1 kg mass at the surface', 'Earth and the Moon', 'two people 1 m apart', 'your own']], ['m1', WORDS['physics.1159'], 5.97, 0, 10000000, 0.01], ['m2', WORDS['physics.1160'], 1, 0, 1e25, 1], ['r', WORDS['physics.1161'], 6371, 1, 1e9, 1]],
  only: { m1: ['your own'], m2: ['your own'], r: ['your own'] },
  run: v => { const { f } = PL.u, G = 6.67e-11, set = { 'Earth and a 1 kg mass at the surface': [5.97e24, 1, 6.371e6], 'Earth and the Moon': [5.97e24, 7.35e22, 3.84e8], 'two people 1 m apart': [60, 60, 1], 'your own': [v.m1 * 1e24, v.m2, v.r * 1000] }[v.what], [a, b, r] = set, F = G * a * b / r ** 2, show = x => x === 0 ? '0' : x >= 1e5 || x < 0.01 ? x.toExponential(3) : f(x, 2);
    return { say: ['F = Gm₁m₂ ÷ r² = ' + show(F) + ' N.', WORDS['physics.1162'] + show(G * a / r ** 2) + ' N/kg.', WORDS['physics.1163'] + show(F / 4) + ' N.'], table: { head: ['Distance', WORDS['physics.1164']], rows: [1, 2, 3, 4].map(k => ['r × ' + k, show(F / k ** 2)]) } };
  },
  steps: [WORDS['physics.1165'], WORDS['physics.1166'], WORDS['physics.1167'], WORDS['physics.1168'], WORDS['physics.1169']],
  cp: [[WORDS['physics.1170'], ['a quarter', 'a half', 'double', WORDS['physics.214']]], [WORDS['physics.1171'], ['centres', WORDS['physics.1172'], WORDS['physics.1173'], 'tops']]],
  qs: [WORDS['physics.1174'],
    WORDS['physics.1175'],
    WORDS['physics.1176'],
    WORDS['physics.1177']] });
