CL.lab({ id: 'reactions', area: 'react', title: 'Physical or chemical change?',
  about: 'Pick a change. Decide what kind it is, then run to check. See the signs and the masses.',
  safety: 'Burning and hot things hurt. Watch these changes only when an adult does them.',
  leaves: 'energy taken in or given out in detail; changes that are hard to sort',
  in: [['s', 'Change', ['ice melting', 'water boiling', 'salt dissolving', 'glass breaking', 'iron rusting', 'wood burning', 'egg frying', 'milk turning sour', 'magnesium burning', 'vinegar on baking soda']]],
  run: v => { const P = { 'ice melting': 'the water is still water', 'water boiling': 'steam is still water', 'salt dissolving': 'the salt is still there and comes back when the water dries', 'glass breaking': 'the pieces are still glass' }, C = { 'iron rusting': 'a new brown solid forms', 'wood burning': 'ash and gases form, with heat and light', 'egg frying': 'the white sets and cannot be turned back', 'milk turning sour': 'a sour smell and lumps show new substances', 'magnesium burning': 'a white powder forms, with bright light', 'vinegar on baking soda': 'bubbles of a new gas form' };
    const chem = v.s in C;
    return { say: [v.s[0].toUpperCase() + v.s.slice(1) + ' is a ' + (chem ? 'chemical' : 'physical') + ' change: ' + (chem ? C[v.s] : P[v.s]) + '.', chem ? 'New substances form. It is usually hard to reverse.' : 'No new substance forms. The particles are only arranged or mixed differently.', v.s === 'magnesium burning' ? 'Mass: 24 g of magnesium + 16 g of oxygen gives 40 g of magnesium oxide.' : 'Mass is kept in a closed container.'] };
  },
  steps: ['In a physical change no new substance forms. Melting, dissolving and breaking are physical.', 'In a chemical change atoms are rearranged into new substances.', 'Signs of a chemical change: a gas, a new colour, a solid appearing in a liquid, heat or light.', 'The substances you start with are reactants. The new ones are products.', 'Mass is conserved. If a gas escapes, the flask only seems to lose mass.', 'Synthesis joins substances into one. Decomposition splits one into simpler ones.'],
  cp: [['Which is a chemical change?', ['rusting', 'melting', 'boiling', 'dissolving sugar']], ['In a reaction, the substances formed are called', ['products', 'reactants', 'solvents', 'mixtures']]],
  qs: ['reactions.change|10 E I|Is salt dissolving in water a physical or a chemical change?|physical|The salt can be got back by evaporating',
    'reactions.change|10 E I|Is wood burning a physical or a chemical change?|chemical|New substances form',
    'reactions.change|10 E I|What kind of reaction splits one compound into simpler substances?|decomposition|The opposite of synthesis',
    'reactions.sign|10 I|Name the substances present before a reaction.|reactants|They are written on the left',
    'reactions.sign|10 I|8 g of hydrogen and 64 g of oxygen react completely in a closed flask. What mass of water forms?|72 g|Mass is kept;8 + 64',
    'reactions.sign|10 I|Give one sign that a chemical reaction has happened.|a gas forms|A colour change or heat are others'] });
