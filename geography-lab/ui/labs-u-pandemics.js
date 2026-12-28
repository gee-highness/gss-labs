(function () {
  const M = window.GEO_MODEL;
  geoLab('pandemics', WORDS['geography.2668'], { eswatini: WORDS['geography.2669'], caps: WORDS['geography.2670'] }, geoUnit('pandemics', {
    intro: WORDS['geography.2671'],
    model: body => geoCalc(body, [['pa-r', WORDS['geography.2672'], 3, 0, 20], ['pa-v', WORDS['geography.2673'], 0, 0, 100], ['pa-d', WORDS['geography.2674'], 7, 1, 60]], (r, v, d) => { const eff = r * (1 - v / 100), x = M.sir(eff, 365, d); return [`Spread now: each case infects about ${eff.toFixed(2)} others.`, eff <= 1 ? WORDS['geography.2675'] : `At the peak about ${(x.peak * 100 * (1 - v / 100)).toFixed(0)}% are ill at once.`, `Immune share needed to stop it: ${(M.herd(r) * 100).toFixed(1)}%.`]; }),
    cards: [
      [WORDS['geography.2676'], [WORDS['geography.2677'], WORDS['geography.2678'], WORDS['geography.2679']]],
      ['Words', [WORDS['geography.2680'], WORDS['geography.2681'], WORDS['geography.2682']]],
      ['HIV', [WORDS['geography.2683'], WORDS['geography.2684'], WORDS['geography.2685'], WORDS['geography.2686'], WORDS['geography.2687']]],
      [WORDS['geography.2688'], [WORDS['geography.2689'], WORDS['geography.2690']]],
      [WORDS['geography.2691'], [WORDS['geography.2692'], WORDS['geography.2693'], WORDS['geography.2694'], WORDS['geography.2695'], WORDS['geography.2696']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.2697'],
    check: [[WORDS['geography.2698'], [WORDS['geography.2699'], WORDS['geography.2700'], WORDS['geography.2701'], WORDS['geography.2702']]], [WORDS['geography.2703'], [WORDS['geography.2704'], WORDS['geography.2705'], 'mosquitoes', WORDS['geography.2706']]]],
    lesson: { title: WORDS['geography.2707'], both: 1, notes: [WORDS['geography.2708'], WORDS['geography.2709'], WORDS['geography.2710']], quiz: [[WORDS['geography.2711'], WORDS['geography.2712'], ['food', 'mosquitoes', 'touch']], [WORDS['geography.2713'], 'child-headed', ['nuclear', 'extended', 'urban']], [WORDS['geography.2714'], WORDS['geography.2715'], [WORDS['geography.2716'], WORDS['geography.2717'], 'doubles']]] },
    exams: [
      ['x-pa1', 4, [WORDS['geography.2718']], WORDS['geography.2719'], WORDS['geography.2720'], [WORDS['geography.2721'], WORDS['geography.2722'], WORDS['geography.2723'], WORDS['geography.2724']]],
      ['x-pa2', 3, [WORDS['geography.2718']], 'Pandemic', WORDS['geography.2725'], [WORDS['geography.2726'], 'Covid-19 (1)', WORDS['geography.2727']]],
      ['x-pa3', 3, [WORDS['geography.2718'], WORDS['geography.2728']], WORDS['geography.2729'], WORDS['geography.2730'], [WORDS['geography.2731'], WORDS['geography.2732'], WORDS['geography.2733']]],
      ['x-pa4', 3, [WORDS['geography.2728']], 'Pyramid', WORDS['geography.2734'], [WORDS['geography.2735'], WORDS['geography.2736'], WORDS['geography.2737']]],
      ['x-pa5', 3, [WORDS['geography.2728']], 'Rates', WORDS['geography.2738'], [WORDS['geography.2739'], WORDS['geography.2740'], WORDS['geography.2741']]]
    ]
  }));
})();
