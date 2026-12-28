(function () {
  const M = window.GEO_MODEL;
  geoLab('popdeep', 'Population growth and movement', { eswatini: 'population: growth, policies and migration', caps: 'population geography: growth, management and movement' }, geoUnit('popdeep', {
    intro: 'Births and people arriving add to a population. Deaths and people leaving take away.',
    model: body => geoCalc(body, [['po-p', 'People', 1000000, 1, 2000000000, 1], ['po-b', 'Births in a year', 30000, 0, 100000000, 1], ['po-d', 'Deaths in a year', 10000, 0, 100000000, 1], ['po-m', 'Net migration (arrivals minus departures)', 0, -100000000, 100000000, 1]], (p, b, d, m) => { if (d > p) return 'Deaths cannot be more than the number of people.'; const r = M.growthRate(b, d, m, p) * 100; return [`Growth: ${r.toFixed(2)}% a year.`, r > 0 ? `At that rate it doubles in about ${Math.round(M.doubling(r))} years.` : 'It is not growing, so it has no doubling time.']; }),
    cards: [
      ["Counting people", ["A census counts everyone at one time.", "Population pressure is strain on land and services.", "The demographic transition model follows birth and death rates from high to low."]],
      ['Rates', ['Birth rate and death rate are for each 1,000 people a year.', 'Fertility rate is the average number of children for each woman.', 'Infant mortality is deaths under one year for each 1,000 live births.']],
      ['Growth of the world', ['About 200 to 300 million people lived in AD 1. There were 1 billion about 1804 and 8 billion in 2022 (UN).', 'The population explosion followed better food production, medicine and sanitation.', 'Vaccines wiped out smallpox, declared gone in 1980.']],
      ['Too many or too few', ['Overpopulation: more people than resources can support well. Underpopulation: too few to use resources fully.', 'Optimum population: the number that gives the best living standard.', 'Carrying capacity is the most people an area can support.']],
      ['Managing growth', ['A pro-natalist policy encourages births, with money or leave.', 'An anti-natalist policy lowers births. China’s one-child policy ran from about 1980 until 2015.', 'Education of girls, family planning and health care lower birth rates without force.', 'Decentralisation spreads people and jobs away from crowded centres.']],
      ['Pyramids', ['Progressive: wide base, growing. Stationary: even sides. Regressive: narrow base, ageing or shrinking.']],
      ['Migration', ['Immigration is coming into a country. Emigration is leaving it.', 'An economic migrant moves for work. A refugee has fled danger and is protected by law. An asylum seeker waits for that decision.', 'Migrant labour: workers move for jobs, as many did to South African mines.', 'Remittances are money sent home.', 'Attitudes to migrants vary. Fear and false claims can lead to xenophobic violence. Migrants have rights.']],
      ['Apartheid population controls', ['Pass laws, influx control and forced removals limited where Black South Africans could live.', 'These controls ended in the 1980s and early 1990s.']]
    ],
    cardsTitle: 'What to know',
    source: 'United Nations World Population Prospects for world totals. World Health Organization for smallpox.',
    check: [['A refugee is', ['someone who fled danger and has protection', 'any tourist', 'a commuter', 'a person born abroad']], ['Infant mortality counts deaths before age', ['one', 'five', 'fifteen', 'sixty']]],
    lesson: { title: 'Population change', both: 1, notes: ['Growth = births − deaths + net migration.', 'Policies may raise or lower births.', 'Refugee and migrant differ.'], quiz: [['A 2% growth rate doubles a population in about', '35 years', ['2 years', '100 years', '200 years']], ['Money sent home is', 'remittances', ['tax', 'aid', 'rent']], ['A narrow base on a pyramid shows', 'few births', ['many births', 'high infant numbers', 'no old people']]] },
    exams: [
      ['x-po1', 3, ['IG 6 Changing populations', 'C10 Population growth'], 'Natural increase', 'A town of 50 000 has 1 500 births and 500 deaths in a year. Calculate its natural increase as a percentage.', ['1500 − 500 = 1000 (1)', '1000 ÷ 50 000 (1)', '= 2% (1)']],
      ['x-po2', 4, ['IG 6 Changing populations'], 'Policies', 'Contrast a pro-natalist and an anti-natalist policy with one method of each.', ['Pro-natalist aims for more births (1)', 'Method such as child grants or leave (1)', 'Anti-natalist aims for fewer (1)', 'Method such as family planning or limits (1)']],
      ['x-po3', 3, ['IG 6 Changing populations'], 'Migrants', 'Define economic migrant, asylum seeker and refugee.', ['Moves for work (1)', 'Has applied for protection and is waiting (1)', 'Fled danger and is recognised (1)']],
      ['x-po4', 3, ['EG Population'], 'Explosion', 'Give three reasons for rapid population growth.', ['More food (1)', 'Better medicine (1)', 'Cleaner water and sanitation (1)']],
      ['x-po5', 3, ['EG Population'], 'Optimum', 'Explain over-, under- and optimum population.', ['Too many for resources (1)', 'Too few to use them well (1)', 'The best balance (1)']],
      ['x-po6', 3, ['EG Population'], 'Pyramids', 'Describe progressive, stationary and regressive pyramids.', ['Progressive: broad base (1)', 'Stationary: even shape (1)', 'Regressive: narrow base (1)']],
      ['x-po7', 3, ['C7 Population growth'], 'World growth', 'Describe world population growth since AD 1 and one reason for the change.', ['Slow for many centuries (1)', 'Very fast after about 1800 (1)', 'Food, medicine or sanitation improved (1)']],
      ['x-po8', 3, ['C7 Population growth'], 'Disease', 'Name a disease that cut population in the past and two that still do.', ['Black Death or smallpox (1)', 'HIV or TB (1)', 'Malaria or another (1)']],
      ['x-po9', 3, ['C7 Population growth'], 'Policy', 'What did China’s one-child policy try to do, and give one result.', ['Slow population growth (1)', 'Births fell (1)', 'Ageing or more boys than girls (1)']],
      ['x-po10', 3, ['C10 Population growth'], 'Carrying capacity', 'Define carrying capacity and give two ways to manage growth.', ['Most people an area can support (1)', 'Family planning (1)', 'Education or health care (1)']],
      ['x-po11', 2, ['C10 Population growth'], 'Infant deaths', 'Why does falling infant mortality often lead to lower birth rates later?', ['Parents expect children to survive (1)', 'So they choose to have fewer (1)']],
      ['x-po12', 3, ['C10 Population movement'], 'Push and pull', 'Give one push factor, one pull factor and one effect of migration on the country left.', ['A push factor (1)', 'A pull factor (1)', 'Lost workers, or remittances (1)']],
      ['x-po13', 3, ['C10 Population movement'], 'Migrant labour', 'Describe one effect of migrant labour on home, on the host area and on families.', ['Home gains money but loses workers (1)', 'Host gains labour (1)', 'Families are separated (1)']],
      ['x-po14', 3, ['C10 Population movement'], 'Attitudes', 'Why might people be hostile to migrants, and how can this be reduced?', ['Fear over jobs or services (1)', 'False information (1)', 'Education, fair law and dialogue (1)']]
    ]
  }));
})();
