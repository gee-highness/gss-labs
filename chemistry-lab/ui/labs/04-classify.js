CL.lab({ id: 'classify', area: 'matter', title: WORDS['chemistry.83'],
  about: WORDS['chemistry.84'],
  leaves: WORDS['chemistry.85'],
  in: [['s', 'Substance', ['iron', 'oxygen', 'neon', 'water', 'carbon dioxide', 'table salt', 'air', 'salt water', 'brass', 'sand and iron filings']]],
  run: v => { const R = { iron: ['element', 'metal', 'Fe', [['Fe']]], oxygen: ['element', 'non-metal', 'O₂', [['O', 'O']]], neon: ['element', 'non-metal', 'Ne', [['Ne']]], water: ['compound', 'molecules', 'H₂O', [['H', 'O', 'H']]], 'carbon dioxide': ['compound', 'molecules', 'CO₂', [['O', 'C', 'O']]], 'table salt': ['compound', WORDS['chemistry.86'], 'NaCl', [['Na', 'Cl']]], air: ['mixture', 'homogeneous', WORDS['chemistry.87'], [['N', 'N'], ['N', 'N'], ['N', 'N'], ['O', 'O'], ['Ar']]], 'salt water': ['mixture', WORDS['chemistry.88'], WORDS['chemistry.89'], [['H', 'O', 'H'], ['H', 'O', 'H'], ['Na'], ['Cl']]], brass: ['mixture', WORDS['chemistry.90'], WORDS['chemistry.91'], [['Cu'], ['Cu'], ['Zn']]], 'sand and iron filings': ['mixture', 'heterogeneous', WORDS['chemistry.92'], [['O', 'Si', 'O'], ['Fe']]] }[v.s];
    const [kind, extra, formula, mols] = R, items = [];
    for (let i = 0; i < 12; i++) { const m = mols[i % mols.length], x = (i % 4) * 3, y = Math.floor(i / 4) * 2; m.forEach((a, k) => items.push(['atom', x + (k - (m.length - 1) / 2) * 0.65, y, 0.42, a, CL.chem.ballStick([[a, 0, 0, 0]], []).items[0][5]])); }
    return { say: [v.s + ' is ' + (kind === 'element' ? WORDS['chemistry.93'] : 'a ' + kind) + ' (' + extra + WORDS['chemistry.94'] + formula + '.', kind === 'element' ? WORDS['chemistry.95'] : kind === 'compound' ? WORDS['chemistry.96'] : WORDS['chemistry.97']], svg: { box: [-2, -1.5, 11, 5.5], items, alt: WORDS['chemistry.98'] + v.s } };
  },
  steps: [WORDS['chemistry.99'], WORDS['chemistry.100'], WORDS['chemistry.101'], WORDS['chemistry.102'], WORDS['chemistry.103'], WORDS['chemistry.104']],
  cp: [[WORDS['chemistry.105'], ['air', 'water', 'oxygen', 'table salt']], [WORDS['chemistry.106'], [WORDS['chemistry.93'], 'a compound', 'a mixture', WORDS['chemistry.107']]]],
  qs: [WORDS['chemistry.108'],
    WORDS['chemistry.109'],
    WORDS['chemistry.110'],
    WORDS['chemistry.111'],
    WORDS['chemistry.112'],
    WORDS['chemistry.113'],
    WORDS['chemistry.114'],
    WORDS['chemistry.115'],
    WORDS['chemistry.116']] });
