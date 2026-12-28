(function () {
  const M = window.GEO_MODEL;
  geoLab('trade', WORDS['geography.4067'], { eswatini: WORDS['geography.4068'], caps: WORDS['geography.4069'] }, geoUnit('trade', {
    intro: WORDS['geography.4070'],
    model: body => {
      geoCalc(body, [['td2-x', WORDS['geography.4071'], 110, 0, 10000], ['td2-m', WORDS['geography.4072'], 125, 1, 10000]], (x, m) => `Terms of trade: ${M.termsOfTrade(x, m).toFixed(0)}. ${M.termsOfTrade(x, m) < 100 ? WORDS['geography.4073'] : WORDS['geography.4074']}`);
      geoPick(body, 'td2-v', WORDS['geography.4075'], [[WORDS['geography.4076'], WORDS['geography.4077']], [WORDS['geography.4078'], WORDS['geography.4079']], [WORDS['geography.4080'], WORDS['geography.4081']], [WORDS['geography.4082'], WORDS['geography.4083']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['Trade', [WORDS['geography.4084'], WORDS['geography.4085'], WORDS['geography.4086'], WORDS['geography.4087'], WORDS['geography.4088'], WORDS['geography.4089'], WORDS['geography.4090']]],
      [WORDS['geography.4091'], [WORDS['geography.4092'], WORDS['geography.4093'], WORDS['geography.4094'], WORDS['geography.4095'], WORDS['geography.4096']]],
      ['History', [WORDS['geography.4097']]]
    ],
    source: WORDS['geography.4098'],
    check: [[WORDS['geography.4099'], [WORDS['geography.4100'], 'a gift', WORDS['geography.4101'], 'a port']], [WORDS['geography.4102'], [WORDS['geography.4103'], WORDS['geography.4104'], WORDS['geography.4105'], WORDS['geography.4106']]]],
    lesson: { title: WORDS['geography.4107'], both: 1, notes: [WORDS['geography.4108'], WORDS['geography.4109'], WORDS['geography.4110']], quiz: [[WORDS['geography.4111'], 'commodity', ['service', 'tariff', 'subsidy']], [WORDS['geography.4112'], 'subsidy', ['quota', 'tariff', 'debt']], [WORDS['geography.4113'], 'humanitarian', [WORDS['geography.4114'], WORDS['geography.4115'], 'export']]] },
    exams: [
      ['x-tr1', 3, [WORDS['geography.4116']], WORDS['geography.4117'], WORDS['geography.4118'], ['90 ÷ 120 × 100 (1)', '= 75 (1)', WORDS['geography.4119']]],
      ['x-tr2', 3, [WORDS['geography.4116']], 'Barriers', WORDS['geography.4120'], ['Tariff (1)', 'Quota (1)', WORDS['geography.4121']]],
      ['x-tr3', 3, [WORDS['geography.4116']], 'Commodities', WORDS['geography.4122'], [WORDS['geography.4123'], WORDS['geography.4124'], WORDS['geography.4125']]],
      ['x-tr4', 3, [WORDS['geography.4126']], 'Kinds', WORDS['geography.4127'], [WORDS['geography.4128'], WORDS['geography.4129'], WORDS['geography.4130']]],
      ['x-tr5', 3, [WORDS['geography.4126']], 'Effects', WORDS['geography.4131'], [WORDS['geography.4132'], 'Dependence (1)', WORDS['geography.4133']]],
      ['x-tr6', 3, [WORDS['geography.4126']], WORDS['geography.4134'], WORDS['geography.4135'], [WORDS['geography.4136'], WORDS['geography.4137'], WORDS['geography.4138']]],
      ['x-tr7', 3, [WORDS['geography.4139']], 'Rostow', WORDS['geography.4140'], [WORDS['geography.4141'], WORDS['geography.4142'], WORDS['geography.4143']]],
      ['x-tr8', 3, [WORDS['geography.4139']], WORDS['geography.4078'], WORDS['geography.4144'], [WORDS['geography.4145'], WORDS['geography.4146'], WORDS['geography.4147']]],
      ['x-tr9', 3, [WORDS['geography.4139']], 'Community', WORDS['geography.4148'], [WORDS['geography.4149'], WORDS['geography.4150'], WORDS['geography.4151']]]
    ]
  }));
})();
