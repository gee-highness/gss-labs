CL.lab({ id: 'limiting', area: 'amount', title: 'Limiting reagents, yield and empirical formula',
  about: 'Mix two amounts and see which runs out first. Then work out yield and a formula from masses.',
  safety: 'A calculation only.',
  leaves: 'reactions that do not finish',
  in: [['do', 'What to do', ['which runs out', 'percentage yield', 'empirical formula']], ['a', 'Moles of H₂', 10, 0, 1000, 0.5], ['b', 'Moles of O₂', 3, 0, 1000, 0.5], ['got', 'Mass of product you got in g', 40, 0, 100000, 1], ['max', 'Largest possible mass in g', 50, 0.1, 100000, 1], ['c', 'Carbon in g', 2.4, 0, 1000, 0.1], ['h', 'Hydrogen in g', 0.4, 0, 1000, 0.1], ['o', 'Oxygen in g', 3.2, 0, 1000, 0.1], ['M', 'Molar mass in g/mol', 60, 1, 1000, 1]],
  only: { a: ['which runs out'], b: ['which runs out'], got: ['percentage yield'], max: ['percentage yield'], c: ['empirical formula'], h: ['empirical formula'], o: ['empirical formula'], M: ['empirical formula'] },
  run: v => { const { f, need } = CL.u, d = x => f(+x.toFixed(3));
    if (v.do === 'percentage yield') { need(v.got <= v.max, 'You cannot get more than the largest possible mass. Check for water or impurity.'); return { say: ['Percentage yield = actual ÷ largest possible × 100 = ' + d(v.got) + ' ÷ ' + d(v.max) + ' × 100 = ' + d(v.got / v.max * 100) + '%.'] }; }
    if (v.do === 'empirical formula') { const n = [v.c / 12, v.h / 1, v.o / 16], small = Math.min(...n.filter(x => x > 0)); need(isFinite(small), 'Put in at least one mass.'); let k = 1; while (k < 6 && n.some(x => Math.abs(x / small * k - Math.round(x / small * k)) > 0.08)) k++; const r = n.map(x => Math.round(x / small * k)), form = ['C', 'H', 'O'].map((s, i) => r[i] ? s + (r[i] > 1 ? r[i] : '') : '').join(''), m = CL.chem.mass(form), t = Math.round(v.M / m);
      return { say: ['Moles: C ' + d(n[0]) + ', H ' + d(n[1]) + ', O ' + d(n[2]) + '.', 'Simplest ratio: empirical formula ' + CL.chem.sub(form) + ' (mass ' + f(m) + ').', t >= 1 && Math.abs(v.M / m - t) < 0.05 ? 'Molecular formula for M = ' + f(v.M) + ': ' + CL.chem.sub(['C', 'H', 'O'].map((s, i) => r[i] ? s + (r[i] * t > 1 ? r[i] * t : '') : '').join('')) + '.' : 'That molar mass is not a whole number of this unit.'] }; }
    const x = Math.min(v.a / 2, v.b / 1), left = v.a / 2 < v.b ? ['H₂ runs out first. O₂ left over: ' + d(v.b - x) + ' mol.'] : v.a / 2 > v.b ? ['O₂ runs out first. H₂ left over: ' + d(v.a - 2 * x) + ' mol.'] : ['Both run out together.'];
    return { say: ['2H₂ + O₂ → 2H₂O. Divide each amount by its number: H₂ ' + d(v.a) + ' ÷ 2 = ' + d(v.a / 2) + ', O₂ ' + d(v.b) + ' ÷ 1 = ' + d(v.b) + '.', ...left, 'Water formed: ' + d(2 * x) + ' mol.'] };
  },
  steps: ['The limiting reagent runs out first. It decides how much product forms.', 'Divide the moles of each reactant by its number in the equation. The smallest result is limiting.', 'Percentage yield = mass got ÷ mass possible × 100.', 'Percentage purity = mass of pure substance ÷ mass of sample × 100.', 'The empirical formula is the simplest whole-number ratio of atoms. Divide each mass by its atomic mass, then by the smallest answer.', 'The molecular formula is a whole number of empirical units.'],
  cp: [['The limiting reagent', ['runs out first', 'is always the smallest mass', 'is left over', 'is the product']], ['The empirical formula of C₂H₆ is', ['CH₃', 'C₂H₆', 'CH₂', 'CH']]],
  qs: ['limiting.limit|11 E|For 2H₂ + O₂, 10 mol H₂ and 3 mol O₂ are mixed. Which is limiting?|O₂|10 ÷ 2 = 5;3 ÷ 1 = 3, the smaller',
    'limiting.limit|11 E|40 g of product is made when 50 g was possible. Find the percentage yield.|80%|40 ÷ 50 × 100',
    'limiting.limit|11 E|A 10 g rock holds 8 g of calcium carbonate. Find its percentage purity.|80%|8 ÷ 10 × 100',
    'limiting.empirical|11|Give the empirical formula of C₆H₁₂O₆.|CH₂O|Divide all numbers by 6',
    'limiting.empirical|11|A compound has 2.4 g carbon and 0.4 g hydrogen only. Find its empirical formula.|CH₂|2.4 ÷ 12 = 0.2;0.4 ÷ 1 = 0.4;Ratio 1 : 2',
    'limiting.empirical|11|CH₂O has a molar mass of 60 g/mol as molecules. Give the molecular formula.|C₂H₄O₂|60 ÷ 30 = 2'] });
