CL.lab({ id: 'organicprops', area: 'carbon', title: 'Boiling points and chains',
  about: 'Compare boiling points. Change only the chain length, the branching or the functional group.',
  safety: 'These liquids are flammable. Never heat them with a flame.', haz: ['hexane', 'methanol', 'ethanol', 'ethanoic acid'],
  leaves: 'pressure changes',
  in: [['set', 'Compare', ['chain length (alkanes)', 'branching (C₅H₁₂)', 'functional group (similar mass)', 'chain length (alcohols)']]],
  run: v => { const names = { 'chain length (alkanes)': ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane'], 'branching (C₅H₁₂)': ['pentane', '2-methylbutane', '2,2-dimethylpropane'], 'functional group (similar mass)': ['butane', 'propanal', 'propan-1-ol', 'ethanoic acid'], 'chain length (alcohols)': ['methanol', 'ethanol', 'propan-1-ol', 'butan-1-ol'] }[v.set];
    const bp = names.map(n => Math.round(root_pts[n][0] - 273.15));
    const why = { 'chain length (alkanes)': 'A longer chain has more contact between molecules, so stronger London forces.', 'branching (C₅H₁₂)': 'A branched molecule is more compact, with less contact, so weaker forces.', 'functional group (similar mass)': 'London forces only (alkane) < dipole forces (aldehyde) < hydrogen bonds (alcohol) < two hydrogen bonds per pair (acid).', 'chain length (alcohols)': 'All have hydrogen bonds. A longer chain adds London forces.' }[v.set];
    return { say: ['From ' + names[0] + ' (' + CL.u.f(bp[0]) + ' °C) to ' + names.at(-1) + ' (' + CL.u.f(bp.at(-1)) + ' °C).', why], bars: { label: 'Boiling points in °C for ' + v.set, cats: names.map((n, i) => String(i + 1)), series: [{ name: 'Boiling point in °C', values: bp }] }, table: { head: ['Number on the chart', 'Compound', 'Boiling point in °C'], rows: names.map((n, i) => [i + 1, n, CL.u.f(bp[i])]) } };
  },
  steps: ['Boiling separates molecules. It does not break the bonds inside them.', 'Stronger forces between molecules mean a higher boiling point and a lower vapour pressure.', 'Alkanes have only London forces. Longer chains have more of them.', 'Branching makes a molecule more compact and lowers the boiling point.', 'Aldehydes, ketones and esters have dipole forces. Alcohols and acids have hydrogen bonds; acids have more.', 'For a fair comparison, change one thing and keep the mass close.'],
  cp: [['Which boils highest?', ['octane', 'butane', 'methane', 'propane']], ['Compared with pentane, its branched isomers boil', ['lower', 'higher', 'at the same temperature', 'only when lit']]],
  qs: ['organicprops.boil|12 E|What happens to boiling point as the alkane chain gets longer?|it increases|More London forces',
    'organicprops.boil|12 E|Which has the higher vapour pressure, ethane or hexane?|ethane|Weaker forces let molecules escape',
    'organicprops.boil|12 E|Which boils higher, ethanol or ethane?|ethanol|Ethanol has hydrogen bonds',
    'organicprops.force|12|Name the strongest force between alcohol molecules.|hydrogen bond|H is joined to O',
    'organicprops.force|12|Name the only force between alkane molecules.|London forces|Alkanes are not polar',
    'organicprops.force|12|Why does 2-methylpropane boil lower than butane?|less contact between molecules|Branching makes it compact;So the forces are weaker'] });
const root_pts = (typeof window !== 'undefined' ? window : globalThis).CL_DATA.pts;
