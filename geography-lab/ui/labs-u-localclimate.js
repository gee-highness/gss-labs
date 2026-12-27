(function () {
  const M = window.GEO_MODEL;
  geoLab('localclimate', 'Valley and city climates', { eswatini: 'weather and climate: local effects of relief and towns', caps: 'climatology: valley climates and urban climates' }, geoUnit('localclimate', {
    intro: 'Slopes and cities make their own weather. Compare the two sides of a valley, then walk through a day and night.',
    model: body => {
      geoCalc(body, [['lc-lat', 'Latitude south (°)', 30, 0, 60], ['lc-t', 'Slope angle (°)', 20, 0, 45]], (l, t) => { const r = M.slopeSun(l, t); return [`Noon sun strength at an equinox. North-facing: ${r.north.toFixed(2)}.`, `South-facing: ${r.south.toFixed(2)}.`, t ? 'North-facing slopes are warmer here.' : 'On flat ground there is no difference.']; });
      geoPick(body, 'lc-w', 'Time and place', [['Valley by day', 'Slopes heat up. Warm air blows up them: the anabatic wind.'], ['Valley at night', 'Slopes cool. Cold, heavy air drains down: the katabatic wind. It pools on the floor as a frost pocket, under warmer air: an inversion.'], ['City by day', 'Concrete and tar absorb heat. There are fewer plants to cool the air.'], ['City on a calm night', 'Stored heat escapes slowly. The urban heat island is strongest, and a pollution dome traps smoke and fumes.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['Valley climates', ['Slope aspect is the direction a slope faces.', 'The thermal belt is the warmer strip part way up, above the frost pocket. Farms and homes prefer it.', 'Radiation fog forms on still, clear nights when the valley floor air cools to its dew point.']],
      ['Urban climates', ['Causes of the urban heat island: concrete, tar, fewer plants, less water, heat from cars and buildings.', 'A pollution dome is dirty air trapped over a city, especially under an inversion.', 'Strategies: green roofs, trees, parks, pale surfaces, public transport and cleaner fuels.']]
    ],
    source: 'Sun strength is the cosine of the angle between the noon Sun and the slope’s upright line.',
    check: [['A katabatic wind blows', ['down the slope at night', 'up the slope by day', 'out to sea only', 'round a cyclone']], ['In South Africa the warmer slopes face', ['north', 'south', 'west only', 'no way']]],
    lesson: { title: 'Local climates', both: 1, notes: ['Aspect changes sun.', 'Night air drains into valleys.', 'Cities hold heat.'], quiz: [['The warm strip on a valley side is the', 'thermal belt', ['frost pocket', 'heat island', 'front']], ['A city that is warmer than the country is a', 'heat island', ['rain shadow', 'berg wind', 'coastal low']], ['Trees in towns mainly', 'cool the air', ['add smoke', 'raise tar heat', 'cause fog']]] },
    exams: [
      ['x-lc1', 4, ['C12 Valley climates'], 'Frost pocket', 'Explain why frost forms on a valley floor at night.', ['Slopes lose heat by radiation (1)', 'Air in contact cools and grows dense (1)', 'It flows downhill, the katabatic wind (1)', 'It collects on the floor and cools below freezing under an inversion (1)']],
      ['x-lc2', 3, ['C12 Valley climates'], 'Aspect', 'Why are north-facing slopes in South Africa often farmed or settled?', ['They face the midday Sun (1)', 'They receive more energy (1)', 'They are warmer, with less frost (1)']],
      ['x-lc3', 3, ['C12 Valley climates'], 'Winds and fog', 'Define anabatic wind, thermal belt and radiation fog.', ['Warm air moving up slope by day (1)', 'Warmer zone above the valley floor (1)', 'Fog from night cooling of the ground (1)']],
      ['x-lc4', 4, ['C12 Urban climates'], 'Heat island', 'Give two causes of an urban heat island and two ways to reduce it.', ['Cause: concrete and tar store heat (1)', 'Cause: few plants or waste heat (1)', 'Remedy: trees or parks (1)', 'Remedy: green roofs or pale surfaces (1)']],
      ['x-lc5', 3, ['C12 Urban climates'], 'Pollution dome', 'How does a pollution dome form?', ['Traffic and industry release pollutants (1)', 'Warm city air rises and circulates (1)', 'An inversion traps them over the city (1)']],
      ['x-lc6', 3, ['C12 Urban climates'], 'Night and day', 'When is the heat island strongest, and why?', ['At night (1)', 'In calm, clear weather (1)', 'Stored heat is released while the country cools fast (1)']]
    ]
  }));
})();
