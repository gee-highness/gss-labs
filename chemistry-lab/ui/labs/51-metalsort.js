CL.lab({ id: 'metalsort', area: 'metal', title: 'Metals and non-metals',
  about: 'Test a sample. Is it a metal? Then pick the best metal for a job.',
  safety: 'Never touch mercury. Sharp metal edges cut.',
  leaves: 'alloys; price',
  in: [['s', 'Sample', ['copper', 'iron', 'aluminium', 'sulfur', 'graphite', 'mercury']], ['job', 'Best metal for', ['a wire', 'a pot', 'an aeroplane']]],
  run: v => { const { f } = CL.u, R = { copper: ['metal', 'shiny', 'bends', 'conducts'], iron: ['metal', 'shiny', 'bends', 'conducts'], aluminium: ['metal', 'shiny', 'bends', 'conducts'], sulfur: ['non-metal', 'dull', 'breaks', 'does not conduct'], graphite: ['non-metal', 'a bit shiny', 'breaks', 'conducts'], mercury: ['metal', 'shiny', 'is a liquid', 'conducts'] }[v.s];
    const best = { 'a wire': 'Copper: it carries electricity well and bends.', 'a pot': 'Aluminium or steel: they pass heat well and do not melt on a stove.', 'an aeroplane': 'Aluminium alloys: strong and light. Copper is ' + f(+(8.96 / 2.7).toFixed(2)) + ' times as dense as aluminium.' }[v.job];
    return { say: [v.s + ' is a ' + R[0] + '.', 'For ' + v.job + '. ' + best], table: { head: ['Test', v.s], rows: [['Look', R[1]], ['Bend it', R[2]], ['Electricity', R[3]]] } };
  },
  steps: ['Most metals are shiny, strong and can be bent. They pass heat and electricity.', 'Most non-metals are dull and break easily. Most do not carry electricity.', 'Graphite is a non-metal that does carry electricity. Mercury is a liquid metal.', 'We pick a metal for a job by its properties.', 'Iron makes steel for building. Copper makes wires. Aluminium makes cans and aircraft. Zinc coats steel.'],
  cp: [['Which is a metal?', ['copper', 'sulfur', 'graphite', 'oxygen']], ['A non-metal that carries electricity is', ['graphite', 'sulfur', 'plastic', 'wood']]],
  qs: ['metalsort.property|5 10 E I|Name one property of most metals.|they are shiny|They can also be bent',
    'metalsort.property|5 10 E I|Which non-metal carries electricity?|graphite|It is a form of carbon',
    'metalsort.property|5 10 E I|Name the metal that is liquid in a warm room.|mercury|It is poisonous',
    'metalsort.use|5 10 E I|Which metal is used for most electric wires?|copper|It conducts well',
    'metalsort.use|5 10 E I|Why is aluminium used for aircraft?|it is light and strong|Less fuel is needed',
    'metalsort.use|5 10 E I|Why is steel coated with zinc?|to stop it rusting|Zinc protects the iron'] });
