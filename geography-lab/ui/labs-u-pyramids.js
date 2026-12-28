(function () {
  const M = window.GEO_MODEL;
  geoLab('pyramids', WORDS['geography.2861'], { eswatini: WORDS['geography.2862'], caps: WORDS['geography.2863'] }, geoUnit('pyramids', {
    intro: WORDS['geography.2864'],
    model: body => {
      body.append(window.GEO.h('h4', { text: WORDS['geography.2865'] }), window.GEO.table(['Province', 'People', WORDS['geography.2866']], M.PROVINCES.map(([n, p, a]) => [n, p.toLocaleString(), (p / a).toFixed(p / a < 10 ? 1 : 0)])));
      body.append(window.GEO.h('h4', { text: WORDS['geography.2867'] }));
      geoCalc(body, [['py-y', 'Under 15 (%)', 40, 0, 100], ['py-w', WORDS['geography.2868'], 55, 0, 100], ['py-o', WORDS['geography.2869'], 5, 0, 100]], (y, w, o) => Math.abs(y + w + o - 100) > 0.5 ? WORDS['geography.2870'] : M.dependency(y, w, o) === null ? WORDS['geography.2871'] : `${M.dependency(y, w, o).toFixed(1)} dependants for every 100 of working age.`);
    },
    cards: [
      [WORDS['geography.2872'], [WORDS['geography.2873'], WORDS['geography.2874'], WORDS['geography.2875'], WORDS['geography.2876']]],
      [WORDS['geography.2877'], [WORDS['geography.2878'], WORDS['geography.2879'], WORDS['geography.2880']]]
    ],
    source: WORDS['geography.2881'],
    check: [[WORDS['geography.2882'], ['Gauteng', WORDS['geography.2883'], WORDS['geography.2884'], 'Limpopo']], [WORDS['geography.2885'], [WORDS['geography.2886'], WORDS['geography.2887'], WORDS['geography.2888'], WORDS['geography.2889']]]],
    lesson: { title: WORDS['geography.2890'], both: 1, notes: [WORDS['geography.2891'], WORDS['geography.2892'], WORDS['geography.2893']], quiz: [[WORDS['geography.2894'], 'gold', ['a harbour', 'fishing', 'snow']], [WORDS['geography.2895'], WORDS['geography.2883'], ['Gauteng', 'Mpumalanga', 'KwaZulu-Natal']], [WORDS['geography.2896'], WORDS['geography.2897'], [WORDS['geography.2898'], WORDS['geography.2899'], 'visitors']]] },
    exams: [
      ['x-py1', 3, [WORDS['geography.2900'], WORDS['geography.2901']], 'Density', WORDS['geography.2902'], ['90 000 ÷ 1 500 (1)', WORDS['geography.2903'], WORDS['geography.2904']]],
      ['x-py2', 3, [WORDS['geography.2900'], WORDS['geography.2901']], 'Distribution', WORDS['geography.2905'], [WORDS['geography.2906'], WORDS['geography.2907'], WORDS['geography.2908']]],
      ['x-py3', 3, [WORDS['geography.2900'], WORDS['geography.2901']], 'Cities', WORDS['geography.2909'], [WORDS['geography.2910'], WORDS['geography.2911'], WORDS['geography.2912']]]
    ]
  }));
})();
