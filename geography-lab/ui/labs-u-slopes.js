(function () {
  geoLab('slopes', 'Slopes, mass movement and soil care', { eswatini: 'weathering, slopes and soil erosion', caps: 'geomorphology: weathering, slopes, mass movement and soil erosion' }, geoUnit('slopes', {
    intro: 'Rock breaks, material creeps or slides, and soil washes away. Choose a process.',
    model: body => geoPick(body, 'sl-p', 'Process', [['Physical weathering', 'Rock breaks without chemical change: heating and cooling, or ice widening cracks.'], ['Chemical weathering', 'Water and acids change minerals. It is fastest where warm and wet.'], ['Biological weathering', 'Roots split rock; organisms add acids.'], ['Soil creep', 'Very slow downhill movement. Fences and posts lean.'], ['Solifluction', 'Waterlogged soil flows slowly, often over frozen ground.'], ['Sheet erosion', 'A thin layer of soil washes off evenly. Rills and then dongas follow.']], ([, t]) => window.GEO.h('p', { text: t })),
    cards: [
      ['Parts of a slope', ['Crest at the top, free face, talus of fallen rock, and the pediment, a gentle rock slope at the foot.', 'Convex and concave slopes bulge out or curve in.']],
      ['Mass movement', ['Creep and solifluction are slow. Mudflows, slides and rockfalls are fast.', 'Water, steepness, weak rock and clearing plants set them off.']],
      ['Keeping soil', ['Windbreaks of trees slow the wind.', 'Crop rotation keeps soil fertile and covered.', 'Contour ploughing, terraces, grass strips and mulch slow water.', 'Fill small gullies early.']]
    ],
    source: 'Standard textbook definitions.',
    check: [['The slowest mass movement is', ['soil creep', 'rockfall', 'mudflow', 'landslide']], ['Talus is the name for', ['fallen rock at the foot of a cliff', 'a plant', 'the hill top', 'a river']]],
    lesson: { title: 'Slopes and soil', both: 1, notes: ['Weathering breaks; erosion removes.', 'Slow and fast movements.', 'Cover protects soil.'], quiz: [['Ice widening cracks is', 'physical weathering', ['chemical weathering', 'erosion by rivers', 'creep']], ['Trees planted against wind are', 'windbreaks', ['terraces', 'dongas', 'talus']], ['The top of a slope is the', 'crest', ['pediment', 'talus', 'delta']]] },
    exams: [
      ['x-sl1', 3, ['C9 Surface forces'], 'Weathering', 'Name the three kinds of weathering with one example each.', ['Physical: freeze and thaw or heating (1)', 'Chemical: solution or oxidation (1)', 'Biological: roots or animals (1)']],
      ['x-sl2', 3, ['C9 Surface forces'], 'Weathering or erosion', 'What is the difference between weathering and erosion?', ['Weathering breaks rock where it is (1)', 'Erosion removes it (1)', 'Using water, wind, ice or gravity (1)']],
      ['x-sl3', 2, ['C9 Surface forces'], 'Soil care', 'Give two ways to stop soil erosion.', ['A first way, such as contour ploughing (1)', 'A second way, such as keeping plant cover (1)']],
      ['x-sl4', 4, ['C11 Slopes'], 'Elements', 'Name the four slope elements from top to bottom.', ['Crest (1)', 'Free face (1)', 'Talus (1)', 'Pediment (1)']],
      ['x-sl5', 3, ['C11 Slopes'], 'Shapes', 'Contrast convex and concave slopes and say where each is common.', ['Convex bulges outward, common near crests (1)', 'Concave curves inward (1)', 'Concave is common near the base (1)']],
      ['x-sl6', 2, ['C11 Slopes'], 'Pediment', 'What is a pediment?', ['A gentle rock slope (1)', 'At the foot of a retreating hill slope (1)']],
      ['x-sl7', 3, ['C11 Mass movement'], 'Creep', 'Give three signs of soil creep.', ['Tilted posts (1)', 'Bent tree trunks (1)', 'Soil piled behind walls or small terraces (1)']],
      ['x-sl8', 3, ['C11 Mass movement'], 'Triggers', 'Explain why heavy rain can start a landslide.', ['Water adds weight (1)', 'It lowers friction and cohesion (1)', 'The slope can no longer hold (1)']],
      ['x-sl9', 2, ['C11 Mass movement'], 'Solifluction', 'What is solifluction?', ['Slow flow of saturated soil (1)', 'Common over frozen ground (1)']],
      ['x-sl10', 3, ['C11 Soil and erosion'], 'Sheet erosion', 'Explain sheet erosion and why it is dangerous.', ['A thin layer removed evenly (1)', 'Hard to notice (1)', 'Fertile topsoil is lost, leading to gullies (1)']],
      ['x-sl11', 3, ['C11 Soil and erosion'], 'Control', 'Explain how windbreaks and crop rotation help.', ['Windbreaks reduce wind speed (1)', 'Rotation keeps soil structure and nutrients (1)', 'Cover holds soil (1)']],
      ['x-sl12', 3, ['C11 Soil and erosion'], 'Human causes', 'Give three human causes of soil erosion.', ['Overgrazing (1)', 'Clearing plants (1)', 'Ploughing up and down slopes (1)']]
    ]
  }));
})();
