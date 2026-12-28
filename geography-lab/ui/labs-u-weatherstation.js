(function () {
  const { h, table } = window.GEO, M = window.GEO_MODEL;
  geoLab('weatherstation', WORDS['geography.4249'], { eswatini: WORDS['geography.4250'], caps: WORDS['geography.4251'] }, geoUnit('weatherstation', {
    intro: WORDS['geography.4252'],
    model: body => {
      geoPick(body, 'ws-i', 'Instrument', [
        [WORDS['geography.4253'], WORDS['geography.4254']],
        [WORDS['geography.4255'], WORDS['geography.4256']],
        [WORDS['geography.4257'], WORDS['geography.4258']],
        [WORDS['geography.4259'], WORDS['geography.4260']],
        ['Barometer', WORDS['geography.4261']],
        ['Anemometer', WORDS['geography.4262']],
        [WORDS['geography.4263'], WORDS['geography.4264']],
        [WORDS['geography.4265'], WORDS['geography.4266']],
        [WORDS['geography.4267'], WORDS['geography.4268']]], ([, t]) => h('p', { text: t }));
      body.append(h('h4', { text: WORDS['geography.4269'] }));
      geoCalc(body, [['ws-d', WORDS['geography.4270'], 25, -10, 50], ['ws-w', WORDS['geography.4271'], 20, -10, 50], ['ws-p', WORDS['geography.4272'], 1013, 500, 1100, 1]], (d, w, p) => w > d ? WORDS['geography.4273'] : `Relative humidity: about ${Math.round(M.humidityFromWet(d, w, p))}%.`);
      geoCalc(body, [['ws-t', WORDS['geography.4274'], 25, -10, 50], ['ws-td', WORDS['geography.4275'], 15, -20, 40]], (t, td) => td > t ? WORDS['geography.4276'] : [`Relative humidity: about ${Math.round(M.humidityFromDew(t, td))}%.`, `Cloud base: about ${M.cloudBase(t, td).toLocaleString()} m above the ground.`]);
      body.append(h('h4', { text: WORDS['geography.4277'] }));
      geoCalc(body, [['ws-o', WORDS['geography.4278'], 3, 0, 8, 1]], o => `${o} oktas: ${o === 0 ? WORDS['geography.4279'] : o < 3 ? WORDS['geography.4280'] : o < 5 ? WORDS['geography.4281'] : o < 8 ? WORDS['geography.4282'] : 'overcast'}.`);
    },
    cards: [
      [WORDS['geography.4283'], [WORDS['geography.4284'], WORDS['geography.4285']]],
      [WORDS['geography.4286'], [WORDS['geography.4287'], WORDS['geography.4288']]],
      [WORDS['geography.4289'], [WORDS['geography.4290'], WORDS['geography.4291'], WORDS['geography.4292']]],
      [WORDS['geography.4293'], [WORDS['geography.4294'], WORDS['geography.4295'], WORDS['geography.4296']]],
      [WORDS['geography.4297'], [WORDS['geography.4298'], WORDS['geography.4299'], WORDS['geography.4300'], WORDS['geography.4301']]],
      [WORDS['geography.4302'], [WORDS['geography.4303'], WORDS['geography.4304']]]
    ],
    source: WORDS['geography.4305'],
    check: [[WORDS['geography.4306'], [WORDS['geography.14'], WORDS['geography.4307'], 'rainfall', 'pressure']], [WORDS['geography.4308'], [WORDS['geography.4282'], 'clear', WORDS['geography.4309'], 'foggy']]],
    lesson: { title: WORDS['geography.4310'], both: 1, notes: [WORDS['geography.4311'], WORDS['geography.4312'], WORDS['geography.4313']], quiz: [[WORDS['geography.4314'], WORDS['geography.4315'], [WORDS['geography.4316'], WORDS['geography.4317'], WORDS['geography.4318']]], [WORDS['geography.4319'], 'cumulonimbus', ['cirrus', 'stratus', 'fog']], [WORDS['geography.4320'], 'pressure', ['rain', 'sunshine', 'wind']]] },
    exams: [
      ['x-ws1', 3, [WORDS['geography.4321']], WORDS['geography.4253'], WORDS['geography.4322'], [WORDS['geography.4323'], WORDS['geography.4324'], WORDS['geography.4325']]],
      ['x-ws2', 3, [WORDS['geography.4321']], 'Humidity', WORDS['geography.4326'], [WORDS['geography.4327'], WORDS['geography.4328'], WORDS['geography.4329']]],
      ['x-ws3', 3, [WORDS['geography.4321'], WORDS['geography.4330']], 'Clouds', WORDS['geography.4331'], [WORDS['geography.4332'], WORDS['geography.4333'], WORDS['geography.4334']]],
      ['x-ws4', 4, [WORDS['geography.4330']], WORDS['geography.4335'], WORDS['geography.4336'], [WORDS['geography.4337'], WORDS['geography.4338'], WORDS['geography.4339'], WORDS['geography.4340']]],
      ['x-ws5', 3, [WORDS['geography.4330']], WORDS['geography.4302'], WORDS['geography.4341'], [WORDS['geography.4342'], WORDS['geography.4343'], WORDS['geography.4344']]],
      ['x-ws6', 3, [WORDS['geography.4345']], WORDS['geography.4346'], WORDS['geography.4347'], [WORDS['geography.4348'], WORDS['geography.4349'], WORDS['geography.4350']]],
      ['x-ws7', 2, [WORDS['geography.4345']], WORDS['geography.4351'], WORDS['geography.4352'], [WORDS['geography.4353'], WORDS['geography.4354']]],
      ['x-ws8', 2, [WORDS['geography.4345']], WORDS['geography.4355'], WORDS['geography.4356'], [WORDS['geography.4357'], WORDS['geography.4358']]]
    ]
  }));
})();
