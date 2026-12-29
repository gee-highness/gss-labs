PL.lab({ id: 'vectors', area: 'mech', title: WORDS['physics.53'],
  about: WORDS['physics.54'],
  leaves: WORDS['physics.55'],
  in: [['a', WORDS['physics.56'], 6, 0, 1000, 'any'], ['ta', WORDS['physics.57'], 0, -360, 360, 'any'], ['b', WORDS['physics.58'], 8, 0, 1000, 'any'], ['tb', WORDS['physics.59'], 90, -360, 360, 'any']],
  run: v => { const { f } = PL.u, R = d => d * Math.PI / 180, ax = v.a * Math.cos(R(v.ta)), ay = v.a * Math.sin(R(v.ta)), bx = v.b * Math.cos(R(v.tb)), by = v.b * Math.sin(R(v.tb)), x = ax + bx, y = ay + by, r = Math.hypot(x, y), t = Math.atan2(y, x) * 180 / Math.PI;
    const m = Math.max(1, v.a, v.b, r) * 1.15, cl = n => Math.abs(n) < 1e-9 ? 0 : n;
    return { say: [r < 1e-9 ? WORDS['physics.60'] : 'Resultant: ' + f(r, 2) + ' at ' + f(cl(t), 1) + WORDS['physics.61'], 'x parts: ' + f(cl(ax), 2) + ' + ' + f(cl(bx), 2) + ' = ' + f(cl(x), 2) + '. y parts: ' + f(cl(ay), 2) + ' + ' + f(cl(by), 2) + ' = ' + f(cl(y), 2) + '.'],
      svg: { box: [-m, -m * 0.7, m, m * 0.7], alt: WORDS['physics.62'], items: [['line', -m, 0, m, 0, 'x'], ['line', 0, -m * 0.7, 0, m * 0.7, 'x'], ['line', 0, 0, ax, ay, 'a'], ['line', ax, ay, x, y, 'l'], ['line', 0, 0, x, y, 'd'], ['dot', x, y], ['text', ax / 2 - m * 0.08, ay / 2 + m * 0.08, 'first'], ['text', ax + bx / 2 + m * 0.2, ay + by / 2 - m * 0.06, 'second']] },
      table: { head: ['Vector', 'Size', 'x part', 'y part'], rows: [['first', f(v.a, 2), f(cl(ax), 2), f(cl(ay), 2)], ['second', f(v.b, 2), f(cl(bx), 2), f(cl(by), 2)], ['resultant', f(r, 2), f(cl(x), 2), f(cl(y), 2)]] } };
  },
  steps: [WORDS['physics.63'], WORDS['physics.64'], WORDS['physics.65'], WORDS['physics.66'], WORDS['physics.67']],
  cp: [[WORDS['physics.68'], ['velocity', 'mass', 'time', 'distance']], [WORDS['physics.69'], ['5 N', '7 N', '1 N', '12 N']]],
  qs: [WORDS['physics.70'],
    WORDS['physics.71'],
    WORDS['physics.72'],
    WORDS['physics.73'],
    WORDS['physics.74'],
    WORDS['physics.75'],
    WORDS['physics.76'],
    WORDS['physics.77']] });
