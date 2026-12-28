PL.lab({ id: 'projectile', area: 'mech', title: WORDS['physics.504'],
  about: WORDS['physics.505'],
  leaves: WORDS['physics.506'],
  in: [['u', WORDS['physics.507'], 20, 0, 100, 0.5], ['h', WORDS['physics.508'], 0, 0, 1000, 0.5], ['air', WORDS['physics.509'], ['off', 'on']]],
  run: v => { const { f, need } = PL.u, g = 9.8; need(v.u > 0 || v.h > 0, WORDS['physics.510']);
    const k = v.air === 'on' ? g / (40 * 40) : 0, r = PL.sim.motion({ x: v.h, v: v.u, accel: (t, x, s) => -g - k * s * Math.abs(s), T: 300, dt: 0.01, stop: (t, x) => x <= 0 }), n = r.t.length - 1, top = Math.max(...r.x), up = r.t[r.x.indexOf(top)], m = PL.sim.thin(r, 60);
    const exact = k ? top : v.h + v.u * v.u / (2 * g), tu = k ? up : v.u / g, total = k ? r.t[n] : (v.u + Math.sqrt(v.u * v.u + 2 * g * v.h)) / g, land = k ? Math.abs(r.v[n]) : Math.sqrt(v.u * v.u + 2 * g * v.h);
    return { say: [WORDS['physics.511'] + f(exact, 1) + WORDS['physics.512'] + f(tu, 2) + ' s.', WORDS['physics.513'] + f(total, 2) + ' s at ' + f(land, 1) + ' m/s.', k ? WORDS['physics.514'] : WORDS['physics.515']],
      lines: [{ series: [{ name: 'Height in m', xs: m.t, ys: m.x }], o: { xlabel: WORDS['physics.83'], label: WORDS['physics.516'], ymin: 0 } }, { series: [{ name: 'Velocity in m/s, up is positive', xs: m.t, ys: m.v }], o: { xlabel: WORDS['physics.83'], label: WORDS['physics.102'] } }] };
  },
  steps: [WORDS['physics.517'], WORDS['physics.518'], WORDS['physics.519'], WORDS['physics.520'], WORDS['physics.521']],
  cp: [[WORDS['physics.522'], ['9.8 m/s² down', 'zero', '9.8 m/s² up', 'growing']], [WORDS['physics.523'], [WORDS['physics.524'], WORDS['physics.525'], WORDS['physics.526'], WORDS['physics.527']]]],
  qs: [WORDS['physics.528'],
    WORDS['physics.529'],
    WORDS['physics.530'],
    WORDS['physics.531'],
    WORDS['physics.532']] });
