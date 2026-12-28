CL.lab({ id: 'groups', area: 'atom', title: WORDS['chemistry.203'],
  about: WORDS['chemistry.204'],
  safety: WORDS['chemistry.205'], haz: ['lithium', 'sodium', 'potassium', 'chlorine', 'bromine', 'iodine'],
  leaves: WORDS['chemistry.206'],
  in: [['do', WORDS['chemistry.207'], ['group 1 in water', 'halogen with a halide', 'noble gas', WORDS['chemistry.208']]], ['m', WORDS['chemistry.209'], ['lithium', 'sodium', 'potassium']], ['x', WORDS['chemistry.210'], ['chlorine', 'bromine', 'iodine']], ['y', WORDS['chemistry.211'], ['chloride', 'bromide', 'iodide']]],
  only: { m: ['group 1 in water'], x: ['halogen with a halide'], y: ['halogen with a halide'] },
  run: v => { if (v.do === 'group 1 in water') { const s = { lithium: [WORDS['chemistry.212'], 'Li'], sodium: [WORDS['chemistry.213'], 'Na'], potassium: [WORDS['chemistry.214'], 'K'] }[v.m]; return { say: [v.m + ' ' + s[0] + '.', CL.chem.balance(s[1] + ' + H2O -> ' + s[1] + 'OH + H2').text, WORDS['chemistry.215']] }; }
    if (v.do === 'halogen with a halide') { const R = { chlorine: 3, bromine: 2, iodine: 1 }, H = { chloride: 'chlorine', bromide: 'bromine', iodide: 'iodine' }, o = H[v.y], yes = R[v.x] > R[o]; return { say: [v.x + WORDS['chemistry.216'] + v.y + ' solution: ' + (yes ? v.x + WORDS['chemistry.217'] + o + '. The solution turns ' + (o === 'bromine' ? 'orange' : 'brown') + '.' : WORDS['chemistry.218']), WORDS['chemistry.219']] }; }
    if (v.do === 'noble gas') return { say: [WORDS['chemistry.220'], WORDS['chemistry.221']] };
    return { say: [WORDS['chemistry.222'], WORDS['chemistry.223']] };
  },
  steps: [WORDS['chemistry.224'], WORDS['chemistry.225'], WORDS['chemistry.226'], WORDS['chemistry.227'], WORDS['chemistry.228']],
  cp: [[WORDS['chemistry.229'], ['potassium', 'lithium', 'sodium', WORDS['chemistry.230']]], [WORDS['chemistry.231'], ['bromine', 'iodine', WORDS['chemistry.232'], 'fluorine']]],
  qs: [WORDS['chemistry.233'],
    WORDS['chemistry.234'],
    WORDS['chemistry.235'],
    WORDS['chemistry.236'],
    WORDS['chemistry.237'],
    WORDS['chemistry.238']] });
