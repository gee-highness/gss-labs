CL.lab({ id: 'classify', area: 'matter', title: 'Elements, compounds and mixtures',
  about: 'Pick a substance. See its particles and which of the three it is.',
  leaves: 'how the particles move; real amounts in a mixture',
  in: [['s', 'Substance', ['iron', 'oxygen', 'neon', 'water', 'carbon dioxide', 'table salt', 'air', 'salt water', 'brass', 'sand and iron filings']]],
  run: v => { const R = { iron: ['element', 'metal', 'Fe', [['Fe']]], oxygen: ['element', 'non-metal', 'O₂', [['O', 'O']]], neon: ['element', 'non-metal', 'Ne', [['Ne']]], water: ['compound', 'molecules', 'H₂O', [['H', 'O', 'H']]], 'carbon dioxide': ['compound', 'molecules', 'CO₂', [['O', 'C', 'O']]], 'table salt': ['compound', 'ions in a lattice', 'NaCl', [['Na', 'Cl']]], air: ['mixture', 'homogeneous', 'N₂, O₂, Ar, CO₂', [['N', 'N'], ['N', 'N'], ['N', 'N'], ['O', 'O'], ['Ar']]], 'salt water': ['mixture', 'homogeneous (a solution)', 'water and NaCl', [['H', 'O', 'H'], ['H', 'O', 'H'], ['Na'], ['Cl']]], brass: ['mixture', 'homogeneous (an alloy)', 'Cu and Zn', [['Cu'], ['Cu'], ['Zn']]], 'sand and iron filings': ['mixture', 'heterogeneous', 'SiO₂ and Fe', [['O', 'Si', 'O'], ['Fe']]] }[v.s];
    const [kind, extra, formula, mols] = R, items = [];
    for (let i = 0; i < 12; i++) { const m = mols[i % mols.length], x = (i % 4) * 3, y = Math.floor(i / 4) * 2; m.forEach((a, k) => items.push(['atom', x + (k - (m.length - 1) / 2) * 0.65, y, 0.42, a, CL.chem.ballStick([[a, 0, 0, 0]], []).items[0][5]])); }
    return { say: [v.s + ' is ' + (kind === 'element' ? 'an element' : 'a ' + kind) + ' (' + extra + '). It contains ' + formula + '.', kind === 'element' ? 'An element has only one kind of atom.' : kind === 'compound' ? 'A compound has two or more kinds of atom joined in a fixed ratio.' : 'A mixture has different substances that are not joined. Their amounts can change.'], svg: { box: [-2, -1.5, 11, 5.5], items, alt: 'Particle picture of ' + v.s } };
  },
  steps: ['A pure substance is one element or one compound.', 'An element is made of one kind of atom. Some elements are molecules, such as O₂.', 'A compound is made of different elements chemically joined. It has its own properties and a fixed formula.', 'A mixture is not joined. It can be separated by physical means.', 'A homogeneous mixture looks the same all through, like salt water. In a heterogeneous mixture you can see the parts.', 'Each element has a symbol of one or two letters. The first is a capital. Metals, non-metals and a few metalloids, such as silicon, make up the elements.'],
  cp: [['Which is a mixture?', ['air', 'water', 'oxygen', 'table salt']], ['Oxygen gas, O₂, is', ['an element', 'a compound', 'a mixture', 'an ion']]],
  qs: ['classify.kind|8 10 E I|Is carbon dioxide an element, a compound or a mixture?|compound|Carbon and oxygen are joined',
    'classify.kind|8 10 E I|What name is given to two or more atoms joined together?|molecule|O₂ and H₂O are examples',
    'classify.kind|8 10 E I|Define an element.|a substance with only one kind of atom|It cannot be broken down by chemical means',
    'classify.mixture|10|Is salt water a homogeneous or a heterogeneous mixture?|homogeneous|It looks the same all through',
    'classify.mixture|10|Sand in water is what kind of mixture?|heterogeneous|You can see the two parts',
    'classify.mixture|10|How can you tell that air is a mixture and not a compound?|its parts can be separated by physical means|Its make-up can also change',
    'classify.name|10 I|What is the symbol for sodium?|Na|From its Latin name, natrium',
    'classify.name|10 I|Is silicon a metal, a non-metal or a metalloid?|metalloid|It has some properties of each',
    'classify.name|10 I|Which element has the symbol K?|potassium|From its Latin name, kalium'] });
