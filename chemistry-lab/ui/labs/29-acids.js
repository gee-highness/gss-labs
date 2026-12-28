CL.lab({ id: 'acids', area: 'acid', title: WORDS['chemistry.801'],
  about: WORDS['chemistry.802'],
  safety: WORDS['chemistry.803'],
  haz: [WORDS['chemistry.804'], WORDS['chemistry.805'], 'sodium hydroxide'],
  leaves: WORDS['chemistry.806'],
  in: [['do', WORDS['chemistry.207'], ['test a liquid', WORDS['chemistry.807']]], ['liq', 'Liquid', ['lemon juice', 'vinegar', 'pure water', 'salt water', 'baking soda water', 'soap water', 'oven cleaner']], ['ind', 'Indicator', ['red litmus', 'blue litmus', 'universal indicator', 'methyl orange', 'phenolphthalein']], ['acid', 'Acid', ['hydrochloric', 'sulfuric', 'nitric']], ['with', WORDS['chemistry.808'], ['magnesium', 'zinc', 'copper', 'copper oxide', 'sodium hydroxide', 'calcium carbonate']]],
  only: { liq: ['test a liquid'], ind: ['test a liquid'], acid: [WORDS['chemistry.807']], with: [WORDS['chemistry.807']] },
  run: v => { const c = CL.chem;
    if (v.do === 'test a liquid') { const ph = { 'lemon juice': 2, vinegar: 3, 'pure water': 7, 'salt water': 7, 'baking soda water': 8, 'soap water': 10, 'oven cleaner': 13 }[v.liq], a = ph < 7, b = ph > 7;
      const col = { 'red litmus': b ? WORDS['chemistry.809'] : WORDS['chemistry.810'], 'blue litmus': a ? WORDS['chemistry.811'] : WORDS['chemistry.812'], 'universal indicator': ph <= 2 ? WORDS['chemistry.811'] : ph <= 4 ? WORDS['chemistry.813'] : ph < 7 ? WORDS['chemistry.814'] : ph === 7 ? WORDS['chemistry.815'] : ph <= 9 ? WORDS['chemistry.816'] : ph <= 11 ? WORDS['chemistry.809'] : WORDS['chemistry.817'], 'methyl orange': ph < 4 ? WORDS['chemistry.811'] : WORDS['chemistry.814'], phenolphthalein: ph > 8.5 ? WORDS['chemistry.818'] : WORDS['chemistry.819'] }[v.ind];
      return { say: [v.ind + ' in ' + v.liq + ' ' + col + '.', v.liq + ' is ' + (a ? 'acidic' : b ? WORDS['chemistry.820'] : 'neutral') + WORDS['chemistry.821'] + ph + '.'] }; }
    const an = { hydrochloric: ['HCl', 'Cl', 1, 'chloride'], sulfuric: ['H2SO4', 'SO4', 2, 'sulfate'], nitric: ['HNO3', 'NO3', 1, 'nitrate'] }[v.acid];
    const R = { magnesium: ['Mg', 'Mg', 2, 'H2', 'magnesium'], zinc: ['Zn', 'Zn', 2, 'H2', 'zinc'], copper: null, 'copper oxide': ['CuO', 'Cu', 2, 'H2O', 'copper(II)'], 'sodium hydroxide': ['NaOH', 'Na', 1, 'H2O', 'sodium'], 'calcium carbonate': ['CaCO3', 'Ca', 2, 'CO2', 'calcium'] }[v.with];
    if (!R || (v.acid === 'nitric' && (v.with === 'magnesium' || v.with === 'zinc'))) return { say: [!R ? WORDS['chemistry.822'] : WORDS['chemistry.823']] };
    const [rf, m, q, gas, mname] = R, g = CL.u.gcd(q, an[2]), nm = an[2] / g, na = q / g, poly = an[1].length > 2 || an[1] === 'SO4' || an[1] === 'NO3', salt = m + (nm > 1 ? nm : '') + (na > 1 && poly ? '(' + an[1] + ')' + na : an[1] + (na > 1 ? na : ''));
    const prods = gas === 'H2' ? [salt, 'H2'] : gas === 'CO2' ? [salt, 'H2O', 'CO2'] : [salt, 'H2O'];
    return { say: [c.balance(rf + ' + ' + an[0] + ' -> ' + prods.join(' + ')).text, WORDS['chemistry.824'] + mname + ' ' + an[3] + '.', gas === 'H2' ? WORDS['chemistry.825'] : gas === 'CO2' ? WORDS['chemistry.826'] : WORDS['chemistry.827']] };
  },
  steps: [WORDS['chemistry.828'], WORDS['chemistry.829'], WORDS['chemistry.830'], WORDS['chemistry.831'], WORDS['chemistry.832'], WORDS['chemistry.833'], WORDS['chemistry.834']],
  cp: [[WORDS['chemistry.835'], ['red', 'green', 'colourless', WORDS['chemistry.836']]], [WORDS['chemistry.837'], [WORDS['chemistry.838'], 'hydrogen', 'oxygen', 'chlorine']]],
  qs: [WORDS['chemistry.839'],
    WORDS['chemistry.840'],
    WORDS['chemistry.841'],
    WORDS['chemistry.842'],
    WORDS['chemistry.843'],
    WORDS['chemistry.844'],
    WORDS['chemistry.845'],
    WORDS['chemistry.846'],
    WORDS['chemistry.847']] });
