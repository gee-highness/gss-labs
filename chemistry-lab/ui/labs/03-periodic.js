CL.lab({ id: 'periodic', area: 'atom', title: WORDS['chemistry.55'],
  about: WORDS['chemistry.56'],
  leaves: WORDS['chemistry.57'],
  in: [['along', WORDS['chemistry.58'], ['period 3', 'period 2', 'group 1', 'group 2', 'group 17 (VII)', 'group 18 (noble gases)']], ['prop', 'Property', ['atomic radius in pm', 'first ionisation energy in eV', 'electronegativity', 'melting point in K', 'relative atomic mass']]],
  run: v => { const c = CL.chem, all = Object.values(c.EL), by = z => all[z - 1];
    const Z = { 'period 2': [3, 4, 5, 6, 7, 8, 9, 10], 'period 3': [11, 12, 13, 14, 15, 16, 17, 18], 'group 1': [3, 11, 19, 37], 'group 2': [4, 12, 20, 38], 'group 17 (VII)': [9, 17, 35, 53], 'group 18 (noble gases)': [2, 10, 18, 36] }[v.along];
    const k = { 'atomic radius in pm': 'r', 'first ionisation energy in eV': 'ie', electronegativity: 'en', 'melting point in K': 'mp', 'relative atomic mass': 'A' }[v.prop];
    const els = Z.map(by), have = els.filter(e => e[k] != null);
    CL.u.need(have.length > 1, WORDS['chemistry.59']);
    const first = have[0], last = have.at(-1);
    return { say: [v.prop[0].toUpperCase() + v.prop.slice(1) + ' along ' + v.along + ': from ' + first.name + ' (' + CL.u.f(first[k], 2) + ') to ' + last.name + ' (' + CL.u.f(last[k], 2) + ') it ' + (last[k] > first[k] ? WORDS['chemistry.60'] : WORDS['chemistry.61'])],
      bars: { label: v.prop + ' along ' + v.along, cats: have.map(e => e.sym), series: [{ name: v.prop, values: have.map(e => e[k]) }] },
      table: { head: ['Element', WORDS['chemistry.35'], WORDS['chemistry.62'], v.prop], rows: els.map(e => [e.name, e.z, e.state || WORDS['chemistry.63'], e[k] == null ? WORDS['chemistry.63'] : CL.u.f(e[k], 2)]) } };
  },
  steps: [WORDS['chemistry.64'], WORDS['chemistry.65'], WORDS['chemistry.66'], WORDS['chemistry.67'], WORDS['chemistry.68'], WORDS['chemistry.69']],
  cp: [[WORDS['chemistry.70'], [WORDS['chemistry.71'], 'neutrons', 'shells', 'protons']], [WORDS['chemistry.72'], [WORDS['chemistry.73'], WORDS['chemistry.74'], WORDS['chemistry.75'], WORDS['chemistry.76']]]],
  qs: [WORDS['chemistry.77'],
    WORDS['chemistry.78'],
    WORDS['chemistry.79'],
    WORDS['chemistry.80'],
    WORDS['chemistry.81'],
    WORDS['chemistry.82']] });
