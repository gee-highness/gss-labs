PL.lab({ id: 'ohm', area: 'elec', title: WORDS['physics.304'],
  about: WORDS['physics.305'],
  safety: WORDS['physics.306'],
  leaves: WORDS['physics.307'],
  in: [['part', 'Part', ['resistor', 'filament lamp', 'diode']], ['V', WORDS['physics.308'], 12, 0, 24, 0.1], ['R', WORDS['physics.309'], 4, 0.1, 100000, 0.1], ['t', WORDS['physics.310'], 60, 0, 3600, 1]],
  run: v => { const { f, range } = PL.u;
    // lamp: R grows with voltage (filament warms). diode: almost nothing below 0.7 V, then steep.
    const I = u => v.part === 'resistor' ? u / v.R : v.part === 'filament lamp' ? u / (v.R * (1 + 0.4 * u)) : u <= 0.6 ? 0 : (u - 0.6) ** 2 / (u - 0.6 + 0.4) / 10;
    const i = I(v.V), top = v.part === 'diode' ? Math.min(3, Math.max(1.5, v.V)) : Math.max(1, v.V), xs = range(0, top, 40);
    return { say: ['Current I = ' + f(i, 3) + ' A.', i > 0 ? WORDS['physics.311'] + f(v.V / i, 2) + ' Ω.' : WORDS['physics.312'], WORDS['physics.313'] + f(i * v.t, 2) + ' C.', v.part === 'resistor' ? WORDS['physics.314'] : WORDS['physics.315']],
      line: { series: [{ name: 'Current in A', xs, ys: xs.map(I) }], o: { xlabel: WORDS['physics.308'], label: WORDS['physics.316'] + v.part, ymin: 0 } } };
  },
  steps: [WORDS['physics.317'], WORDS['physics.318'], WORDS['physics.319'], WORDS['physics.320'], WORDS['physics.321'], WORDS['physics.322']],
  cp: [[WORDS['physics.323'], [WORDS['physics.324'], WORDS['physics.325'], WORDS['physics.326'], WORDS['physics.327']]], [WORDS['physics.328'], [WORDS['physics.329'], WORDS['physics.330'], WORDS['physics.331'], WORDS['physics.332']]]],
  qs: [WORDS['physics.333'],
    WORDS['physics.334'],
    WORDS['physics.335'],
    WORDS['physics.336'],
    WORDS['physics.337'],
    WORDS['physics.338'],
    WORDS['physics.339'],
    WORDS['physics.340'],
    WORDS['physics.341'],
    WORDS['physics.342'],
    WORDS['physics.343']] });
