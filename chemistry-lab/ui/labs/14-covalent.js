CL.lab({ id: 'covalent', area: 'atom', title: WORDS['chemistry.406'],
  about: WORDS['chemistry.407'],
  leaves: WORDS['chemistry.408'],
  in: [['s', 'Molecule', ['H2', 'Cl2', 'HCl', 'H2O', 'NH3', 'CH4', 'O2', 'CO2', 'N2', 'C2H4']], ['turn', WORDS['chemistry.409'], 25, -180, 180, 5]],
  run: v => { const c = CL.chem, T = c.SHAPES['4,0'][2];
    const L = (x, k = 1) => [x[0] * k, x[1] * k, x[2] * k];
    const M = { H2: { a: [['H', -0.6, 0, 0], ['H', 0.6, 0, 0]], b: [[0, 1, 1]], lone: 0 }, Cl2: { a: [['Cl', -0.7, 0, 0], ['Cl', 0.7, 0, 0]], b: [[0, 1, 1]], lone: 6 }, HCl: { a: [['H', -0.7, 0, 0], ['Cl', 0.6, 0, 0]], b: [[0, 1, 1]], lone: 3 }, O2: { a: [['O', -0.7, 0, 0], ['O', 0.7, 0, 0]], b: [[0, 1, 2]], lone: 4 }, N2: { a: [['N', -0.7, 0, 0], ['N', 0.7, 0, 0]], b: [[0, 1, 3]], lone: 2 },
      CO2: { a: [['C', 0, 0, 0], ['O', -1.4, 0, 0], ['O', 1.4, 0, 0]], b: [[0, 1, 2], [0, 2, 2]], lone: 4 }, H2O: { a: [['O', 0, 0, 0], ['H', ...L(T[2], 1.3)], ['H', ...L(T[3], 1.3)]], b: [[0, 1], [0, 2]], lone: 2 }, NH3: { a: [['N', 0, 0, 0], ...T.slice(1).map(x => ['H', ...L(x, 1.3)])], b: [[0, 1], [0, 2], [0, 3]], lone: 1 }, CH4: { a: [['C', 0, 0, 0], ...T.map(x => ['H', ...L(x, 1.3)])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lone: 0 },
      C2H4: { a: [['C', -0.7, 0, 0], ['C', 0.7, 0, 0], ['H', -1.35, 1.1, 0], ['H', -1.35, -1.1, 0], ['H', 1.35, 1.1, 0], ['H', 1.35, -1.1, 0]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], lone: 0 } }[v.s];
    const pairs = M.b.reduce((a, b) => a + (b[2] || 1), 0), most = Math.max(...M.b.map(b => b[2] || 1));
    return { say: [c.sub(v.s) + ': ' + pairs + WORDS['chemistry.410'] + (pairs > 1 ? 's' : '') + ' and ' + M.lone + WORDS['chemistry.411'] + (M.lone === 1 ? '' : 's') + WORDS['chemistry.412'], WORDS['chemistry.413'] + [WORDS['chemistry.414'], WORDS['chemistry.414'], WORDS['chemistry.415'], WORDS['chemistry.416']][most] + '.'], svg: c.ballStick(M.a, M.b, v.turn, 15, WORDS['chemistry.417'] + v.s) };
  },
  steps: [WORDS['chemistry.418'], WORDS['chemistry.419'], WORDS['chemistry.420'], WORDS['chemistry.421'], WORDS['chemistry.422'], WORDS['chemistry.423']],
  cp: [[WORDS['chemistry.424'], [WORDS['chemistry.425'], WORDS['chemistry.426'], WORDS['chemistry.427'], WORDS['chemistry.428']]], [WORDS['chemistry.429'], ['3', '1', '2', '4']]],
  qs: [WORDS['chemistry.430'],
    WORDS['chemistry.431'],
    WORDS['chemistry.432'],
    WORDS['chemistry.433'],
    WORDS['chemistry.434'],
    WORDS['chemistry.435']] });
