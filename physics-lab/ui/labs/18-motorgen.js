PL.lab({ id: 'motorgen', area: 'elec', title: WORDS['physics.632'],
  about: WORDS['physics.633'],
  safety: WORDS['physics.634'],
  leaves: WORDS['physics.635'],
  in: [['mode', WORDS['physics.636'], [WORDS['physics.637'], WORDS['physics.638'], 'motor']], ['N', WORDS['physics.602'], 50, 1, 2000, 1], ['B', WORDS['physics.639'], 0.2, 0.01, 2, 0.01], ['A', WORDS['physics.640'], 0.103, 0.001, 1, 0.001], ['hz', WORDS['physics.641'], 50, 1, 100, 1], ['I', WORDS['physics.642'], 2, 0, 50, 0.1]],
  only: { hz: [WORDS['physics.637'], WORDS['physics.638']], I: ['motor'] },
  run: v => { const { f, range } = PL.u;
    if (v.mode === 'motor') { const torque = v.N * v.B * v.I * v.A;
      return { say: [WORDS['physics.643'], WORDS['physics.644'] + f(torque, 3) + ' N·m.', v.I ? WORDS['physics.645'] : WORDS['physics.646']] }; }
    const peak = v.N * v.B * v.A * 2 * Math.PI * v.hz, dc = v.mode.includes('split'), T = 1 / v.hz, ts = range(0, 2 * T, 80), ys = ts.map(t => { const e = peak * Math.sin(2 * Math.PI * v.hz * t); return dc ? Math.abs(e) : e; });
    return { say: [WORDS['physics.647'] + f(peak, 1) + ' V.', dc ? WORDS['physics.648'] : WORDS['physics.649'] + f(peak / Math.SQRT2, 1) + ' V.', WORDS['physics.650'] + f(v.hz, 0) + ' Hz.'],
      line: { series: [{ name: 'emf in V', xs: ts.map(t => t * 1000), ys }], o: { xlabel: WORDS['physics.651'], label: WORDS['physics.652'] } } };
  },
  steps: [WORDS['physics.653'], WORDS['physics.654'], WORDS['physics.655'], WORDS['physics.656'], WORDS['physics.657']],
  cp: [[WORDS['physics.658'], [WORDS['physics.659'], WORDS['physics.660'], WORDS['physics.661'], WORDS['physics.662']]], [WORDS['physics.663'], [WORDS['physics.664'], WORDS['physics.665'], WORDS['physics.666'], 'fuse']]],
  qs: [WORDS['physics.667'],
    WORDS['physics.668'],
    WORDS['physics.669'],
    WORDS['physics.670'],
    WORDS['physics.671'],
    WORDS['physics.672'],
    WORDS['physics.673'],
    WORDS['physics.674'],
    WORDS['physics.675']] });
