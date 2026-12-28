CL.lab({ id: 'alcohols', area: 'carbon', title: 'Alcohols, acids and esters',
  about: 'Ferment sugar on paper. Then join an alcohol and an acid to make a sweet smelling ester.',
  safety: 'Methanol is a poison: it can blind or kill. Never drink any laboratory liquid. These are models, not instructions for making drink or fuel.', haz: ['ethanol', 'methanol', 'ethanoic acid', 'ethyl acetate'],
  leaves: 'yeast dying as alcohol builds up; how far the ester reaction goes',
  in: [['do', 'What to do', ['ferment glucose', 'make an ester']], ['g', 'Glucose in g', 180, 0, 100000, 10], ['alc', 'Alcohol', ['ethanol', 'methanol', 'propan-1-ol']], ['acid', 'Acid', ['ethanoic acid', 'propanoic acid', 'methanoic acid']]],
  only: { g: ['ferment glucose'], alc: ['make an ester'], acid: ['make an ester'] },
  run: v => { const c = CL.chem, { f } = CL.u;
    if (v.do === 'ferment glucose') { const n = v.g / 180; return { say: [c.balance('C6H12O6 -> C2H6O + CO2').text + ' (C₂H₆O is ethanol.)', f(v.g) + ' g of glucose can give at most ' + f(+(n * 92).toFixed(2)) + ' g of ethanol and ' + f(+(n * 88).toFixed(2)) + ' g of carbon dioxide.', 'It needs yeast, warmth and no oxygen. Real yields are lower.'] }; }
    const a = { ethanol: 2, methanol: 1, 'propan-1-ol': 3 }[v.alc], n = { 'ethanoic acid': 2, 'propanoic acid': 3, 'methanoic acid': 1 }[v.acid], e = c.organic({ kind: 'ester', n, alkyl: a });
    return { say: [v.alc + ' + ' + v.acid + ' ⇌ ' + e.name + ' + water.', 'Ester: ' + e.condensed + ', ' + e.formula + '.', 'It needs gentle warming and a concentrated sulfuric acid catalyst. The reaction is reversible. A teacher does this.'] };
  },
  steps: ['Alcohols have an –OH group. Carboxylic acids have –COOH.', 'Ethanol is made by fermenting sugar with yeast, or by adding steam to ethene.', 'Ethanol burns, and is used as a fuel and a solvent.', 'Ethanol can be oxidised to ethanoic acid. Vinegar is a dilute solution of it.', 'Ethanoic acid is a weak acid. It reacts with metals, bases and carbonates.', 'An acid and an alcohol give an ester and water. Esters smell fruity and are used in flavours and perfumes.'],
  cp: [['Fermentation of glucose gives ethanol and', ['carbon dioxide', 'oxygen', 'hydrogen', 'methane']], ['An acid and an alcohol make water and', ['an ester', 'an alkane', 'a salt', 'a polymer of ethene']]],
  qs: ['alcohols.make|E I|Name the gas given off in fermentation.|carbon dioxide|It turns limewater milky',
    'alcohols.make|E I|Name two conditions needed for fermentation.|yeast and warmth|Also no oxygen',
    'alcohols.make|E I|180 g of glucose gives two moles of ethanol, M = 46. What mass of carbon dioxide forms?|88 g|Mass is kept;180 − 2 × 46',
    'alcohols.acid|12 I|What type of compound forms from ethanol and ethanoic acid?|ester|Water forms too',
    'alcohols.acid|12 I|Name the catalyst used to make an ester.|concentrated sulfuric acid|It also takes up water',
    'alcohols.acid|12 I|Is ethanoic acid a strong or a weak acid?|weak|It ionises only partly'] });
