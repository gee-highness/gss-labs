(function () {
  const M = window.GEO_MODEL;
  geoLab('coastmanage', 'Coastal landforms and management', { eswatini: 'coasts: processes, landforms and management', caps: 'geomorphology: coastal processes and management' }, geoUnit('coastmanage', {
    intro: 'Sand moves along a beach. A groyne traps it on one side and starves the other.',
    model: body => {
      geoCalc(body, [['cm-w', 'Beach width before (m)', 40, 0, 1000], ['cm-g', 'Sand trapped, as width gained (m)', 10, 0, 1000]], (w, g) => { const r = M.groyne(w, g); return [`Side the sand comes from: ${r.updrift} m.`, `Other side: ${r.downdrift} m.`]; });
      geoPick(body, 'cm-s', 'Stage of a headland', [['1 Crack', 'Waves attack joints in the headland.'], ['2 Cave', 'The crack widens into a cave.'], ['3 Arch', 'Caves break right through.'], ['4 Stack', 'The arch roof falls, leaving a pillar.'], ['5 Stump', 'The stack wears down to a stump.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['Waves', ['Constructive waves are low with a strong swash; they build beaches.', 'Destructive waves are tall with a strong backwash; they remove them.', 'Wave refraction bends waves to the shape of the coast, focusing energy on headlands.', 'Longshore drift moves sand along the shore.']],
      ['Erosion and deposition', ['A wave-cut platform is left as a cliff retreats.', 'A spit is a finger of sand joined at one end. A sand bar crosses a bay.', 'Sand dunes form where wind piles dry sand and grasses trap it.']],
      ['Coast types', ['A discordant coast has rock bands meeting the sea at an angle, making headlands and bays.', 'On a concordant coast the bands run along the shore.']],
      ['Living coasts', ['A coral reef needs warm, clear, shallow sea. Mangrove trees grow in tropical tidal mud. Both break waves.']],
      ['Management', ['Hard engineering: sea walls, groynes, rock armour. It works but is costly and can move the problem.', 'Soft engineering: beach nourishment, dune planting, managed retreat.']]
    ],
    source: 'Sand budget: what one stretch gains, another loses.',
    check: [['A spit on a coast is', ['a ridge of sand joined at one end', 'a sea cave', 'a cliff', 'a coral']], ['Planting dunes is', ['soft engineering', 'hard engineering', 'mining', 'refraction']]],
    lesson: { title: 'Coasts', both: 1, notes: ['Two wave types.', 'Cave, arch, stack, stump.', 'Hard and soft engineering.'], quiz: [['A strong backwash belongs to', 'destructive waves', ['constructive waves', 'tides only', 'dunes']], ['Waves bend towards', 'headlands', ['bays only', 'rivers', 'clouds']], ['Adding sand to a beach is', 'nourishment', ['a groyne', 'a sea wall', 'refraction']]] },
    exams: [
      ['x-cm1', 4, ['IG 2 Changing coastal environments'], 'Spit', 'Explain how a spit forms.', ['Longshore drift carries sand (1)', 'The coast changes direction (1)', 'Sand is deposited into open water (1)', 'Wind or waves may curve the end (1)']],
      ['x-cm2', 3, ['IG 2 Changing coastal environments'], 'Engineering', 'Compare hard and soft engineering with one example each.', ['Hard: built structure such as a sea wall (1)', 'Soft: works with nature, such as dune planting (1)', 'A cost or benefit of one (1)']],
      ['x-cm3', 3, ['IG 2 Changing coastal environments'], 'Reefs and mangroves', 'Give two benefits of mangroves or reefs and one threat.', ['Break waves and protect the shore (1)', 'Nursery for fish or tourism (1)', 'Clearing, pollution or warming sea (1)']]
    ]
  }));
})();
