(function () {
  const M = window.GEO_MODEL;
  geoLab('water', 'Water supply, use and oceans', { eswatini: 'water resources: sources, uses and management', caps: 'water resources: water in the world, management in South Africa and oceans' }, geoUnit('water', {
    intro: 'Run a dam for a month, then see how much power falling water can give.',
    model: body => {
      geoCalc(body, [['wa-s', 'Water stored now (million m³)', 50, 0, 100000], ['wa-c', 'Dam capacity (million m³)', 100, 1, 100000], ['wa-i', 'Inflow this month', 20, 0, 100000], ['wa-u', 'Water used', 30, 0, 100000], ['wa-e', 'Evaporation', 5, 0, 100000]], (s, c, i, u, e) => { if (s > c) return 'The water stored cannot be more than the dam holds.'; const r = M.dam(s, i, u, e, c); return [`Stored at month end: ${r.store.toFixed(0)} million m³.`, r.spill ? `Spills over: ${r.spill.toFixed(0)}.` : r.short ? `Short by ${r.short.toFixed(0)}: restrict use.` : 'No spill and no shortage.']; });
      geoCalc(body, [['wa-q', 'Flow through turbine (m³/s)', 10, 0, 100000], ['wa-h', 'Fall of water (m)', 50, 0, 2000], ['wa-f', 'Efficiency (%)', 85, 0, 100]], (q, hh, f) => `Power: ${M.hydro(q, hh, f).toFixed(2)} MW.`);
    },
    cards: [
      ['Water in the world', ['The hydrological cycle moves water: evaporation, condensation, precipitation, runoff and groundwater.', 'About 97.5% is salt water. Most fresh water is ice or groundwater; rivers and lakes hold very little.']],
      ['Uses and competition', ['Domestic use: drinking, cooking and washing. Farming uses the most; industry and power need it too.', 'Competition for water grows between farms, towns, industry, nature and neighbouring countries.']],
      ['From dam to tap in South Africa', ['Rainfall is uneven, so inter-basin transfer pipes and tunnels move water, as from Lesotho to Gauteng.', 'Purification: screening, settling, filtering and disinfecting.', 'A municipality supplies water and treats sewage.', 'Free basic water policy gives poor households a set amount, long quoted as 6 000 litres a month. Check your municipality.', 'Sustainable water use: fix leaks, reuse water, save in farming and homes, protect wetlands.']],
      ['Oceans', ['Upwelling brings cold, rich water up, as off the west coast in the Benguela current. Fish thrive there.', 'Overfishing takes fish faster than they breed. Oil and plastic pollute the sea.', 'Desalination removes salt from sea water. It costs much energy.', 'Marine protection uses protected areas, catch limits and pollution laws.']]
    ],
    cardsTitle: 'What to know',
    source: 'Shares of the world’s water: Shiklomanov (1993), as used by the US Geological Survey. Hydropower: P = ρ g Q H × efficiency.',
    check: [['Most of the world’s water is', ['salt water in the oceans', 'in rivers', 'in the air', 'in dams']], ['Upwelling is', ['cold, rich water rising', 'rain over land', 'water stored in rock', 'a type of dam']]],
    lesson: { title: 'Water and oceans', both: 1, notes: ['Very little water is fresh and easy to reach.', 'Transfers and purification bring it to homes.', 'Oceans need protection too.'], quiz: [['Removing salt from sea water is', 'desalination', ['upwelling', 'transfer', 'evaporation only']], ['The largest user of water is usually', 'farming', ['homes', 'schools', 'sport']], ['Moving water from one river basin to another is', 'inter-basin transfer', ['purification', 'infiltration', 'desalination']]] },
    exams: [
      ['x-wa1', 3, ['C10 Water management in South Africa'], 'Competition', 'Name three users who compete for water.', ['Households (1)', 'Farmers (1)', 'Industry, power, nature or another country (1)']],
      ['x-wa2', 3, ['C10 Water management in South Africa'], 'Saving water', 'Give three ways a home can use less water.', ['Fix leaking taps (1)', 'Reuse washing water on plants (1)', 'Collect rain water or take short washes (1)']],
      ['x-wa3', 3, ['C10 Water management in South Africa'], 'Dams', 'Give two benefits and one problem of a dam.', ['Stores water for dry months (1)', 'Irrigation or power (1)', 'Land and homes are flooded (1)']],
      ['x-wa4', 4, ['C10 Water in the world'], 'Cycle', 'Describe how water moves from the sea to a river.', ['Evaporation from the sea (1)', 'Condensation into cloud (1)', 'Precipitation on land (1)', 'Runoff and groundwater flow to the river (1)']],
      ['x-wa5', 3, ['C10 Water in the world'], 'Fresh water', 'Why is water scarce although Earth is mostly water?', ['Nearly all is salty (1)', 'Much fresh water is frozen (1)', 'The rest is unevenly spread or deep underground (1)']],
      ['x-wa6', 3, ['C10 Water in the world'], 'Groundwater', 'What is groundwater, and how can it be harmed?', ['Water held in soil and rock underground (1)', 'Over-pumping lowers the water table (1)', 'Pollution seeping down (1)']],
      ['x-wa7', 3, ['C10 Oceans'], 'Upwelling', 'Why are upwelling areas good fishing grounds?', ['Cold water rises from the deep (1)', 'It brings nutrients (1)', 'Plankton grow and feed fish (1)']],
      ['x-wa8', 3, ['C10 Oceans'], 'Protection', 'Give two threats to oceans and one protection.', ['Overfishing (1)', 'Oil or plastic pollution (1)', 'Marine protected areas or limits (1)']],
      ['x-wa9', 3, ['C10 Oceans'], 'Desalination', 'Give one benefit and two limits of desalination.', ['Fresh water from the sea in dry places (1)', 'Uses much energy (1)', 'Costly, and salty waste must be returned (1)']],
      ['x-wa10', 3, ['C10 Water management in South Africa'], 'Transfer', 'Why does South Africa transfer water between basins?', ['Rain is uneven (1)', 'Gauteng’s large demand is far from the main supply (1)', 'Water from Lesotho flows by tunnel to the Vaal system (1)']],
      ['x-wa11', 3, ['C10 Water management in South Africa'], 'Purification', 'Describe three steps of water purification.', ['Screening and settling (1)', 'Filtering (1)', 'Disinfecting with chlorine (1)']],
      ['x-wa12', 2, ['C10 Water management in South Africa'], 'Free basic water', 'What is free basic water and why is it given?', ['A set free amount for poor households (1)', 'Water is a basic right and need (1)']]
    ]
  }));
})();
