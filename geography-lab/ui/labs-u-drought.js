(function () {
  const M = window.GEO_MODEL;
  geoLab('drought', 'Drought and desertification', { eswatini: 'climate hazards: drought', caps: 'climatology: drought and desertification' }, geoUnit('drought', {
    intro: 'Soil is like a bank for water. Rain pays in; heat and plants draw out.',
    model: body => geoCalc(body, [['dr-s', 'Water in the soil now (mm)', 60, 0, 300], ['dr-c', 'Most it can hold (mm)', 150, 10, 300], ['dr-r', 'Rain this month (mm)', 20, 0, 1000], ['dr-e', 'Evaporation and plant use (mm)', 100, 0, 1000]], (s, c, r, e) => { if (s > c) return 'The soil cannot hold that much. Lower the first figure.'; const n = M.soilMonth(s, r, e, c); return [`Water left: ${n.toFixed(0)} mm.`, n < c * 0.25 ? 'Plants are under stress.' : 'Plants have enough for now.']; }),
    cards: [
      ['Two different things', ['Drought is a long shortage of rain compared with normal. It passes.', 'Desertification is lasting damage to dry land, from people and climate together.']],
      ['Causes and areas', ['Climate: El Niño years, sinking air, climate change.', 'People: overgrazing, cutting trees, over-farming, over-use of water.', 'Areas at risk: the Sahel, the Karoo and Kalahari edges, and dry parts of the Eswatini Lowveld.']],
      ['Effects and responses', ['Crop and stock loss, hunger, higher prices, people moving.', 'Save water, store feed, plant drought-resistant crops, rest grazing, plant trees, and give early warnings and relief.']]
    ],
    source: 'United Nations Convention to Combat Desertification for definitions.',
    check: [['Desertification is', ['lasting damage to dry land', 'one dry month', 'sand always marching', 'a flood']], ['Which helps against it?', ['rotating grazing', 'cutting all trees', 'more animals', 'burning yearly']]],
    lesson: { title: 'Drought', both: 1, notes: ['Drought passes; desertification lasts.', 'People and climate both play a part.', 'Plan before the dry years.'], quiz: [['Overgrazing leads to', 'bare soil', ['more grass', 'more rain', 'ice']], ['A dry region at risk is the', 'Sahel', ['Amazon', 'Antarctic coast', 'Alps']], ['Soil water cannot fall below', 'zero', ['100 mm', 'half', 'capacity']]] },
    exams: [
      ['x-dr1', 3, ['C11 Drought and desertification'], 'Difference', 'Distinguish drought from desertification.', ['Drought is a temporary shortage of rain (1)', 'Desertification is long-term land damage (1)', 'It involves human activity as well as climate (1)']],
      ['x-dr2', 3, ['C11 Drought and desertification'], 'Causes', 'Give three human causes of desertification.', ['Overgrazing (1)', 'Deforestation (1)', 'Over-cultivation or over-use of water (1)']],
      ['x-dr3', 3, ['C11 Drought and desertification'], 'Response', 'Suggest three ways farmers can cope with drought.', ['Drought-resistant crops (1)', 'Water harvesting or irrigation (1)', 'Reduce stock or store feed (1)']]
    ]
  }));
})();
