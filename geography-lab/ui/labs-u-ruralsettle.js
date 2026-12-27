(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoLab('ruralsettle', 'Rural settlement patterns and change', { eswatini: 'settlement: rural patterns, sites and functions', caps: 'settlement geography: rural settlements and issues' }, geoUnit('ruralsettle', {
    intro: 'Where do farms and villages sit, and what shapes do they make? Pick a pattern, then measure it.',
    model: body => {
      const cv = canvas('rs-cv', 400, 220, 'Pattern of farms'), s = h('select', { id: 'rs-p' }, ...['Nucleated', 'Dispersed', 'Linear', 'Round', 'T-shaped', 'Crossroads'].map(t => h('option', { value: t, text: t })));
      const draw = () => { const x = cv.getContext('2d'), k = s.value; x.fillStyle = '#eef5e6'; x.fillRect(0, 0, 400, 220); x.strokeStyle = '#c0392b'; x.lineWidth = 4;
        const road = (...p) => { x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[2], p[3]); x.stroke(); }; let pts = [];
        if (k === 'Nucleated') pts = [[180, 90], [200, 80], [220, 95], [190, 110], [215, 120], [170, 105], [205, 135], [230, 115]];
        if (k === 'Dispersed') pts = [[40, 40], [150, 30], [300, 50], [370, 120], [60, 180], [210, 110], [290, 190], [130, 130]];
        if (k === 'Linear') { road(0, 110, 400, 110); pts = [40, 85, 130, 175, 220, 265, 310, 355].map((a, i) => [a, i % 2 ? 90 : 128]); }
        if (k === 'Round') pts = Array.from({ length: 10 }, (_, i) => [200 + 70 * Math.cos(i * 0.628), 110 + 70 * Math.sin(i * 0.628)]);
        if (k === 'T-shaped') { road(0, 70, 400, 70); road(200, 70, 200, 220); pts = [[120, 50], [160, 90], [200, 50], [245, 90], [280, 50], [180, 120], [222, 150], [180, 185]]; }
        if (k === 'Crossroads') { road(0, 110, 400, 110); road(200, 0, 200, 220); pts = [[180, 90], [220, 90], [180, 130], [220, 130], [145, 90], [255, 130], [180, 50], [220, 170]]; }
        x.fillStyle = '#222'; for (const [a, b] of pts) x.fillRect(a - 5, b - 5, 10, 10); cv.setAttribute('aria-label', k + ' settlement pattern drawn with eight or more houses'); };
      s.onchange = draw; body.append(h('label', {}, 'Pattern ', h('br'), s), h('div', { class: 'mapwrap' }, cv)); draw();
      body.append(h('h4', { text: 'Nearest neighbour index' }));
      geoCalc(body, [['rs-d', 'Mean distance to the nearest farm (km)', 1, 0, 100], ['rs-n', 'Number of farms', 25, 2, 100000, 1], ['rs-a', 'Area (km²)', 100, 1, 1000000]], (d, n, a) => { const r = M.nearestNeighbour(d, n, a); return r > 2.15 ? 'These figures are not possible: no pattern can score above 2.15.' : `Index ${r.toFixed(2)}: ${r < 0.8 ? 'towards clustered' : r > 1.2 ? 'towards evenly spread' : 'near random'}.`; });
    },
    cards: [
      ['Patterns and shapes', ['Nucleated: homes close together. Dispersed: far apart. Linear: along a road or river.', 'Round villages ring a central space. T-shaped and crossroad villages grow at road junctions.']],
      ['Site and situation', ['Site is the ground a village stands on: relief, soil and water supply.', 'Situation is where it lies compared with other places.', 'A wet-point site is near water in a dry area. A dry-point site is raised above wet or flood-prone land.', 'Accessibility means how easily people can reach a place and its services.']],
      ['Why cluster or spread?', ['Clustering advantages: shared water, shops, schools and safety. Disadvantages: fields may be far away.', 'Spread advantages: living on your own land. Disadvantages: services are far and costly to provide.']],
      ['Functions', ['Rural settlements mainly farm, forest, fish or mine.', 'A village may also offer a shop, school, clinic and market.']],
      ['Change and land reform', ['Rural depopulation is people leaving the countryside, often for work and services.', 'South Africa’s land reform has three parts.', 'Land restitution returns land, or pays for it, where people lost it through racial laws after 1913.', 'Land redistribution shares land more fairly.', 'Land tenure reform secures people’s legal right to the land they live on.', 'Access to resources such as water, credit and roads decides if new farmers succeed.']],
      ['Eswatini examples', ['Swazi Nation Land is held by the King in trust and allocated through chiefs. Title Deed Land is owned privately.', 'Siphofaneni is a Lowveld service centre near the Great Usutu River, with irrigated farming around it.', 'Mahlanya, near Malkerns, is known for its market.']]
    ],
    source: 'Nearest neighbour index: Clark and Evans (1954). Land reform: Constitution of South Africa, section 25. Eswatini places: check the local facts with your teacher.',
    check: [['Houses strung along a road form a pattern called', ['linear', 'nucleated', 'dispersed', 'round']], ['A dry-point site is chosen to avoid', ['floods and wet ground', 'drought', 'roads', 'schools']]],
    lesson: { title: 'Rural settlement', both: 1, notes: ['Nucleated, dispersed and linear patterns.', 'Site is the ground; situation is the surroundings.', 'Restitution, redistribution and tenure reform.'], quiz: [['Returning land lost through racial laws is', 'restitution', ['tenure', 'depopulation', 'urbanisation']], ['A village beside the only spring is a', 'wet-point site', ['dry-point site', 'primate city', 'greenbelt']], ['A nearest neighbour index near 0 means', 'clustered', ['random', 'even', 'no farms']]] },
    exams: [
      ['x-rs1', 3, ['EG Rural settlements'], 'Patterns', 'Describe nucleated, dispersed and linear patterns.', ['Nucleated: bunched together (1)', 'Dispersed: spread apart (1)', 'Linear: in a line along a feature (1)']],
      ['x-rs2', 4, ['EG Rural settlements'], 'Site', 'Suggest how relief, soil, water supply and accessibility affect where a village grows.', ['Gentle relief is easy to build on (1)', 'Fertile soil supports farming (1)', 'People need a reliable water supply (1)', 'Roads bring trade and services (1)']],
      ['x-rs3', 3, ['EG Rural settlements'], 'Functions', 'Name an Eswatini rural settlement and two of its functions.', ['A named place, such as Siphofaneni or Mahlanya (1)', 'A first function, such as market or farming (1)', 'A second function, such as shops or transport (1)']],
      ['x-rs4', 3, ['C12 Study of settlements'], 'Site and situation', 'Define site, situation and function.', ['Site: the land occupied (1)', 'Situation: position in relation to surroundings (1)', 'Function: the main activity or service (1)']],
      ['x-rs5', 3, ['C12 Study of settlements'], 'Rural or urban', 'Give two differences between rural and urban settlements, and name one pattern.', ['Rural are smaller and less complex (1)', 'Rural rely on primary activities (1)', 'A pattern: nucleated, dispersed or linear (1)']],
      ['x-rs6', 3, ['C12 Study of settlements'], 'Hierarchy', 'Explain a settlement hierarchy.', ['Settlements are ranked by size and services (1)', 'There are many small places and few large ones (1)', 'Larger places offer higher-order services (1)']],
      ['x-rs7', 3, ['C12 Rural settlements and issues'], 'Land reform', 'Explain the three parts of South African land reform.', ['Restitution returns or pays for lost land (1)', 'Redistribution shares land more fairly (1)', 'Tenure reform secures rights (1)']],
      ['x-rs8', 3, ['C12 Rural settlements and issues'], 'Depopulation', 'Give two causes and one effect of rural depopulation.', ['Cause: few jobs or drought (1)', 'Cause: poor services (1)', 'Effect: ageing villages, closed schools or unused land (1)']],
      ['x-rs9', 3, ['C12 Rural settlements and issues'], 'Nucleated living', 'Give two advantages and one disadvantage of a nucleated village.', ['Shared services (1)', 'Safety and company (1)', 'Fields may be far, or crowding (1)']]
    ]
  }));
})();
