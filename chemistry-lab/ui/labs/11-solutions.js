CL.lab({ id: 'solutions', area: 'matter', title: 'Dissolving and concentration',
  about: 'Dissolve salt or sugar. Warm it, stir it, crush it. Then work out how strong the solution is.',
  safety: 'Do not taste anything in a science lesson.',
  leaves: 'exact solubility at other temperatures (a teaching curve)',
  in: [['m', 'Mass of salt (sodium chloride) in g', 5.85, 0, 1000, 0.5], ['V', 'Volume of water in dm³', 0.5, 0.01, 100, 0.1], ['T', 'Temperature in °C', 20, 0, 100, 5], ['how', 'Help it along', ['nothing', 'stir', 'crush and stir']]],
  run: v => { const { f } = CL.u, limit = 357 + 0.35 * v.T, max = limit * v.V, dis = Math.min(v.m, max), n = dis / 58.5;
    return { say: [f(+dis.toFixed(2)) + ' g dissolves' + (v.m > max ? ', and ' + f(+(v.m - max).toFixed(2)) + ' g stays at the bottom: the solution is saturated.' : '. More could still dissolve.'), 'Concentration = n ÷ V = (' + f(+dis.toFixed(2)) + ' ÷ 58.5) ÷ ' + f(v.V) + ' = ' + f(+(n / v.V).toPrecision(3)) + ' mol/dm³.', v.how === 'nothing' ? 'It dissolves slowly.' : 'Stirring and crushing make it dissolve faster. They do not change how much can dissolve.', 'The solution conducts: it holds Na⁺ and Cl⁻ ions.'] };
  },
  steps: ['A solute dissolves in a solvent to make a solution. Water is the most common solvent.', 'Insoluble things do not dissolve. Sand is insoluble in water.', 'Dissolving is not melting. The solid spreads out as tiny particles.', 'Warming, stirring and crushing speed it up. A saturated solution can take no more at that temperature.', 'Concentration c = n ÷ V, in mol/dm³, with V in dm³.', 'Ionic solids split into ions in water, so the solution conducts. Water molecules surround each ion.'],
  cp: [['In salt water, salt is the', ['solute', 'solvent', 'solution', 'filter']], ['A saturated solution', ['can dissolve no more', 'has no solute', 'is always hot', 'is pure water']]],
  qs: ['solutions.dissolve|6 10|Name the liquid that does the dissolving.|solvent|The solid is the solute',
    'solutions.dissolve|6 10|Is sand soluble or insoluble in water?|insoluble|It does not dissolve',
    'solutions.dissolve|6 10|Give one way to make sugar dissolve faster.|stir it|Warming and crushing also work',
    'solutions.conc|10|5.85 g of NaCl (M = 58.5) makes 0.5 dm³ of solution. Find the concentration.|0.2 mol/dm³|n = 0.1 mol;0.1 ÷ 0.5',
    'solutions.conc|10|Change 250 cm³ to dm³.|0.25 dm³|Divide by 1000',
    'solutions.conc|10|How many moles are in 2 dm³ of 0.5 mol/dm³ solution?|1 mol|n = c × V'] });
