PL.lab({ id: 'refract', area: 'waves', title: WORDS['physics.742'],
  about: WORDS['physics.743'],
  safety: WORDS['physics.744'],
  leaves: WORDS['physics.745'],
  in: [['m', 'Material', ['glass', 'water', 'diamond', 'perspex']], ['way', WORDS['physics.746'], [WORDS['physics.747'], WORDS['physics.748']]], ['i', WORDS['physics.749'], 30, 0, 89, 0.5]],
  run: v => { const { f } = PL.u, n = { glass: 1.5, water: 1.33, diamond: 2.42, perspex: 1.49 }[v.m], out = v.way.startsWith('from the'), n1 = out ? n : 1, n2 = out ? 1 : n, R = Math.PI / 180, s = n1 * Math.sin(v.i * R) / n2, c = Math.asin(1 / n) / R, total = s > 1, r = total ? v.i : Math.asin(s) / R;
    const t = PL.sim.trace([-5 * Math.sin(v.i * R), 5 * Math.cos(v.i * R)], [Math.sin(v.i * R), -Math.cos(v.i * R)], [{ type: 'face', p: [-12, 0], q: [12, 0], n1, n2 }], { reach: 6 }), end = t.points[t.points.length - 1];
    return { say: [total ? WORDS['physics.750'] + f(c, 1) + WORDS['physics.751'] + f(v.i, 1) + '°.' : WORDS['physics.752'] + f(r, 1) + '°.', WORDS['physics.753'] + n1 + ' and n₂ = ' + n2 + '.', WORDS['physics.754'] + v.m + ': sin c = 1 ÷ ' + n + ', so c = ' + f(c, 1) + '°.', WORDS['physics.755'] + v.m + ' = c ÷ n = ' + f(3e8 / n / 1e8, 2) + ' × 10⁸ m/s.'],
      svg: { box: [-6, -5, 6, 5], alt: WORDS['physics.756'], items: [['rect', -6, -5, 12, 5], ['line', 0, -4.5, 0, 4.5, 'd'], ['line', t.points[0][0], t.points[0][1], 0, 0, 'a'], ['line', 0, 0, end[0], end[1], 'a'], ['text', 3.5, 4, out ? v.m + ' above' : 'air'], ['text', 3.5, -4.3, out ? 'air' : v.m]].map(x => x) } };
  },
  steps: [WORDS['physics.757'], WORDS['physics.758'], WORDS['physics.759'], WORDS['physics.760'], WORDS['physics.761'], WORDS['physics.762']],
  cp: [[WORDS['physics.763'], [WORDS['physics.764'], WORDS['physics.765'], WORDS['physics.608'], WORDS['physics.766']]], [WORDS['physics.767'], [WORDS['physics.768'], WORDS['physics.769'], WORDS['physics.770'], WORDS['physics.771']]]],
  qs: [WORDS['physics.772'],
    WORDS['physics.773'],
    WORDS['physics.774'],
    WORDS['physics.775'],
    WORDS['physics.776'],
    WORDS['physics.777'],
    WORDS['physics.778'],
    WORDS['physics.779'],
    WORDS['physics.780']] });
