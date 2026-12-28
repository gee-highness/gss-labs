PL.lab({ id: 'waves', area: 'waves', title: WORDS['physics.423'],
  about: WORDS['physics.424'],
  leaves: WORDS['physics.425'],
  in: [['kind', WORDS['physics.426'], [WORDS['physics.427'], WORDS['physics.428']]], ['f', WORDS['physics.429'], 5, 0.1, 100, 0.1], ['wl', WORDS['physics.430'], 0.4, 0.01, 100, 0.01], ['A', WORDS['physics.431'], 5, 0, 20, 0.5]],
  run: v => { const { f, range } = PL.u, speed = v.f * v.wl, long = v.kind.startsWith('long'), xs = range(0, 2 * v.wl, 80), y = x => v.A * Math.sin(2 * Math.PI * x / v.wl);
    const out = { say: [WORDS['physics.432'] + f(v.f, 2) + ' × ' + f(v.wl, 3) + ' = ' + f(speed, 3) + ' m/s.', 'Period T = 1 ÷ f = ' + f(1 / v.f, 3) + ' s.', long ? WORDS['physics.433'] : WORDS['physics.434']] };
    if (long) out.svg = { box: [0, -2, 10, 2], alt: WORDS['physics.435'], items: Array.from({ length: 41 }, (_, i) => { const p = i / 4 + (v.A / 20) * 0.5 * Math.sin(2 * Math.PI * i / 20); return ['line', p, -1, p, 1, 'l']; }) };
    else out.line = { series: [{ name: 'Displacement in cm', xs, ys: xs.map(y) }], o: { xlabel: WORDS['physics.436'], label: WORDS['physics.437'] } };
    return out;
  },
  steps: [WORDS['physics.438'], WORDS['physics.439'], WORDS['physics.440'], WORDS['physics.441'], WORDS['physics.442']],
  cp: [[WORDS['physics.443'], [WORDS['physics.444'], WORDS['physics.445'], 'sinks', WORDS['physics.446']]], [WORDS['physics.447'], ['halved', 'doubled', WORDS['physics.214'], 'zero']]],
  qs: [WORDS['physics.448'],
    WORDS['physics.449'],
    WORDS['physics.450'],
    WORDS['physics.451'],
    WORDS['physics.452'],
    WORDS['physics.453'],
    WORDS['physics.454'],
    WORDS['physics.455'],
    WORDS['physics.456'],
    WORDS['physics.457']] });
