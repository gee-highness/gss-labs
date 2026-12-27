PL.lab({ id: 'field', area: 'mech', title: 'Mass, weight and field strength',
  about: 'Weigh the same bag in different places. Its mass stays the same.',
  leaves: 'small changes of g from place to place on the Earth, and air pushing up on the bag',
  in: [['m', 'Mass of the bag in kg', 60, 0.1, 10000, 0.1], ['where', 'Place', ['Earth, g = 9.8', 'Earth, g = 10 (EGCSE)', 'Moon', 'Mars']]],
  run: v => { const { f } = PL.u, G = { 'Earth, g = 9.8': 9.8, 'Earth, g = 10 (EGCSE)': 10, Moon: 1.62, Mars: 3.73 }, g = G[v.where];
    return { say: ['Mass = ' + f(v.m, 2) + ' kg. It is the same everywhere.', 'Weight W = mg = ' + f(v.m, 2) + ' × ' + g + ' = ' + f(v.m * g, 1) + ' N.'], bars: { label: 'Weight of the bag in newtons on the Earth, Moon and Mars', cats: ['Earth', 'Moon', 'Mars'], series: [{ name: 'Weight in N', values: [v.m * 9.8, v.m * 1.62, v.m * 3.73] }] } };
  },
  steps: ['Mass is how much matter a body has. It is measured in kilograms.', 'Weight is the pull of gravity on that mass. It is a force, measured in newtons.', 'Gravitational field strength g is the force on each kilogram: g = W ÷ m.', 'Near the Earth g is about 9.8 N/kg. EGCSE papers use 10 N/kg. The Moon is about 1.6 N/kg and Mars about 3.7 N/kg.', 'A balance compares masses. A spring scale measures weight.'],
  cp: [['On the Moon a rock has', ['the same mass and less weight', 'less mass and less weight', 'less mass and the same weight', 'no mass']], ['Weight is measured in', ['newtons', 'kilograms', 'joules', 'metres']]],
  qs: ['field.weight|E I|Find the weight of a 60 kg learner where g = 9.8 N/kg.|588 N|W = mg;60 × 9.8',
    'field.weight|E I|A 2 kg bag weighs 20 N. Find g.|10 N/kg|g = W ÷ m;20 ÷ 2',
    'field.weight|E I|A robot weighs 370 N on a planet where g = 3.7 N/kg. Find its mass.|100 kg|m = W ÷ g;370 ÷ 3.7',
    'field.weight|E I|An astronaut goes to the Moon. What happens to her mass?|it stays the same|No matter is added or lost',
    'field.weight|E I|Define gravitational field strength.|force per unit mass|It is a force;Divided by the mass it acts on'] });
