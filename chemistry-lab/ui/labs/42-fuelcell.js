CL.lab({ id: 'fuelcell', area: 'metal', title: 'Fuel cells and solar cells',
  about: 'Feed hydrogen and oxygen into a fuel cell. Compare it with a petrol engine and a solar panel.',
  safety: 'Hydrogen and air can explode. Never make or store hydrogen at home.', haz: ['hydrogen', 'oxygen'],
  leaves: 'energy lost making and storing hydrogen (not in the numbers)',
  in: [['do', 'What to do', ['run the fuel cell', 'compare with petrol', 'solar cell']], ['n', 'Moles of H₂', 2, 0, 1000, 1]],
  only: { n: ['run the fuel cell'] },
  run: v => { const { f } = CL.u;
    if (v.do === 'compare with petrol') return { say: ['A fuel cell turns chemical energy straight into electrical energy. A petrol engine burns fuel and loses much of it as heat.', 'At the car, a hydrogen fuel cell gives out only water. A petrol engine gives carbon dioxide and other gases.', 'Less than 1% of hydrogen made in 2024 was low-emission (IEA). Most comes from natural gas and coal.'] };
    if (v.do === 'solar cell') return { say: ['A photovoltaic cell is a semiconductor, usually silicon. Light frees electrons, which flow as a direct current.', 'It needs no fuel. It gives nothing at night, so power must be stored.'] };
    return { say: [CL.chem.balance('H2 + O2 -> H2O').text, f(v.n) + ' mol of H₂ uses ' + f(v.n / 2) + ' mol of O₂ and makes ' + f(v.n) + ' mol of water (' + f(v.n * 18) + ' g). Mass of reactants: ' + f(v.n * 2) + ' + ' + f(v.n * 16) + ' = ' + f(v.n * 18) + ' g.'] };
  },
  steps: ['A fuel cell is fed with a fuel and oxygen all the time. It makes electricity while they flow.', 'In a hydrogen fuel cell, 2H₂ + O₂ → 2H₂O.', 'Good points: quiet, efficient, only water at the point of use. Problems: making, storing and moving hydrogen.', 'A solar (photovoltaic) cell turns light into electricity with a semiconductor.', 'Biodiesel, fuel cells and solar cells are alternatives to fossil fuels. Each has costs.'],
  cp: [['The only product of a hydrogen fuel cell is', ['water', 'carbon dioxide', 'carbon monoxide', 'petrol']], ['A solar cell changes', ['light into electricity', 'electricity into hydrogen', 'heat into fuel', 'water into oil']]],
  qs: ['fuelcell.fuel|12 I|Name the two gases fed into a hydrogen fuel cell.|hydrogen and oxygen|Oxygen can come from air',
    'fuelcell.fuel|12 I|2 mol of H₂ (4 g) reacts with 1 mol of O₂ (32 g). What mass of water forms?|36 g|4 + 32',
    'fuelcell.fuel|12 I|Give one problem with using hydrogen as a fuel.|it is hard to store|It is a light, flammable gas',
    'fuelcell.solar|12|What kind of material is a solar cell made of?|semiconductor|Usually silicon',
    'fuelcell.solar|12|Give one problem with solar power.|it gives nothing at night|Energy must be stored',
    'fuelcell.solar|12|Which energy change happens in a solar cell?|light to electrical|No fuel is used'] });
