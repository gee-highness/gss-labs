CL.lab({ id: 'ph', area: 'acid', title: WORDS['chemistry.951'],
  about: WORDS['chemistry.952'],
  safety: WORDS['chemistry.953'], haz: [WORDS['chemistry.804'], WORDS['chemistry.954']],
  leaves: WORDS['chemistry.955'],
  in: [['kind', 'Solution', ['strong acid', 'strong alkali', 'weak acid (ethanoic)', 'salt: sodium chloride', 'salt: sodium ethanoate', 'salt: ammonium chloride']], ['c', WORDS['chemistry.956'], 0.01, 0.0000001, 2, 0.001], ['n', WORDS['chemistry.957'], 0, 0, 8, 1]],
  only: { n: ['strong acid', 'strong alkali', 'weak acid (ethanoic)'] },
  run: v => { const { f } = CL.u, c = CL.chem, C = v.c / 10 ** Math.round(v.n), Ka = 1.8e-5, K = { 'strong acid': { sa: C }, 'strong alkali': { sb: C }, 'weak acid (ethanoic)': { ca: C, Ka }, 'salt: sodium chloride': {}, 'salt: sodium ethanoate': { sb: v.c, ca: v.c, Ka }, 'salt: ammonium chloride': { sa: v.c, cb: v.c, Kb: Ka } }[v.kind], p = c.pH(K);
    const why = { 'salt: sodium chloride': WORDS['chemistry.958'], 'salt: sodium ethanoate': WORDS['chemistry.959'], 'salt: ammonium chloride': WORDS['chemistry.960'] }[v.kind];
    return { say: ['pH = ' + f(p, 2) + '. It is ' + (p < 6.9 ? 'acidic' : p > 7.1 ? 'alkaline' : WORDS['chemistry.961']) + '.', why || WORDS['chemistry.962'] + (C >= 1e-4 ? f(C, 5) : C.toExponential(1)) + WORDS['chemistry.963'] + f(p, 2) + '.', WORDS['chemistry.964']] };
  },
  steps: [WORDS['chemistry.965'], WORDS['chemistry.966'], WORDS['chemistry.967'], WORDS['chemistry.968'], WORDS['chemistry.969']],
  cp: [[WORDS['chemistry.970'], ['acidic', 'neutral', 'alkaline', WORDS['chemistry.971']]], [WORDS['chemistry.972'], ['+1', '−1', '+10', '0']]],
  qs: [WORDS['chemistry.973'],
    WORDS['chemistry.974'],
    WORDS['chemistry.975'],
    WORDS['chemistry.976'],
    WORDS['chemistry.977'],
    WORDS['chemistry.978'],
    WORDS['chemistry.979'],
    WORDS['chemistry.980']] });
