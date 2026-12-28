CL.lab({ id: 'organicprops', area: 'carbon', title: WORDS['chemistry.1331'],
  about: WORDS['chemistry.1332'],
  safety: WORDS['chemistry.1333'], haz: ['hexane', 'methanol', 'ethanol', WORDS['chemistry.1334']],
  leaves: WORDS['chemistry.1335'],
  in: [['set', 'Compare', ['chain length (alkanes)', 'branching (C₅H₁₂)', 'functional group (similar mass)', 'chain length (alcohols)']]],
  run: v => { const names = { 'chain length (alkanes)': ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane'], 'branching (C₅H₁₂)': ['pentane', '2-methylbutane', '2,2-dimethylpropane'], 'functional group (similar mass)': ['butane', 'propanal', 'propan-1-ol', WORDS['chemistry.1334']], 'chain length (alcohols)': ['methanol', 'ethanol', 'propan-1-ol', 'butan-1-ol'] }[v.set];
    const bp = names.map(n => Math.round(CL_DATA.pts[n][0] - 273.15));
    const why = { 'chain length (alkanes)': WORDS['chemistry.1336'], 'branching (C₅H₁₂)': WORDS['chemistry.1337'], 'functional group (similar mass)': WORDS['chemistry.1338'], 'chain length (alcohols)': WORDS['chemistry.1339'] }[v.set];
    return { say: ['From ' + names[0] + ' (' + CL.u.f(bp[0]) + ' °C) to ' + names.at(-1) + ' (' + CL.u.f(bp.at(-1)) + ' °C).', why], bars: { label: WORDS['chemistry.1340'] + v.set, cats: names.map((n, i) => String(i + 1)), series: [{ name: 'Boiling point in °C', values: bp }] }, table: { head: [WORDS['chemistry.541'], 'Compound', WORDS['chemistry.542']], rows: names.map((n, i) => [i + 1, n, CL.u.f(bp[i])]) } };
  },
  steps: [WORDS['chemistry.1341'], WORDS['chemistry.1342'], WORDS['chemistry.1343'], WORDS['chemistry.1344'], WORDS['chemistry.1345'], WORDS['chemistry.1346']],
  cp: [[WORDS['chemistry.1347'], ['octane', 'butane', 'methane', 'propane']], [WORDS['chemistry.1348'], ['lower', 'higher', WORDS['chemistry.1349'], WORDS['chemistry.1350']]]],
  qs: [WORDS['chemistry.1351'],
    WORDS['chemistry.1352'],
    WORDS['chemistry.1353'],
    WORDS['chemistry.1354'],
    WORDS['chemistry.1355'],
    WORDS['chemistry.1356']] });
