CL.lab({ id: 'ph', area: 'acid', title: 'The pH scale',
  about: 'Dilute an acid or an alkali ten times, again and again. Or dissolve a salt and predict its pH.',
  safety: 'Never taste. Wear eye protection with acids and alkalis.', haz: ['hydrochloric acid', 'sodium hydroxide'],
  leaves: 'temperature other than 25 °C',
  in: [['kind', 'Solution', ['strong acid', 'strong alkali', 'weak acid (ethanoic)', 'salt: sodium chloride', 'salt: sodium ethanoate', 'salt: ammonium chloride']], ['c', 'Starting concentration in mol/dm³', 0.01, 0.0000001, 2, 0.001], ['n', 'Times diluted ten-fold', 0, 0, 8, 1]],
  only: { n: ['strong acid', 'strong alkali', 'weak acid (ethanoic)'] },
  run: v => { const { f } = CL.u, c = CL.chem, C = v.c / 10 ** Math.round(v.n), Ka = 1.8e-5, K = { 'strong acid': { sa: C }, 'strong alkali': { sb: C }, 'weak acid (ethanoic)': { ca: C, Ka }, 'salt: sodium chloride': {}, 'salt: sodium ethanoate': { sb: v.c, ca: v.c, Ka }, 'salt: ammonium chloride': { sa: v.c, cb: v.c, Kb: Ka } }[v.kind], p = c.pH(K);
    const why = { 'salt: sodium chloride': 'From a strong acid and a strong base: neither ion reacts with water, so it is neutral.', 'salt: sodium ethanoate': 'From a weak acid and a strong base: hydrolysis makes it basic.', 'salt: ammonium chloride': 'From a strong acid and a weak base: hydrolysis makes it acidic.' }[v.kind];
    return { say: ['pH = ' + f(p, 2) + '. It is ' + (p < 6.9 ? 'acidic' : p > 7.1 ? 'alkaline' : 'neutral, or very close to it') + '.', why || 'Concentration now: ' + (C >= 1e-4 ? f(C, 5) : C.toExponential(1)) + ' mol/dm³. [H₃O⁺] = 10 to the power −' + f(p, 2) + '.', 'Kw = [H₃O⁺][OH⁻] = 1 × 10⁻¹⁴ at 25 °C.'] };
  },
  steps: ['The pH scale runs from about 0 to 14. Below 7 is acidic, 7 neutral, above 7 alkaline.', 'pH = −log[H₃O⁺]. One step on the scale means a ten times change.', 'Universal indicator or a pH meter measures it.', 'Water ionises a little: Kw = [H₃O⁺][OH⁻] = 1 × 10⁻¹⁴ at 25 °C.', 'A salt can change the pH of water. This is hydrolysis. The weak partner decides: weak acid salts are basic, weak base salts are acidic.'],
  cp: [['A pH of 3 is', ['acidic', 'neutral', 'alkaline', 'not possible']], ['Diluting a strong acid ten times changes its pH by about', ['+1', '−1', '+10', '0']]],
  qs: ['ph.scale|9 12 E I|Which pH is neutral at 25 °C?|7|Equal H₃O⁺ and OH⁻',
    'ph.scale|12|Find the pH of 0.01 mol/dm³ hydrochloric acid.|2|−log(0.01)',
    'ph.scale|12|Find the pH of 0.001 mol/dm³ sodium hydroxide at 25 °C.|11|pOH = 3;14 − 3',
    'ph.scale|9 12 E I|Which is more acidic: pH 2 or pH 5?|pH 2|Lower pH means more H⁺',
    'ph.scale|9 12 E I|Name an indicator that shows a different colour across the pH range.|universal indicator|Its colour gives a rough pH',
    'ph.water|12|What is the value of Kw at 25 °C?|1 × 10⁻¹⁴|[H₃O⁺][OH⁻]',
    'ph.water|12|Is a solution of sodium ethanoate acidic, neutral or basic?|basic|Ethanoic acid is weak',
    'ph.water|12|Is a solution of ammonium chloride acidic, neutral or basic?|acidic|Ammonia is a weak base'] });
