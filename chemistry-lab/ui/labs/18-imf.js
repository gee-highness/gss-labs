CL.lab({ id: 'imf', area: 'atom', title: WORDS['chemistry.532'],
  about: WORDS['chemistry.533'],
  safety: WORDS['chemistry.534'], haz: ['chlorine', 'bromine', 'iodine', 'ethanol'],
  leaves: WORDS['chemistry.535'],
  in: [['fam', 'Family', ['halogens', 'water and hydrogen sulfide', 'alkanes', 'propane, propanone, propan-1-ol']]],
  run: v => { const c = CL.chem, P = CL_DATA.pts, K = x => Math.round(x - 273.15);
    const list = { halogens: [['fluorine', c.EL.F.bp], ['chlorine', c.EL.Cl.bp], ['bromine', c.EL.Br.bp], ['iodine', c.EL.I.bp]], 'water and hydrogen sulfide': [['hydrogen sulfide', P['hydrogen sulfide'][0]], ['water', P.water[0]]], alkanes: ['methane', 'ethane', 'propane', 'butane'].map(n => [n, P[n][0]]), 'propane, propanone, propan-1-ol': ['propane', 'propanone', 'propan-1-ol'].map(n => [n, P[n][0]]) }[v.fam];
    const why = { halogens: WORDS['chemistry.536'], 'water and hydrogen sulfide': WORDS['chemistry.537'], alkanes: WORDS['chemistry.538'], 'propane, propanone, propan-1-ol': WORDS['chemistry.539'] }[v.fam];
    const bp = list.map(x => K(x[1]));
    return { say: ['Lowest: ' + list[0][0] + ' (' + CL.u.f(bp[0]) + ' °C). Highest: ' + list.at(-1)[0] + ' (' + CL.u.f(bp.at(-1)) + ' °C). Gap ' + CL.u.f(bp.at(-1) - bp[0]) + ' °C.', why], bars: { label: WORDS['chemistry.540'], cats: list.map((_, i) => String(i + 1)), series: [{ name: 'Boiling point in °C', values: bp }] }, table: { head: [WORDS['chemistry.541'], 'Substance', WORDS['chemistry.542']], rows: list.map((x, i) => [i + 1, x[0], CL.u.f(bp[i])]) } };
  },
  steps: [WORDS['chemistry.543'], WORDS['chemistry.544'], WORDS['chemistry.545'], WORDS['chemistry.546'], WORDS['chemistry.547'], WORDS['chemistry.548'], WORDS['chemistry.549']],
  cp: [[WORDS['chemistry.550'], ['N, O or F', 'C only', WORDS['chemistry.551'], WORDS['chemistry.552']]], [WORDS['chemistry.553'], [WORDS['chemistry.554'], WORDS['chemistry.555'], WORDS['chemistry.556'], WORDS['chemistry.557']]]],
  qs: [WORDS['chemistry.558'],
    WORDS['chemistry.559'],
    WORDS['chemistry.560'],
    WORDS['chemistry.561'],
    WORDS['chemistry.562'],
    WORDS['chemistry.563']] });

