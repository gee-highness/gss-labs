(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoLab('townmodels', WORDS['geography.3925'], { eswatini: WORDS['geography.3926'], caps: WORDS['geography.3927'] }, geoUnit('townmodels', {
    intro: WORDS['geography.3928'],
    model: body => {
      const cv = canvas('tm-cv', 300, 300, WORDS['geography.3929']), say = h('p', { role: 'status' }), s = h('select', { id: 'tm-m' }, ...[WORDS['geography.3930'], WORDS['geography.3931'], WORDS['geography.3932'], WORDS['geography.3933'], WORDS['geography.3934']].map((t, i) => h('option', { value: i, text: t })));
      const COL = ['#c0392b', '#e08a00', '#8e6c3a', '#2e7d32', '#2f7de1'];
      const KEY = [WORDS['geography.3935'], WORDS['geography.3936'], WORDS['geography.3937'], WORDS['geography.3938'], WORDS['geography.3939']];
      const draw = () => { const k = +s.value, x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 300);
        const disc = (r, c, a, b, cx, cy) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx || 150, cy || 150); x.arc(cx || 150, cy || 150, r, a || 0, b === undefined ? 7 : b); x.fill(); };
        if (k === 0) [[140, 4], [115, 3], [88, 2], [60, 1], [30, 0]].forEach(([r, c]) => disc(r, COL[c]));
        if (k === 1) { [[0, 1.2, 1], [1.2, 2.5, 2], [2.5, 4, 3], [4, 5.2, 4], [5.2, 6.29, 2]].forEach(([a, b, c]) => disc(140, COL[c], a, b)); disc(32, COL[0]); }
        if (k === 2) { disc(140, COL[2]); disc(60, COL[3], 0, 7, 200, 200); disc(45, COL[0], 0, 7, 120, 120); disc(40, COL[1], 0, 7, 80, 210); disc(30, COL[4], 0, 7, 220, 90); }
        if (k === 3) { disc(140, COL[3]); disc(120, COL[4], 3.1, 5.2); disc(125, COL[2], 0.3, 1.4); disc(95, COL[1], 0.3, 1.4); disc(30, COL[0]); }
        if (k === 4) [230, 200, 240, 180, 120, 90, 60, 45, 45, 20].forEach((t, i) => { x.fillStyle = COL[[0, 0, 0, 1, 1, 2, 2, 3, 3, 3][i]]; x.fillRect(i * 30, 290 - t, 26, t); });
        cv.setAttribute('aria-label', s.options[k].text + ' diagram'); say.textContent = KEY[k]; };
      s.onchange = draw; body.append(h('label', {}, 'Model ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
      body.append(h('h4', { text: WORDS['geography.3940'] }), h('p', {}, WORDS['geography.3941']));
      geoCalc(body, [['tm-a', WORDS['geography.3942'], 100, 0, 1000], ['tm-fa', WORDS['geography.3943'], 20, 0.1, 500], ['tm-b', WORDS['geography.3944'], 60, 0, 1000], ['tm-fb', WORDS['geography.3945'], 5, 0.1, 500]], (a, fa, b, fb) => { const d = M.bidRent(a, fa, b, fb); return d === null || d < 0 ? WORDS['geography.3946'] : `They offer the same rent ${d.toFixed(2)} km out. ${fa > fb ? 'Shops' : 'Homes'} hold the land inside that.`; });
    },
    cards: [
      [WORDS['geography.3947'], [WORDS['geography.3948'], WORDS['geography.3949'], WORDS['geography.3950'], WORDS['geography.3951'], WORDS['geography.3952']]],
      [WORDS['geography.3953'], [WORDS['geography.3954'], WORDS['geography.3955'], WORDS['geography.3956'], WORDS['geography.3957'], WORDS['geography.3958']]],
      [WORDS['geography.3959'], [WORDS['geography.3960'], WORDS['geography.3961'], WORDS['geography.3962'], WORDS['geography.3963'], WORDS['geography.3964']]],
      [WORDS['geography.3965'], [WORDS['geography.3966'], WORDS['geography.3967'], WORDS['geography.3968'], WORDS['geography.3969']]],
      [WORDS['geography.3970'], [WORDS['geography.3971'], WORDS['geography.3972'], WORDS['geography.3973'], WORDS['geography.3974'], WORDS['geography.3975'], WORDS['geography.3976']]],
      [WORDS['geography.3977'], [WORDS['geography.3978'], WORDS['geography.3979'], WORDS['geography.3980'], WORDS['geography.3981'], WORDS['geography.3982'], WORDS['geography.3983']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.3984'],
    check: [[WORDS['geography.3985'], [WORDS['geography.3986'], WORDS['geography.3987'], WORDS['geography.3988'], WORDS['geography.3989']]], [WORDS['geography.3990'], [WORDS['geography.3991'], WORDS['geography.3992'], WORDS['geography.3993'], WORDS['geography.3994']]]],
    lesson: { title: WORDS['geography.3995'], both: 1, notes: [WORDS['geography.3996'], WORDS['geography.3997'], WORDS['geography.3998']], quiz: [[WORDS['geography.3999'], 'rings', ['wedges', WORDS['geography.929'], 'a grid']], [WORDS['geography.4000'], WORDS['geography.4001'], [WORDS['geography.4002'], WORDS['geography.4003'], 'export']], [WORDS['geography.4004'], 'greenbelt', [WORDS['geography.4005'], 'CBD', 'satellite']]] },
    exams: [
      ['x-tm1', 3, [WORDS['geography.4006']], 'Urbanisation', WORDS['geography.4007'], [WORDS['geography.4008'], WORDS['geography.4009'], WORDS['geography.4010']]],
      ['x-tm2', 4, [WORDS['geography.4006']], WORDS['geography.4011'], WORDS['geography.4012'], [WORDS['geography.4013'], WORDS['geography.4014'], WORDS['geography.4015'], WORDS['geography.4016']]],
      ['x-tm3', 3, [WORDS['geography.4006']], WORDS['geography.4017'], WORDS['geography.4018'], [WORDS['geography.4019'], WORDS['geography.4020'], WORDS['geography.4021']]],
      ['x-tm4', 3, [WORDS['geography.4022']], WORDS['geography.4023'], WORDS['geography.4024'], [WORDS['geography.4025'], WORDS['geography.4026'], WORDS['geography.4027']]],
      ['x-tm5', 3, [WORDS['geography.4022']], 'Models', WORDS['geography.4028'], [WORDS['geography.4029'], WORDS['geography.4030'], WORDS['geography.4031']]],
      ['x-tm6', 3, [WORDS['geography.4022']], WORDS['geography.4032'], WORDS['geography.4033'], [WORDS['geography.4034'], WORDS['geography.4035'], WORDS['geography.4036']]],
      ['x-tm7', 3, [WORDS['geography.4037']], WORDS['geography.4038'], WORDS['geography.4039'], [WORDS['geography.4040'], WORDS['geography.4041'], WORDS['geography.4042']]],
      ['x-tm8', 3, [WORDS['geography.4037']], 'Profile', WORDS['geography.4043'], [WORDS['geography.4044'], WORDS['geography.4045'], WORDS['geography.4046']]],
      ['x-tm9', 4, [WORDS['geography.4037']], WORDS['geography.3933'], WORDS['geography.4047'], [WORDS['geography.4048'], WORDS['geography.4049'], WORDS['geography.4050'], WORDS['geography.4051']]],
      ['x-tm10', 3, [WORDS['geography.4052']], WORDS['geography.4053'], WORDS['geography.4054'], [WORDS['geography.4055'], WORDS['geography.4056'], WORDS['geography.4057']]],
      ['x-tm11', 3, [WORDS['geography.4052']], WORDS['geography.4058'], WORDS['geography.4059'], [WORDS['geography.4060'], WORDS['geography.4061'], WORDS['geography.4062']]],
      ['x-tm12', 3, [WORDS['geography.4052']], 'Justice', WORDS['geography.4063'], [WORDS['geography.4064'], WORDS['geography.4065'], WORDS['geography.4066']]]
    ]
  }));
})();
