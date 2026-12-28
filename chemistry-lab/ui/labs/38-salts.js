CL.lab({ id: 'salts', area: 'acid', title: WORDS['chemistry.1092'],
  about: WORDS['chemistry.1093'],
  safety: WORDS['chemistry.1094'], haz: [WORDS['chemistry.805'], WORDS['chemistry.804'], WORDS['chemistry.1095'], WORDS['chemistry.1020']],
  leaves: WORDS['chemistry.1096'],
  in: [['s', 'Salt', ['copper(II) sulfate', 'sodium chloride', 'potassium nitrate', 'zinc chloride', 'lead(II) sulfate', 'barium sulfate', 'silver chloride', 'calcium carbonate']]],
  run: v => { const S = { 'copper(II) sulfate': ['CuSO4', 'x', WORDS['chemistry.1097']], 'sodium chloride': ['NaCl', 't', WORDS['chemistry.1098']], 'potassium nitrate': ['KNO3', 't', WORDS['chemistry.1099']], 'zinc chloride': ['ZnCl2', 'x', WORDS['chemistry.1100']], 'lead(II) sulfate': ['PbSO4', 'p', WORDS['chemistry.1101']], 'barium sulfate': ['BaSO4', 'p', WORDS['chemistry.1102']], 'silver chloride': ['AgCl', 'p', WORDS['chemistry.1103']], 'calcium carbonate': ['CaCO3', 'p', WORDS['chemistry.1104']] }[v.s];
    const [f1, how, steps] = S, M = CL.chem.mass(f1);
    return { say: [CL.chem.sub(f1) + ' is ' + (how === 'p' ? 'insoluble' : 'soluble') + WORDS['chemistry.1105'], 'Method (' + (how === 'x' ? WORDS['chemistry.1106'] : how === 't' ? 'titration' : 'precipitation') + '): ' + steps + '.', WORDS['chemistry.617'] + CL.u.f(M) + '. So one mole of it has a mass of ' + CL.u.f(M) + ' g.'] };
  },
  steps: [WORDS['chemistry.1107'], WORDS['chemistry.1108'], WORDS['chemistry.1109'], WORDS['chemistry.1110'], WORDS['chemistry.1111'], WORDS['chemistry.1112']],
  cp: [[WORDS['chemistry.1113'], ['precipitation', 'titration', 'burning', 'distillation']], [WORDS['chemistry.1114'], ['silver chloride', 'sodium chloride', 'potassium nitrate', WORDS['chemistry.1115']]]],
  qs: [WORDS['chemistry.1116'],
    WORDS['chemistry.1117'],
    WORDS['chemistry.1118'],
    WORDS['chemistry.1119'],
    WORDS['chemistry.1120'],
    WORDS['chemistry.1121']] });
