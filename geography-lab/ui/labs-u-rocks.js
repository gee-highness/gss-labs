(function () {
  const { h, canvas } = window.GEO;
  geoLab('rocks', 'Rocks and the landforms they make', { eswatini: 'geomorphology: rocks and relief', caps: 'geomorphology: rocks, structural landforms and igneous features' }, geoUnit('rocks', {
    intro: 'Hard layers stand out as softer ones wear away. Tilt the layers and watch the landform change.',
    model: body => {
      const cv = canvas('rk-cv', 400, 200, 'Landform'), say = h('p', { role: 'status' }), s = h('select', { id: 'rk-s' }, ...['Flat: mesa', 'Flat: butte', 'Flat: conical hill', 'Gentle tilt: cuesta', 'Steep tilt: hogsback'].map((t, i) => h('option', { value: i, text: t })));
      const P = [[[0, 170], [90, 165], [110, 70], [290, 70], [310, 165], [400, 170]], [[0, 170], [160, 165], [175, 70], [225, 70], [240, 165], [400, 170]], [[0, 170], [130, 168], [200, 80], [270, 168], [400, 170]], [[0, 170], [130, 165], [150, 80], [360, 165], [400, 170]], [[0, 170], [160, 165], [200, 50], [245, 165], [400, 170]]];
      const TEXT = ['A wide flat-topped hill, wider than it is high, capped by hard rock.', 'Scarp retreat has shrunk the mesa: a butte is taller than it is wide.', 'The hard cap is gone, leaving a pointed or rounded conical hill.', 'A cuesta has a steep scarp slope facing against the dip, and a gentle dip slope.', 'A hogsback is a homoclinal ridge with two steep sides.'];
      const draw = () => { const k = +s.value, x = cv.getContext('2d'); x.fillStyle = '#dbeafe'; x.fillRect(0, 0, 400, 200); x.fillStyle = '#c9a36a'; x.beginPath(); P[k].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.lineTo(400, 200); x.lineTo(0, 200); x.fill(); if (k !== 2) { x.strokeStyle = '#5b3a29'; x.lineWidth = 6; x.beginPath(); const c = P[k]; if (k < 2) { x.moveTo(...c[2]); x.lineTo(...c[3]); } else { x.moveTo(...c[2]); x.lineTo(...c[k === 3 ? 3 : 1]); } x.stroke(); } say.textContent = TEXT[k]; cv.setAttribute('aria-label', TEXT[k]); };
      s.onchange = draw; body.append(h('label', {}, 'Layers ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
    },
    cards: [
      ['Three rock families', ['Igneous rock cools from magma, such as granite and basalt.', 'Sedimentary rock forms from layers, such as sandstone and shale.', 'Metamorphic rock is changed by heat or pressure without melting, such as marble and slate.', 'The rock cycle moves material between them by weathering, erosion, burial and melting.']],
      ['Horizontal layers', ['Mesa, butte and conical hill form by scarp retreat.', 'A canyon is a deep, steep-sided valley cut through layers. A basaltic plateau is a high land of lava layers, as in Lesotho.']],
      ['Tilted layers', ['Cuesta: scarp slope and dip slope. A homoclinal ridge tilts one way.', 'A ring of cuestas with layers dipping in is a cuesta basin. Dipping out, it is a cuesta dome.']],
      ['Igneous features', ['Batholith: a huge body of magma cooled deep down. Laccolith: a dome that pushes layers up. Lopolith: saucer shaped.', 'Dyke: a sheet cutting across layers. Sill: a sheet along layers. A volcanic pipe is a tube that fed a volcano.', 'Erosion can expose a granite dome or a tor, a pile of rounded blocks. Eswatini has granite domes.']],
      ['South African features', ['The Karoo has flat layers with dolerite, making mesas and buttes.', 'Table Mountain is flat-topped hard sandstone.']]
    ],
    source: 'Standard textbook definitions; angle limits differ between books, so none are given.',
    check: [['A dyke is a sheet of rock that', ['cuts across rock layers', 'lies along layers', 'is a valley', 'is a river']], ['A cuesta has', ['a scarp slope and a dip slope', 'two equal flat sides', 'no slope', 'a crater']]],
    lesson: { title: 'Rocks and landforms', both: 1, notes: ['Igneous, sedimentary, metamorphic.', 'Flat layers: mesa, butte.', 'Tilted layers: cuesta, hogsback.'], quiz: [['Marble is', 'metamorphic', ['igneous', 'sedimentary', 'soil']], ['A mesa compared with a butte is', 'wider', ['narrower', 'pointed', 'underground']], ['Granite forms by', 'slow cooling underground', ['settling in seas', 'pressure without magma', 'evaporation']]] },
    exams: [
      ['x-rk1', 3, ['C10 Rocks and the rock cycle'], 'Rock types', 'Name the three rock families and how one forms.', ['Igneous and sedimentary (1)', 'Metamorphic (1)', 'Correct formation of one (1)']],
      ['x-rk2', 4, ['C10 Rocks and the rock cycle'], 'Cycle', 'Describe how an igneous rock could become sedimentary and then metamorphic.', ['Weathering breaks it (1)', 'Erosion carries and deposits it (1)', 'Layers are compacted and cemented (1)', 'Heat and pressure change it (1)']],
      ['x-rk3', 3, ['C10 Rocks and the rock cycle'], 'Intrusions', 'Explain batholith, dyke and pipe.', ['Very large deep body (1)', 'Sheet cutting across layers (1)', 'Tube that fed a volcano (1)']],
      ['x-rk4', 3, ['C11 Horizontal and inclined strata'], 'Scarp retreat', 'Explain how a mesa becomes a butte and a conical hill.', ['Weathering and erosion wear back the steep sides (1)', 'The flat top shrinks to a butte (1)', 'The hard cap is lost, leaving a conical hill (1)']],
      ['x-rk5', 3, ['C11 Horizontal and inclined strata'], 'Cuesta', 'Describe a cuesta and name a steeper form.', ['Gentle dip slope (1)', 'Steep scarp slope (1)', 'Hogsback (1)']],
      ['x-rk6', 3, ['C11 Horizontal and inclined strata'], 'Domes and basins', 'Distinguish a cuesta dome from a cuesta basin.', ['Dome: layers dip outwards (1)', 'Basin: layers dip inwards (1)', 'Scarps face inwards in a dome and outwards in a basin (1)']],
      ['x-rk7', 3, ['C11 Massive igneous rocks'], 'Shapes', 'Contrast a laccolith, a lopolith and a dyke.', ['Laccolith domes layers upward (1)', 'Lopolith is saucer shaped (1)', 'Dyke cuts across (1)']],
      ['x-rk8', 3, ['C11 Massive igneous rocks'], 'Granite domes', 'How is a granite dome exposed?', ['Magma cools deep underground (1)', 'Overlying rock is eroded away (1)', 'The granite peels in sheets, rounding it (1)']],
      ['x-rk9', 3, ['C11 Massive igneous rocks'], 'Tors', 'Explain how a tor forms.', ['Granite has joints (1)', 'Water weathers along the joints (1)', 'Loose material is removed, leaving blocks (1)']]
    ]
  }));
})();
