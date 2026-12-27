(function () {
  const M = window.GEO_MODEL;
  geoLab('economy', 'The economy and informal work', { eswatini: 'economic activities and employment', caps: 'economic geography: structure of the economy and informal sector' }, geoUnit('economy', {
    intro: 'Money spent once is spent again. See how far one rand can go.',
    model: body => geoCalc(body, [['ec-s', 'New spending (R)', 100, 0, 1000000000], ['ec-a', 'Share spent again (0 to 0.95)', 0.8, 0, 0.95, 0.05]], (s, a) => { const m = M.multiplier(a); return [`Multiplier: ${m.toFixed(2)}.`, `Total effect: about R${Math.round(s * m).toLocaleString()}.`]; }),
    cards: [
      ['Four sectors', ['Primary, secondary, tertiary and quaternary.', 'A sector’s share of output is not its share of jobs. Mining earns much with fewer workers.', 'In South Africa the tertiary sector is by far the largest.']],
      ['Measuring', ['GDP is the value of goods and services made inside a country in a year.', 'GNP is what its own people and firms earn, at home or abroad.', 'Balance of trade is the value of exports minus imports.', 'Statistics South Africa publishes the figures each quarter.']],
      ['The informal sector', ['The informal sector is work that is small, mostly unregistered and often untaxed. It is not the same as illegal.', 'Characteristics: little capital, cash, irregular income, few benefits.', 'Reasons: too few formal jobs, little training, easy to start.', 'Street trading, spaza shops, car washing and repairs are examples.', 'It gives income and cheap goods. Traders may lack shelter, water, storage and secure sites.']]
    ],
    source: 'Multiplier = 1 ÷ (1 − share spent again): a simple model. Figures: see Statistics South Africa.',
    check: [['Exports minus imports is the', ['balance of trade', 'GDP', 'multiplier', 'tax']], ['Street trading is usually part of the', ['informal sector', 'primary sector', 'public service', 'quaternary sector']]],
    lesson: { title: 'Economy and informal work', both: 1, notes: ['GDP is inside the borders.', 'Balance of trade compares exports and imports.', 'Informal work gives many an income.'], quiz: [['With 0.5 spent again the multiplier is', '2', ['0.5', '5', '50']], ['Research firms are', 'quaternary', ['primary', 'secondary', 'informal']], ['More imports than exports is a trade', 'deficit', ['surplus', 'multiplier', 'bloc']]] },
    exams: [
      ['x-ec1', 3, ['C12 Structure of the economy'], 'GDP and GNP', 'Explain the difference between GDP and GNP.', ['GDP: produced inside the country (1)', 'GNP: earned by its nationals and firms (1)', 'GNP includes income from abroad and excludes foreigners’ earnings here (1)']],
      ['x-ec2', 3, ['C12 Structure of the economy'], 'Balance', 'A country exports goods worth R90 billion and imports R100 billion. Calculate the balance of trade and name it.', ['90 − 100 (1)', '−R10 billion (1)', 'A deficit (1)']],
      ['x-ec3', 3, ['C12 Structure of the economy'], 'Multiplier', 'Calculate the multiplier when 0.75 of income is spent again, and explain it.', ['1 ÷ (1 − 0.75) (1)', '= 4 (1)', 'New spending is passed on, raising income several times (1)']],
      ['x-ec4', 3, ['C12 Informal sector'], 'Features', 'Give three characteristics of the informal sector.', ['Unregistered or untaxed (1)', 'Small capital (1)', 'Irregular income or no benefits (1)']],
      ['x-ec5', 3, ['C12 Informal sector'], 'Reasons', 'Why is the informal sector large in South Africa?', ['High unemployment (1)', 'Few skills or qualifications needed (1)', 'Cheap to start (1)']],
      ['x-ec6', 3, ['C12 Informal sector'], 'Support', 'Suggest three ways a town can support street trading.', ['Proper stalls or sites (1)', 'Water, toilets and storage (1)', 'Simple permits, loans or training (1)']]
    ]
  }));
})();
