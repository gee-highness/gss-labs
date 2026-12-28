(function () {
  const { h, canvas, table } = window.GEO, M = window.GEO_MODEL;
  const KINDS = ['Line graph', 'Bar graph', 'Compound bar graph', 'Histogram', 'Pie chart', 'Doughnut graph', 'Pictogram', 'Scatter graph', 'Dispersion graph', 'Triangular graph', 'Radial graph', 'Kite graph', 'Choropleth map', 'Isoline map', 'Flow line map', 'Desire line map', 'Sphere of influence map'];
  const USE = [['change over time', 'monthly temperature'], ['separate items', 'rainfall in five towns'], ['parts of each total, side by side', 'jobs by sector in three countries'], ['how often values fall in equal classes; bars touch', 'slope angles measured along a line'], ['shares of one total', 'land use of one farm'], ['shares of one total, with a space for a label', 'water use'], ['counts shown with repeated pictures', 'houses in villages'], ['whether two things are linked', 'river width and depth'], ['the spread of single values', 'pebble sizes at one site'], ['three shares that add to 100%', 'sand, silt and clay in soils'], ['values by direction or time of day', 'wind direction, a wind rose'], ['how abundance changes along a transect', 'plants across a dune'], ['a rate shaded by area', 'people per km² by district'], ['places of equal value joined by lines', 'isobars or rainfall'], ['amount moving along a route; width shows size', 'traffic on roads'], ['journeys from origins to one place, as straight lines', 'where shoppers come from'], ['the area a service draws people from', 'the reach of a hospital']];
  function sketch(cv, k) {
    const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 200); x.strokeStyle = '#333'; x.lineWidth = 2; x.fillStyle = '#2f7de1';
    const axes = () => { x.beginPath(); x.moveTo(30, 10); x.lineTo(30, 175); x.lineTo(285, 175); x.stroke(); }, line = p => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }, box = (a, b, c, d, f) => { x.fillStyle = f || '#2f7de1'; x.fillRect(a, b, c, d); }, dot = (a, b, r, f) => { x.fillStyle = f || '#2f7de1'; x.beginPath(); x.arc(a, b, r || 4, 0, 7); x.fill(); };
    const V = [60, 100, 80, 140, 110];
    if (k === 'Line graph') { axes(); line(V.map((v, i) => [50 + i * 55, 175 - v])); }
    else if (k === 'Bar graph' || k === 'Histogram') { axes(); const gap = k === 'Histogram' ? 0 : 14; V.forEach((v, i) => { box(32 + i * 50, 175 - v, 50 - gap - 1, v); }); }
    else if (k === 'Compound bar graph') { axes(); [[50, 60, 30], [70, 40, 40], [30, 50, 80]].forEach((s, i) => { let y = 175; s.forEach((v, j) => { y -= v; box(60 + i * 75, y, 40, v, ['#2f7de1', '#e08a00', '#1a9850'][j]); }); }); }
    else if (k === 'Pie chart' || k === 'Doughnut graph') { let a = -Math.PI / 2; [0.5, 0.3, 0.2].forEach((s, i) => { x.beginPath(); x.moveTo(150, 100); x.arc(150, 100, 80, a, a += s * 2 * Math.PI); x.closePath(); x.fillStyle = ['#2f7de1', '#e08a00', '#1a9850'][i]; x.fill(); }); if (k === 'Doughnut graph') dot(150, 100, 40, '#fff'); }
    else if (k === 'Pictogram') [5, 3, 4].forEach((n, i) => { for (let j = 0; j < n; j++) { const a = 40 + j * 45, b = 35 + i * 55; box(a, b + 10, 24, 18); x.beginPath(); x.moveTo(a - 3, b + 10); x.lineTo(a + 12, b); x.lineTo(a + 27, b + 10); x.fill(); } });
    else if (k === 'Scatter graph') { axes(); [[50, 150], [80, 140], [100, 110], [130, 115], [160, 90], [190, 70], [220, 75], [250, 40]].forEach(p => dot(...p)); }
    else if (k === 'Dispersion graph') { axes(); [20, 45, 60, 65, 72, 80, 84, 90, 110, 150].forEach((v, i) => dot(80 + (i % 2) * 8, 175 - v)); [50, 90, 95, 100, 104, 108, 115, 120, 125].forEach((v, i) => dot(200 + (i % 2) * 8, 175 - v)); }
    else if (k === 'Triangular graph') { line([[60, 175], [240, 175], [150, 20], [60, 175]]); x.lineWidth = 0.5; [1, 2, 3].forEach(i => { const t = i / 4; line([[60 + 90 * t, 175 - 155 * t], [240 - 90 * t, 175 - 155 * t]]); line([[60 + 180 * t, 175], [150 + 90 * t, 20 + 155 * t]]); line([[240 - 180 * t, 175], [150 - 90 * t, 20 + 155 * t]]); }); dot(140, 120, 6, '#c0392b'); }
    else if (k === 'Radial graph') [30, 50, 80, 40, 20, 60, 45, 35].forEach((v, i) => { const a = i * Math.PI / 4 - Math.PI / 2; x.beginPath(); x.moveTo(150, 100); x.arc(150, 100, v, a - 0.3, a + 0.3); x.closePath(); x.fillStyle = '#2f7de1'; x.fill(); });
    else if (k === 'Kite graph') { x.beginPath(); const w = [2, 10, 30, 45, 25, 8, 2]; w.forEach((v, i) => i ? x.lineTo(30 + i * 40, 100 - v) : x.moveTo(30, 100 - v)); for (let i = 6; i >= 0; i--) x.lineTo(30 + i * 40, 100 + w[i]); x.fill(); }
    else if (k === 'Choropleth map') ['#cfe0fb', '#8fb4f0', '#2f7de1', '#8fb4f0', '#143d7a', '#cfe0fb'].forEach((c, i) => { box(30 + (i % 3) * 82, 20 + Math.floor(i / 3) * 82, 80, 80, c); });
    else if (k === 'Isoline map') [30, 55, 80].forEach((r, i) => { x.beginPath(); x.ellipse(150, 100, r * 1.6, r, 0, 0, 7); x.stroke(); x.fillStyle = '#000'; x.fillText(String(30 - i * 10), 150 + r * 1.6 - 4, 100); });
    else if (k === 'Flow line map') { [[40, 40, 12], [260, 50, 5], [70, 170, 3], [250, 160, 8]].forEach(([a, b, w]) => { x.lineWidth = w; line([[a, b], [150, 100]]); }); dot(150, 100, 10, '#c0392b'); }
    else if (k === 'Desire line map') { x.lineWidth = 1; [[40, 40], [60, 90], [90, 25], [260, 50], [70, 170], [200, 180], [250, 130]].forEach(p => { line([p, [150, 100]]); dot(...p, 3); }); dot(150, 100, 10, '#c0392b'); }
    else { x.fillStyle = '#cfe0fb'; x.beginPath(); [[60, 50], [160, 20], [255, 70], [230, 160], [120, 185], [40, 130]].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.fill(); dot(150, 100, 10, '#c0392b'); }
  }
  geoExtend('graphs', {
    title: 'Choose the right graph or map',
    model: body => {
      const cv = canvas('gr2-cv', 300, 200, 'Example graph'), say = h('p', { role: 'status' }), s = h('select', { id: 'gr2-kind' }, ...KINDS.map((k, i) => h('option', { value: i, text: k })));
      const draw = () => { const i = +s.value; sketch(cv, KINDS[i]); cv.setAttribute('aria-label', 'Sketch of a ' + KINDS[i].toLowerCase()); say.textContent = KINDS[i] + ' shows ' + USE[i][0] + '. Example: ' + USE[i][1] + '.'; };
      s.onchange = draw; body.append(h('label', {}, 'Type ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
      body.append(h('h4', { text: 'Angle for a pie chart' }));
      geoCalc(body, [['gr2-part', 'Part', 25, 0, 1000000], ['gr2-all', 'Total', 100, 1, 1000000]], (p, t) => p > t ? 'The part cannot be larger than the total.' : `Angle: ${M.graphAngle(p, t).toFixed(1)}°.`);
    },
    cards: [
      ["More graphs and GIS", ["A block bar graph stacks one block for each item counted.", "A labelled field sketch records what you see, with notes.", "A GIS stores map layers and data on a computer.", "Uses: planning, disasters, services. Advantages: fast searching and overlay.", "Disadvantages of GIS: cost, training, power and poor data."]],
      ['All the types side by side', KINDS.map((k, i) => k + ': ' + USE[i][0] + '.')],
      ['Also named in syllabuses', ['A pictograph is another name for a pictogram. A pie graph is a pie chart.', 'A rose diagram is a kind of radial graph.', 'A climate graph joins a temperature line to rainfall bars.', 'A population pyramid is two bar graphs, males and females, by age.']],
      ['Drawing and describing', ['Give a title, label both axes with units, and add a key if needed.', 'A choropleth map needs rates or densities, not totals.', 'To describe: state the trend, quote figures, and name any exception.']],
      ['Conclusions and recommendations', ['A conclusion answers the question and quotes the evidence.', 'Evaluate the method: say what may make the result wrong.', 'Recommendations say what should be done next, and why the data support it.']]
    ],
    lesson: { title: 'Graphs and thematic maps', both: 1, notes: ['Line graphs show change; bar graphs compare items.', 'Histograms have touching bars.', 'Choropleth maps shade rates by area.'], quiz: [['25% of a pie chart is', '90°', ['25°', '45°', '120°']], ['Width of the line shows amount on a', 'flow line map', ['desire line map', 'choropleth map', 'kite graph']], ['Bars touch in a', 'histogram', ['bar graph', 'pictogram', 'pie chart']]] },
    exams: [
      ['x-gp1', 3, ['EG Presenting data', 'IG Geographical skills and investigation'], 'Choosing a graph', 'Name a suitable graph for (a) temperature over a year, (b) shares of land use on a farm, (c) river width against depth.', ['(a) Line graph (1)', '(b) Pie chart, doughnut or compound bar (1)', '(c) Scatter graph (1)']],
      ['x-gp2', 3, ['EG Presenting data'], 'Pie chart', 'A farm has 200 hectares, of which 50 grow maize. Calculate the angle for maize on a pie chart.', ['50 ÷ 200 = one quarter (1)', 'One quarter of 360° (1)', '= 90° (1)']],
      ['x-gp3', 3, ['EG Presenting data'], 'Thematic maps', 'Explain the difference between a choropleth map and an isoline map.', ['A choropleth shades whole areas by value (1)', 'It should use rates or densities (1)', 'An isoline map joins places of equal value with lines (1)']],
      ['x-gp4', 3, ['EG Interpreting data'], 'Conclusion', 'What makes a good conclusion to an investigation?', ['It answers the question or hypothesis (1)', 'It quotes data as evidence (1)', 'It notes exceptions or limits (1)']],
      ['x-gp5', 3, ['EG Interpreting data'], 'Evaluate', 'A traffic count was made for ten minutes on one Sunday. Evaluate the method.', ['One short count may not be typical (1)', 'Sunday traffic differs from weekdays (1)', 'Count at several times and days, and repeat (1)']],
      ['x-gp6', 3, ['EG Interpreting data'], 'Recommendations', 'A survey shows most accidents near a school happen at home time. Make two recommendations and justify one.', ['First sensible action, such as a crossing patrol (1)', 'Second sensible action, such as speed humps (1)', 'Justified by the data on time and place (1)']],
      ['x-gp7', 3, ['IG Geographical skills and investigation'], 'Spread and flows', 'State what a dispersion graph, a desire line map and a sphere of influence show.', ['Spread of single values (1)', 'Journeys from origins to a place (1)', 'The area served by a place or service (1)']]
    ]
  });
})();
