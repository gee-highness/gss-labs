(function () {
  const M = window.GEO_MODEL;
  geoExtend('contours', {
    title: 'Relief symbols, landforms and vertical exaggeration',
    model: body => {
      body.append(window.GEO.h('p', {}, 'A cross-section uses one scale along and another scale up. Type both to see how much taller the hills look than they are.'));
      geoCalc(body, [['ct-m', 'Metres shown by 1 cm up the side', 100, 1, 10000], ['ct-h', 'Map scale 1 :', 50000, 1000, 1000000, 1000]], (m, s) => `Vertical exaggeration: ${+M.exaggeration(1, m, s).toFixed(2)} times.`);
    },
    cardsTitle: 'What to know',
    cards: [
      ['Ways a map shows height', ['A contour line joins places of equal height above sea level.', 'A spot height is a dot with its height written beside it.', 'A trigonometrical station, or trig beacon, is a surveyed point. It is often a triangle on a hill top.', 'A bench mark is a height mark fixed on a wall, rock or post.', 'Layer colouring gives each band of height its own colour.', 'Hachures are short lines that point down the slope. Closer, heavier lines mean a steeper slope.']],
      ['Valley or spur?', ['A spur is a tongue of high ground. A river valley is a long low strip with a river.', 'In a valley the contour V points uphill, towards the source.', 'On a spur the contour V points downhill.', 'Even spaced contours show an even slope. Closer contours show a steeper one, wider ones a gentle one.']],
      ['Topographic and orthophoto maps', ['A topographic map draws features with symbols and shows height with contours.', 'An orthophoto map is an air photograph corrected to a true scale, with contours and names added.', 'South African topographic maps are at 1:50 000. Orthophoto maps are at 1:10 000.', 'Both carry a line scale and a ratio scale. Coordinates are read from their edges.']],
      ['Settlement patterns on a map', ['Nucleated: buildings bunched together, often at a crossroads or water point.', 'Linear: buildings in a line along a road, river or valley.', 'Dispersed: single farms spread far apart.']]
    ],
    check: null,
    lesson: { title: 'Landforms and relief on maps', both: 1, notes: ['Contour V points uphill in a valley and downhill on a spur.', 'Vertical exaggeration = vertical scale ÷ horizontal scale.'], quiz: [['In a river valley the contour V points', 'uphill', ['downhill', 'north', 'to the sea only']], ['Short lines drawn down a slope are', 'hachures', ['contours', 'bench marks', 'eastings']], ['1 cm for 100 m on a 1:50 000 map exaggerates', '5 times', ['2 times', '50 times', 'not at all']]] },
    exams: [
      ['x-ct1', 3, ['EG Relief'], 'Methods of showing relief', 'Describe how (a) contours, (b) layer colouring and (c) a trigonometrical station show relief.', ['(a) Lines joining places of equal height (1)', '(b) Each height band has its own colour (1)', '(c) A surveyed point, marked with its exact height (1)']],
      ['x-ct2', 3, ['EG Relief'], 'Valley and spur', 'Explain how you tell a river valley from a spur using contours.', ['In a valley the contour V points uphill (1)', 'On a spur it points downhill, towards lower ground (1)', 'A river or stream usually lies along the valley (1)']],
      ['x-ct3', 3, ['EG Relief'], 'Gradient', 'Two points are 1.5 km apart. One is at 420 m and the other at 570 m. Calculate the gradient as 1 in X.', ['Height difference 150 m (1)', 'Distance 1500 m (1)', 'Gradient 1 in 10 (1)']],
      ['x-ct4', 3, ['C9 Topographic and orthophoto maps'], 'Two kinds of map', 'Give two differences between a topographic map and an orthophoto map, and one thing both show.', ['One is drawn with symbols, the other is a corrected photograph (1)', 'Orthophoto maps are at a larger scale, 1:10 000 against 1:50 000 (1)', 'Both show height with contours (1)']],
      ['x-ct5', 3, ['C9 Topographic and orthophoto maps'], 'Slopes and settlement', 'Describe the contours of a steep slope and a gentle slope, and name the settlement pattern of houses along one road.', ['Steep: contours close together (1)', 'Gentle: contours far apart (1)', 'Linear pattern (1)']],
      ['x-ct6', 3, ['C9 Topographic and orthophoto maps', 'C11 Map skills'], 'Vertical exaggeration', 'A cross-section uses 1 cm for 50 m upwards. The map scale is 1:50 000. Calculate the vertical exaggeration and say what it does.', ['Vertical scale 1:5000 (1)', '50 000 ÷ 5000 = 10 times (1)', 'Heights look ten times taller than they are compared with distance (1)']],
      ['x-ct7', 3, ['C12 Map skills and GIS'], 'Intervisibility', 'Explain how a cross-section shows whether one place can be seen from another, and why exaggeration is used.', ['Draw a straight sight line between the two points (1)', 'If land rises above the line, the view is blocked (1)', 'Exaggeration makes small height changes visible (1)']]
    ]
  });
})();
