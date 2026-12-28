(function () {
  const M = window.GEO_MODEL;
  geoLab('atmosphere', WORDS['geography.1047'], { eswatini: WORDS['geography.1048'], caps: WORDS['geography.1049'] }, geoUnit('atmosphere', {
    intro: WORDS['geography.1050'],
    model: body => {
      geoCalc(body, [['at-z', WORDS['geography.1051'], 0, 0, 84]], z => [`Standard temperature: ${M.isa(z).toFixed(1)} °C.`, `Layer: ${z < 11 ? 'troposphere' : z < 47 ? (z < 20 ? WORDS['geography.1052'] : 'stratosphere') : z < 51 ? 'stratopause' : 'mesosphere'}.`]);
      geoCalc(body, [['at-l', 'Latitude (°)', 0, -90, 90]], l => `Average sunlight reaching the top of the air at an equinox: ${Math.abs(M.insolation(l)).toFixed(0)} W/m².`);
    },
    cards: [
      ['Layers', [WORDS['geography.1053'], WORDS['geography.1054'], WORDS['geography.1055'], WORDS['geography.1056'], WORDS['geography.1057']]],
      ['Heating', [WORDS['geography.1058'], WORDS['geography.1059'], WORDS['geography.1060']]],
      ['Ozone', [WORDS['geography.1061'], WORDS['geography.1062'], WORDS['geography.1063'], WORDS['geography.1064']]]
    ],
    source: WORDS['geography.1065'],
    check: [[WORDS['geography.1066'], ['stratosphere', 'troposphere', 'mesosphere', 'core']], [WORDS['geography.1067'], [WORDS['geography.1068'], WORDS['geography.1069'], WORDS['geography.1070'], WORDS['geography.1071']]]],
    lesson: { title: WORDS['geography.1072'], both: 1, notes: [WORDS['geography.1073'], WORDS['geography.1074'], WORDS['geography.1075']], quiz: [[WORDS['geography.1076'], WORDS['geography.1077'], ['core', WORDS['geography.1078'], 'soil']], [WORDS['geography.1079'], 'troposphere', ['thermosphere', 'mesosphere', 'stratosphere']], [WORDS['geography.1080'], 'conduction', ['radiation', 'convection', 'scattering']]] },
    exams: [
      ['x-at1', 4, [WORDS['geography.1081']], 'Layers', WORDS['geography.1082'], [WORDS['geography.1083'], WORDS['geography.1084'], WORDS['geography.1085'], WORDS['geography.1086']]],
      ['x-at2', 3, [WORDS['geography.1081']], 'Heating', WORDS['geography.1087'], [WORDS['geography.1088'], WORDS['geography.1089'], WORDS['geography.1090']]],
      ['x-at3', 3, [WORDS['geography.1081']], 'Ozone', WORDS['geography.1091'], ['CFCs (1)', WORDS['geography.1092'], WORDS['geography.1093']]]
    ]
  }));
})();
