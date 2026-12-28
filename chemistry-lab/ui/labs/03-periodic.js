CL.lab({ id: 'periodic', area: 'atom', title: 'The Periodic Table',
  about: 'Choose a property and a group or period. Watch how it changes along the line.',
  leaves: 'the elements after xenon; why some points break the trend',
  in: [['along', 'Look along', ['period 3', 'period 2', 'group 1', 'group 2', 'group 17 (VII)', 'group 18 (noble gases)']], ['prop', 'Property', ['atomic radius in pm', 'first ionisation energy in eV', 'electronegativity', 'melting point in K', 'relative atomic mass']]],
  run: v => { const c = CL.chem, all = Object.values(c.EL), by = z => all[z - 1];
    const Z = { 'period 2': [3, 4, 5, 6, 7, 8, 9, 10], 'period 3': [11, 12, 13, 14, 15, 16, 17, 18], 'group 1': [3, 11, 19, 37], 'group 2': [4, 12, 20, 38], 'group 17 (VII)': [9, 17, 35, 53], 'group 18 (noble gases)': [2, 10, 18, 36] }[v.along];
    const k = { 'atomic radius in pm': 'r', 'first ionisation energy in eV': 'ie', electronegativity: 'en', 'melting point in K': 'mp', 'relative atomic mass': 'A' }[v.prop];
    const els = Z.map(by), have = els.filter(e => e[k] != null);
    CL.u.need(have.length > 1, 'There are no values for that property here. Try another.');
    const first = have[0], last = have.at(-1);
    return { say: [v.prop[0].toUpperCase() + v.prop.slice(1) + ' along ' + v.along + ': from ' + first.name + ' (' + CL.u.f(first[k], 2) + ') to ' + last.name + ' (' + CL.u.f(last[k], 2) + ') it ' + (last[k] > first[k] ? 'rises overall.' : 'falls overall.')],
      bars: { label: v.prop + ' along ' + v.along, cats: have.map(e => e.sym), series: [{ name: v.prop, values: have.map(e => e[k]) }] },
      table: { head: ['Element', 'Proton number', 'State at room conditions', v.prop], rows: els.map(e => [e.name, e.z, e.state || 'no value', e[k] == null ? 'no value' : CL.u.f(e[k], 2)]) } };
  },
  steps: ['Elements are placed in order of proton number.', 'A row is a period. The period number is the number of shells.', 'A column is a group. Elements in a group have the same number of outer electrons, so they react alike.', 'Metals are on the left, non-metals on the right. Character changes from metallic to non-metallic along a period.', 'Along a period atoms get smaller and hold electrons more tightly. Down a group atoms get bigger and lose the outer electron more easily.', 'Hydrogen sits above group 1 but it is not a metal.'],
  cp: [['Elements in the same group have the same number of', ['outer electrons', 'neutrons', 'shells', 'protons']], ['Across period 3 from left to right, the atoms', ['get smaller', 'get bigger', 'stay the same size', 'lose protons']]],
  qs: ['periodic.place|7 10 E I|An element has 3 shells and 2 outer electrons. Give its period.|3|Period number equals number of shells',
    'periodic.place|7 10 E I|Give the group of an element with arrangement 2, 8, 7 (use the numbers 1 to 8).|7|The outer shell holds 7',
    'periodic.place|7 10 E I|Is magnesium a metal or a non-metal?|metal|It is on the left of the table',
    'periodic.trend|10 E I|What happens to atomic size down group 1?|it increases|Each element has one more shell',
    'periodic.trend|10 E I|Which has the larger first ionisation energy, sodium or argon?|argon|Argon has a full shell held tightly',
    'periodic.trend|10 E I|Which is the most electronegative element?|fluorine|It is small and one electron short of a full shell'] });
