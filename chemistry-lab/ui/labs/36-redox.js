CL.lab({ id: 'redox', area: 'react', title: 'Oxidation and reduction',
  about: 'Pick a reaction between a metal and ions of another. See what loses electrons and what gains them.',
  safety: 'Potassium manganate(VII) stains and is harmful.', haz: ['potassium permanganate', 'copper sulfate'],
  leaves: 'reactions that need acid or heat to go',
  in: [['r', 'Reaction', ['zinc in copper sulfate', 'copper in silver nitrate', 'magnesium burning', 'iron(II) with manganate(VII)']]],
  run: v => { const R = { 'zinc in copper sulfate': ['Zn + Cu^2+ -> Zn^2+ + Cu', 'Zn → Zn²⁺ + 2e⁻', 'Cu²⁺ + 2e⁻ → Cu', 'zinc', 'copper ions', [['Zn', 0, 2], ['Cu', 2, 0]]], 'copper in silver nitrate': ['Cu + Ag^+ -> Cu^2+ + Ag', 'Cu → Cu²⁺ + 2e⁻', 'Ag⁺ + e⁻ → Ag', 'copper', 'silver ions', [['Cu', 0, 2], ['Ag', 1, 0]]], 'magnesium burning': ['Mg + O2 -> MgO', 'Mg → Mg²⁺ + 2e⁻', 'O₂ + 4e⁻ → 2O²⁻', 'magnesium', 'oxygen', [['Mg', 0, 2], ['O', 0, -2]]], 'iron(II) with manganate(VII)': ['MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O', 'Fe²⁺ → Fe³⁺ + e⁻', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'iron(II) ions', 'manganate(VII) ions', [['Fe', 2, 3], ['Mn', 7, 2]]] }[v.r];
    const [eq, ox, red, a, b, nums] = R, s = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
    return { say: [CL.chem.balance(eq).text, 'Oxidation (loses electrons): ' + ox, 'Reduction (gains electrons): ' + red, a[0].toUpperCase() + a.slice(1) + ' is oxidised and is the reducing agent. ' + b[0].toUpperCase() + b.slice(1) + ' is reduced and is the oxidising agent.', 'In MnO₄⁻ the oxygen numbers add to −8 and the charge is −1, so Mn is −1 − 4 × (−2) = +7.'],
      table: { head: ['Element', 'Oxidation number before', 'after'], rows: nums.map(([e, x, y]) => [e, s(x), s(y)]) } };
  },
  steps: ['Oxidation is loss of electrons. Reduction is gain of electrons. Both happen together.', 'Oxidation can also mean gaining oxygen, and reduction losing it.', 'The oxidising agent takes electrons and is itself reduced. The reducing agent gives electrons and is itself oxidised.', 'Oxidation numbers: an element alone is 0. A simple ion equals its charge. Oxygen is usually −2 and hydrogen +1. The numbers add to the charge of the whole.', 'An oxidation number that rises shows oxidation.', 'Half-reactions show the electrons. Ions that do not change are spectator ions.'],
  cp: [['Oxidation is', ['loss of electrons', 'gain of electrons', 'gain of protons', 'loss of neutrons']], ['The oxidising agent is', ['reduced', 'oxidised', 'unchanged', 'a catalyst']]],
  qs: ['redox.define|11 E I|Fe²⁺ changes to Fe³⁺. Is this oxidation or reduction?|oxidation|An electron is lost',
    'redox.define|11 E I|In Zn + Cu²⁺ → Zn²⁺ + Cu, which is the reducing agent?|zinc|It gives the electrons',
    'redox.define|11 E I|Give the oxidation number of manganese in MnO₄⁻.|+7|Four O at −2 make −8;−8 + 7 = −1',
    'redox.define|11 E I|Give the oxidation number of sulfur in H₂SO₄.|+6|2(+1) + S + 4(−2) = 0',
    'redox.define|11 E I|What is an ion that takes no part in the change called?|spectator ion|It is the same on both sides',
    'redox.define|11 E I|CuO is heated with hydrogen and becomes copper. Is the copper oxide oxidised or reduced?|reduced|It loses oxygen'] });
