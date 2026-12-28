(function () {
  const M = window.GEO_MODEL;
  geoLab('thermal', WORDS['geography.3721'], { eswatini: WORDS['geography.3722'], caps: WORDS['geography.3723'] }, geoUnit('thermal', {
    intro: WORDS['geography.3724'],
    model: body => {
      geoCalc(body, [['th-m', WORDS['geography.3725'], 1, 0, 1000000], ['th-e', WORDS['geography.3726'], 35, 10, 60], ['th-j', WORDS['geography.3727'], 20, 5, 35]], (m, e, j) => [`Coal burnt: ${Math.round(M.coalKg(m, e, j)).toLocaleString()} kg.`, `Carbon dioxide: ${Math.round(M.co2Kg(m, e)).toLocaleString()} kg.`]);
      geoPick(body, 'th-s', WORDS['geography.3728'], [
        ['Coal', WORDS['geography.3729']],
        ['Nuclear', WORDS['geography.3730']],
        ['Hydroelectric', WORDS['geography.3731']],
        ['Wind', WORDS['geography.3732']],
        ['Solar', WORDS['geography.3733']],
        ['Geothermal', WORDS['geography.3734']],
        ['Tidal', WORDS['geography.3735']],
        [WORDS['geography.3736'], WORDS['geography.3737']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      [WORDS['geography.3738'], [WORDS['geography.3739'], WORDS['geography.3740'], WORDS['geography.3741'], WORDS['geography.3742'], WORDS['geography.3743'], WORDS['geography.3744']]],
      [WORDS['geography.3745'], [WORDS['geography.3746'], WORDS['geography.3747']]],
      [WORDS['geography.3748'], [WORDS['geography.3749'], WORDS['geography.3750'], WORDS['geography.3751']]],
      [WORDS['geography.3752'], [WORDS['geography.3753'], WORDS['geography.3754'], WORDS['geography.3755']]],
      [WORDS['geography.3756'], [WORDS['geography.3757'], WORDS['geography.3758'], WORDS['geography.3759']]],
      [WORDS['geography.3760'], [WORDS['geography.3761'], WORDS['geography.3762'], WORDS['geography.3763'], WORDS['geography.3764']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.3765'],
    check: [[WORDS['geography.3766'], ['steam', 'smoke', WORDS['geography.3767'], 'wind']], [WORDS['geography.3768'], ['nuclear', 'wind', 'solar', 'coal']]],
    lesson: { title: WORDS['geography.3769'], both: 1, notes: [WORDS['geography.3770'], WORDS['geography.3771'], WORDS['geography.3772']], quiz: [[WORDS['geography.3773'], WORDS['geography.3774'], ['oxygen', WORDS['geography.3775'], WORDS['geography.3776']]], [WORDS['geography.3777'], WORDS['geography.3778'], ['uranium', 'tides', WORDS['geography.3779']]], [WORDS['geography.3780'], WORDS['geography.3781'], ['dam', WORDS['geography.3782'], WORDS['geography.3783']]]] },
    exams: [
      ['x-th1', 3, [WORDS['geography.3784']], WORDS['geography.3785'], WORDS['geography.3786'], [WORDS['geography.3787'], WORDS['geography.3788'], WORDS['geography.3789']]],
      ['x-th2', 4, [WORDS['geography.3440']], 'Effects', WORDS['geography.3790'], ['Jobs (1)', WORDS['geography.3791'], WORDS['geography.3792'], WORDS['geography.3793']]],
      ['x-th3', 3, [WORDS['geography.3784']], WORDS['geography.3794'], WORDS['geography.3795'], [WORDS['geography.3796'], WORDS['geography.3797'], WORDS['geography.3798']]],
      ['x-th4', 3, [WORDS['geography.3784']], 'Renewables', WORDS['geography.3799'], [WORDS['geography.3800'], WORDS['geography.3801'], WORDS['geography.3802']]],
      ['x-th5', 3, [WORDS['geography.3784']], 'Fuelwood', WORDS['geography.3803'], [WORDS['geography.3804'], WORDS['geography.3805'], WORDS['geography.3806']]],
      ['x-th15', 3, [WORDS['geography.3784']], WORDS['geography.3807'], WORDS['geography.3808'], [WORDS['geography.3809'], WORDS['geography.3810'], WORDS['geography.3811']]],
      ['x-th6', 3, [WORDS['geography.3812']], 'Depletion', WORDS['geography.3813'], [WORDS['geography.3814'], WORDS['geography.3815'], WORDS['geography.3816']]],
      ['x-th7', 3, [WORDS['geography.3812']], WORDS['geography.3817'], WORDS['geography.3818'], [WORDS['geography.3819'], WORDS['geography.3820'], WORDS['geography.3821']]],
      ['x-th8', 2, [WORDS['geography.3812']], WORDS['geography.3822'], WORDS['geography.3823'], [WORDS['geography.3824'], WORDS['geography.3825']]],
      ['x-th9', 3, [WORDS['geography.3826']], 'Conventional', WORDS['geography.3827'], [WORDS['geography.3828'], WORDS['geography.3829'], WORDS['geography.3830']]],
      ['x-th10', 3, [WORDS['geography.3826']], 'Nuclear', WORDS['geography.3831'], [WORDS['geography.3832'], WORDS['geography.3833'], WORDS['geography.3834']]],
      ['x-th11', 3, [WORDS['geography.3826']], WORDS['geography.3835'], WORDS['geography.3836'], [WORDS['geography.3837'], WORDS['geography.3838'], '18 000 ÷ 24 = 750 kg (1)']],
      ['x-th12', 3, [WORDS['geography.3839']], WORDS['geography.3840'], WORDS['geography.3841'], [WORDS['geography.3842'], WORDS['geography.3843'], WORDS['geography.3844']]],
      ['x-th13', 3, [WORDS['geography.3839']], 'Roles', WORDS['geography.3845'], [WORDS['geography.3846'], WORDS['geography.3847'], WORDS['geography.3848']]],
      ['x-th14', 3, [WORDS['geography.3839']], WORDS['geography.3849'], WORDS['geography.3850'], [WORDS['geography.3851'], WORDS['geography.3852'], WORDS['geography.3853']]]
    ]
  }));
})();
