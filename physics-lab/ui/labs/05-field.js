PL.lab({ id: 'field', area: 'mech', title: WORDS['physics.166'],
  about: WORDS['physics.167'],
  leaves: WORDS['physics.168'],
  in: [['m', WORDS['physics.169'], 60, 0.1, 10000, 0.1], ['where', 'Place', ['Earth, g = 9.8', 'Earth, g = 10 (EGCSE)', 'Moon', 'Mars']]],
  run: v => { const { f } = PL.u, G = { 'Earth, g = 9.8': 9.8, 'Earth, g = 10 (EGCSE)': 10, Moon: 1.62, Mars: 3.73 }, g = G[v.where];
    return { say: ['Mass = ' + f(v.m, 2) + WORDS['physics.170'], WORDS['physics.171'] + f(v.m, 2) + ' × ' + g + ' = ' + f(v.m * g, 1) + ' N.'], bars: { label: WORDS['physics.172'], cats: ['Earth', 'Moon', 'Mars'], series: [{ name: 'Weight in N', values: [v.m * 9.8, v.m * 1.62, v.m * 3.73] }] } };
  },
  steps: [WORDS['physics.173'], WORDS['physics.174'], WORDS['physics.175'], WORDS['physics.176'], WORDS['physics.177']],
  cp: [[WORDS['physics.178'], [WORDS['physics.179'], WORDS['physics.180'], WORDS['physics.181'], WORDS['physics.182']]], [WORDS['physics.183'], ['newtons', 'kilograms', 'joules', 'metres']]],
  qs: [WORDS['physics.184'],
    WORDS['physics.185'],
    WORDS['physics.186'],
    WORDS['physics.187'],
    WORDS['physics.188']] });
