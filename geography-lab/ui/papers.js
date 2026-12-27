// Practice papers built from the app's own questions. Marks and time follow the official paper; the layout is simpler.
(function () {
  const k = (p, names) => names.split('|').map(n => p + ' ' + n);
  const igPhys = k('IG', '1 Changing river environments|2 Changing coastal environments|3 Changing ecosystems (Antarctic and tropical rainforest)|4 Tectonic hazards|5 Climate change');
  const igHuman = k('IG', '6 Changing populations|7 Changing towns and cities|8 Development|9 Changing economies|10 Resource provision');
  const egMap = k('EG', 'Features of a map|Distance and area|Location|Direction|Relief|Physical and human features on maps and photographs'), egData = k('EG', 'Research methods|Presenting data|Interpreting data');
  const egPhys = k('EG', 'Plates and landforms|River processes and landforms|Weather and climate (no weather station or clouds)|Climatic regions and biomes|Climate change|Marine processes');
  const egPeople = k('EG', 'Rural settlements|Urban settlements|Population|Pandemics, HIV and AIDS'), egEcon = k('EG', 'Agriculture|Industry|Tourism|Energy resources|Mining|Sustainable development');
  const maps = [...k('C10', 'Map skills, GIS, fieldwork'), ...k('C11', 'Map skills'), ...k('C12', 'Map skills and GIS')];
  const c10a = k('C10', 'Atmosphere: structure, heating, ozone|Moisture, clouds and rain|Synoptic weather maps|Floods|Water in the world|Oceans|Water management in South Africa'), c10b = k('C10', 'Rocks and the rock cycle|Plate tectonics|Folding and faulting|Earthquakes|Volcanoes'), c10c = k('C10', 'Population distribution and structure|Population growth|Population movement|HIV and AIDS');
  const c11a = k('C11', 'Energy balance|Global air circulation|Africa\'s weather and climate|Drought and desertification'), c11b = k('C11', 'Horizontal and inclined strata|Massive igneous rocks|Slopes|Mass movement'), c11c = k('C11', 'Concept of development|Frameworks for development|Trade and development|Development issues|Development aid'), c11d = k('C11', 'Using resources|Soil and erosion|Conventional and other energy|Energy management in South Africa');
  const c12a = k('C12', 'Mid-latitude cyclones|Tropical cyclones|Subtropical anticyclones|Valley climates|Urban climates'), c12b = k('C12', 'Drainage systems|Fluvial processes|Catchment and river management'), c12c = k('C12', 'Study of settlements|Rural settlements and issues|Urban hierarchy, structure and growth|Urban issues'), c12d = k('C12', 'Structure of the economy|Agriculture|Mining|Secondary and tertiary sectors|Industrial development|Informal sector');
  window.GEO_PAPERS = [
    ['ig1', 'igcse', 'ig', 'Cambridge IGCSE Paper 1: physical geography', 105, [['Physical topics', 75, igPhys]]],
    ['ig2', 'igcse', 'ig', 'Cambridge IGCSE Paper 2: human geography', 105, [['Human topics', 75, igHuman]]],
    ['eg1', 'egcse', '45', 'EGCSE Paper 1: geographical themes', 105, [['Physical theme', 25, egPhys], ['Population and settlement theme', 25, egPeople], ['Economic theme', 25, egEcon]]],
    ['eg2', 'egcse', '45', 'EGCSE Paper 2: geographical skills', 120, [['Map work', 25, egMap], ['Data and research', 25, egData], ['Geographical investigations', 25, [...egData, ...egPhys, ...egPeople]]]],
    ['c10a', 'caps', '10', 'Grade 10 Paper 1: climate, landforms and map skills', 180, [['Climate and water', 60, c10a], ['Geomorphology', 60, c10b], ['Map skills', 30, maps]]],
    ['c10b', 'caps', '10', 'Grade 10 Paper 2: population, water and map skills', 180, [['Population', 60, c10c], ['Water resources', 60, c10a], ['Map skills', 30, maps]]],
    ['c11a', 'caps', '11', 'Grade 11 Paper 1: climate, landforms and map skills', 180, [['Atmosphere', 60, c11a], ['Geomorphology', 60, c11b], ['Map skills', 30, maps]]],
    ['c11b', 'caps', '11', 'Grade 11 Paper 2: development, resources and map skills', 180, [['Development', 60, c11c], ['Resources', 60, c11d], ['Map skills', 30, maps]]],
    ['c12a', 'caps', '12', 'Grade 12 Paper 1: climate, geomorphology and skills', 180, [['Climate and weather', 60, c12a], ['Geomorphology', 60, c12b], ['Map skills', 30, maps]]],
    ['c12b', 'caps', '12', 'Grade 12 Paper 2: settlement, economy and skills', 180, [['Settlement', 60, c12c], ['Economic geography', 60, c12d], ['Map skills', 30, maps]]]
  ].map(([id, s, g, title, minutes, sections]) => ({ id, s, g, title, minutes, sections }));
  const { h, button, note } = window.GEO;
  window.GEO_PAPER_UI = (p, box, back, save) => {
    const M = window.GEO_MODEL, used = new Set(), parts = p.sections.map(([name, target, keys]) => { const qs = M.pickMarks(window.GEO_EXAMS.filter(e => !used.has(e.id) && (e.topics || []).some(t => keys.includes(t))), target); qs.forEach(q => used.add(q.id)); return [name, qs]; });
    const total = parts.reduce((a, [, qs]) => a + qs.reduce((x, q) => x + q.marks, 0), 0), inputs = [], schemes = []; let n = 0;
    box.replaceChildren(h('h3', { text: p.title }), h('p', { text: `${total} marks. Time: ${Math.floor(p.minutes / 60)} ${p.minutes < 120 ? 'hour' : 'hours'} ${p.minutes % 60} minutes. Answer all questions.` }),
      note('Written by this app. The total and time follow the official paper, but the official one uses longer sources and questions. It is not an official paper.'),
      ...parts.map(([name, qs]) => h('section', {}, h('h4', { text: name + ' [' + qs.reduce((x, q) => x + q.marks, 0) + ' marks]' }), ...qs.map(q => {
        const got = h('input', { type: 'number', min: 0, max: q.marks, value: 0, 'aria-label': 'Marks for question ' + (n + 1), style: 'width:5rem' }), ms = h('div', { hidden: true }, h('ul', {}, ...q.ms.map(m => h('li', { text: m }))), h('label', {}, 'Marks I earned ', got, ' / ' + q.marks));
        inputs.push([got, q.marks]); schemes.push(ms);
        return h('div', { class: 'card' }, q.fig ? q.fig() : '', h('p', { text: ++n + '. ' + q.q + ' [' + q.marks + ']' }), h('textarea', { rows: 3, 'aria-label': 'Answer to question ' + n, style: 'width:100%' }), ms);
      }))), h('p', {}, button('Show the mark schemes', () => schemes.forEach(s => { s.hidden = false; })), ' ', button('Save my score', () => { const g = inputs.reduce((a, [i, m]) => a + Math.max(0, Math.min(m, +i.value || 0)), 0); save('exam:' + p.id, g, total); res.textContent = 'Saved: ' + g + ' / ' + total; })), h('p', { role: 'status' }), button('Back', back));
    const res = box.querySelector('[role=status]');
  };
})();
