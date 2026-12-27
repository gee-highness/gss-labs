CL.lab({ id: 'structures', area: 'atom', title: 'Giant and simple structures',
  about: 'Pick a solid. See what holds it together, how it melts and whether it conducts.',
  safety: 'Iodine is harmful; do not touch it or breathe its vapour.', haz: ['iodine'],
  leaves: 'exact melting points (rounded, and diamond and graphite do not melt normally at room pressure)',
  in: [['s', 'Solid', ['diamond', 'graphite', 'silicon dioxide', 'sodium chloride', 'ice', 'iodine']]],
  run: v => { const R = { diamond: ['giant covalent', 'very high (above 3500 °C)', 'no', 'Each carbon joins four others. Very hard.'], graphite: ['giant covalent', 'very high (above 3500 °C)', 'yes, along its layers', 'Each carbon joins three others in layers. One electron per atom is free. Layers slide.'], 'silicon dioxide': ['giant covalent', 'high (about 1700 °C)', 'no', 'Each silicon joins four oxygens. This is sand.'], 'sodium chloride': ['giant ionic', 'high (about 800 °C)', 'not as a solid; yes when molten or dissolved', 'Oppositely charged ions in a lattice.'], ice: ['simple molecular', 'low (0 °C)', 'no', 'Water molecules held by hydrogen bonds.'], iodine: ['simple molecular', 'low (about 114 °C)', 'no', 'I₂ molecules held by weak London forces.'] }[v.s];
    return { say: [v.s + ': ' + R[0] + ' structure.', 'Melting point ' + R[1] + '. Conducts electricity: ' + R[2] + '.', R[3]] };
  },
  steps: ['A giant structure has strong bonds running all through it. It has a high melting point.', 'Giant structures can be ionic, covalent or metallic.', 'A simple molecular substance has small molecules with weak forces between them. It melts easily.', 'Melting a simple molecular solid breaks the forces between molecules, not the bonds inside.', 'Diamond is hard and used for cutting. Graphite is soft, conducts, and is used in electrodes and pencils.', 'Water is made of molecules. Salt is not: its formula is a ratio of ions.'],
  cp: [['Which conducts electricity as a solid?', ['graphite', 'diamond', 'sodium chloride', 'iodine']], ['When iodine melts, what breaks?', ['forces between molecules', 'bonds inside molecules', 'ionic bonds', 'nuclei']]],
  qs: ['structures.giant|10 E I|How many other carbon atoms does each carbon join in diamond?|4|A giant network',
    'structures.giant|10 E I|Why is graphite soft?|its layers can slide|The forces between layers are weak',
    'structures.giant|10 E I|Why does silicon dioxide have a high melting point?|many strong covalent bonds|All must be broken',
    'structures.simple|10|Is ice a giant or a simple molecular structure?|simple molecular|It is made of small molecules',
    'structures.simple|10|Why does iodine melt easily?|weak forces between its molecules|Little energy is needed'] });
