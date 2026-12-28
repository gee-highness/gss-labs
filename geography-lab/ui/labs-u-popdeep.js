(function () {
  const M = window.GEO_MODEL;
  geoLab('popdeep', WORDS['geography.2742'], { eswatini: WORDS['geography.2743'], caps: WORDS['geography.2744'] }, geoUnit('popdeep', {
    intro: WORDS['geography.2745'],
    model: body => geoCalc(body, [['po-p', 'People', 1000000, 1, 2000000000, 1], ['po-b', WORDS['geography.2746'], 30000, 0, 100000000, 1], ['po-d', WORDS['geography.2747'], 10000, 0, 100000000, 1], ['po-m', WORDS['geography.2748'], 0, -100000000, 100000000, 1]], (p, b, d, m) => { if (d > p) return WORDS['geography.2749']; const r = M.growthRate(b, d, m, p) * 100; return [`Growth: ${r.toFixed(2)}% a year.`, r > 0 ? `At that rate it doubles in about ${Math.round(M.doubling(r))} years.` : WORDS['geography.2750']]; }),
    cards: [
      [WORDS['geography.2751'], [WORDS['geography.2752'], WORDS['geography.2753'], WORDS['geography.2754']]],
      ['Rates', [WORDS['geography.2755'], WORDS['geography.2756'], WORDS['geography.2757']]],
      [WORDS['geography.2758'], [WORDS['geography.2759'], WORDS['geography.2760'], WORDS['geography.2761']]],
      [WORDS['geography.2762'], [WORDS['geography.2763'], WORDS['geography.2764'], WORDS['geography.2765']]],
      [WORDS['geography.2766'], [WORDS['geography.2767'], WORDS['geography.2768'], WORDS['geography.2769'], WORDS['geography.2770']]],
      ['Pyramids', [WORDS['geography.2771']]],
      ['Migration', [WORDS['geography.2772'], WORDS['geography.2773'], WORDS['geography.2774'], WORDS['geography.2775'], WORDS['geography.2776']]],
      [WORDS['geography.2777'], [WORDS['geography.2778'], WORDS['geography.2779']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.2780'],
    check: [[WORDS['geography.2781'], [WORDS['geography.2782'], WORDS['geography.2783'], 'a commuter', WORDS['geography.2784']]], [WORDS['geography.2785'], ['one', 'five', 'fifteen', 'sixty']]],
    lesson: { title: WORDS['geography.2786'], both: 1, notes: [WORDS['geography.2787'], WORDS['geography.2788'], WORDS['geography.2789']], quiz: [[WORDS['geography.2790'], '35 years', ['2 years', '100 years', '200 years']], [WORDS['geography.2791'], 'remittances', ['tax', 'aid', 'rent']], [WORDS['geography.2792'], WORDS['geography.2793'], [WORDS['geography.2794'], WORDS['geography.2795'], WORDS['geography.2796']]]] },
    exams: [
      ['x-po1', 3, [WORDS['geography.2797'], WORDS['geography.2798']], WORDS['geography.2799'], WORDS['geography.2800'], ['1500 − 500 = 1000 (1)', '1000 ÷ 50 000 (1)', '= 2% (1)']],
      ['x-po2', 4, [WORDS['geography.2797']], 'Policies', WORDS['geography.2801'], [WORDS['geography.2802'], WORDS['geography.2803'], WORDS['geography.2804'], WORDS['geography.2805']]],
      ['x-po3', 3, [WORDS['geography.2797']], 'Migrants', WORDS['geography.2806'], [WORDS['geography.2807'], WORDS['geography.2808'], WORDS['geography.2809']]],
      ['x-po4', 3, [WORDS['geography.2810']], 'Explosion', WORDS['geography.2811'], [WORDS['geography.2812'], WORDS['geography.2813'], WORDS['geography.2814']]],
      ['x-po5', 3, [WORDS['geography.2810']], 'Optimum', WORDS['geography.2815'], [WORDS['geography.2816'], WORDS['geography.2817'], WORDS['geography.2818']]],
      ['x-po6', 3, [WORDS['geography.2810']], 'Pyramids', WORDS['geography.2819'], [WORDS['geography.2820'], WORDS['geography.2821'], WORDS['geography.2822']]],
      ['x-po7', 3, [WORDS['geography.2823']], WORDS['geography.2824'], WORDS['geography.2825'], [WORDS['geography.2826'], WORDS['geography.2827'], WORDS['geography.2828']]],
      ['x-po8', 3, [WORDS['geography.2823']], 'Disease', WORDS['geography.2829'], [WORDS['geography.2830'], WORDS['geography.2831'], WORDS['geography.2832']]],
      ['x-po9', 3, [WORDS['geography.2823']], 'Policy', WORDS['geography.2833'], [WORDS['geography.2834'], WORDS['geography.2835'], WORDS['geography.2836']]],
      ['x-po10', 3, [WORDS['geography.2798']], WORDS['geography.2837'], WORDS['geography.2838'], [WORDS['geography.2839'], WORDS['geography.2840'], WORDS['geography.2841']]],
      ['x-po11', 2, [WORDS['geography.2798']], WORDS['geography.2842'], WORDS['geography.2843'], [WORDS['geography.2844'], WORDS['geography.2845']]],
      ['x-po12', 3, [WORDS['geography.2846']], WORDS['geography.2847'], WORDS['geography.2848'], [WORDS['geography.2849'], WORDS['geography.2850'], WORDS['geography.2851']]],
      ['x-po13', 3, [WORDS['geography.2846']], WORDS['geography.2852'], WORDS['geography.2853'], [WORDS['geography.2854'], WORDS['geography.2855'], WORDS['geography.2856']]],
      ['x-po14', 3, [WORDS['geography.2846']], 'Attitudes', WORDS['geography.2857'], [WORDS['geography.2858'], WORDS['geography.2859'], WORDS['geography.2860']]]
    ]
  }));
})();
