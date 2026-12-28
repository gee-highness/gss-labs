(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoLab('ruralsettle', WORDS['geography.3200'], { eswatini: WORDS['geography.3201'], caps: WORDS['geography.3202'] }, geoUnit('ruralsettle', {
    intro: WORDS['geography.3203'],
    model: body => {
      const cv = canvas('rs-cv', 400, 220, WORDS['geography.3204']), s = h('select', { id: 'rs-p' }, ...['Nucleated', 'Dispersed', 'Linear', 'Round', 'T-shaped', 'Crossroads'].map(t => h('option', { value: t, text: t })));
      const draw = () => { const x = cv.getContext('2d'), k = s.value; x.fillStyle = '#eef5e6'; x.fillRect(0, 0, 400, 220); x.strokeStyle = '#c0392b'; x.lineWidth = 4;
        const road = (...p) => { x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[2], p[3]); x.stroke(); }; let pts = [];
        if (k === 'Nucleated') pts = [[180, 90], [200, 80], [220, 95], [190, 110], [215, 120], [170, 105], [205, 135], [230, 115]];
        if (k === 'Dispersed') pts = [[40, 40], [150, 30], [300, 50], [370, 120], [60, 180], [210, 110], [290, 190], [130, 130]];
        if (k === 'Linear') { road(0, 110, 400, 110); pts = [40, 85, 130, 175, 220, 265, 310, 355].map((a, i) => [a, i % 2 ? 90 : 128]); }
        if (k === 'Round') pts = Array.from({ length: 10 }, (_, i) => [200 + 70 * Math.cos(i * 0.628), 110 + 70 * Math.sin(i * 0.628)]);
        if (k === 'T-shaped') { road(0, 70, 400, 70); road(200, 70, 200, 220); pts = [[120, 50], [160, 90], [200, 50], [245, 90], [280, 50], [180, 120], [222, 150], [180, 185]]; }
        if (k === 'Crossroads') { road(0, 110, 400, 110); road(200, 0, 200, 220); pts = [[180, 90], [220, 90], [180, 130], [220, 130], [145, 90], [255, 130], [180, 50], [220, 170]]; }
        x.fillStyle = '#222'; for (const [a, b] of pts) x.fillRect(a - 5, b - 5, 10, 10); cv.setAttribute('aria-label', k + WORDS['geography.3205']); };
      s.onchange = draw; body.append(h('label', {}, 'Pattern ', h('br'), s), h('div', { class: 'mapwrap' }, cv)); draw();
      body.append(h('h4', { text: WORDS['geography.3206'] }));
      geoCalc(body, [['rs-d', WORDS['geography.3207'], 1, 0, 100], ['rs-n', WORDS['geography.3208'], 25, 2, 100000, 1], ['rs-a', WORDS['geography.3209'], 100, 1, 1000000]], (d, n, a) => { const r = M.nearestNeighbour(d, n, a); return r > 2.15 ? WORDS['geography.3210'] : `Index ${r.toFixed(2)}: ${r < 0.8 ? WORDS['geography.3211'] : r > 1.2 ? WORDS['geography.3212'] : WORDS['geography.3213']}.`; });
    },
    cards: [
      [WORDS['geography.3214'], [WORDS['geography.3215'], WORDS['geography.3216']]],
      [WORDS['geography.3217'], [WORDS['geography.3218'], WORDS['geography.3219'], WORDS['geography.3220'], WORDS['geography.3221']]],
      [WORDS['geography.3222'], [WORDS['geography.3223'], WORDS['geography.3224']]],
      ['Functions', [WORDS['geography.3225'], WORDS['geography.3226']]],
      [WORDS['geography.3227'], [WORDS['geography.3228'], WORDS['geography.3229'], WORDS['geography.3230'], WORDS['geography.3231'], WORDS['geography.3232'], WORDS['geography.3233']]],
      [WORDS['geography.1757'], [WORDS['geography.3234'], WORDS['geography.3235'], WORDS['geography.3236']]]
    ],
    source: WORDS['geography.3237'],
    check: [[WORDS['geography.3238'], ['linear', 'nucleated', 'dispersed', 'round']], [WORDS['geography.3239'], [WORDS['geography.3240'], 'drought', 'roads', 'schools']]],
    lesson: { title: WORDS['geography.3241'], both: 1, notes: [WORDS['geography.3242'], WORDS['geography.3243'], WORDS['geography.3244']], quiz: [[WORDS['geography.3245'], 'restitution', ['tenure', 'depopulation', 'urbanisation']], [WORDS['geography.3246'], WORDS['geography.3247'], [WORDS['geography.3248'], WORDS['geography.3249'], 'greenbelt']], [WORDS['geography.3250'], 'clustered', ['random', 'even', WORDS['geography.3251']]]] },
    exams: [
      ['x-rs1', 3, [WORDS['geography.3252']], 'Patterns', WORDS['geography.3253'], [WORDS['geography.3254'], WORDS['geography.3255'], WORDS['geography.3256']]],
      ['x-rs2', 4, [WORDS['geography.3252']], 'Site', WORDS['geography.3257'], [WORDS['geography.3258'], WORDS['geography.3259'], WORDS['geography.3260'], WORDS['geography.3261']]],
      ['x-rs3', 3, [WORDS['geography.3252']], 'Functions', WORDS['geography.3262'], [WORDS['geography.3263'], WORDS['geography.3264'], WORDS['geography.3265']]],
      ['x-rs4', 3, [WORDS['geography.3266']], WORDS['geography.3217'], WORDS['geography.3267'], [WORDS['geography.3268'], WORDS['geography.3269'], WORDS['geography.3270']]],
      ['x-rs5', 3, [WORDS['geography.3266']], WORDS['geography.3271'], WORDS['geography.3272'], [WORDS['geography.3273'], WORDS['geography.3274'], WORDS['geography.3275']]],
      ['x-rs6', 3, [WORDS['geography.3266']], 'Hierarchy', WORDS['geography.3276'], [WORDS['geography.3277'], WORDS['geography.3278'], WORDS['geography.3279']]],
      ['x-rs7', 3, [WORDS['geography.3280']], WORDS['geography.3281'], WORDS['geography.3282'], [WORDS['geography.3283'], WORDS['geography.3284'], WORDS['geography.3285']]],
      ['x-rs8', 3, [WORDS['geography.3280']], 'Depopulation', WORDS['geography.3286'], [WORDS['geography.3287'], WORDS['geography.3288'], WORDS['geography.3289']]],
      ['x-rs9', 3, [WORDS['geography.3280']], WORDS['geography.3290'], WORDS['geography.3291'], [WORDS['geography.3292'], WORDS['geography.3293'], WORDS['geography.3294']]]
    ]
  }));
})();
