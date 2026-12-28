CL.lab({ id: 'groups', area: 'atom', title: 'Groups 1, 7, noble gases and transition metals',
  about: 'Drop a group 1 metal in water. Swap halogens. See what the other families do.',
  safety: 'Group 1 metals react violently and halogens are toxic. Watch these only as a teacher demonstration behind a screen.', haz: ['lithium', 'sodium', 'potassium', 'chlorine', 'bromine', 'iodine'],
  leaves: 'rubidium and below; speed in numbers',
  in: [['do', 'What to do', ['group 1 in water', 'halogen with a halide', 'noble gas', 'transition metal']], ['m', 'Group 1 metal', ['lithium', 'sodium', 'potassium']], ['x', 'Halogen added', ['chlorine', 'bromine', 'iodine']], ['y', 'Halide already in solution', ['chloride', 'bromide', 'iodide']]],
  only: { m: ['group 1 in water'], x: ['halogen with a halide'], y: ['halogen with a halide'] },
  run: v => { if (v.do === 'group 1 in water') { const s = { lithium: ['floats and fizzes steadily', 'Li'], sodium: ['melts into a ball, darts about and fizzes', 'Na'], potassium: ['moves very fast and burns with a lilac flame', 'K'] }[v.m]; return { say: [v.m + ' ' + s[0] + '.', CL.chem.balance(s[1] + ' + H2O -> ' + s[1] + 'OH + H2').text, 'The water becomes alkaline. Reactivity rises down the group: the outer electron is lost more easily.'] }; }
    if (v.do === 'halogen with a halide') { const R = { chlorine: 3, bromine: 2, iodine: 1 }, H = { chloride: 'chlorine', bromide: 'bromine', iodide: 'iodine' }, o = H[v.y], yes = R[v.x] > R[o]; return { say: [v.x + ' added to a ' + v.y + ' solution: ' + (yes ? v.x + ' pushes out ' + o + '. The solution turns ' + (o === 'bromine' ? 'orange' : 'brown') + '.' : 'no reaction.'), 'Reactivity falls down group 7.'] }; }
    if (v.do === 'noble gas') return { say: ['Helium, neon and argon have full outer shells, so they hardly react.', 'Uses: helium in balloons, neon in signs, argon to protect hot metal when welding.'] };
    return { say: ['Iron, copper and nickel are transition metals.', 'They are dense, have high melting points, form coloured compounds, often have more than one charge, and are used as catalysts.'] };
  },
  steps: ['Group 1, the alkali metals, are soft and light. They react with water to give an alkali and hydrogen. They get more reactive going down.', 'Group 7, the halogens, are coloured, toxic non-metals that exist as pairs. They get less reactive going down and darker.', 'A more reactive halogen pushes a less reactive one out of its salt.', 'Group 8 or 18, the noble gases, are unreactive.', 'Transition metals are dense and hard, make coloured compounds and act as catalysts.'],
  cp: [['Which group 1 metal reacts most with water?', ['potassium', 'lithium', 'sodium', 'they are the same']], ['Chlorine added to potassium bromide gives', ['bromine', 'iodine', 'no reaction', 'fluorine']]],
  qs: ['groups.one|E I|Name the gas made when sodium meets water.|hydrogen|Sodium hydroxide forms too',
    'groups.one|E I|What happens to reactivity down group 1?|it increases|The outer electron is farther out',
    'groups.seven|E I|Does bromine push chlorine out of sodium chloride?|no|Bromine is less reactive',
    'groups.seven|E I|What happens to reactivity down group 7?|it decreases|It is harder to gain an electron',
    'groups.other|E I|Why are noble gases unreactive?|they have full outer shells|No need to gain or lose',
    'groups.other|E I|Give one typical property of transition metal compounds.|they are coloured|Copper(II) compounds are blue'] });
