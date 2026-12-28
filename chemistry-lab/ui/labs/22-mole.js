CL.lab({ id: 'mole', area: 'amount', title: 'The mole',
  about: 'Weigh a substance. See the moles, the number of particles, the gas volume and the concentration.',
  leaves: 'impure samples; that real gas volumes change a little from gas to gas',
  in: [['f', 'Formula', 'H2O'], ['m', 'Mass in g', 9, 0, 100000, 0.1], ['room', 'Gas volume at', ['room conditions, 24 dm³ per mole (IGCSE)', 'STP, 22.4 dm³ per mole (CAPS)']], ['V', 'Dissolved to make this volume in dm³', 0.5, 0.001, 1000, 0.1]],
  run: v => { const c = CL.chem, { f } = CL.u, M = c.mass(v.f), n = v.m / M, Vm = v.room.startsWith('STP') ? 22.4 : 24, at = c.parse(v.f).atoms;
    return { say: ['Molar mass M = ' + f(M, 2) + ' g/mol.', 'Moles n = m ÷ M = ' + f(v.m, 3) + ' ÷ ' + f(M, 2) + ' = ' + f(+n.toPrecision(4)) + ' mol.', 'Number of particles N = n × 6.02 × 10²³ = ' + f(+(n * 6.02).toPrecision(3)) + ' × 10²³.', 'If it were a gas, its volume would be ' + f(+(n * Vm).toPrecision(4)) + ' dm³.', 'Concentration c = n ÷ V = ' + f(+(n / v.V).toPrecision(4)) + ' mol/dm³ (if it dissolves).'],
      table: { head: ['Element', 'Percentage by mass'], rows: Object.entries(at).map(([e, k]) => [e, f(k * c.mass(e) / M * 100, 1) + '%']) } };
  },
  steps: ['A mole is an amount of substance: 6.02 × 10²³ particles. That number is the Avogadro constant.', 'The molar mass is the mass of one mole in grams. It equals the relative formula mass.', 'Moles = mass ÷ molar mass, or n = m ÷ M.', 'One mole of any gas takes up about 24 dm³ at room conditions and 22.4 dm³ at STP (0 °C and 101.3 kPa). Read which one your paper uses.', 'For a solution, concentration = moles ÷ volume in dm³. 1 dm³ = 1000 cm³.', 'Percentage by mass of an element = mass of that element in one mole ÷ molar mass × 100.'],
  cp: [['How many moles are in 36 g of water (M = 18)?', ['2 mol', '18 mol', '0.5 mol', '54 mol']], ['One mole of particles is about', ['6.02 × 10²³', '6.02 × 10²', '1000', '22.4']]],
  qs: ['mole.mass|10 11 E I|Find the moles in 9 g of water. M = 18 g/mol.|0.5 mol|n = m ÷ M;9 ÷ 18',
    'mole.mass|10 11 E I|Find the mass of 0.25 mol of calcium carbonate, M = 100 g/mol.|25 g|m = n × M;0.25 × 100',
    'mole.mass|10 11 E I|How many molecules are in 2 mol of oxygen? Use 6.02 × 10²³.|1.204 × 10²⁴|N = n × Avogadro;2 × 6.02 × 10²³',
    'mole.mass|10 11 E I|A 4 g sample of a gas is 0.125 mol. Find its molar mass in g/mol.|32 g/mol|M = m ÷ n;4 ÷ 0.125',
    'mole.gas|10 E|Find the volume of 0.5 mol of gas at STP, using 22.4 dm³ per mole.|11.2 dm³|V = n × 22.4',
    'mole.gas|10 E|How many moles of gas fill 6 dm³ at room conditions? Use 24 dm³ per mole.|0.25 mol|n = V ÷ 24;6 ÷ 24',
    'mole.conc|10|0.1 mol of salt is dissolved to make 0.5 dm³. Find the concentration.|0.2 mol/dm³|c = n ÷ V;0.1 ÷ 0.5',
    'mole.conc|10|Find the percentage by mass of oxygen in water. H = 1, O = 16. Give one decimal.|88.9%|16 ÷ 18 × 100'] });
