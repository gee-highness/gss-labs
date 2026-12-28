PL.lab({ id: 'capacitor', area: 'elec', title: 'Capacitors',
  about: WORDS['physics.1856'],
  safety: WORDS['physics.1857'],
  leaves: WORDS['physics.1858'],
  in: [['what', WORDS['physics.785'], ['two plates', WORDS['physics.1859']]], ['uF', WORDS['physics.1860'], 100, 0.001, 100000, 0.001], ['A', WORDS['physics.1861'], 100, 1, 100000, 1], ['d', WORDS['physics.1862'], 1, 0.01, 100, 0.01], ['V', WORDS['physics.308'], 12, 0, 1000, 1], ['gap', WORDS['physics.1863'], ['air', 'paper', 'glass']]],
  only: { uF: [WORDS['physics.1859']], A: ['two plates'], d: ['two plates'], gap: ['two plates'] },
  run: v => { const { f } = PL.u; if (v.what !== 'two plates') { const Q = v.uF * 1e-6 * v.V; return { say: [WORDS['physics.1864'] + f(v.uF, 3) + ' μF × ' + f(v.V, 0) + ' V = ' + f(Q * 1000, 4) + ' mC.', WORDS['physics.1865']] }; } const k = { air: 1, paper: 3.5, glass: 7 }[v.gap], C = k * 8.85e-12 * v.A * 1e-4 / (v.d / 1000), Q = C * v.V, show = x => x === 0 ? '0' : x.toExponential(3);
    return { say: [WORDS['physics.1866'] + show(C) + ' F = ' + f(C * 1e12, 1) + ' pF.', WORDS['physics.1864'] + show(Q) + ' C.', WORDS['physics.1867']], line: { series: [{ name: 'Charge in nC', xs: [0, Math.max(1, v.V)], ys: [0, C * Math.max(1, v.V) * 1e9] }], o: { xlabel: WORDS['physics.308'], label: WORDS['physics.1868'], ymin: 0 } } };
  },
  steps: [WORDS['physics.1869'], WORDS['physics.1870'], WORDS['physics.1871'], WORDS['physics.1872'], WORDS['physics.1873']],
  cp: [[WORDS['physics.1874'], ['larger', 'smaller', 'zero', 'unchanged']], [WORDS['physics.1875'], ['farad', 'volt', 'coulomb', 'ohm']]],
  qs: [WORDS['physics.1876'],
    WORDS['physics.1877'],
    WORDS['physics.1878'],
    WORDS['physics.1879']] });
