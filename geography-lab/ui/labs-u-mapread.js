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
    if (view === 'ortho') { x.strokeStyle = '#ffd34d'; x.lineWidth = 1.2; for (const r of [25, 45, 65]) { x.beginPath(); x.ellipse(395, 95, r * 1.2, r * 0.8, 0, 0, 7); x.stroke(); } x.fillStyle = '#fff'; x.font = WORDS['geography.2338']; x.fillText('1040', 392, 98); x.fillText('Dam', 140, 130); }
    if (view === 'map') { x.strokeStyle = '#a0522d'; x.lineWidth = 1; for (const r of [25, 45, 65]) { x.beginPath(); x.ellipse(395, 95, r * 1.2, r * 0.8, 0, 0, 7); x.stroke(); } x.fillStyle = '#222'; x.font = '12px sans-serif'; x.fillText('1040', 392, 98); x.fillText('Dam', 128, 130); x.fillText('Cultivation', 345, 165); x.fillText('Woodland', 40, 135); x.fillText('Settlement', 245, 268); }
    cv.setAttribute('aria-label', { map: WORDS['geography.2339'], vertical: WORDS['geography.2340'], ortho: WORDS['geography.2341'], oblique: WORDS['geography.2342'] }[view]);
  }
  geoLab('mapread', WORDS['geography.2343'], { eswatini: WORDS['geography.2344'], caps: WORDS['geography.2345'] }, geoUnit('mapread', {
    intro: WORDS['geography.2346'],
    model: body => {
      const cv = canvas('mr-cv', 480, 320, 'Village'), say = h('p', { role: 'status' });
      const TEXT = { map: WORDS['geography.2347'], vertical: WORDS['geography.2348'], ortho: WORDS['geography.2349'], oblique: WORDS['geography.2350'] };
      const s = h('select', { id: 'mr-view', onchange: () => show() }, ...[['map', WORDS['geography.2351']], ['vertical', WORDS['geography.2352']], ['ortho', WORDS['geography.2353']], ['oblique', WORDS['geography.2354']]].map(([v, t]) => h('option', { value: v, text: t })));
      const show = () => { scene(cv, s.value); say.textContent = TEXT[s.value]; };
      body.append(h('label', {}, 'View ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); show();
    },
    cards: [
      [WORDS['geography.2355'], [WORDS['geography.2356'], WORDS['geography.2357'], WORDS['geography.2358'], WORDS['geography.2359']]],
      [WORDS['geography.2360'], [WORDS['geography.2361'], WORDS['geography.2362'], WORDS['geography.2363'], WORDS['geography.2364']]],
      [WORDS['geography.2365'], [WORDS['geography.2366'], WORDS['geography.2367']]],
      [WORDS['geography.2368'], [WORDS['geography.2369'], WORDS['geography.2370']]],
      [WORDS['geography.2371'], [WORDS['geography.2372'], WORDS['geography.2373'], WORDS['geography.2374'], WORDS['geography.2375']]],
      [WORDS['geography.2376'], [WORDS['geography.2377'], WORDS['geography.2378'], WORDS['geography.2379']]],
      [WORDS['geography.2380'], [WORDS['geography.2381'], WORDS['geography.2382'], WORDS['geography.2383'], WORDS['geography.2384']]]
    ],
    source: WORDS['geography.2385'],
    check: [[WORDS['geography.2386'], [WORDS['geography.2387'], WORDS['geography.2388'], WORDS['geography.2389'], WORDS['geography.2390']]], [WORDS['geography.2391'], [WORDS['geography.2392'], WORDS['geography.2393'], WORDS['geography.2394'], 'a contour']]],
    lesson: { title: WORDS['geography.2395'], both: 1, notes: [WORDS['geography.2396'], WORDS['geography.2397'], WORDS['geography.2398']], quiz: [[WORDS['geography.2399'], WORDS['geography.2400'], [WORDS['geography.2401'], WORDS['geography.2402'], WORDS['geography.2403']]], [WORDS['geography.2404'], WORDS['geography.2394'], [WORDS['geography.2393'], WORDS['geography.2405'], WORDS['geography.2406']]], [WORDS['geography.2407'], 'forest', [WORDS['geography.2408'], WORDS['geography.2409'], WORDS['geography.2410']]]] },
    exams: [
      ['x-mr1', 3, [WORDS['geography.2411']], 'Symbols', WORDS['geography.2412'], [WORDS['geography.2413'], WORDS['geography.2414'], WORDS['geography.2415']]],
      ['x-mr2', 3, [WORDS['geography.2411']], WORDS['geography.2416'], WORDS['geography.2417'], [WORDS['geography.2418'], WORDS['geography.2419'], WORDS['geography.2420']]],
      ['x-mr3', 3, [WORDS['geography.2411']], WORDS['geography.2421'], WORDS['geography.2422'], [WORDS['geography.2423'], WORDS['geography.2424'], WORDS['geography.2425']]],
      ['x-mr4', 3, [WORDS['geography.2426'], 'C8 Settlement'], WORDS['geography.2427'], WORDS['geography.2428'], [WORDS['geography.2429'], WORDS['geography.2430'], WORDS['geography.2431']]],
      ['x-mr5', 3, [WORDS['geography.2426']], WORDS['geography.2380'], WORDS['geography.2432'], [WORDS['geography.2433'], WORDS['geography.2434'], WORDS['geography.2435']]],
      ['x-mr6', 3, [WORDS['geography.2426']], WORDS['geography.2436'], WORDS['geography.2437'], [WORDS['geography.2438'], WORDS['geography.2439'], WORDS['geography.2440']]],
      ['x-mr7', 3, ['C8 Settlement'], WORDS['geography.2441'], WORDS['geography.2442'], [WORDS['geography.2443'], WORDS['geography.2444'], WORDS['geography.2445']]],
      ['x-mr8', 2, ['C8 Settlement'], WORDS['geography.2446'], WORDS['geography.2447'], [WORDS['geography.2448'], WORDS['geography.2449']]]
    ]
  }));
})();
