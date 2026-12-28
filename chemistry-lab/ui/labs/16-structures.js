CL.lab({ id: 'structures', area: 'atom', title: WORDS['chemistry.467'],
  about: WORDS['chemistry.468'],
  safety: WORDS['chemistry.469'], haz: ['iodine'],
  leaves: WORDS['chemistry.470'],
  in: [['s', 'Solid', ['diamond', 'graphite', 'silicon dioxide', 'sodium chloride', 'ice', 'iodine']]],
  run: v => { const R = { diamond: [WORDS['chemistry.471'], WORDS['chemistry.472'], 'no', WORDS['chemistry.473']], graphite: [WORDS['chemistry.471'], WORDS['chemistry.472'], WORDS['chemistry.474'], WORDS['chemistry.475']], 'silicon dioxide': [WORDS['chemistry.471'], WORDS['chemistry.476'], 'no', WORDS['chemistry.477']], 'sodium chloride': [WORDS['chemistry.478'], WORDS['chemistry.479'], WORDS['chemistry.480'], WORDS['chemistry.481']], ice: [WORDS['chemistry.482'], 'low (0 °C)', 'no', WORDS['chemistry.483']], iodine: [WORDS['chemistry.482'], WORDS['chemistry.484'], 'no', WORDS['chemistry.485']] }[v.s];
    return { say: [v.s + ': ' + R[0] + ' structure.', WORDS['chemistry.486'] + R[1] + '. Conducts electricity: ' + R[2] + '.', R[3]] };
  },
  steps: [WORDS['chemistry.487'], WORDS['chemistry.488'], WORDS['chemistry.489'], WORDS['chemistry.490'], WORDS['chemistry.491'], WORDS['chemistry.492']],
  cp: [[WORDS['chemistry.493'], ['graphite', 'diamond', 'sodium chloride', 'iodine']], [WORDS['chemistry.494'], [WORDS['chemistry.495'], WORDS['chemistry.496'], WORDS['chemistry.497'], 'nuclei']]],
  qs: [WORDS['chemistry.498'],
    WORDS['chemistry.499'],
    WORDS['chemistry.500'],
    WORDS['chemistry.501'],
    WORDS['chemistry.502']] });
