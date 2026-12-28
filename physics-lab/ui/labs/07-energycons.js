PL.lab({ id: 'energycons', area: 'energy', title: WORDS['physics.225'],
  about: WORDS['physics.226'],
  leaves: WORDS['physics.227'],
  in: [['m', WORDS['physics.228'], 2, 0.1, 1000, 0.1], ['h0', WORDS['physics.229'], 5, 0.1, 500, 0.1], ['h', WORDS['physics.230'], 0, 0, 500, 0.1], ['lost', WORDS['physics.231'], 0, 0, 100, 1]],
  run: v => { const { f, need } = PL.u, g = 9.8; need(v.h <= v.h0, WORDS['physics.232']);
    const E = v.m * g * v.h0, Ep = v.m * g * v.h, heat = (E - Ep) * v.lost / 100, Ek = E - Ep - heat, speed = Math.sqrt(2 * Ek / v.m);
    return { say: [WORDS['physics.233'] + f(E, 1) + ' J.', 'At ' + f(v.h, 1) + ' m: Ep = ' + f(Ep, 1) + ' J, Ek = ' + f(Ek, 1) + WORDS['physics.234'] + f(heat, 1) + ' J.', WORDS['physics.235'] + f(speed, 2) + ' m/s.', v.lost ? WORDS['physics.236'] : WORDS['physics.237'] + f(E, 1) + WORDS['physics.238']],
      bars: { label: WORDS['physics.239'], cats: [WORDS['physics.240'], WORDS['physics.241']], series: [{ name: 'Potential', values: [E, Ep] }, { name: 'Kinetic', values: [0, Ek] }] } };
  },
  steps: [WORDS['physics.242'], WORDS['physics.243'], WORDS['physics.244'], WORDS['physics.245'], WORDS['physics.246']],
  cp: [[WORDS['physics.247'], [WORDS['physics.248'], 'grows', 'falls', WORDS['physics.249']]], [WORDS['physics.250'], [WORDS['physics.251'], WORDS['physics.252'], WORDS['physics.214'], WORDS['physics.253']]]],
  qs: [WORDS['physics.254'],
    WORDS['physics.255'],
    WORDS['physics.256'],
    WORDS['physics.257'],
    WORDS['physics.258'],
    WORDS['physics.259'],
    WORDS['physics.260'],
    WORDS['physics.261'],
    WORDS['physics.262']] });
