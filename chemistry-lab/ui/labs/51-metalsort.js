CL.lab({ id: 'metalsort', area: 'metal', title: WORDS['chemistry.1588'],
  about: WORDS['chemistry.1589'],
  safety: WORDS['chemistry.1590'],
  leaves: WORDS['chemistry.1591'],
  in: [['s', 'Sample', ['copper', 'iron', 'aluminium', 'sulfur', 'graphite', 'mercury']], ['job', WORDS['chemistry.1592'], ['a wire', 'a pot', 'an aeroplane']]],
  run: v => { const { f } = CL.u, R = { copper: ['metal', 'shiny', 'bends', 'conducts'], iron: ['metal', 'shiny', 'bends', 'conducts'], aluminium: ['metal', 'shiny', 'bends', 'conducts'], sulfur: ['non-metal', 'dull', 'breaks', WORDS['chemistry.396']], graphite: ['non-metal', WORDS['chemistry.1593'], 'breaks', 'conducts'], mercury: ['metal', 'shiny', WORDS['chemistry.1594'], 'conducts'] }[v.s];
    const best = { 'a wire': WORDS['chemistry.1595'], 'a pot': WORDS['chemistry.1596'], 'an aeroplane': WORDS['chemistry.1597'] + f(+(8.96 / 2.7).toFixed(2)) + WORDS['chemistry.154'] }[v.job];
    return { say: [v.s + ' is a ' + R[0] + '.', 'For ' + v.job + '. ' + best], table: { head: ['Test', v.s], rows: [['Look', R[1]], [WORDS['chemistry.1598'], R[2]], ['Electricity', R[3]]] } };
  },
  steps: [WORDS['chemistry.1599'], WORDS['chemistry.1600'], WORDS['chemistry.1601'], WORDS['chemistry.1602'], WORDS['chemistry.1603']],
  cp: [[WORDS['chemistry.1604'], ['copper', 'sulfur', 'graphite', 'oxygen']], [WORDS['chemistry.1605'], ['graphite', 'sulfur', 'plastic', 'wood']]],
  qs: [WORDS['chemistry.1606'],
    WORDS['chemistry.1607'],
    WORDS['chemistry.1608'],
    WORDS['chemistry.1609'],
    WORDS['chemistry.1610'],
    WORDS['chemistry.1611']] });
