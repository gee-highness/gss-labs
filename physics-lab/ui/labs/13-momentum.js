PL.lab({ id: 'momentum', area: 'mech', title: WORDS['physics.458'],
  about: WORDS['physics.459'],
  leaves: WORDS['physics.460'],
  in: [['what', 'Try', ['two trolleys collide', WORDS['physics.461']]], ['m1', WORDS['physics.462'], 2, 0.1, 10000, 0.1], ['u1', WORDS['physics.463'], 3, -100, 100, 0.5], ['m2', WORDS['physics.464'], 1, 0.1, 10000, 0.1], ['u2', WORDS['physics.465'], 0, -100, 100, 0.5], ['how', WORDS['physics.466'], ['stick together', 'bounce']], ['dt', WORDS['physics.467'], 0.1, 0.001, 20, 0.001]],
  only: { m2: ['two trolleys collide'], u2: ['two trolleys collide'], how: ['two trolleys collide'], dt: [WORDS['physics.461']] },
  run: v => { const { f, need } = PL.u;
    if (v.what !== 'two trolleys collide') { const dp = -v.m1 * v.u1, F = dp / v.dt || 0;
      return { say: [WORDS['physics.468'] + f(v.m1 * v.u1, 2) + ' kg·m/s.', WORDS['physics.469'] + f(dp, 2) + ' N·s.', WORDS['physics.470'] + f(F, 1) + WORDS['physics.471'], WORDS['physics.472']] }; }
    need(v.u1 > v.u2, WORDS['physics.473']);
    const M = v.m1 + v.m2, p = v.m1 * v.u1 + v.m2 * v.u2, stick = v.how === 'stick together', v1 = stick ? p / M : ((v.m1 - v.m2) * v.u1 + 2 * v.m2 * v.u2) / M, v2 = stick ? p / M : ((v.m2 - v.m1) * v.u2 + 2 * v.m1 * v.u1) / M, ke = (a, b) => (v.m1 * a * a + v.m2 * b * b) / 2;
    return { say: [WORDS['physics.474'] + f(p, 2) + WORDS['physics.475'] + f(v.m1 * v1 + v.m2 * v2, 2) + ' kg·m/s.', stick ? WORDS['physics.476'] + f(v1, 2) + ' m/s.' : WORDS['physics.477'] + f(v1, 2) + WORDS['physics.478'] + f(v2, 2) + ' m/s.', WORDS['physics.479'] + f(ke(v.u1, v.u2), 2) + WORDS['physics.480'] + f(ke(v1, v2), 2) + ' J.', stick ? WORDS['physics.481'] : WORDS['physics.482']],
      bars: { label: WORDS['physics.483'], cats: ['A', 'B'], series: [{ name: 'Before', values: [v.m1 * v.u1, v.m2 * v.u2] }, { name: 'After', values: [v.m1 * v1, v.m2 * v2] }] } };
  },
  steps: [WORDS['physics.484'], WORDS['physics.485'], WORDS['physics.486'], WORDS['physics.487'], WORDS['physics.488']],
  cp: [[WORDS['physics.489'], ['zero', 'positive', 'negative', 'growing']], [WORDS['physics.490'], [WORDS['physics.491'], WORDS['physics.492'], WORDS['physics.493'], WORDS['physics.494']]]],
  qs: [WORDS['physics.495'],
    WORDS['physics.496'],
    WORDS['physics.497'],
    WORDS['physics.498'],
    WORDS['physics.499'],
    WORDS['physics.500'],
    WORDS['physics.501'],
    WORDS['physics.502'],
    WORDS['physics.503']] });
