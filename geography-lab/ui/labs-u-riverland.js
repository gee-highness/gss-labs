(function () {
  const { h } = window.GEO, M = window.GEO_MODEL;
  geoLab('riverland', WORDS['geography.2913'], { eswatini: WORDS['geography.2914'], caps: WORDS['geography.2915'] }, geoUnit('riverland', {
    intro: WORDS['geography.2916'],
    model: body => {
      geoPick(body, 'rl-s', WORDS['geography.2917'], [
        [WORDS['geography.2918'], [WORDS['geography.2919'], WORDS['geography.2920'], WORDS['geography.2921']]],
        [WORDS['geography.2922'], [WORDS['geography.2923'], WORDS['geography.2924'], WORDS['geography.2925']]],
        [WORDS['geography.2926'], [WORDS['geography.2927'], WORDS['geography.2928'], WORDS['geography.2929']]]], ([, a]) => h('ul', {}, ...a.map(t => h('li', { text: t }))));
      body.append(h('h4', { text: WORDS['geography.2930'] }));
      geoCalc(body, [['rl-l', WORDS['geography.2931'], 24, 0, 100000], ['rl-a', WORDS['geography.2932'], 8, 0.1, 1000000]], (l, a) => `Drainage density: ${M.drainageDensity(l, a).toFixed(2)} km of stream per km².`);
      geoCalc(body, [['rl-o1', WORDS['geography.2933'], 2, 1, 10, 1], ['rl-o2', WORDS['geography.2934'], 2, 1, 10, 1]], (a, b) => `Where they join, the stream is order ${M.strahler(a, b)} (Strahler).`);
      geoCalc(body, [['rl-r', WORDS['geography.2935'], 1, 0.05, 30], ['rl-sl', WORDS['geography.2936'], 0.001, 0.00001, 0.5], ['rl-n', WORDS['geography.2937'], 0.03, 0.01, 0.2]], (r, s, n) => [`Average speed: ${M.manning(r, s, n).toFixed(2)} m/s.`, WORDS['geography.2938']]);
    },
    cards: [
      [WORDS['geography.2939'], [WORDS['geography.2940'], WORDS['geography.2941'], WORDS['geography.2942'], WORDS['geography.2943']]],
      [WORDS['geography.2944'], [WORDS['geography.2945'], WORDS['geography.2946'], WORDS['geography.2947'], WORDS['geography.2948']]],
      [WORDS['geography.2949'], [WORDS['geography.2950'], WORDS['geography.2951'], WORDS['geography.2952'], WORDS['geography.2953'], WORDS['geography.2954']]],
      [WORDS['geography.2955'], [WORDS['geography.2956'], WORDS['geography.2957'], WORDS['geography.2958'], WORDS['geography.2959']]],
      [WORDS['geography.2960'], [WORDS['geography.2961'], WORDS['geography.2962'], WORDS['geography.2963'], WORDS['geography.2964'], WORDS['geography.2965']]],
      [WORDS['geography.2966'], [WORDS['geography.2967'], WORDS['geography.2968'], WORDS['geography.2969']]],
      ['Rejuvenation', [WORDS['geography.2970'], WORDS['geography.2971']]],
      [WORDS['geography.2972'], [WORDS['geography.2973'], WORDS['geography.2974'], WORDS['geography.2975'], WORDS['geography.2976']]],
      [WORDS['geography.2977'], [WORDS['geography.2978'], WORDS['geography.2979']]],
      [WORDS['geography.2980'], [WORDS['geography.2981'], WORDS['geography.2982'], WORDS['geography.2983'], WORDS['geography.2984'], WORDS['geography.2985']]],
      [WORDS['geography.2986'], [WORDS['geography.2987'], WORDS['geography.2988']]],
      [WORDS['geography.2989'], [WORDS['geography.2990'], WORDS['geography.2991'], WORDS['geography.2992'], WORDS['geography.2993']]],
      [WORDS['geography.2994'], [WORDS['geography.2995'], WORDS['geography.2996'], WORDS['geography.2997'], WORDS['geography.2998']]],
      [WORDS['geography.2999'], [WORDS['geography.3000'], WORDS['geography.3001'], WORDS['geography.3002']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.3003'],
    check: [[WORDS['geography.3004'], ['erosion', 'deposition', WORDS['geography.3005'], 'a delta']], [WORDS['geography.3006'], [WORDS['geography.3007'], WORDS['geography.3008'], WORDS['geography.3009'], WORDS['geography.3010']]]],
    lesson: { title: WORDS['geography.3011'], both: 1, notes: [WORDS['geography.3012'], WORDS['geography.3013'], WORDS['geography.3014']], quiz: [[WORDS['geography.3015'], 'saltation', ['traction', 'suspension', 'solution']], [WORDS['geography.3016'], WORDS['geography.3017'], ['knickpoint', 'levee', 'delta']], [WORDS['geography.3018'], 'increases', [WORDS['geography.3019'], WORDS['geography.3020'], 'reverses']]] },
    exams: [
      ['x-rl1', 4, [WORDS['geography.3021']], 'Meander', WORDS['geography.3022'], [WORDS['geography.3023'], WORDS['geography.3024'], WORDS['geography.3025'], WORDS['geography.3026']]],
      ['x-rl2', 3, [WORDS['geography.3021'], WORDS['geography.3027']], 'Transport', WORDS['geography.3028'], [WORDS['geography.3029'], WORDS['geography.3030'], WORDS['geography.3031']]],
      ['x-rl3', 3, [WORDS['geography.3021']], WORDS['geography.3032'], WORDS['geography.3033'], ['45 ÷ 15 (1)', WORDS['geography.3034'], WORDS['geography.3035']]],
      ['x-rl4', 4, [WORDS['geography.3027']], 'Waterfall', WORDS['geography.3036'], [WORDS['geography.3037'], WORDS['geography.3038'], WORDS['geography.3039'], WORDS['geography.3040']]],
      ['x-rl5', 3, [WORDS['geography.3027']], WORDS['geography.3041'], WORDS['geography.3042'], [WORDS['geography.3043'], WORDS['geography.3044'], WORDS['geography.3045']]],
      ['x-rl6', 4, ['C10 Floods'], WORDS['geography.3046'], WORDS['geography.3047'], [WORDS['geography.3048'], WORDS['geography.3049'], WORDS['geography.3050'], WORDS['geography.3051']]],
      ['x-rl7', 3, ['C10 Floods'], WORDS['geography.3052'], WORDS['geography.3053'], [WORDS['geography.3054'], WORDS['geography.3055'], WORDS['geography.3056']]],
      ['x-rl8', 3, ['C10 Floods'], WORDS['geography.3057'], WORDS['geography.3058'], [WORDS['geography.3059'], WORDS['geography.3060'], WORDS['geography.3061']]],
      ['x-rl9', 3, [WORDS['geography.3062']], 'Patterns', WORDS['geography.3063'], [WORDS['geography.3064'], WORDS['geography.3065'], WORDS['geography.3066']]],
      ['x-rl10', 3, [WORDS['geography.3062']], WORDS['geography.3067'], WORDS['geography.3068'], [WORDS['geography.3069'], WORDS['geography.3070'], WORDS['geography.3071']]],
      ['x-rl11', 3, [WORDS['geography.3062']], WORDS['geography.3072'], WORDS['geography.3073'], [WORDS['geography.3074'], WORDS['geography.3075'], WORDS['geography.3076']]],
      ['x-rl12', 4, [WORDS['geography.3077']], WORDS['geography.2972'], WORDS['geography.3078'], [WORDS['geography.3079'], WORDS['geography.3080'], WORDS['geography.3081'], WORDS['geography.3082']]],
      ['x-rl13', 3, [WORDS['geography.3077']], 'Rejuvenation', WORDS['geography.3083'], [WORDS['geography.3084'], 'Knickpoint (1)', WORDS['geography.3085']]],
      ['x-rl14', 3, [WORDS['geography.3077']], 'Profiles', WORDS['geography.3086'], [WORDS['geography.3087'], WORDS['geography.3088'], WORDS['geography.3089']]],
      ['x-rl15', 3, [WORDS['geography.3090']], 'Eutrophication', WORDS['geography.3091'], [WORDS['geography.3092'], WORDS['geography.3093'], WORDS['geography.3094']]],
      ['x-rl16', 3, [WORDS['geography.3090']], WORDS['geography.3095'], WORDS['geography.3096'], [WORDS['geography.3097'], WORDS['geography.3098'], WORDS['geography.3099']]],
      ['x-rl17', 3, [WORDS['geography.3090'], WORDS['geography.3100']], WORDS['geography.3101'], WORDS['geography.3102'], [WORDS['geography.3103'], WORDS['geography.3104'], WORDS['geography.3105']]]
    ]
  }));
})();
