CL.lab({ id: 'kc', area: 'react', title: 'The equilibrium constant',
  about: 'Start with H₂ and I₂ in a closed flask. Set Kc and see the start, change and end table.',
  safety: 'A model only. Iodine vapour is harmful.', haz: ['hydrogen', 'iodine'],
  leaves: 'how long it takes; temperature (Kc is for one temperature only)',
  in: [['h', 'H₂ at the start in mol/dm³', 0.4, 0, 10, 0.1], ['i', 'I₂ at the start in mol/dm³', 0.4, 0, 10, 0.1], ['p', 'HI at the start in mol/dm³', 0, 0, 10, 0.1], ['K', 'Kc', 4, 0.001, 1000, 0.1]],
  run: v => { const { f } = CL.u, r = CL.chem.equilibrium([{ c: v.h, nu: -1 }, { c: v.i, nu: -1 }, { c: v.p, nu: 2 }], v.K), d = x => f(+x.toFixed(3));
    return { say: ['H₂ + I₂ ⇌ 2HI. At equilibrium [H₂] = ' + d(r.c[0]) + ', [I₂] = ' + d(r.c[1]) + ', [HI] = ' + d(r.c[2]) + ' mol/dm³.', 'Kc = [HI]² ÷ ([H₂][I₂]) = ' + d(r.c[2]) + '² ÷ (' + d(r.c[0]) + ' × ' + d(r.c[1]) + ') = ' + f(v.K, 3) + '.', v.K > 1 ? 'Kc above 1: more product than reactant.' : v.K < 1 ? 'Kc below 1: mostly reactant.' : 'Kc is 1.'],
      table: { head: ['', 'H₂', 'I₂', 'HI'], rows: [['Start', d(v.h), d(v.i), d(v.p)], ['Change', d(-r.x), d(-r.x), d(2 * r.x)], ['End', d(r.c[0]), d(r.c[1]), d(r.c[2])]] } };
  },
  steps: ['For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ). Square brackets mean concentration at equilibrium.', 'Use concentrations in mol/dm³, not moles. Leave out solids and pure liquids.', 'A table helps: start, change, end. The change follows the numbers in the equation.', 'A large Kc means mostly products. A small Kc means mostly reactants.', 'Kc changes only with temperature.'],
  cp: [['In Kc, the products go', ['on top', 'underneath', 'outside', 'nowhere']], ['Which is left out of a Kc expression?', ['a pure solid', 'a gas', 'a dissolved ion', 'a product in solution']]],
  qs: ['kc.expr|12|Write the Kc expression for N₂ + 3H₂ ⇌ 2NH₃.|[NH₃]² ÷ ([N₂][H₂]³)|Products over reactants;Each raised to its number',
    'kc.expr|12|For CaCO₃(s) ⇌ CaO(s) + CO₂(g), write Kc.|[CO₂]|Solids are left out',
    'kc.expr|12|Does a large Kc mean mostly reactants or mostly products?|products|Products are on top',
    'kc.calc|12|At equilibrium [H₂] = 0.2, [I₂] = 0.2 and [HI] = 0.4 mol/dm³. Find Kc.|4|0.4² ÷ (0.2 × 0.2);0.16 ÷ 0.04',
    'kc.calc|12|0.6 mol of gas is in a 2 dm³ flask. Find its concentration in mol/dm³.|0.3 mol/dm³|c = n ÷ V;0.6 ÷ 2',
    'kc.calc|12|1.0 mol/dm³ of H₂ starts and 0.7 is left. How much HI has formed, in mol/dm³?|0.6 mol/dm³|0.3 of H₂ reacted;Two HI for each H₂'] });
