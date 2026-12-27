CL.lab({ id: 'energychange', area: 'react', title: 'Heat in, heat out',
  about: 'Add up the bonds broken and the bonds made. Draw the energy hill, with or without a catalyst.',
  safety: 'Burning fuels is for adults and teachers.', haz: ['hydrogen', 'chlorine'],
  leaves: 'bond energies are averages; state changes',
  in: [['r', 'Reaction', ['H₂ + Cl₂ → 2HCl', 'H₂ + Br₂ → 2HBr', 'N₂ + 3H₂ → 2NH₃', '2HCl → H₂ + Cl₂']], ['cat', 'Catalyst', ['no', 'yes']]],
  run: v => { const E = { HH: 436, ClCl: 242, HCl: 431, BrBr: 193, HBr: 366, NN: 945, NH: 391 }, { f } = CL.u;
    const [broke, made, hill] = { 'H₂ + Cl₂ → 2HCl': [E.HH + E.ClCl, 2 * E.HCl, 200], 'H₂ + Br₂ → 2HBr': [E.HH + E.BrBr, 2 * E.HBr, 200], 'N₂ + 3H₂ → 2NH₃': [E.NN + 3 * E.HH, 6 * E.NH, 400], '2HCl → H₂ + Cl₂': [2 * E.HCl, E.HH + E.ClCl, 430] }[v.r];
    const dH = broke - made, Ea = v.cat === 'yes' ? hill / 2 : hill, top = Math.max(Ea, dH + 30), xs = CL.u.range(0, 10, 50), y = x => x < 3 ? 0 : x > 7 ? dH : x < 5 ? top * Math.sin((x - 3) / 2 * Math.PI / 2) ** 2 : dH + (top - dH) * Math.cos((x - 5) / 2 * Math.PI / 2) ** 2;
    return { say: ['ΔH = bonds broken − bonds made = ' + f(broke) + ' − ' + f(made) + ' = ' + f(dH) + ' kJ/mol.', dH < 0 ? 'Exothermic: energy goes out and the surroundings get warmer.' : 'Endothermic: energy comes in and the surroundings get colder.', v.cat === 'yes' ? 'The catalyst lowers the hill. ΔH does not change.' : 'The top of the hill is the activated complex.'],
      line: { series: [{ name: 'Energy', xs, ys: xs.map(y) }], o: { xlabel: 'Progress of reaction', label: 'Energy profile for ' + v.r } } };
  },
  steps: ['Breaking bonds takes energy in. Making bonds gives energy out.', 'ΔH = energy of bonds broken − energy of bonds made, in kJ/mol.', 'Exothermic: ΔH is negative, and the surroundings warm up. Burning is exothermic.', 'Endothermic: ΔH is positive, and the surroundings cool. Photosynthesis is endothermic.', 'Activation energy is needed to start. At the top is a short-lived activated complex.', 'A catalyst gives a lower hill. It leaves ΔH unchanged.'],
  cp: [['Breaking a bond', ['takes energy in', 'gives energy out', 'needs no energy', 'makes mass']], ['In an exothermic reaction ΔH is', ['negative', 'positive', 'zero', 'not defined']]],
  qs: ['energychange.heat|11 E I|A reaction makes its beaker warm. Is it exothermic or endothermic?|exothermic|Energy goes to the surroundings',
    'energychange.heat|11 E I|What sign has ΔH for an endothermic reaction?|positive|The products hold more energy',
    'energychange.heat|11 E I|Give one example of an exothermic change.|burning a fuel|Heat is given out',
    'energychange.bond|11 E I|Bonds broken need 678 kJ and bonds made give 862 kJ. Find ΔH.|−184 kJ|678 − 862',
    'energychange.bond|11 E I|What is the least energy needed to start a reaction called?|activation energy|It is the height of the hill',
    'energychange.bond|11 E I|What does a catalyst do to ΔH?|nothing|Only the hill gets lower'] });
