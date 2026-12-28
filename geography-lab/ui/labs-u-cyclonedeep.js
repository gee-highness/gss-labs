(function () {
  geoLab('cyclonedeep', 'Tropical cyclones in full', { eswatini: 'weather hazards: tropical cyclones', caps: 'climatology: tropical cyclones' }, geoUnit('cyclonedeep', {
    intro: 'Follow the stages of development of a cyclone, then plan for its landfall.',
    model: body => geoPick(body, 'cd-s', 'Stage', [['1 Formation', 'Thunderstorms cluster over a sea of at least about 26.5 °C, well away from the equator, with little wind shear.'], ['2 Immature', 'Pressure falls and winds spiral in, clockwise in the south. It gets a name once winds reach gale force.'], ['3 Mature', 'At the mature stage there is a clear calm eye, ringed by the eye wall with the strongest wind and rain. Spiral rain bands stretch for hundreds of kilometres.'], ['4 Decaying', 'Over land or cold water it loses its heat supply. Wind drops but floods can continue.']], ([, t]) => window.GEO.h('p', { text: t })),
    cards: [
      ['Structure', ['Eye: calm, sinking air, lowest pressure.', 'Eye wall: tall cloud, fiercest wind and rain.']],
      ['Names in other regions', ['The same storm is a hurricane in the Atlantic, a typhoon in the north-west Pacific and a cyclone in the Indian Ocean.']],
      ['Hazards', ['Strong wind, torrential rain, river floods and landslides.', 'Storm surge: sea water pushed ashore by wind and low pressure.', 'In the south the strongest side of a storm moving west is on its left, the southern side.']],
      ['Warning and response', ['Track with satellites and issue warnings in stages.', 'Secure roofs, store water and food, move from low ground.', 'After: rescue, clean water, disease control and rebuilding.']],
      ['Case study: Idai, 2019', ['Tropical Cyclone Idai struck near Beira, Mozambique, in March 2019.', 'Wind, storm surge and river floods killed many hundreds of people in Mozambique, Zimbabwe and Malawi. Totals differ by source.']]
    ],
    source: 'Regional names: World Meteorological Organization. Idai: UN OCHA reports, 2019.',
    check: [['The calmest part of a mature cyclone is the', ['eye', 'eye wall', 'rain band', 'front']], ['A typhoon is', ['the same kind of storm as a cyclone', 'a tornado', 'a winter front', 'a sea current']]],
    lesson: { title: 'Cyclones', both: 1, notes: ['Warm sea, spin and calm eye.', 'Storm surge and floods kill most.', 'Warnings save lives.'], quiz: [['A cyclone weakens over', 'land', ['warm sea', 'the eye', 'humid air']], ['Sea water pushed ashore is', 'storm surge', ['upwelling', 'runoff', 'backwash']], ['Near the equator cyclones rarely form because', 'there is too little spin', ['sea is cold', 'no water', 'too many mountains']]] },
    exams: [
      ['x-cd1', 4, ['C12 Tropical cyclones'], 'Formation', 'Give four conditions needed for a tropical cyclone to form.', ['Sea of about 26.5 °C or more (1)', 'Away from the equator (1)', 'Moist rising air (1)', 'Little wind shear (1)']],
      ['x-cd2', 3, ['C12 Tropical cyclones'], 'Structure', 'Contrast the eye and the eye wall.', ['Eye: calm and clear (1)', 'Air sinks in the eye (1)', 'Eye wall: strongest wind and rain (1)']],
      ['x-cd3', 3, ['C12 Tropical cyclones'], 'Management', 'Give three ways to reduce harm from a cyclone.', ['Early warning (1)', 'Evacuation and shelters (1)', 'Stronger buildings or flood defences (1)']]
    ]
  }));
})();
