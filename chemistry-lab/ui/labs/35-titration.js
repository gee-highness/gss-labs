CL.lab({ id: 'titration', area: 'acid', title: 'Titration',
  about: 'Run alkali from a burette into an acid. Watch the pH curve and the indicator change.',
  safety: 'Wear eye protection. Fill a burette below eye level, with a funnel.', haz: ['hydrochloric acid', 'sodium hydroxide', 'ethanoic acid'],
  leaves: 'drops left on the glass; reading error',
  in: [['acid', 'Acid in the flask', ['hydrochloric acid', 'ethanoic acid', 'sulfuric acid']], ['ca', 'Acid concentration in mol/dm³', 0.1, 0.01, 2, 0.01], ['va', 'Acid volume in cm³', 25, 5, 100, 1], ['cb', 'Sodium hydroxide in mol/dm³', 0.125, 0.01, 2, 0.005], ['vb', 'Volume run in from the burette in cm³', 10, 0, 200, 0.1], ['ind', 'Indicator', ['phenolphthalein', 'methyl orange']]],
  run: v => { const { f, range } = CL.u, c = CL.chem, n = v.acid === 'sulfuric acid' ? 2 : 1, flask = { kind: 'acid', c: v.ca, V: v.va, n, K: v.acid === 'ethanoic acid' ? 1.8e-5 : null }, end = n * v.ca * v.va / v.cb;
    const p = c.titration(flask, v.cb, v.vb), col = v.ind === 'phenolphthalein' ? (p > 8.5 ? 'pink' : 'colourless') : p < 3.1 ? 'red' : p < 4.4 ? 'orange' : 'yellow', xs = range(0, Math.max(end * 1.6, v.vb), 80);
    return { say: ['pH now = ' + f(p, 2) + '. The ' + v.ind + ' is ' + col + '.', 'The end point is at ' + f(end, 2) + ' cm³: moles of alkali = ' + (n === 2 ? '2 × ' : '') + 'moles of acid.', 'Checking backwards: acid concentration = ' + f(v.cb, 3) + ' × ' + f(end, 2) + ' ÷ ' + (n === 2 ? '(2 × ' + f(v.va) + ')' : f(v.va)) + ' = ' + f(v.ca, 3) + ' mol/dm³.', v.acid === 'ethanoic acid' && v.ind === 'methyl orange' ? 'Methyl orange changes too early for a weak acid. Use phenolphthalein.' : 'Read the bottom of the curved surface at eye level. Leave out the rough run when you average.'],
      line: { series: [{ name: 'pH', xs, ys: xs.map(x => c.titration(flask, v.cb, x)) }], o: { xlabel: 'Alkali added in cm³', label: 'pH curve for ' + v.acid, ymin: 0, ymax: 14 } } };
  },
  steps: ['A titration finds an unknown concentration. A measured volume goes in the flask with a pipette. The other solution runs in from a burette.', 'The indicator changes colour at the end point.', 'Moles = concentration × volume in dm³. Use the ratio in the balanced equation.', 'Do a rough run, then accurate runs that agree within 0.1 cm³. Average the accurate ones.', 'For a strong acid and strong base the curve jumps through pH 7. A weak acid with a strong base ends above 7, so use phenolphthalein. A strong acid with a weak base ends below 7, so use methyl orange.'],
  cp: [['A burette is used to', ['add a measured volume bit by bit', 'weigh a solid', 'heat a solution', 'filter a mixture']], ['For a weak acid and a strong base, use', ['phenolphthalein', 'methyl orange', 'no indicator', 'limewater']]],
  qs: ['titration.method|12 I|Which apparatus delivers exactly 25 cm³ into the flask?|pipette|It is made for one fixed volume',
    'titration.method|12 I|What is the point where the indicator changes colour called?|end point|The amounts have just reacted',
    'titration.method|12 I|Why is a white tile put under the flask?|to see the colour change clearly|It gives a plain background',
    'titration.method|12 I|Which indicator suits a strong acid with a weak base?|methyl orange|The end point is below pH 7',
    'titration.calc|11|20 cm³ of 0.125 mol/dm³ NaOH neutralises 25 cm³ of HCl. Find the acid concentration.|0.1 mol/dm³|n = 0.125 × 0.020 = 0.0025 mol;1 : 1, so 0.0025 ÷ 0.025',
    'titration.calc|11|25 cm³ of 0.1 mol/dm³ NaOH needs 20 cm³ of HCl. Find the acid concentration.|0.125 mol/dm³|0.1 × 25 ÷ 20',
    'titration.calc|11|What volume of 0.1 mol/dm³ NaOH neutralises 10 cm³ of 0.1 mol/dm³ H₂SO₄?|20 cm³|H₂SO₄ gives two H⁺;So twice the volume'] });
