PL.lab({ id: 'induction', area: 'elec', title: WORDS['physics.599'],
  about: WORDS['physics.600'],
  leaves: WORDS['physics.601'],
  in: [['N', WORDS['physics.602'], 100, 1, 10000, 1], ['B', WORDS['physics.603'], 0.2, 0, 3, 0.01], ['A', WORDS['physics.604'], 0.1, 0.0001, 2, 0.0001], ['th', WORDS['physics.605'], 0, 0, 90], ['t', WORDS['physics.606'], 0.1, 0.01, 10, 0.01], ['way', WORDS['physics.607'], ['in', 'out', WORDS['physics.608']]]],
  run: v => { const { f } = PL.u, flux = v.B * v.A * (Math.abs(v.th - 90) < 1e-9 ? 0 : Math.cos(v.th * Math.PI / 180)), d = v.way === 'in' ? flux : v.way === 'out' ? -flux : 0, emf = d ? -v.N * d / v.t : 0;
    return { say: [WORDS['physics.609'] + f(flux, 5) + ' Wb.', WORDS['physics.610'] + f(Math.abs(emf), 2) + ' V.', !d ? WORDS['physics.611'] : WORDS['physics.612'] + (v.way === 'in' ? WORDS['physics.613'] : WORDS['physics.614'])] };
  },
  steps: [WORDS['physics.615'], WORDS['physics.616'], WORDS['physics.617'], WORDS['physics.618'], WORDS['physics.619']],
  cp: [[WORDS['physics.620'], ['zero', 'large', 'growing', 'negative']], [WORDS['physics.621'], [WORDS['physics.622'], WORDS['physics.623'], WORDS['physics.624'], WORDS['physics.625']]]],
  qs: [WORDS['physics.626'],
    WORDS['physics.627'],
    WORDS['physics.628'],
    WORDS['physics.629'],
    WORDS['physics.630'],
    WORDS['physics.631']] });
