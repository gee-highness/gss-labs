PL.lab({ id: 'energyforms', area: 'energy', title: 'Kinds of energy',
  about: 'Follow energy through a torch, a drum, a toy car and a cooking fire.',
  safety: 'Ask an adult before using fire.',
  leaves: 'exact amounts; the numbers are only to show the idea',
  in: [['thing', 'Choose', ['torch', 'drum', 'wind-up toy', 'cooking fire']], ['J', 'Energy that goes in, in J', 100, 1, 10000, 1], ['useful', 'Energy out that you want, in J', 10, 0, 10000, 1]],
  run: v => { const { f, need } = PL.u; need(v.useful <= v.J, 'You cannot get out more energy than you put in.');
    const t = { torch: ['cell (stored energy)', 'electricity', 'light (wanted) and heat'], drum: ['your arm (from food)', 'movement', 'sound (wanted) and heat'], 'wind-up toy': ['wound spring', 'movement of the spring', 'movement (wanted), sound and heat'], 'cooking fire': ['wood', 'burning', 'heat into the pot (wanted), light and heat lost'] }[v.thing];
    return { say: ['Energy chain: ' + t.join(' → ') + '.', 'In ' + f(v.J, 0) + ' J, out ' + f(v.useful, 0) + ' J wanted and ' + f(v.J - v.useful, 0) + ' J not wanted.', 'The total out is the same as the total in. Energy is moved on, not used up.'], bars: { label: 'Energy in joules: in, wanted out and not wanted', cats: ['In', 'Wanted', 'Not wanted'], series: [{ name: 'J', values: [v.J, v.useful, v.J - v.useful] }] } };
  },
  steps: ['We need energy for everything we do. Our food gets it from the Sun, through plants.', 'Energy is stored in food, wood, coal, oil and gas, and in cells.', 'It shows up as movement, heat, light and sound.', 'An energy chain shows where it goes.', 'Machines need energy in and give energy out. Some of it is not useful.'],
  cp: [['Where does the energy in food come from at first?', ['the Sun', 'the soil', 'water', 'the air']], ['A drum mostly turns movement into', ['sound', 'electricity', 'food', 'light']]],
  qs: ['energyforms.chain|4|Name the first source of energy in most food chains.|the Sun|Plants catch its light',
    'energyforms.chain|4|Put these in order: cow, Sun, grass.|Sun, grass, cow|Start with the Sun;Then the plant',
    'energyforms.chain|4|A torch has a cell. Name the energy that comes out of the bulb.|light|You can see it',
    'energyforms.kinds|4|Name one thing that stores energy that we burn.|wood|It gives heat and light',
    'energyforms.kinds|4|What kind of energy does a rolling ball have?|movement energy|It is moving',
    'energyforms.kinds|4|A radio gives sound. What must go into it?|electricity|From cells or the wall'] });
