(function () {
  const M = window.GEO_MODEL;
  geoLab('pyramids', 'Population spread and structure', { eswatini: 'population: distribution and structure', caps: 'population geography: distribution and structure' }, geoUnit('pyramids', {
    intro: 'People are not spread evenly. See how crowded each South African province is, then check how many depend on workers.',
    model: body => {
      body.append(window.GEO.h('h4', { text: 'Density of each province, Census 2022' }), window.GEO.table(['Province', 'People', 'Per km²'], M.PROVINCES.map(([n, p, a]) => [n, p.toLocaleString(), (p / a).toFixed(p / a < 10 ? 1 : 0)])));
      body.append(window.GEO.h('h4', { text: 'Dependency ratio' }));
      geoCalc(body, [['py-y', 'Under 15 (%)', 40, 0, 100], ['py-w', 'Aged 15 to 64 (%)', 55, 0, 100], ['py-o', 'Aged 65 and over (%)', 5, 0, 100]], (y, w, o) => Math.abs(y + w + o - 100) > 0.5 ? 'The three shares must add to 100.' : M.dependency(y, w, o) === null ? 'With no one of working age there is no ratio.' : `${M.dependency(y, w, o).toFixed(1)} dependants for every 100 of working age.`);
    },
    cards: [
      ['Where people live and why', ['Population distribution is where people are. Population density is people per square kilometre.', 'Water, mild climate, gentle land, soil, minerals, jobs and transport draw people.', 'Deserts and steep mountains have few people.', 'Cities grew at harbours, such as Durban, and on minerals, as Johannesburg did on gold.']],
      ['Reading a pyramid', ['Males are on the left, females on the right, young at the bottom.', 'A wide base means many births. A bulge of adults may show workers arriving.', 'Dependants are the young and the old.']]
    ],
    source: 'Counts: Statistics South Africa, Census 2022. Areas: South African Government (gov.za). Density = people ÷ area.',
    check: [['Which province is most crowded?', ['Gauteng', 'Northern Cape', 'Free State', 'Limpopo']], ['Population density is', ['people for each square kilometre', 'births each year', 'the number of towns', 'the total area']]],
    lesson: { title: 'Population spread', both: 1, notes: ['Gauteng is small and crowded.', 'Northern Cape is large and thinly peopled.', 'Water and work shape where people live.'], quiz: [['Johannesburg grew because of', 'gold', ['a harbour', 'fishing', 'snow']], ['The largest province by area is', 'Northern Cape', ['Gauteng', 'Mpumalanga', 'KwaZulu-Natal']], ['Dependants are', 'the young and old', ['all workers', 'only farmers', 'visitors']]] },
    exams: [
      ['x-py1', 3, ['C6 Why people live where they do', 'C10 Population distribution and structure'], 'Density', 'A district has 90 000 people on 1 500 km². Calculate its density and say whether that is more or less than Gauteng.', ['90 000 ÷ 1 500 (1)', '60 people per km² (1)', 'Much less than Gauteng (1)']],
      ['x-py2', 3, ['C6 Why people live where they do', 'C10 Population distribution and structure'], 'Distribution', 'Give three reasons why the Northern Cape has a low population density.', ['Little water (1)', 'Poor farming conditions (1)', 'Few large towns or jobs (1)']],
      ['x-py3', 3, ['C6 Why people live where they do', 'C10 Population distribution and structure'], 'Cities', 'Name two South African cities and why each grew where it did.', ['A city with a correct reason (1)', 'A second city (1)', 'Its correct reason (1)']]
    ]
  }));
})();
