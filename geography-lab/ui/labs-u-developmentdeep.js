(function () {
  const M = window.GEO_MODEL;
  geoLab('developmentdeep', 'Measuring development', { eswatini: 'development: indicators and inequality', caps: 'development geography: concept, measurement and issues' }, geoUnit('developmentdeep', {
    intro: 'One number cannot show how people live. Build the Human Development Index, then see what an average hides.',
    model: body => {
      geoCalc(body, [['dv-l', 'Life expectancy (years)', 65, 20, 85], ['dv-e', 'Expected years of school', 12, 0, 18], ['dv-m', 'Mean years of school', 7.5, 0, 15], ['dv-g', 'GNI per person (US$, PPP)', 8000, 100, 75000]], (l, e, m, g) => `Human Development Index: ${M.hdi(l, e, m, g).toFixed(3)} (0 is lowest, 1 highest).`);
      geoCalc(body, [['dv-1', 'Income of person 1', 1, 0, 1000000], ['dv-2', 'Person 2', 1, 0, 1000000], ['dv-3', 'Person 3', 1, 0, 1000000], ['dv-4', 'Person 4', 1, 0, 1000000], ['dv-5', 'Person 5', 6, 0, 1000000]], (...x) => [`Mean income: ${(x.reduce((a, b) => a + b, 0) / 5).toFixed(2)}.`, `Gini coefficient for these five: ${M.gini(x).toFixed(2)} (0 is equal).`]);
    },
    cards: [
      ['Indicators', ['Gross national product, or GNP, is now usually given as GNI, gross national income. Per person means divided by the population.', 'Social indicators: life expectancy, literacy rate, infant mortality, doctors per person, clean water.', 'The Human Development Index joins health, schooling and income.', 'The Gini coefficient measures inequality from 0 to 1.']],
      ['Levels and words', ['The development gap is the difference between richer and poorer countries.', 'Older syllabuses use MEDC and LEDC: more and less economically developed countries. Cambridge 0460 now uses HIC, MIC and LIC: high, middle and low income countries. The World Bank groups by income, such as middle-income.']],
      ['Why some places lag', ['Colonialism took resources and shaped borders and transport.', 'Unfair trade: cheap raw exports, costly imports.', 'Debt, conflict, disease, drought and weak political stability.', 'Better: schooling, health, equal rights for women, honest government.']],
      ['State and business', ['The state builds schools, roads and clinics and sets rules. The private sector, or business, creates jobs and pays tax. Both can help or harm.']]
    ],
    source: 'UNDP Human Development Report technical notes (limits 20 to 85 years, 18 and 15 school years, $100 to $75 000).',
    check: [['A Gini coefficient of 0 means', ['everyone has the same', 'one has everything', 'no one earns', 'fast growth']], ['The HDI uses health, schooling and', ['income', 'rainfall', 'area', 'army size']]],
    lesson: { title: 'Measuring development', both: 1, notes: ['Use several indicators.', 'HDI from 0 to 1.', 'Averages hide inequality.'], quiz: [['Deaths under one year per 1,000 births is', 'infant mortality', ['literacy', 'GNI', 'Gini']], ['A higher Gini shows', 'more inequality', ['more schooling', 'longer life', 'less trade']], ['GNI is a measure of', 'income', ['land', 'climate', 'votes']]] },
    exams: [
      ['x-dv1', 4, ['IG 8 Development', 'C11 Concept of development'], 'HDI', 'What does the Human Development Index measure, and why is it better than income alone?', ['Life expectancy (1)', 'Schooling (1)', 'Income per person (1)', 'It shows how people live, not just money (1)']],
      ['x-dv2', 3, ['IG 8 Development'], 'Gap', 'What is the development gap and give two indicators that show it.', ['Difference between richer and poorer countries (1)', 'One indicator (1)', 'A second indicator (1)']],
      ['x-dv3', 3, ['IG 8 Development'], 'Averages', 'Why can GNI per person mislead?', ['It is an average (1)', 'Wealth may be held by few (1)', 'It misses informal or home production (1)']],
      ['x-dv4', 3, ['C11 Concept of development'], 'Gini', 'Country A has a Gini of 0.63 and country B 0.30. Which is more equal and what does the Gini measure?', ['B is more equal (1)', 'It measures inequality of income (1)', '0 is equal and 1 most unequal (1)']],
      ['x-dv5', 3, ['C11 Concept of development'], 'Groups', 'Explain MEDC and LEDC and one weakness of the terms.', ['More economically developed (1)', 'Less economically developed (1)', 'Countries differ widely and change (1)']],
      ['x-dv6', 3, ['C11 Development issues', 'C9 Development issues'], 'Causes', 'Explain how colonialism and trade can hold back development.', ['Resources were taken (1)', 'Economies were built to export raw goods (1)', 'Raw goods earn less than made goods (1)']],
      ['x-dv7', 3, ['C11 Development issues', 'C9 Development issues'], 'Women', 'Give three reasons why educating girls helps development.', ['Lower birth rates (1)', 'Healthier children (1)', 'More skilled earners (1)']],
      ['x-dv8', 3, ['C11 Development issues', 'C9 Development issues'], 'Stability', 'How does political stability affect development?', ['Investors are more willing (1)', 'Schools and services keep running (1)', 'Conflict destroys and drains money (1)']]
    ]
  }));
})();
