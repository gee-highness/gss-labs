CL.lab({ id: 'covalent', area: 'atom', title: 'Covalent bonds',
  about: 'Pick a molecule. See the shared pairs, the lone pairs and the shape.',
  leaves: 'the true size of atoms; why electrons pair',
  in: [['s', 'Molecule', ['H2', 'Cl2', 'HCl', 'H2O', 'NH3', 'CH4', 'O2', 'CO2', 'N2', 'C2H4']], ['turn', 'Turn it, in degrees', 25, -180, 180, 5]],
  run: v => { const c = CL.chem, T = c.SHAPES['4,0'][2];
    const L = (x, k = 1) => [x[0] * k, x[1] * k, x[2] * k];
    const M = { H2: { a: [['H', -0.6, 0, 0], ['H', 0.6, 0, 0]], b: [[0, 1, 1]], lone: 0 }, Cl2: { a: [['Cl', -0.7, 0, 0], ['Cl', 0.7, 0, 0]], b: [[0, 1, 1]], lone: 6 }, HCl: { a: [['H', -0.7, 0, 0], ['Cl', 0.6, 0, 0]], b: [[0, 1, 1]], lone: 3 }, O2: { a: [['O', -0.7, 0, 0], ['O', 0.7, 0, 0]], b: [[0, 1, 2]], lone: 4 }, N2: { a: [['N', -0.7, 0, 0], ['N', 0.7, 0, 0]], b: [[0, 1, 3]], lone: 2 },
      CO2: { a: [['C', 0, 0, 0], ['O', -1.4, 0, 0], ['O', 1.4, 0, 0]], b: [[0, 1, 2], [0, 2, 2]], lone: 4 }, H2O: { a: [['O', 0, 0, 0], ['H', ...L(T[2], 1.3)], ['H', ...L(T[3], 1.3)]], b: [[0, 1], [0, 2]], lone: 2 }, NH3: { a: [['N', 0, 0, 0], ...T.slice(1).map(x => ['H', ...L(x, 1.3)])], b: [[0, 1], [0, 2], [0, 3]], lone: 1 }, CH4: { a: [['C', 0, 0, 0], ...T.map(x => ['H', ...L(x, 1.3)])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lone: 0 },
      C2H4: { a: [['C', -0.7, 0, 0], ['C', 0.7, 0, 0], ['H', -1.35, 1.1, 0], ['H', -1.35, -1.1, 0], ['H', 1.35, 1.1, 0], ['H', 1.35, -1.1, 0]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], lone: 0 } }[v.s];
    const pairs = M.b.reduce((a, b) => a + (b[2] || 1), 0), most = Math.max(...M.b.map(b => b[2] || 1));
    return { say: [c.sub(v.s) + ': ' + pairs + ' shared pair' + (pairs > 1 ? 's' : '') + ' and ' + M.lone + ' lone pair' + (M.lone === 1 ? '' : 's') + ' of outer electrons.', 'It has ' + ['single bonds only', 'single bonds only', 'a double bond', 'a triple bond'][most] + '.'], svg: c.ballStick(M.a, M.b, v.turn, 15, 'Ball and stick model of ' + v.s) };
  },
  steps: ['A covalent bond is a pair of electrons shared by two atoms.', 'Atoms share to reach a full outer shell: 8 electrons, or 2 for hydrogen.', 'A Lewis or dot-and-cross diagram shows the shared pairs and the lone pairs.', 'Two shared pairs make a double bond, as in O₂. Three make a triple bond, as in N₂.', 'In a dative (coordinate) bond both electrons of the pair come from one atom, as in NH₄⁺.', 'Small molecules have strong bonds inside but weak forces between them, so they melt and boil easily.'],
  cp: [['A covalent bond is', ['a shared pair of electrons', 'a lost electron', 'an attraction between ions', 'a shared proton']], ['How many shared pairs join the two atoms in N₂?', ['3', '1', '2', '4']]],
  qs: ['covalent.pair|10 E I|How many shared pairs are in a water molecule?|2|Oxygen needs two more electrons',
    'covalent.pair|10 E I|How many lone pairs are on the nitrogen atom in ammonia?|1|5 outer electrons;3 are shared;2 are left',
    'covalent.pair|10 E I|Name the bond in which one atom gives both electrons.|dative bond|Also called a coordinate bond',
    'covalent.pair|10 E I|What kind of bond joins the two oxygen atoms in O₂?|double bond|Each needs two more electrons',
    'covalent.molecule|10 I|Why do simple covalent substances have low boiling points?|weak forces between the molecules|The bonds inside do not break',
    'covalent.molecule|10 I|What is a molecule made of two atoms called?|diatomic|H₂ and Cl₂ are examples'] });
