CL.lab({ id: 'balance', area: 'amount', title: 'Balancing equations',
  about: 'Type an equation, or pick one. The app counts every atom and charge, and finds the numbers in front.',
  leaves: 'whether the reaction really happens; state symbols',
  in: [['pick', 'Example', ['type my own', 'H2 + O2 -> H2O', 'N2 + H2 -> NH3', 'CH4 + O2 -> CO2 + H2O', 'Fe + O2 -> Fe2O3', 'Al + HCl -> AlCl3 + H2', 'Zn + Ag^+ -> Zn^2+ + Ag']], ['eq', 'Your equation (spaces around each +)', 'Mg + O2 -> MgO']],
  run: v => { const c = CL.chem, r = c.balance(v.pick === 'type my own' ? v.eq : v.pick), L = r.count(0), R = r.count(1);
    const m = s => { try { return s.reduce((a, x, i) => a + x.k * c.mass(x.f), 0); } catch (e) { return null; } };
    const l = m(r.left.map((f, i) => ({ f, k: r.coeffs[i] }))), rr = m(r.right.map((f, i) => ({ f, k: r.coeffs[r.left.length + i] })));
    return { say: [r.text, 'Coefficients: ' + r.coeffs.join(', ') + '.', ...(l != null ? ['Mass of reactants = ' + CL.u.f(l, 1) + ' g. Mass of products = ' + CL.u.f(rr, 1) + ' g. Mass is kept.'] : [])],
      table: { head: ['Element', 'Atoms before', 'Atoms after'], rows: r.keys.map(k => [k, L[k], R[k]]) } };
  },
  steps: ['In a chemical reaction atoms are only rearranged. None are made or lost.', 'So each element must have the same number of atoms on both sides. Mass is kept too.', 'Write the correct formulas first. Then change only the big numbers in front.', 'Never change the small numbers inside a formula: that makes a different substance.', 'In ionic equations the total charge must also match.', 'State symbols are (s), (l), (g) and (aq) for dissolved in water. A word equation names the substances: hydrogen + oxygen gives water.'],
  cp: [['Which is balanced?', ['2H₂ + O₂ → 2H₂O', 'H₂ + O₂ → H₂O', 'H₂ + O → H₂O₂', '2H₂ + 2O₂ → 2H₂O']], ['To balance an equation you may change', ['the numbers in front', 'the small numbers', 'the element symbols', 'the products']]],
  qs: ['balance.equation|9 10 E I|Balance: N₂ + H₂ → NH₃. Give the three numbers.|1, 3, 2|Two N need 2NH₃;Six H need 3H₂',
    'balance.equation|9 10 E I|Balance: Mg + O₂ → MgO. Give the three numbers.|2, 1, 2|O₂ gives two oxygen atoms;So 2MgO and 2Mg',
    'balance.equation|9 10 E I|Balance: CH₄ + O₂ → CO₂ + H₂O. Give the four numbers.|1, 2, 1, 2|One C and four H;Then count oxygen: 4',
    'balance.equation|9 10 E I|Balance: Zn + HCl → ZnCl₂ + H₂. Give the four numbers.|1, 2, 1, 1|ZnCl₂ needs two HCl',
    'balance.mass|10|24 g of magnesium joins with 16 g of oxygen. What mass of magnesium oxide forms?|40 g|Mass is kept;24 + 16',
    'balance.mass|10|State the law of conservation of mass.|mass is not made or destroyed in a reaction|Atoms are only rearranged',
    'balance.mass|10|Water from any source is always 1 g of hydrogen to 8 g of oxygen. Name this law.|law of constant composition|A compound has a fixed ratio'] });
