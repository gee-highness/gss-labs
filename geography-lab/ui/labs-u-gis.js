(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoExtend('gis', {
    title: 'How a GIS stores, buffers and asks',
    model: body => {
      body.append(h('p', {}, 'The same river as vector data (a line of points) or raster data (a grid of cells). Change the cell size.'));
      const cv = canvas('gi2-cv', 400, 200, 'River as vector and raster data'), s = h('select', { id: 'gi-cell' }, ...[['0', 'Vector: line and points'], ['10', 'Raster: small cells'], ['25', 'Raster: medium cells'], ['50', 'Raster: large cells']].map(([v, t]) => h('option', { value: v, text: t })));
      const pts = [[10, 30], [90, 60], [150, 130], [240, 110], [310, 160], [390, 175]];
      const draw = () => { const x = cv.getContext('2d'), c = +s.value; x.fillStyle = '#f4f1e1'; x.fillRect(0, 0, 400, 200);
        if (c) { x.fillStyle = '#2f7de1'; const seen = new Set(); for (let i = 1; i < pts.length; i++) for (let t = 0; t <= 1; t += 0.01) seen.add(Math.floor((pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t) / c) + ',' + Math.floor((pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t) / c)); for (const k of seen) { const [a, b] = k.split(',').map(Number); x.fillRect(a * c, b * c, c - 1, c - 1); } }
        else { x.strokeStyle = '#2f7de1'; x.lineWidth = 3; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); x.fillStyle = '#c0392b'; for (const [a, b] of pts) { x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); } } };
      s.onchange = draw; body.append(h('label', {}, 'Data model ', h('br'), s), h('div', { class: 'mapwrap' }, cv)); draw();
      body.append(h('h4', { text: 'Buffer a river' }), h('p', {}, 'A buffer is a zone of fixed width round a feature. No building may be allowed inside it.'));
      geoCalc(body, [['gi-len', 'River length (km, straight)', 1, 0, 1000], ['gi-w', 'Buffer width on each side (m)', 100, 0, 5000]], (l, w) => `Buffer area: about ${M.bufferKm2(l, w).toFixed(3)} km², counting the rounded ends.`);
      body.append(h('h4', { text: 'Ask a question of the attribute data' }));
      const PLOTS = [['Plot A', 'maize', 4], ['Plot B', 'sugar cane', 12], ['Plot C', 'maize', 1], ['Plot D', 'grazing', 20]];
      geoPick(body, 'gi-q', 'Query', [['All plots', () => true], ['Crop is maize', p => p[1] === 'maize'], ['Larger than 3 hectares', p => p[2] > 3], ['Maize AND larger than 3 hectares', p => p[1] === 'maize' && p[2] > 3]], ([, f]) => window.GEO.table(['Plot', 'Use', 'Hectares'], PLOTS.filter(f)));
    },
    cards: [
      ['Remote sensing', ['Remote sensing is collecting information without touching the object, from aircraft or satellites.', 'Spatial resolution is the ground size of one pixel. Smaller pixels show more detail.', 'Spectral resolution is how many separate bands, or colours, a sensor records.', 'Tone, texture and shape help to identify what the image shows.']],
      ['Vector, raster and attributes', ['Spatial objects in vector data are points, lines, nodes and areas (polygons).', 'A node is a point where lines start, end or join.', 'Raster data is a grid of cells, each with one value.', 'Attribute data describes a feature, such as a road’s name or surface.']],
      ['Layers, buffering and querying', ['Data layering stacks themes such as rivers, roads and soils over one another.', 'Buffering draws a zone at a set distance round a feature.', 'Querying asks the data a question and picks out the features that fit.']],
      ['Looking after data', ['Data integration joins data from different sources in one system.', 'Data standardisation makes everyone use the same formats, units and names.', 'Data sharing lets others use it, which saves collecting it twice.', 'Data security protects it from loss, theft and wrong changes, with passwords and backups.']],
      ['Paper GIS', ['Trace each theme on its own see-through sheet with the same border and scale.', 'Lay the sheets over one another to find places that meet every condition.']]
    ],
    lesson: { title: 'GIS and remote sensing', notes: ['Vector uses points, lines and areas; raster uses cells.', 'Buffer, query and overlay answer questions.', 'Standard formats and security keep data useful.'], quiz: [['Smaller pixels mean', 'finer spatial resolution', ['more bands', 'less detail', 'a buffer']], ['A road’s name is', 'attribute data', ['raster data', 'a node', 'a buffer']], ['A zone 100 m round a river is', 'a buffer', ['a query', 'a pixel', 'a key']]] },
    exams: [
      ['x-gi1', 3, ['C10 Map skills, GIS, fieldwork'], 'Spatial objects', 'What is remote sensing? Name two spatial objects used in vector data.', ['Collecting information from a distance, as from a satellite (1)', 'Any one of point, line, node, polygon (1)', 'A second one of these (1)']],
      ['x-gi2', 3, ['C11 Map skills'], 'Resolution', 'Explain spatial and spectral resolution, and which would show single houses.', ['Spatial resolution is the ground size of a pixel (1)', 'Spectral resolution is the number of bands recorded (1)', 'Fine spatial resolution shows single houses (1)']],
      ['x-gi3', 3, ['C12 Map skills and GIS'], 'Buffering', 'A clinic plans no dumping near a river. Explain how buffering and querying in a GIS would help.', ['Draw a buffer of set width round the river (1)', 'Query which dump sites or plots fall inside it (1)', 'The result can be mapped and checked before deciding (1)']],
      ['x-gi4', 3, ['C12 Map skills and GIS'], 'Data care', 'Explain data standardisation, data sharing and data security.', ['Standardisation: same formats and units (1)', 'Sharing: others may use the data, saving cost (1)', 'Security: protecting data from loss or misuse (1)']]
    ]
  });
})();
