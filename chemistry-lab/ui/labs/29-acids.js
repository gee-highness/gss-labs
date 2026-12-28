CL.lab({ id: 'acids', area: 'acid', title: 'Acids and bases',
  about: 'Test a liquid with an indicator. Then add an acid to a metal, an oxide, a base or a carbonate.',
  safety: 'Never taste a chemical. Wear eye protection for all acids and alkalis, even at home with cleaners.',
  haz: ['hydrochloric acid', 'sulfuric acid', 'sodium hydroxide'],
  leaves: 'exact colour shades; how fast each reaction goes',
  in: [['do', 'What to do', ['test a liquid', 'react an acid']], ['liq', 'Liquid', ['lemon juice', 'vinegar', 'pure water', 'salt water', 'baking soda water', 'soap water', 'oven cleaner']], ['ind', 'Indicator', ['red litmus', 'blue litmus', 'universal indicator', 'methyl orange', 'phenolphthalein']], ['acid', 'Acid', ['hydrochloric', 'sulfuric', 'nitric']], ['with', 'Add to it', ['magnesium', 'zinc', 'copper', 'copper oxide', 'sodium hydroxide', 'calcium carbonate']]],
  only: { liq: ['test a liquid'], ind: ['test a liquid'], acid: ['react an acid'], with: ['react an acid'] },
  run: v => { const c = CL.chem;
    if (v.do === 'test a liquid') { const ph = { 'lemon juice': 2, vinegar: 3, 'pure water': 7, 'salt water': 7, 'baking soda water': 8, 'soap water': 10, 'oven cleaner': 13 }[v.liq], a = ph < 7, b = ph > 7;
      const col = { 'red litmus': b ? 'turns blue' : 'stays red', 'blue litmus': a ? 'turns red' : 'stays blue', 'universal indicator': ph <= 2 ? 'turns red' : ph <= 4 ? 'turns orange' : ph < 7 ? 'turns yellow' : ph === 7 ? 'turns green' : ph <= 9 ? 'turns blue-green' : ph <= 11 ? 'turns blue' : 'turns purple', 'methyl orange': ph < 4 ? 'turns red' : 'turns yellow', phenolphthalein: ph > 8.5 ? 'turns pink' : 'stays colourless' }[v.ind];
      return { say: [v.ind + ' in ' + v.liq + ' ' + col + '.', v.liq + ' is ' + (a ? 'acidic' : b ? 'basic (alkaline)' : 'neutral') + ', with a pH of about ' + ph + '.'] }; }
    const an = { hydrochloric: ['HCl', 'Cl', 1, 'chloride'], sulfuric: ['H2SO4', 'SO4', 2, 'sulfate'], nitric: ['HNO3', 'NO3', 1, 'nitrate'] }[v.acid];
    const R = { magnesium: ['Mg', 'Mg', 2, 'H2', 'magnesium'], zinc: ['Zn', 'Zn', 2, 'H2', 'zinc'], copper: null, 'copper oxide': ['CuO', 'Cu', 2, 'H2O', 'copper(II)'], 'sodium hydroxide': ['NaOH', 'Na', 1, 'H2O', 'sodium'], 'calcium carbonate': ['CaCO3', 'Ca', 2, 'CO2', 'calcium'] }[v.with];
    if (!R || (v.acid === 'nitric' && (v.with === 'magnesium' || v.with === 'zinc'))) return { say: [!R ? 'No reaction: copper is below hydrogen in the reactivity series, so dilute acid does not attack it.' : 'Nitric acid with a metal gives other gases, not the simple pattern. School courses leave it out.'] };
    const [rf, m, q, gas, mname] = R, g = CL.u.gcd(q, an[2]), nm = an[2] / g, na = q / g, poly = an[1].length > 2 || an[1] === 'SO4' || an[1] === 'NO3', salt = m + (nm > 1 ? nm : '') + (na > 1 && poly ? '(' + an[1] + ')' + na : an[1] + (na > 1 ? na : ''));
    const prods = gas === 'H2' ? [salt, 'H2'] : gas === 'CO2' ? [salt, 'H2O', 'CO2'] : [salt, 'H2O'];
    return { say: [c.balance(rf + ' + ' + an[0] + ' -> ' + prods.join(' + ')).text, 'The salt is ' + mname + ' ' + an[3] + '.', gas === 'H2' ? 'Bubbles of hydrogen. It pops with a lit splint. Only a teacher does this test.' : gas === 'CO2' ? 'Bubbles of carbon dioxide. It turns limewater milky.' : 'This is neutralisation: a salt and water form.'] };
  },
  steps: ['An acid gives hydrogen ions, H⁺, in water. An alkali gives hydroxide ions, OH⁻. A base neutralises an acid; an alkali is a base that dissolves.', 'Indicators change colour. Litmus is red in acid and blue in alkali. Methyl orange is red in acid and yellow in alkali. Phenolphthalein is colourless in acid and pink in alkali.', 'Acid + metal → salt + hydrogen. Copper, silver and gold do not react with dilute acid.', 'Acid + base (oxide or hydroxide) → salt + water. Acid + carbonate → salt + water + carbon dioxide.', 'Hydrochloric acid gives chlorides, sulfuric acid sulfates, nitric acid nitrates.', 'Brønsted-Lowry: an acid gives a proton, a base takes one. Arrhenius: an acid makes H⁺ in water.', 'A strong acid ionises fully. A weak one only partly. Concentrated means much acid in little water.'],
  cp: [['Blue litmus in an acid turns', ['red', 'green', 'colourless', 'it stays blue']], ['Acid + carbonate gives a salt, water and', ['carbon dioxide', 'hydrogen', 'oxygen', 'chlorine']]],
  qs: ['acids.indicator|7 9 11 E I|What colour is red litmus in an alkali?|blue|Alkali turns red litmus blue',
    'acids.indicator|7 9 11 E I|A liquid has a pH of 7. Is it acidic, basic or neutral?|neutral|7 is the middle',
    'acids.indicator|7 9 11 E I|Name one acid found in the kitchen.|vinegar|Lemon juice is another',
    'acids.react|9 11 E I|Name the gas made when zinc reacts with hydrochloric acid.|hydrogen|Acid and metal give salt and hydrogen',
    'acids.react|9 11 E I|Name the salt made from magnesium oxide and sulfuric acid.|magnesium sulfate|Sulfuric acid gives sulfates',
    'acids.react|9 11 E I|What two products form when an acid meets an alkali?|salt and water|This is neutralisation',
    'acids.theory|11 E I|In the Brønsted-Lowry model, what does an acid give away?|a proton|A base takes it',
    'acids.theory|11 E I|What is meant by a strong acid?|it ionises completely in water|Strong is not the same as concentrated',
    'acids.theory|11 E I|Give the conjugate base of HCl.|Cl⁻|Take one H⁺ away'] });
