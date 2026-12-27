PL.lab({ id: 'gravity', area: 'mech', title: 'Universal gravitation',
  about: 'Change two masses and the distance. See the pull between them.',
  leaves: 'the shape of real bodies and the pull of any third body',
  in: [['what', 'Pair', ['Earth and a 1 kg mass at the surface', 'Earth and the Moon', 'two people 1 m apart', 'your own']], ['m1', 'Mass 1 in units of 10²⁴ kg', 5.97, 0, 10000000, 0.01], ['m2', 'Mass 2 in kg', 1, 0, 1e25, 1], ['r', 'Distance between centres in km', 6371, 1, 1e9, 1]],
  only: { m1: ['your own'], m2: ['your own'], r: ['your own'] },
  run: v => { const { f } = PL.u, G = 6.67e-11, set = { 'Earth and a 1 kg mass at the surface': [5.97e24, 1, 6.371e6], 'Earth and the Moon': [5.97e24, 7.35e22, 3.84e8], 'two people 1 m apart': [60, 60, 1], 'your own': [v.m1 * 1e24, v.m2, v.r * 1000] }[v.what], [a, b, r] = set, F = G * a * b / r ** 2, show = x => x === 0 ? '0' : x >= 1e5 || x < 0.01 ? x.toExponential(3) : f(x, 2);
    return { say: ['F = Gm₁m₂ ÷ r² = ' + show(F) + ' N.', 'Field strength of mass 1 there: g = Gm₁ ÷ r² = ' + show(G * a / r ** 2) + ' N/kg.', 'Twice the distance gives a quarter of the force: ' + show(F / 4) + ' N.'], table: { head: ['Distance', 'Force in N'], rows: [1, 2, 3, 4].map(k => ['r × ' + k, show(F / k ** 2)]) } };
  },
  steps: ['Every mass pulls every other mass.', 'F = Gm₁m₂ ÷ r², with G = 6.67 × 10⁻¹¹ N·m²/kg².', 'r is measured between the centres.', 'The force is an inverse square law: at twice the distance it is a quarter.', 'Weight is this pull by a planet. g = GM ÷ r², about 9.8 N/kg at the Earth’s surface.'],
  cp: [['Double the distance between two masses. The force is', ['a quarter', 'a half', 'double', 'the same']], ['The distance in Newton’s law is measured between the', ['centres', 'nearest surfaces', 'far sides', 'tops']]],
  qs: ['gravity.law|11|Find g at the surface of the Earth. Use M = 5.97 × 10²⁴ kg, r = 6.371 × 10⁶ m and G = 6.67 × 10⁻¹¹. Give 2 decimals.|9.81 N/kg|g = GM ÷ r²;6.67 × 5.97 × 10¹³ ÷ 4.059 × 10¹³',
    'gravity.law|11|Two masses pull with 36 N. The distance is made three times as big. Find the new force.|4 N|Divide by 3²;36 ÷ 9',
    'gravity.law|11|Both masses are doubled and the distance stays. By what factor does the force change?|4|2 × 2',
    'gravity.law|11|State Newton’s law of universal gravitation.|the force is proportional to the product of the masses and inversely proportional to the square of the distance between them|Product of the masses;Inverse square of distance'] });
