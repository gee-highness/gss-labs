(function () {
  const { h, canvas } = window.GEO;
  // One invented place drawn four ways: the same hill, river, dam, road and houses every time.
  const HOUSES = [[250, 215], [275, 210], [262, 235], [300, 222], [288, 245], [315, 205], [240, 190], [330, 232]];
  function scene(cv, view) {
    const x = cv.getContext('2d'), w = 480, hh = 320, photo = view !== 'map', tilt = view === 'oblique';
    const P = (a, b) => tilt ? [w / 2 + (a - w / 2) * (0.55 + 0.45 * b / hh), 70 + b * 0.72] : [a, b];
    const path = (pts, close) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...P(...p)) : x.moveTo(...P(...p))); if (close) x.closePath(); };
    x.fillStyle = tilt ? '#bcd7ee' : '#fff'; x.fillRect(0, 0, w, hh);
    path([[0, 0], [w, 0], [w, hh], [0, hh]], true); x.fillStyle = photo ? '#8a9a5b' : '#f4f1e1'; x.fill();
    path([[320, 40], [470, 40], [470, 150], [320, 150]], true); x.fillStyle = photo ? '#6e5a3c' : '#e9e2c4'; x.fill();
    for (let i = 0; i < 9; i++) { path([[330, 50 + i * 11], [460, 50 + i * 11]]); x.strokeStyle = photo ? '#9a845c' : '#b7ab7c'; x.lineWidth = 1; x.stroke(); }
    for (let i = 0; i < 60; i++) { const [a, b] = P(20 + (i * 37) % 130, 25 + (i * 53) % 95); x.fillStyle = photo ? '#2f4a24' : '#5c9c4a'; x.beginPath(); x.arc(a, b, photo ? 4 + i % 3 : 2, 0, 7); x.fill(); }
    path([[60, 0], [110, 90], [150, 170], [170, 250], [215, 320]]); x.strokeStyle = photo ? '#2c4a57' : '#2f7de1'; x.lineWidth = photo ? 7 : 3; x.stroke();
    path([[115, 95], [190, 105], [165, 170], [146, 165]], true); x.fillStyle = photo ? '#1f3640' : '#9cc7f0'; x.fill();
    path([[0, 270], [200, 225], [280, 222], [480, 180]]); x.strokeStyle = photo ? '#d8cfc0' : '#c0392b'; x.lineWidth = photo ? 5 : 3; x.stroke();
    for (const [a, b] of HOUSES) { const [p, q] = P(a, b); if (tilt) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(p + 3, q - 4, 12, 9); x.fillStyle = '#d9d4cc'; x.fillRect(p - 4, q - 12, 10, 12); x.fillStyle = '#8c3b2e'; x.fillRect(p - 5, q - 15, 12, 4); } else { if (photo) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(p - 1, q - 1, 11, 9); } x.fillStyle = photo ? '#e6e1d8' : '#222'; x.fillRect(p - 4, q - 4, photo ? 10 : 7, photo ? 8 : 7); } }
    if (view === 'ortho') { x.strokeStyle = '#ffd34d'; x.lineWidth = 1.2; for (const r of [25, 45, 65]) { x.beginPath(); x.ellipse(395, 95, r * 1.2, r * 0.8, 0, 0, 7); x.stroke(); } x.fillStyle = '#fff'; x.font = 'bold 12px sans-serif'; x.fillText('1040', 392, 98); x.fillText('Dam', 140, 130); }
    if (view === 'map') { x.strokeStyle = '#a0522d'; x.lineWidth = 1; for (const r of [25, 45, 65]) { x.beginPath(); x.ellipse(395, 95, r * 1.2, r * 0.8, 0, 0, 7); x.stroke(); } x.fillStyle = '#222'; x.font = '12px sans-serif'; x.fillText('1040', 392, 98); x.fillText('Dam', 128, 130); x.fillText('Cultivation', 345, 165); x.fillText('Woodland', 40, 135); x.fillText('Settlement', 245, 268); }
    cv.setAttribute('aria-label', { map: 'Topographic map of a village with a hill, river, dam, road, woodland and fields', vertical: 'Vertical air photograph of the same village, seen from straight above', ortho: 'Orthophoto of the village with yellow contour lines and names', oblique: 'Oblique air photograph of the village, seen at a slant with the sides of houses showing' }[view]);
  }
  geoLab('mapread', 'Reading maps and photographs', { eswatini: 'map skills: symbols, photographs and sketches', caps: 'mapwork: oblique and vertical photographs, orthophoto maps' }, geoUnit('mapread', {
    intro: 'Look at one village four ways. Change the view and match each feature. The place is invented.',
    model: body => {
      const cv = canvas('mr-cv', 480, 320, 'Village'), say = h('p', { role: 'status' });
      const TEXT = { map: 'Map: symbols and labels. Nothing hides anything, and the scale is the same everywhere.', vertical: 'Vertical photograph: the camera points straight down. There are no labels. Shapes look like a plan.', ortho: 'Orthophoto map: a vertical photograph corrected to one scale, with contours and names added.', oblique: 'Oblique photograph: the camera points at a slant. You see the sides of houses. Far things look smaller.' };
      const s = h('select', { id: 'mr-view', onchange: () => show() }, ...[['map', 'Topographic map'], ['vertical', 'Vertical photograph'], ['ortho', 'Orthophoto map'], ['oblique', 'Oblique photograph']].map(([v, t]) => h('option', { value: v, text: t })));
      const show = () => { scene(cv, s.value); say.textContent = TEXT[s.value]; };
      body.append(h('label', {}, 'View ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); show();
    },
    cards: [
      ["Kinds of map", ["A physical map shows relief and water. A population map shows where people live. A weather map shows pressure and fronts.", "Survey maps and atlas maps differ in scale and detail.", "To orient a map, turn it until its north matches north on a compass.", "Try drawing a large-scale plan of your school, with a scale, a key and a north arrow."]],
      ['Kinds of symbol', ['A point symbol marks one spot, such as a school or a spring.', 'A linear symbol follows a line, such as a road, railway or river.', 'An area symbol fills a patch, such as woodland or cultivation.', 'The key, or legend, explains every symbol. The map also needs a title and a scale.']],
      ['Landforms a map shows', ['A ridge is a long narrow high area. A plateau is high flat land with steep edges.', 'A scarp is a long steep slope. Its contours are packed close in a band.']],
      ['Large-scale and small-scale', ['A large-scale map or plan shows a small area in great detail, such as 1:2 500.', 'A small-scale map shows a large area with less detail, such as 1:1 000 000.']],
      ['Reading photographs', ['Vertical and oblique photographs are the two kinds of air photograph.', 'Tone is how light or dark something is. Deep water often looks dark.', 'Texture is how rough or smooth it looks. A forest looks rough; a mown field looks smooth.', 'Shadow shows height and shape, and helps find tall buildings and trees.']],
      ['Annotated sketches', ['Draw a frame and the main lines first, such as hills, rivers and roads.', 'Add short labels that explain, not just name: “flat land beside the road, used for houses”.', 'An annotated sketch leaves out small detail on purpose.']],
      ['Relief and settlement', ['People often build on gentle, well drained land near water and routes.', 'Steep slopes and flood-prone valley floors often have few buildings.', 'Roads and railways often follow valleys and go round steep hills.', 'These are links, not rules. Mines or history can put a town in a hard place.']]
    ],
    source: 'Symbols here are the app’s own drawing. For examinations, learn the key on your official 1:50 000 sheet.',
    check: [['An oblique photograph is taken', ['at a slant to the ground', 'straight down', 'from a satellite only', 'at night only']], ['A road is shown by', ['a linear symbol', 'a point symbol', 'an area symbol', 'a contour']]],
    lesson: { title: 'Maps and air photographs', both: 1, notes: ['Vertical means straight down; oblique means at a slant.', 'An orthophoto is corrected to one scale and has contours.', 'Read tone, texture, shape and shadow.'], quiz: [['Which view shows the sides of buildings?', 'oblique photograph', ['vertical photograph', 'topographic map', 'sketch map']], ['Woodland on a map is shown by', 'an area symbol', ['a point symbol', 'a line scale', 'an easting']], ['A rough texture on a photograph may be', 'forest', ['still water', 'a tar road', 'a sports field']]] },
    exams: [
      ['x-mr1', 3, ['EG Features of a map'], 'Symbols', 'Give one example each of a point, a linear and an area symbol.', ['Point: school, spring or trig station (1)', 'Linear: road, railway, river or power line (1)', 'Area: woodland, cultivation, marsh or dam (1)']],
      ['x-mr2', 3, ['EG Features of a map'], 'Parts of a map', 'Why does a map need a key, a scale and a north arrow?', ['The key explains the symbols (1)', 'The scale lets the reader find real distances (1)', 'The north arrow lets the reader give directions (1)']],
      ['x-mr3', 3, ['EG Features of a map'], 'Landforms and plans', 'Describe how a scarp and a plateau look on a contour map, and say what a large-scale plan shows.', ['Scarp: a band of close contours (1)', 'Plateau: few contours on high land, with close ones at its edge (1)', 'A large-scale plan shows a small area in great detail (1)']],
      ['x-mr4', 3, ['EG Physical and human features on maps and photographs', 'C8 Settlement'], 'Two photographs', 'Give two differences between a vertical and an oblique photograph, and one use of either.', ['Vertical looks straight down; oblique looks at a slant (1)', 'Scale is nearly even on a vertical photo but shrinks into the distance on an oblique one (1)', 'A sensible use, such as mapping (vertical) or showing the shape of buildings and hills (oblique) (1)']],
      ['x-mr5', 3, ['EG Physical and human features on maps and photographs'], 'Relief and settlement', 'Suggest two ways relief can affect where people settle, and give one reason settlement may not follow relief.', ['Gentle land is easier to build on and farm (1)', 'Steep slopes or flood plains are often avoided (1)', 'A mine, a road, water or history may matter more (1)']],
      ['x-mr6', 3, ['EG Physical and human features on maps and photographs'], 'Annotated sketch', 'Describe how to make an annotated sketch from a photograph.', ['Draw a frame and the main outlines (1)', 'Keep only the important physical and human features (1)', 'Add labels that explain each feature (1)']],
      ['x-mr7', 3, ['C8 Settlement'], 'Land use on a photograph', 'How could you tell a residential area from an industrial area on an air photograph?', ['Houses are small, many and set along streets (1)', 'Industry has large flat roofs (1)', 'Industry often has yards, rail lines, tanks or chimneys (1)']],
      ['x-mr8', 2, ['C8 Settlement'], 'Communication pattern', 'What does the pattern of roads and railways on a map tell you about a town?', ['It shows how the town connects to other places (1)', 'Where routes meet, services and trade often grow (1)']]
    ]
  }));
})();
