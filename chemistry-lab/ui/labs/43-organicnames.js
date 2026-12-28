CL.lab({ id: 'organicnames', area: 'carbon', title: 'Naming carbon compounds',
  about: 'Build a molecule and get its name. Or type a name and see the molecule.',
  leaves: '3D shape; rings; more than one functional group',
  in: [['mode', 'Start from', ['a molecule', 'a name']], ['kind', 'Family', ['alkane', 'alkene', 'alkyne', 'alcohol', 'aldehyde', 'ketone', 'carboxylic acid', 'haloalkane', 'ester']], ['n', 'Carbons in the main chain', 6, 1, 8, 1], ['pos', 'Carbon that holds the group', 1, 1, 8, 1], ['br', 'Methyl group on carbon (0 for none)', 0, 0, 7, 1], ['name', 'Name', '2-methylbutane']],
  only: { kind: ['a molecule'], n: ['a molecule'], pos: ['a molecule'], br: ['a molecule'], name: ['a name'] },
  run: v => { const c = CL.chem, spec = v.mode === 'a name' ? c.fromName(v.name) : { kind: v.kind, n: Math.round(v.n), pos: Math.round(v.pos), branches: v.br ? [[Math.round(v.br), 1]] : [] }, r = c.organic(spec);
    const FG = { alkane: 'none (only single C–C bonds)', alkene: 'carbon to carbon double bond', alkyne: 'carbon to carbon triple bond', alcohol: 'hydroxyl, –OH', aldehyde: 'formyl, –CHO', ketone: 'carbonyl, C=O, inside the chain', 'carboxylic acid': 'carboxyl, –COOH', haloalkane: 'a halogen atom', ester: 'ester link, –COO–' };
    return { say: ['Name: ' + r.name + '.', 'Condensed formula: ' + r.condensed + '.', 'Molecular formula: ' + r.formula + '. Atoms of hydrogen: ' + (+((r.raw.match(/H(\d*)/) || [])[1] || 1)) + '.', 'Functional group: ' + FG[spec.kind] + '. ' + (['alkene', 'alkyne'].includes(spec.kind) ? 'Unsaturated.' : 'The carbon chain has single bonds only.')] };
  },
  steps: ['Carbon makes four bonds, so it forms long chains.', 'A homologous series is a family with the same functional group and general formula. Each member differs by CH₂. Alkanes are CₙH₂ₙ₊₂ and alkenes CₙH₂ₙ.', 'The stem counts the longest chain: meth 1, eth 2, prop 3, but 4, pent 5, hex 6, hept 7, oct 8.', 'Number from the end that gives the functional group, then the branches, the lowest numbers.', 'Isomers have the same molecular formula and different structures: chain, position or functional isomers.', 'Saturated compounds have only single bonds between carbons. An ester is named from its alcohol then its acid: ethyl ethanoate.'],
  cp: [['Which is the name of C₃H₈?', ['propane', 'ethane', 'propene', 'butane']], ['Isomers have the same', ['molecular formula', 'structure', 'name', 'boiling point']]],
  qs: ['organicnames.name|12 E I|Name CH₃CH₂CH₂CH₃.|butane|Four carbons, single bonds',
    'organicnames.name|12 E I|Name CH₃CH(OH)CH₃.|propan-2-ol|Three carbons;OH on carbon 2',
    'organicnames.name|12 E I|How many hydrogen atoms are in hexane?|14|C₆H₁₄, from 2n + 2',
    'organicnames.name|12 E I|Name the ester made from ethanol and ethanoic acid.|ethyl ethanoate|Alcohol part first',
    'organicnames.group|12 E I|Name the functional group of a carboxylic acid.|carboxyl group|It is –COOH',
    'organicnames.group|12 E I|To which family does C₂H₄ belong?|alkenes|It has a double bond',
    'organicnames.group|12 E I|What name is given to compounds with the same molecular formula and different structures?|isomers|Butane has two'] });
