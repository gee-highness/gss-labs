CL.lab({ id: 'reactions', area: 'react', title: WORDS['chemistry.696'],
  about: WORDS['chemistry.697'],
  safety: WORDS['chemistry.698'],
  leaves: WORDS['chemistry.699'],
  in: [['s', 'Change', ['ice melting', 'water boiling', 'salt dissolving', 'glass breaking', 'iron rusting', 'wood burning', 'egg frying', 'milk turning sour', 'magnesium burning', 'vinegar on baking soda']]],
  run: v => { const P = { 'ice melting': WORDS['chemistry.700'], 'water boiling': WORDS['chemistry.701'], 'salt dissolving': WORDS['chemistry.702'], 'glass breaking': WORDS['chemistry.703'] }, C = { 'iron rusting': WORDS['chemistry.704'], 'wood burning': WORDS['chemistry.705'], 'egg frying': WORDS['chemistry.706'], 'milk turning sour': WORDS['chemistry.707'], 'magnesium burning': WORDS['chemistry.708'], 'vinegar on baking soda': WORDS['chemistry.709'] };
    const chem = v.s in C;
    return { say: [v.s[0].toUpperCase() + v.s.slice(1) + ' is a ' + (chem ? 'chemical' : 'physical') + ' change: ' + (chem ? C[v.s] : P[v.s]) + '.', chem ? WORDS['chemistry.710'] : WORDS['chemistry.711'], v.s === 'magnesium burning' ? WORDS['chemistry.712'] : WORDS['chemistry.713']] };
  },
  steps: [WORDS['chemistry.714'], WORDS['chemistry.715'], WORDS['chemistry.716'], WORDS['chemistry.717'], WORDS['chemistry.718'], WORDS['chemistry.719']],
  cp: [[WORDS['chemistry.720'], ['rusting', 'melting', 'boiling', WORDS['chemistry.721']]], [WORDS['chemistry.722'], ['products', 'reactants', 'solvents', 'mixtures']]],
  qs: [WORDS['chemistry.723'],
    WORDS['chemistry.724'],
    WORDS['chemistry.725'],
    WORDS['chemistry.726'],
    WORDS['chemistry.727'],
    WORDS['chemistry.728']] });
