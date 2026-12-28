CL.lab({ id: 'fertiliser', area: 'earth', title: 'Fertilisers and the big processes',
  about: 'Run the Haber process and two others. Then read the numbers on a fertiliser bag.',
  safety: 'These are factory processes. Ammonium nitrate is taught here as a fertiliser only. Keep fertiliser away from children and streams.', haz: ['ammonia gas', 'sulfuric acid', 'nitric acid', 'ammonium nitrate'],
  leaves: 'exact yields (the direction of change only); factory details',
  in: [['do', 'What to do', ['Haber process', 'contact process', 'Ostwald process', 'read a bag']], ['T', 'Temperature choice', ['the usual', 'much hotter', 'much cooler']], ['n', 'N number in N:P:K', 3, 0, 20, 1], ['p', 'P number', 1, 0, 20, 1], ['k', 'K number', 5, 0, 20, 1], ['pc', 'Total nutrient, the number in brackets (%)', 22, 1, 60, 1], ['bag', 'Bag mass in kg', 50, 1, 1000, 1]],
  only: { T: ['Haber process', 'contact process', 'Ostwald process'], n: ['read a bag'], p: ['read a bag'], k: ['read a bag'], pc: ['read a bag'], bag: ['read a bag'] },
  run: v => { const { f } = CL.u;
    if (v.do === 'read a bag') { const s = v.n + v.p + v.k; CL.u.need(s > 0, 'At least one of N, P and K must be more than 0.'); const part = x => v.pc / 100 * x / s * v.bag;
      return { say: ['Label ' + v.n + ':' + v.p + ':' + v.k + ' (' + v.pc + '). In ' + f(v.bag) + ' kg:', 'Nitrogen ' + f(+part(v.n).toFixed(3)) + ' kg, phosphorus ' + f(+part(v.p).toFixed(3)) + ' kg, potassium ' + f(+part(v.k).toFixed(3)) + ' kg.', 'For comparison, pure ammonium nitrate, NH₄NO₃, is 28 ÷ 80 = 35% nitrogen.'] }; }
    const P = { 'Haber process': ['N2 + H2 -> NH3', '450 °C, about 200 atmospheres, iron catalyst', 'ammonia'], 'contact process': ['SO2 + O2 -> SO3', '450 °C, 1 to 2 atmospheres, vanadium(V) oxide catalyst', 'sulfur trioxide, then sulfuric acid'], 'Ostwald process': ['NH3 + O2 -> NO + H2O', 'about 900 °C, platinum catalyst', 'nitrogen monoxide, then nitric acid'] }[v.do];
    const t = v.do === 'Ostwald process' ? { 'the usual': 'The catalyst works well and the reaction is fast.', 'much hotter': 'The catalyst is lost faster and less NO forms.', 'much cooler': 'The reaction is too slow.' }[v.T] : { 'the usual': '450 °C is a compromise: fair yield at a fair speed.', 'much hotter': 'Faster, but the yield falls, because the forward reaction gives out heat.', 'much cooler': 'A better yield, but far too slow.' }[v.T];
    return { say: [CL.chem.balance(P[0]).text, 'Conditions: ' + P[1] + '. It makes ' + P[2] + '.', t] };
  },
  steps: ['Plants need nitrogen (N), phosphorus (P) and potassium (K) from the soil. Fertilisers put them back.', 'The Haber process makes ammonia from nitrogen (from air) and hydrogen (from natural gas or water).', 'The contact process makes sulfuric acid. The Ostwald process makes nitric acid from ammonia.', 'Ammonia and acids give ammonium fertilisers. Phosphates come from mined rock and potassium from salts.', 'A label like 3:1:5 (22) gives the ratio of N, P and K, and 22% nutrient in total.', 'Too much fertiliser washes into rivers, algae bloom, and the water loses oxygen: eutrophication.'],
  cp: [['The three main nutrients in fertiliser are', ['N, P and K', 'N, O and C', 'Na, P and Ca', 'Ca, K and Cl']], ['The catalyst in the Haber process is', ['iron', 'platinum', 'copper', 'yeast']]],
  qs: ['fertiliser.npk|12 E I|What percentage of NH₄NO₃ is nitrogen? M = 80, N = 14. It has two N.|35%|28 ÷ 80 × 100',
    'fertiliser.npk|12 E I|A 50 kg bag is labelled 3:1:5 (22). What mass of nitrogen is in it, to 2 decimals?|3.67 kg|22% of 50 = 11 kg;3 of 9 parts',
    'fertiliser.npk|12 E I|Name the process where extra nutrients cause algae to grow and water to lose oxygen.|eutrophication|Fish then die',
    'fertiliser.plant|12 E|Name the two gases used in the Haber process.|nitrogen and hydrogen|N₂ + 3H₂ ⇌ 2NH₃',
    'fertiliser.plant|12 E|Which acid is made by the contact process?|sulfuric acid|SO₂ is oxidised first',
    'fertiliser.plant|12 E|Which acid is made by the Ostwald process?|nitric acid|It starts from ammonia'] });
