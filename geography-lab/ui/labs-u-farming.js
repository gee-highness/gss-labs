(function () {
  const M = window.GEO_MODEL;
  geoLab('farming', 'Farming systems and food', { eswatini: 'agriculture: farming types and food production', caps: 'economic geography: agriculture and sustainable resource use' }, geoUnit('farming', {
    intro: 'A farm has inputs, processes and outputs. Choose a farm, then see which need holds the crop back.',
    model: body => {
      geoPick(body, 'fm-t', 'Farm', [
        ['Subsistence mixed farm', ['Inputs: family labour, small plot, seed, manure, rain.', 'Processes: ploughing, planting, weeding, herding.', 'Outputs: maize, vegetables and milk, mostly eaten at home.']],
        ['Commercial sugar estate', ['Inputs: irrigation water, fertiliser, machines, paid workers, money.', 'Processes: planting, watering, harvesting, transport to the mill.', 'Outputs: cane sold for sugar.']],
        ['Commercial cattle ranch', ['Inputs: much land, cattle, fences, water points, few workers.', 'Processes: grazing, breeding, dipping.', 'Outputs: animals sold for meat and hides.']]], ([, a]) => window.GEO.h('ul', {}, ...a.map(t => window.GEO.h('li', { text: t }))));
      body.append(window.GEO.h('h4', { text: 'The scarcest input sets the yield' }));
      geoCalc(body, [['fm-w', 'Water supplied (% of need)', 80, 0, 100], ['fm-n', 'Nutrients supplied (% of need)', 50, 0, 100], ['fm-s', 'Sunlight (% of need)', 100, 0, 100], ['fm-b', 'Best yield (t per hectare)', 8, 0, 200], ['fm-p', 'Price per tonne', 5000, 0, 1000000], ['fm-c', 'Costs per hectare', 12000, 0, 10000000]], (w, n, s, b, p, c) => { const r = M.farm(w, n, s, b, p, c); return [`Yield: ${r.yield.toFixed(2)} t per hectare.`, `${r.profit < 0 ? 'Loss' : 'Profit'}: ${Math.abs(Math.round(r.profit)).toLocaleString()} per hectare.`]; });
    },
    cards: [
      ["Scale and food shortage", ["Large-scale commercial farming uses much land and money to grow for sale, often for export.", "It gives jobs, but may pay low wages and pollute.", "Food shortage comes from drought, floods, pests, disease, poverty, war or poor transport.", "Organic food is grown without made chemical fertiliser or pesticide."]],
      ['Types of farming', ['Subsistence farming feeds the family. Commercial farming grows to sell.', 'Arable farming grows crops. Pastoral farming keeps animals. Mixed farming does both.', 'Intensive farming uses many inputs on each hectare. Extensive farming uses few inputs over much land.', 'Small-scale and large-scale farmers differ in land, money and machines.']],
      ['What shapes farming', ['Climate, soil, relief and water.', 'Land ownership, money, labour, markets, transport and government help.']],
      ['New methods', ['The Green Revolution brought high-yield seed, fertiliser and irrigation. Output rose, but costs and pollution rose too.', 'Hybrid seed comes from crossing two parent lines. It is not the same as genetically modified seed.', 'Genetically modified crops have a gene changed or added in a laboratory. Some resist pests; people disagree about costs and risks.', 'Hydroponics grows plants in water with nutrients. Aeroponics sprays roots hanging in air. Aquaponics joins fish tanks with plant growing.']],
      ['Food supply', ['Calorie intake is the food energy a person eats each day.', 'Food aid helps in a crisis. Too much for too long can lower local prices.', 'Irrigation, storage and roads improve food security.']],
      ['Damage and care', ['Overgrazing strips plant cover. Rotational grazing rests camps in turn.', 'Desertification is lasting damage to dry land.', 'Over-fishing takes fish faster than they breed. Sustainable fishing uses catch limits, seasons, net sizes and reserves.', 'Factory farming keeps many animals closely indoors: cheap food, but concerns about welfare, waste and disease.', 'Sustainable farming rotates crops, mulches, saves water and protects soil.']],
      ['Eswatini examples', ['Many families on Swazi Nation Land grow maize for their own use: subsistence farming.', 'Vuvulane Irrigated Farms, in the north-east, let smallholders grow sugar cane: intensive cash crop farming.', 'Large estates grow cane with irrigation; ranches keep cattle extensively.']]
    ],
    cardsTitle: 'What to know',
    source: 'Law of the minimum (Liebig). Vuvulane: confirm current facts with your teacher.',
    check: [['Keeping animals only is', ['pastoral farming', 'arable farming', 'aquaponics', 'fishing']], ['Intensive farming has', ['high inputs on each hectare', 'very large farms always', 'no costs', 'no machines']]],
    lesson: { title: 'Farming and food', both: 1, notes: ['Inputs, processes, outputs.', 'Subsistence or commercial; arable, pastoral or mixed.', 'Sustainable methods protect soil and fish stocks.'], quiz: [['Growing plants with roots in misted air is', 'aeroponics', ['hydroponics', 'aquaponics', 'mixed farming']], ['Resting grazing camps in turn is', 'rotational grazing', ['overgrazing', 'factory farming', 'food aid']], ['Food for the family is', 'subsistence', ['commercial', 'extensive', 'export']]] },
    exams: [
      ['x-fm1', 3, ['IG 10 Resource provision', 'EG Agriculture'], 'Farm system', 'For a named type of farm give one input, one process and one output.', ['A suitable input (1)', 'A matching process (1)', 'A matching output (1)']],
      ['x-fm2', 4, ['IG 10 Resource provision'], 'Soil-free growing', 'Describe two soil-free methods and give one benefit and one limit.', ['Hydroponics: roots in nutrient water (1)', 'Aeroponics or aquaponics described (1)', 'Benefit: saves water or land (1)', 'Limit: costly equipment and power (1)']],
      ['x-fm3', 3, ['IG 10 Resource provision'], 'Food shortage', 'Give one physical cause and one human cause of food shortage, and one response.', ['Physical: drought, flood or pests (1)', 'Human: conflict, poverty or poor farming (1)', 'Response: irrigation, storage or food aid (1)']],
      ['x-fm4', 4, ['EG Agriculture'], 'Green Revolution', 'Give two benefits and two problems of the Green Revolution.', ['Higher yields (1)', 'More food or income (1)', 'Costly seed and fertiliser (1)', 'Pollution, water use or poorer farmers left out (1)']],
      ['x-fm5', 3, ['EG Agriculture'], 'Overgrazing', 'Explain how overgrazing harms land and how rotational grazing helps.', ['Plant cover is removed (1)', 'Bare soil erodes (1)', 'Resting camps lets grass grow back (1)']],
      ['x-fm6', 3, ['C9 Resource use and sustainability'], 'Fishing', 'Explain over-fishing and two ways to fish sustainably.', ['Fish are caught faster than they breed (1)', 'Catch limits or closed seasons (1)', 'Larger net holes or reserves (1)']],
      ['x-fm7', 3, ['C9 Resource use and sustainability'], 'Factory farming', 'Give one benefit and two concerns of factory farming.', ['Cheap, plentiful food (1)', 'Animal welfare (1)', 'Waste, disease or antibiotic use (1)']],
      ['x-fm8', 3, ['C9 Resource use and sustainability'], 'GM crops', 'What is a genetically modified crop? Give one argument for and one against.', ['A crop with a gene changed or added (1)', 'For: pest resistance or higher yield (1)', 'Against: seed cost or risk to wild plants (1)']],
      ['x-fm9', 3, ['C12 Agriculture'], 'Scale', 'Compare small-scale and large-scale farmers.', ['Land: small plots against large areas (1)', 'Money and machines: little against much (1)', 'Market: home and local against national or export (1)']],
      ['x-fm10', 3, ['C12 Agriculture'], 'Factors', 'Explain how climate, soil and land ownership affect farming.', ['Climate decides which crops grow (1)', 'Soil fertility affects yield (1)', 'Secure ownership helps farmers invest or borrow (1)']],
      ['x-fm11', 3, ['C12 Agriculture'], 'Importance', 'Give three ways agriculture matters to South Africa.', ['Food supply (1)', 'Jobs (1)', 'Exports or raw materials for industry (1)']]
    ]
  }));
})();
