CL.lab({ id: 'polymers', area: 'carbon', title: 'Plastics',
  about: 'Join small units into a long chain, by addition or by condensation. Then see what happens to the plastic.',
  safety: 'Never burn plastic: the fumes are harmful.',
  leaves: 'chains of mixed lengths; branching; dyes and additives',
  in: [['m', 'Monomer', ['ethene (poly(ethene))', 'chloroethene (PVC)', 'propene (poly(propene))', 'diol + diacid (polyester)', 'diamine + diacid (nylon)', 'amino acids (protein)']], ['n', 'Number of units joined', 1000, 2, 1000000, 100], ['M', 'Chain mass in g/mol (poly(ethene))', 28000, 28, 100000000, 1000]],
  only: { M: ['ethene (poly(ethene))'] },
  run: v => { const { f } = CL.u, add = { 'ethene (poly(ethene))': ['–CH₂–CH₂–', 28, 'bags and bottles'], 'chloroethene (PVC)': ['–CH₂–CHCl–', 62.5, 'pipes and window frames'], 'propene (poly(propene))': ['–CH₂–CH(CH₃)–', 42, 'ropes and crates'] }[v.m], waste = 'Most plastics do not rot. Reuse or recycle them; burying fills land and burning can give toxic gases.';
    if (add) { const say = ['Addition polymerisation: the double bond opens and units join. Repeat unit ' + add[0] + '. Used for ' + add[2] + '.', f(v.n) + ' units give a chain of mass ' + f(v.n * add[1]) + ' g/mol.']; if (v.m.startsWith('ethene')) say.push('A chain of mass ' + f(v.M) + ' g/mol holds ' + f(+(v.M / 28).toFixed(1)) + ' units (28 each).'); return { say: [...say, waste] }; }
    const C = { 'diol + diacid (polyester)': ['ester link –COO–', 'clothes and drink bottles'], 'diamine + diacid (nylon)': ['amide link –CONH–', 'ropes and stockings'], 'amino acids (protein)': ['amide (peptide) link –CONH–', 'muscle, hair and enzymes'] }[v.m];
    return { say: ['Condensation polymerisation: each time two units join, a small molecule such as water is given off.', 'It has the ' + C[0] + '. Found in or used for ' + C[1] + '.', f(v.n) + ' units joined in one chain give off ' + f(v.n - 1) + ' water molecules.', waste] };
  },
  steps: ['A polymer is a very long molecule made of many small units called monomers.', 'Addition polymers form from monomers with a double bond. Nothing else is made.', 'The repeat unit has no double bond.', 'Condensation polymers form from monomers with two reacting ends. Water or another small molecule is given off.', 'Polyesters and nylon are condensation polymers. Proteins and starch are natural ones.', 'Plastics stay long in the environment. They can be reused, recycled, or burned with care.'],
  cp: [['The monomer of poly(ethene) is', ['ethene', 'ethane', 'ethanol', 'propene']], ['Condensation polymerisation also gives', ['a small molecule', 'no other product', 'a metal', 'oxygen gas']]],
  qs: ['polymers.join|12 E I|What name is given to the small molecules that join to make a polymer?|monomers|Poly means many',
    'polymers.join|12 E I|A poly(ethene) chain has mass 28 000 g/mol. How many ethene units is it made of?|1000|28 000 ÷ 28',
    'polymers.join|12 E I|What type of polymer is nylon?|condensation|Water is given off',
    'polymers.join|12 E I|Which bond in ethene opens during polymerisation?|double bond|Each carbon then joins a neighbour',
    'polymers.waste|12 E I|Give one problem with burying plastic waste.|it does not rot|It stays for a very long time',
    'polymers.waste|12 E I|Give one good way to deal with a used plastic bottle.|recycle it|Less new oil is needed',
    'polymers.waste|12 E I|Why is burning PVC harmful?|it gives toxic gases|Hydrogen chloride is one'] });
