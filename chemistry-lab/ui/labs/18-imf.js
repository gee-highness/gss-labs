CL.lab({ id: 'imf', area: 'atom', title: 'Forces between molecules',
  about: 'Pick a family of similar substances. Rank their boiling points and name the forces.',
  safety: 'A model only. Several of these gases are toxic or flammable.', haz: ['chlorine', 'bromine', 'iodine', 'ethanol'],
  leaves: 'exact strengths of the forces',
  in: [['fam', 'Family', ['halogens', 'water and hydrogen sulfide', 'alkanes', 'propane, propanone, propan-1-ol']]],
  run: v => { const c = CL.chem, P = CL_DATA.pts, K = x => Math.round(x - 273.15);
    const list = { halogens: [['fluorine', c.EL.F.bp], ['chlorine', c.EL.Cl.bp], ['bromine', c.EL.Br.bp], ['iodine', c.EL.I.bp]], 'water and hydrogen sulfide': [['hydrogen sulfide', P['hydrogen sulfide'][0]], ['water', P.water[0]]], alkanes: ['methane', 'ethane', 'propane', 'butane'].map(n => [n, P[n][0]]), 'propane, propanone, propan-1-ol': ['propane', 'propanone', 'propan-1-ol'].map(n => [n, P[n][0]]) }[v.fam];
    const why = { halogens: 'All are non-polar, so only London forces. Bigger molecules have more electrons and stronger forces.', 'water and hydrogen sulfide': 'Water has hydrogen bonds (H joined to O). Hydrogen sulfide has only weaker dipole and London forces.', alkanes: 'Only London forces. A longer molecule has more of them.', 'propane, propanone, propan-1-ol': 'London forces, then dipole forces, then hydrogen bonds: stronger each time.' }[v.fam];
    const bp = list.map(x => K(x[1]));
    return { say: ['Lowest: ' + list[0][0] + ' (' + CL.u.f(bp[0]) + ' °C). Highest: ' + list.at(-1)[0] + ' (' + CL.u.f(bp.at(-1)) + ' °C). Gap ' + CL.u.f(bp.at(-1) - bp[0]) + ' °C.', why], bars: { label: 'Boiling points in °C', cats: list.map((_, i) => String(i + 1)), series: [{ name: 'Boiling point in °C', values: bp }] }, table: { head: ['Number on the chart', 'Substance', 'Boiling point in °C'], rows: list.map((x, i) => [i + 1, x[0], CL.u.f(bp[i])]) } };
  },
  steps: ['Forces between molecules are much weaker than the bonds inside them.', 'London (dispersion) forces act between all molecules. They grow with size.', 'Polar molecules also have dipole-dipole forces.', 'Hydrogen bonds form when H is joined to N, O or F. They are the strongest of these.', 'Ions in water are held by ion-dipole forces.', 'Stronger forces mean higher melting and boiling points, higher viscosity and lower vapour pressure.', 'Ice is less dense than water because hydrogen bonds hold its molecules in an open pattern.'],
  cp: [['Hydrogen bonds need H joined to', ['N, O or F', 'C only', 'any metal', 'Cl or Br']], ['Stronger forces between molecules give', ['a higher boiling point', 'a lower boiling point', 'weaker bonds inside', 'a higher vapour pressure']]],
  qs: ['imf.type|11|Which forces act between iodine molecules?|London forces|Iodine is non-polar',
    'imf.type|11|Name the strongest force between water molecules.|hydrogen bond|H is joined to O',
    'imf.type|11|What force acts between a sodium ion and water?|ion-dipole force|Water is polar',
    'imf.effect|11|One liquid boils at 100 °C and another at −60 °C. Find the difference.|160 °C|100 − (−60)',
    'imf.effect|11|Why is ice less dense than water?|hydrogen bonds hold the molecules apart|The solid has an open structure',
    'imf.effect|11|Which has the higher vapour pressure: water or propanone?|propanone|Its forces are weaker'] });

