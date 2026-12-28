(function () {
  const M = window.GEO_MODEL;
  geoLab('tourism', WORDS['geography.3854'], { eswatini: WORDS['geography.3855'], caps: WORDS['geography.3856'] }, geoUnit('tourism', {
    intro: WORDS['geography.3857'],
    model: body => {
      geoCalc(body, [['to-s', WORDS['geography.3858'], 100, 0, 1000000000], ['to-l', WORDS['geography.3859'], 40, 0, 100], ['to-a', WORDS['geography.3860'], 25, 0, 90]], (s, l, a) => { const r = M.tourism(s, l, a); return [`Stays at first: E${r.stays.toFixed(0)}.`, `Total effect after re-spending: about E${r.total.toFixed(0)}.`]; });
      geoPick(body, 'to-b', WORDS['geography.3861'], [['1 Exploration', WORDS['geography.3862']], ['2 Involvement', WORDS['geography.3863']], ['3 Development', WORDS['geography.3864']], ['4 Consolidation', WORDS['geography.3865']], ['5 Stagnation', WORDS['geography.3866']], [WORDS['geography.3867'], WORDS['geography.3868']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      [WORDS['geography.3869'], [WORDS['geography.3870']]],
      [WORDS['geography.3871'], [WORDS['geography.3872'], WORDS['geography.3873'], WORDS['geography.3874']]],
      [WORDS['geography.3875'], [WORDS['geography.3876'], WORDS['geography.3877'], WORDS['geography.3878'], WORDS['geography.3879']]],
      [WORDS['geography.3880'], [WORDS['geography.3881'], WORDS['geography.3882'], WORDS['geography.3883']]],
      [WORDS['geography.3884'], [WORDS['geography.3885'], WORDS['geography.3886'], WORDS['geography.3887']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.3888'],
    check: [[WORDS['geography.3889'], ['leakage', 'a multiplier', 'a package', 'a honeypot']], [WORDS['geography.3890'], [WORDS['geography.3891'], WORDS['geography.3892'], WORDS['geography.3893'], WORDS['geography.3894']]]],
    lesson: { title: 'Tourism', both: 1, notes: [WORDS['geography.3895'], WORDS['geography.3896'], WORDS['geography.3897']], quiz: [[WORDS['geography.3898'], WORDS['geography.3899'], ['honeypot', 'wilderness', 'leakage']], [WORDS['geography.3900'], WORDS['geography.3901'], ['greenbelt', 'wilderness', 'CBD']], [WORDS['geography.3902'], WORDS['geography.3903'], [WORDS['geography.3904'], WORDS['geography.3905'], WORDS['geography.3906']]]] },
    exams: [
      ['x-to1', 3, [WORDS['geography.2210'], WORDS['geography.3907']], 'Growth', WORDS['geography.3908'], [WORDS['geography.3909'], WORDS['geography.3910'], WORDS['geography.3911']]],
      ['x-to2', 4, [WORDS['geography.3907']], 'Impacts', WORDS['geography.3912'], [WORDS['geography.3913'], WORDS['geography.3914'], WORDS['geography.3915'], WORDS['geography.3916']]],
      ['x-to3', 3, [WORDS['geography.3907']], 'Honeypot', WORDS['geography.3917'], [WORDS['geography.3918'], WORDS['geography.3919'], WORDS['geography.3920']]],
      ['x-to4', 3, [WORDS['geography.2210']], 'Butler', WORDS['geography.3921'], [WORDS['geography.3922'], WORDS['geography.3923'], WORDS['geography.3924']]]
    ]
  }));
})();
