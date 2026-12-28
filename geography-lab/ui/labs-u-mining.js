(function () {
  const M = window.GEO_MODEL;
  geoLab('mining', WORDS['geography.2597'], { eswatini: WORDS['geography.2598'], caps: WORDS['geography.2599'] }, geoUnit('mining', {
    intro: WORDS['geography.2600'],
    model: body => {
      geoCalc(body, [['mi-v', WORDS['geography.2601'], 500, 0, 1000000], ['mi-m', WORDS['geography.2602'], 200, 0, 1000000], ['mi-w', WORDS['geography.2603'], 50, 1, 100000]], (v, m, w) => v <= m ? WORDS['geography.2604'] : `Open cast pays up to ${M.breakEven(v, m, w).toFixed(1)} tonnes of waste for each tonne of ore.`);
      geoPick(body, 'mi-n', 'Mineral', [['Gold', WORDS['geography.2605']], ['Platinum', WORDS['geography.2606']], ['Diamonds', WORDS['geography.2607']], [WORDS['geography.2608'], WORDS['geography.2609']], ['Manganese', WORDS['geography.2610']], ['Chrome', WORDS['geography.2611']], ['Coal', WORDS['geography.2612']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      [WORDS['geography.2613'], [WORDS['geography.2614']]],
      [WORDS['geography.2615'], [WORDS['geography.2616'], WORDS['geography.2617']]],
      [WORDS['geography.2618'], [WORDS['geography.2619'], WORDS['geography.2620']]],
      ['Costs', [WORDS['geography.2621'], WORDS['geography.2622'], WORDS['geography.2623']]]
    ],
    source: WORDS['geography.2624'],
    check: [[WORDS['geography.2625'], [WORDS['geography.2626'], WORDS['geography.2627'], WORDS['geography.2628'], WORDS['geography.2629']]], [WORDS['geography.2630'], [WORDS['geography.2631'], 'gold', 'water', 'noise']]],
    lesson: { title: 'Mining', both: 1, notes: [WORDS['geography.2632'], WORDS['geography.2633'], WORDS['geography.2634']], quiz: [[WORDS['geography.2635'], WORDS['geography.2636'], ['gold', 'diamonds', 'oil']], [WORDS['geography.2637'], WORDS['geography.2638'], ['lava', 'salt', WORDS['geography.2639']]], [WORDS['geography.2640'], 'shafts', [WORDS['geography.2641'], 'wells', WORDS['geography.2642']]]] },
    exams: [
      ['x-mi1', 3, [WORDS['geography.2643']], 'Minerals', WORDS['geography.2644'], [WORDS['geography.2645'], WORDS['geography.2646'], WORDS['geography.2647']]],
      ['x-mi2', 3, [WORDS['geography.2643']], 'Coal', WORDS['geography.2648'], [WORDS['geography.2649'], WORDS['geography.2650'], WORDS['geography.2651']]],
      ['x-mi3', 3, [WORDS['geography.2643']], WORDS['geography.2652'], WORDS['geography.2653'], [WORDS['geography.2654'], WORDS['geography.2655'], WORDS['geography.2656']]],
      ['x-mi4', 3, ['C12 Mining'], 'Economy', WORDS['geography.2657'], [WORDS['geography.2658'], 'Jobs (1)', WORDS['geography.2659']]],
      ['x-mi5', 3, ['C12 Mining'], 'Beneficiation', WORDS['geography.2660'], [WORDS['geography.2661'], WORDS['geography.2662'], WORDS['geography.2663']]],
      ['x-mi6', 3, ['C12 Mining'], 'Harm', WORDS['geography.2664'], [WORDS['geography.2665'], WORDS['geography.2666'], WORDS['geography.2667']]]
    ]
  }));
})();
