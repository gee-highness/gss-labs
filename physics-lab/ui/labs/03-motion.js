PL.lab({ id: 'motion', area: 'mech', title: WORDS['physics.78'],
  about: WORDS['physics.79'],
  leaves: WORDS['physics.80'],
  in: [['what', 'Watch', ['taxi', 'falling ball']], ['u', WORDS['physics.81'], 5, -50, 50, 0.5], ['a', WORDS['physics.82'], 2, -10, 10, 0.1], ['t', WORDS['physics.83'], 4, 0.1, 60, 0.1], ['vt', WORDS['physics.84'], 30, 1, 100]],
  only: { u: ['taxi'], a: ['taxi'], vt: ['falling ball'] },
  run: v => { const { f } = PL.u, ball = v.what === 'falling ball', g = 9.8;
    const r = PL.sim.motion(ball ? { accel: (t, x, s) => g * (1 - (s / v.vt) ** 2), T: v.t, dt: v.t / 600 } : { v: v.u, accel: () => v.a, T: v.t, dt: v.t / 600 }), m = PL.sim.thin(r, 60), end = r.x[r.x.length - 1], ve = r.v[r.v.length - 1];
    const line = (name, ys, label) => ({ series: [{ name, xs: m.t, ys }], o: { xlabel: WORDS['physics.83'], label } });
    if (ball) return { say: ['After ' + f(v.t, 1) + WORDS['physics.85'] + f(end, 1) + WORDS['physics.86'] + f(ve, 1) + ' m/s.', WORDS['physics.87'] + f(g * v.t, 1) + WORDS['physics.88'] + f(v.vt, 1) + WORDS['physics.89']], line: line(WORDS['physics.90'], m.v, WORDS['physics.91']) };
    const s = v.u * v.t + v.a * v.t * v.t / 2, vf = v.u + v.a * v.t, back = v.a && v.u * vf < 0;
    return { say: [WORDS['physics.92'] + f(vf, 2) + ' m/s.', WORDS['physics.93'] + f(s, 2) + ' m.', back ? WORDS['physics.94'] : WORDS['physics.95'] + f(s / v.t, 2) + ' m/s.', !v.a ? WORDS['physics.96'] : v.u * v.a < 0 ? WORDS['physics.97'] : WORDS['physics.98']],
      lines: [line(WORDS['physics.99'], m.x, WORDS['physics.100']), line(WORDS['physics.101'], m.v, WORDS['physics.102']), line(WORDS['physics.82'], m.t.map(() => v.a), WORDS['physics.103'])], table: { head: [WORDS['physics.104'], WORDS['physics.99'], WORDS['physics.101'], WORDS['physics.82']], rows: [0, 1, 2, 3, 4].map(i => { const t = v.t * i / 4; return [f(t, 2), f(v.u * t + v.a * t * t / 2, 2), f(v.u + v.a * t, 2), f(v.a, 2)]; }) } };
  },
  steps: [WORDS['physics.105'], WORDS['physics.106'], WORDS['physics.107'], WORDS['physics.108'], WORDS['physics.109'], WORDS['physics.110']],
  cp: [[WORDS['physics.111'], ['displacement', 'acceleration', 'speed', 'time']], [WORDS['physics.112'], ['zero', '9.8 m/s²', 'growing', WORDS['physics.113']]]],
  qs: [WORDS['physics.114'],
    WORDS['physics.115'],
    WORDS['physics.116'],
    WORDS['physics.117'],
    WORDS['physics.118'],
    WORDS['physics.119'],
    WORDS['physics.120'],
    WORDS['physics.121'],
    WORDS['physics.122'],
    WORDS['physics.123'],
    WORDS['physics.124'],
    WORDS['physics.125'],
    WORDS['physics.126']] });
