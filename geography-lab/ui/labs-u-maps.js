// Wave 1: deeper map skills added to the grid reference lab.
(function () {
  const { h } = window.GEO, M = window.GEO_MODEL;
  geoExtend('gridref', {
    title: WORDS['geography.2450'],
    model: body => {
      body.append(h('h4', { text: WORDS['geography.2451'] }), h('p', {}, WORDS['geography.2452']));
      geoCalc(body, [['gx-true', WORDS['geography.2453'], 60, 0, 360], ['gx-dec', WORDS['geography.2454'], 18, 0, 40], ['gx-min', WORDS['geography.2455'], 6, -30, 30], ['gx-yr', WORDS['geography.2456'], 10, 0, 80]], (t, d, m, y) => { const now = M.declinationNow(d, m, y), mag = M.magnetic(t, now); return [WORDS['geography.2457'] + now.toFixed(1) + '° west.', WORDS['geography.2458'] + String(Math.round(mag) % 360).padStart(3, '0') + WORDS['geography.2459'] + M.compass16(t) + WORDS['geography.2460']]; });
      body.append(h('h4', { text: WORDS['geography.2461'] }), h('p', {}, WORDS['geography.2462']));
      geoCalc(body, [['gx-lat', WORDS['geography.2260'], 26.32, 0, 89.99], ['gx-lon', WORDS['geography.2463'], 31.13, 0, 99.99]], (a, b) => { const [p, q, r] = M.dms(a), [s, t, u] = M.dms(b); return [`${p}° ${q}′ ${r}″ S, ${s}° ${t}′ ${u}″ E.`, WORDS['geography.2464'] + M.sheet(a, b) + '.']; });
      body.append(h('h4', { text: WORDS['geography.2465'] }), h('p', {}, WORDS['geography.2466']));
      geoCalc(body, [['gx-w', WORDS['geography.2467'], 18, 0, 1000, 1], ['gx-p', WORDS['geography.2468'], 6, 0, 1000, 1], ['gx-side', WORDS['geography.2469'], 1, 0.1, 10], ['gx-sc', 'Scale 1 :', 50000, 1000, 10000000, 1000]], (w, p, side, sc) => `Area: about ${M.squaresArea(w, p, sc, side).toFixed(2)} km² on the ground.`);
    },
    cardsTitle: WORDS['geography.1255'],
    cards: [
      [WORDS['geography.2470'], [WORDS['geography.2471'], WORDS['geography.2472'], WORDS['geography.2473'], WORDS['geography.2474']]],
      [WORDS['geography.2475'], [WORDS['geography.2476'], WORDS['geography.2477'], WORDS['geography.2478'], WORDS['geography.2479'], WORDS['geography.2480']]],
      [WORDS['geography.2481'], [WORDS['geography.2482'], WORDS['geography.2483'], WORDS['geography.2484'], WORDS['geography.2485']]],
      [WORDS['geography.2486'], [WORDS['geography.2487'], WORDS['geography.2488'], WORDS['geography.2489'], WORDS['geography.2490']]],
      [WORDS['geography.2491'], [WORDS['geography.2492'], WORDS['geography.2493'], WORDS['geography.2494'], WORDS['geography.2495']]],
      [WORDS['geography.2496'], [WORDS['geography.2497'], WORDS['geography.2498'], WORDS['geography.2499']]]
    ],
    source: WORDS['geography.2500'],
    lesson: { title: WORDS['geography.2501'], both: 1, notes: [WORDS['geography.2502'], WORDS['geography.2503'], WORDS['geography.2504']], quiz: [[WORDS['geography.2505'], 'SW', ['SE', 'NW', 'NE']], [WORDS['geography.2506'], '060°', ['020°', '040°', '220°']], [WORDS['geography.2507'], '1:10 000', ['1:50 000', '1:250 000', '1:1 000 000']]] },
    exams: [
      ['x-gr1', 2, [WORDS['geography.2508']], WORDS['geography.2509'], WORDS['geography.2510'], ['3.5 × 50 000 = 175 000 cm (1)', '= 1.75 km (1)']],
      ['x-gr4', 3, [WORDS['geography.2508']], 'Scales', WORDS['geography.2511'], [WORDS['geography.2512'], WORDS['geography.2513'], WORDS['geography.2514']]],
      ['x-gr3', 3, [WORDS['geography.2508']], WORDS['geography.2515'], WORDS['geography.2516'], ['18 + 6 ÷ 2 = 21 squares (1)', WORDS['geography.2517'], '21 × 0.25 = 5.25 km² (1)']],
      ['x-gr5', 3, [WORDS['geography.2518']], WORDS['geography.2519'], WORDS['geography.2520'], [WORDS['geography.2521'], WORDS['geography.2522'], WORDS['geography.2523']]],
      ['x-gr10', 3, [WORDS['geography.2518']], WORDS['geography.2524'], WORDS['geography.2525'], [WORDS['geography.2526'], WORDS['geography.2527'], WORDS['geography.2528']]],
      ['x-gr11', 3, [WORDS['geography.2518']], WORDS['geography.2529'], WORDS['geography.2530'], [WORDS['geography.2531'], WORDS['geography.2532'], WORDS['geography.2533']]],
      ['x-gr2', 3, [WORDS['geography.2534']], WORDS['geography.2535'], WORDS['geography.2536'], [WORDS['geography.2537'], WORDS['geography.2538'], '= 252° (1)']],
      ['x-gr12', 3, [WORDS['geography.2534']], WORDS['geography.2539'], WORDS['geography.2540'], ['(a) 157.5° (1)', '(b) 292.5° (1)', WORDS['geography.2541']]],
      ['x-gr13', 3, [WORDS['geography.2534'], WORDS['geography.1878']], WORDS['geography.2542'], WORDS['geography.2543'], ['SSW (1)', WORDS['geography.2544'], WORDS['geography.2545']]],
      ['x-gr6', 4, [WORDS['geography.1942'], WORDS['geography.1457']], WORDS['geography.2451'], WORDS['geography.2546'], ['Change = 10 × 6′ = 60′ = 1° (1)', WORDS['geography.2547'], WORDS['geography.2548'], '100° + 19° = 119° (1)']],
      ['x-gr7', 4, [WORDS['geography.1942']], WORDS['geography.2549'], WORDS['geography.2550'], [WORDS['geography.2551'], WORDS['geography.2552'], WORDS['geography.2553'], WORDS['geography.2554']]],
      ['x-gr14', 3, [WORDS['geography.1942']], WORDS['geography.2555'], WORDS['geography.2556'], [WORDS['geography.2557'], WORDS['geography.2558']]],
      ['x-gr8', 3, [WORDS['geography.1452']], WORDS['geography.2559'], WORDS['geography.2560'], ['14 + 10 ÷ 2 = 19 squares (1)', WORDS['geography.2561'], WORDS['geography.2562']]],
      ['x-gr15', 3, [WORDS['geography.1452']], WORDS['geography.2563'], WORDS['geography.2564'], [WORDS['geography.2565'], WORDS['geography.2566'], WORDS['geography.2567']]],
      ['x-gr16', 3, [WORDS['geography.1452']], WORDS['geography.2568'], WORDS['geography.2569'], [WORDS['geography.2570'], WORDS['geography.2571'], WORDS['geography.2572']]],
      ['x-gr17', 3, [WORDS['geography.1457']], WORDS['geography.2573'], WORDS['geography.2574'], [WORDS['geography.2575'], WORDS['geography.2576'], WORDS['geography.2577']]],
      ['x-gr9', 3, [WORDS['geography.2578']], WORDS['geography.2579'], WORDS['geography.2580'], [WORDS['geography.2581'], WORDS['geography.2582'], WORDS['geography.2583']]],
      ['x-gr18', 2, [WORDS['geography.2578']], WORDS['geography.2584'], WORDS['geography.2585'], [WORDS['geography.2586'], WORDS['geography.2587']]],
      ['x-gr19', 3, [WORDS['geography.2578']], WORDS['geography.2588'], WORDS['geography.2589'], [WORDS['geography.2590'], WORDS['geography.2591'], WORDS['geography.2592']]],
      ['x-gr20', 3, [WORDS['geography.2022']], WORDS['geography.2593'], WORDS['geography.2594'], [WORDS['geography.2595'], WORDS['geography.2596'], '26° 30′ S (1)']]
    ]
  });
})();
