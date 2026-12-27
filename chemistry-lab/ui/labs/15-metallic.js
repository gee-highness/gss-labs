CL.lab({ id: 'metallic', area: 'atom', title: 'Metallic bonding and alloys',
  about: 'Push on a metal. Then mix in bigger atoms to make an alloy and push again.',
  safety: 'A model only. Cut metal edges are sharp.',
  leaves: 'grain boundaries; how real strength is measured',
  in: [['base', 'Main metal', ['copper', 'iron', 'aluminium']], ['add', 'Percentage of other atoms', 30, 0, 50, 5], ['push', 'Push the top layers', ['no', 'yes']]],
  run: v => { const { f } = CL.u, sym = { copper: 'Cu', iron: 'Fe', aluminium: 'Al' }[v.base], other = { copper: 'Zn', iron: 'C', aluminium: 'Mg' }[v.base], items = [], alloy = v.add > 0, slide = v.push === 'yes' ? (alloy ? 0.15 : 0.8) : 0;
    for (let i = 0; i < 28; i++) { const col = i % 7, row = Math.floor(i / 7), x = col + (row >= 2 ? slide : 0), odd = alloy && (i * 37 % 100) < v.add; items.push(['atom', x, row, odd ? 0.5 : 0.4, odd ? other : sym, odd ? '#9d7ad6' : '#c9a227']); }
    return { say: [v.base + ' with ' + f(v.add) + '% other atoms: ' + f(100 - v.add) + '% is ' + v.base + '.', alloy ? 'An alloy. Atoms of a different size stop the layers sliding, so it is harder.' : 'A pure metal. The layers can slide, so it bends easily.', 'Positive ions sit in a sea of delocalised electrons. The moving electrons carry current and heat.'], svg: { box: [-1, -1, 8, 4], items, alt: 'Rows of metal ions' + (slide ? ' with the top rows pushed sideways' : '') } };
  },
  steps: ['Metal atoms give up outer electrons. The result is a lattice of positive ions in a sea of delocalised electrons.', 'The attraction between the ions and the electrons is the metallic bond.', 'Free electrons carry current and heat.', 'Layers of ions can slide without breaking the bond, so metals can be hammered and drawn into wire.', 'An alloy is a mixture of a metal with other elements. Brass is copper and zinc. Steel is mainly iron with a little carbon.'],
  cp: [['What carries current in a metal?', ['delocalised electrons', 'positive ions', 'protons', 'neutrons']], ['Alloys are harder because', ['different sized atoms stop layers sliding', 'they have no electrons', 'the ions move freely', 'they are compounds']]],
  qs: ['metallic.bond|10 E|What surrounds the positive ions in a metal?|a sea of delocalised electrons|The outer electrons are free to move',
    'metallic.bond|10 E|Why can a metal be bent without breaking?|the layers can slide|The electrons still hold the ions',
    'metallic.bond|10 E|Why do metals conduct electricity?|their electrons can move|Delocalised electrons carry charge',
    'metallic.bond|10 E|Brass is 70% copper. What percentage is zinc?|30%|100 − 70',
    'metallic.bond|10 E|Name the alloy made mainly of iron with a little carbon.|steel|It is much harder than iron'] });
