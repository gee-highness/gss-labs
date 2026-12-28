(function () {
  const M = window.GEO_MODEL;
  geoLab('water', WORDS['geography.4152'], { eswatini: WORDS['geography.4153'], caps: WORDS['geography.4154'] }, geoUnit('water', {
    intro: WORDS['geography.4155'],
    model: body => {
      geoCalc(body, [['wa-s', WORDS['geography.4156'], 50, 0, 100000], ['wa-c', WORDS['geography.4157'], 100, 1, 100000], ['wa-i', WORDS['geography.4158'], 20, 0, 100000], ['wa-u', WORDS['geography.4159'], 30, 0, 100000], ['wa-e', 'Evaporation', 5, 0, 100000]], (s, c, i, u, e) => { if (s > c) return WORDS['geography.4160']; const r = M.dam(s, i, u, e, c); return [`Stored at month end: ${r.store.toFixed(0)} million m³.`, r.spill ? `Spills over: ${r.spill.toFixed(0)}.` : r.short ? `Short by ${r.short.toFixed(0)}: restrict use.` : WORDS['geography.4161']]; });
      geoCalc(body, [['wa-q', WORDS['geography.4162'], 10, 0, 100000], ['wa-h', WORDS['geography.4163'], 50, 0, 2000], ['wa-f', 'Efficiency (%)', 85, 0, 100]], (q, hh, f) => `Power: ${M.hydro(q, hh, f).toFixed(2)} MW.`);
    },
    cards: [
      [WORDS['geography.4164'], [WORDS['geography.4165'], WORDS['geography.4166']]],
      [WORDS['geography.4167'], [WORDS['geography.4168'], WORDS['geography.4169']]],
      [WORDS['geography.4170'], [WORDS['geography.4171'], WORDS['geography.4172'], WORDS['geography.4173'], WORDS['geography.4174'], WORDS['geography.4175']]],
      ['Oceans', [WORDS['geography.4176'], WORDS['geography.4177'], WORDS['geography.4178'], WORDS['geography.4179']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.4180'],
    check: [[WORDS['geography.4181'], [WORDS['geography.4182'], WORDS['geography.4183'], WORDS['geography.4184'], WORDS['geography.4185']]], [WORDS['geography.4186'], [WORDS['geography.4187'], WORDS['geography.4188'], WORDS['geography.4189'], WORDS['geography.4190']]]],
    lesson: { title: WORDS['geography.4191'], both: 1, notes: [WORDS['geography.4192'], WORDS['geography.4193'], WORDS['geography.4194']], quiz: [[WORDS['geography.4195'], 'desalination', ['upwelling', 'transfer', WORDS['geography.4196']]], [WORDS['geography.4197'], 'farming', ['homes', 'schools', 'sport']], [WORDS['geography.4198'], WORDS['geography.4199'], ['purification', 'infiltration', 'desalination']]] },
    exams: [
      ['x-wa1', 3, [WORDS['geography.4200']], 'Competition', WORDS['geography.4201'], ['Households (1)', 'Farmers (1)', WORDS['geography.4202']]],
      ['x-wa2', 3, [WORDS['geography.4200']], WORDS['geography.4203'], WORDS['geography.4204'], [WORDS['geography.4205'], WORDS['geography.4206'], WORDS['geography.4207']]],
      ['x-wa3', 3, [WORDS['geography.4200']], 'Dams', WORDS['geography.4208'], [WORDS['geography.4209'], WORDS['geography.4210'], WORDS['geography.4211']]],
      ['x-wa4', 4, [WORDS['geography.4212']], 'Cycle', WORDS['geography.4213'], [WORDS['geography.4214'], WORDS['geography.4215'], WORDS['geography.4216'], WORDS['geography.4217']]],
      ['x-wa5', 3, [WORDS['geography.4212']], WORDS['geography.4218'], WORDS['geography.4219'], [WORDS['geography.4220'], WORDS['geography.4221'], WORDS['geography.4222']]],
      ['x-wa6', 3, [WORDS['geography.4212']], 'Groundwater', WORDS['geography.4223'], [WORDS['geography.4224'], WORDS['geography.4225'], WORDS['geography.4226']]],
      ['x-wa7', 3, ['C10 Oceans'], 'Upwelling', WORDS['geography.4227'], [WORDS['geography.4228'], WORDS['geography.4229'], WORDS['geography.4230']]],
      ['x-wa8', 3, ['C10 Oceans'], 'Protection', WORDS['geography.4231'], ['Overfishing (1)', WORDS['geography.4232'], WORDS['geography.4233']]],
      ['x-wa9', 3, ['C10 Oceans'], 'Desalination', WORDS['geography.4234'], [WORDS['geography.4235'], WORDS['geography.4236'], WORDS['geography.4237']]],
      ['x-wa10', 3, [WORDS['geography.4200']], 'Transfer', WORDS['geography.4238'], [WORDS['geography.4239'], WORDS['geography.4240'], WORDS['geography.4241']]],
      ['x-wa11', 3, [WORDS['geography.4200']], 'Purification', WORDS['geography.4242'], [WORDS['geography.4243'], 'Filtering (1)', WORDS['geography.4244']]],
      ['x-wa12', 2, [WORDS['geography.4200']], WORDS['geography.4245'], WORDS['geography.4246'], [WORDS['geography.4247'], WORDS['geography.4248']]]
    ]
  }));
})();
