(function () {
  const { h, canvas } = window.GEO;
  geoLab('rocks', WORDS['geography.3106'], { eswatini: WORDS['geography.3107'], caps: WORDS['geography.3108'] }, geoUnit('rocks', {
    intro: WORDS['geography.3109'],
    model: body => {
      const cv = canvas('rk-cv', 400, 200, 'Landform'), say = h('p', { role: 'status' }), s = h('select', { id: 'rk-s' }, ...[WORDS['geography.3110'], WORDS['geography.3111'], WORDS['geography.3112'], WORDS['geography.3113'], WORDS['geography.3114']].map((t, i) => h('option', { value: i, text: t })));
      const P = [[[0, 170], [90, 165], [110, 70], [290, 70], [310, 165], [400, 170]], [[0, 170], [160, 165], [175, 70], [225, 70], [240, 165], [400, 170]], [[0, 170], [130, 168], [200, 80], [270, 168], [400, 170]], [[0, 170], [130, 165], [150, 80], [360, 165], [400, 170]], [[0, 170], [160, 165], [200, 50], [245, 165], [400, 170]]];
      const TEXT = [WORDS['geography.3115'], WORDS['geography.3116'], WORDS['geography.3117'], WORDS['geography.3118'], WORDS['geography.3119']];
      const draw = () => { const k = +s.value, x = cv.getContext('2d'); x.fillStyle = '#dbeafe'; x.fillRect(0, 0, 400, 200); x.fillStyle = '#c9a36a'; x.beginPath(); P[k].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.lineTo(400, 200); x.lineTo(0, 200); x.fill(); if (k !== 2) { x.strokeStyle = '#5b3a29'; x.lineWidth = 6; x.beginPath(); const c = P[k]; if (k < 2) { x.moveTo(...c[2]); x.lineTo(...c[3]); } else { x.moveTo(...c[2]); x.lineTo(...c[k === 3 ? 3 : 1]); } x.stroke(); } say.textContent = TEXT[k]; cv.setAttribute('aria-label', TEXT[k]); };
      s.onchange = draw; body.append(h('label', {}, 'Layers ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
    },
    cards: [
      [WORDS['geography.3120'], [WORDS['geography.3121'], WORDS['geography.3122'], WORDS['geography.3123'], WORDS['geography.3124']]],
      [WORDS['geography.3125'], [WORDS['geography.3126'], WORDS['geography.3127']]],
      [WORDS['geography.3128'], [WORDS['geography.3129'], WORDS['geography.3130']]],
      [WORDS['geography.3131'], [WORDS['geography.3132'], WORDS['geography.3133'], WORDS['geography.3134']]],
      [WORDS['geography.3135'], [WORDS['geography.3136'], WORDS['geography.3137']]]
    ],
    source: WORDS['geography.3138'],
    check: [[WORDS['geography.3139'], [WORDS['geography.3140'], WORDS['geography.3141'], WORDS['geography.3142'], WORDS['geography.3143']]], [WORDS['geography.3144'], [WORDS['geography.3145'], WORDS['geography.3146'], WORDS['geography.3147'], 'a crater']]],
    lesson: { title: WORDS['geography.3148'], both: 1, notes: [WORDS['geography.3149'], WORDS['geography.3150'], WORDS['geography.3151']], quiz: [[WORDS['geography.3152'], 'metamorphic', ['igneous', 'sedimentary', 'soil']], [WORDS['geography.3153'], 'wider', ['narrower', 'pointed', 'underground']], [WORDS['geography.3154'], WORDS['geography.3155'], [WORDS['geography.3156'], WORDS['geography.3157'], 'evaporation']]] },
    exams: [
      ['x-rk1', 3, [WORDS['geography.3158']], WORDS['geography.3159'], WORDS['geography.3160'], [WORDS['geography.3161'], 'Metamorphic (1)', WORDS['geography.3162']]],
      ['x-rk2', 4, [WORDS['geography.3158']], 'Cycle', WORDS['geography.3163'], [WORDS['geography.3164'], WORDS['geography.3165'], WORDS['geography.3166'], WORDS['geography.3167']]],
      ['x-rk3', 3, [WORDS['geography.3158']], 'Intrusions', WORDS['geography.3168'], [WORDS['geography.3169'], WORDS['geography.3170'], WORDS['geography.3171']]],
      ['x-rk4', 3, [WORDS['geography.3172']], WORDS['geography.3173'], WORDS['geography.3174'], [WORDS['geography.3175'], WORDS['geography.3176'], WORDS['geography.3177']]],
      ['x-rk5', 3, [WORDS['geography.3172']], 'Cuesta', WORDS['geography.3178'], [WORDS['geography.3179'], WORDS['geography.3180'], 'Hogsback (1)']],
      ['x-rk6', 3, [WORDS['geography.3172']], WORDS['geography.3181'], WORDS['geography.3182'], [WORDS['geography.3183'], WORDS['geography.3184'], WORDS['geography.3185']]],
      ['x-rk7', 3, [WORDS['geography.3186']], 'Shapes', WORDS['geography.3187'], [WORDS['geography.3188'], WORDS['geography.3189'], WORDS['geography.3190']]],
      ['x-rk8', 3, [WORDS['geography.3186']], WORDS['geography.3191'], WORDS['geography.3192'], [WORDS['geography.3193'], WORDS['geography.3194'], WORDS['geography.3195']]],
      ['x-rk9', 3, [WORDS['geography.3186']], 'Tors', WORDS['geography.3196'], [WORDS['geography.3197'], WORDS['geography.3198'], WORDS['geography.3199']]]
    ]
  }));
})();
