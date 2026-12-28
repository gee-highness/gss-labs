(function () {
  const M = window.GEO_MODEL;
  geoLab('circulation', WORDS['geography.1094'], { eswatini: WORDS['geography.1095'], caps: WORDS['geography.1096'] }, geoUnit('circulation', {
    intro: WORDS['geography.1097'],
    model: body => {
      geoCalc(body, [['ci-l', WORDS['geography.1098'], -30, -90, 90], ['ci-v', WORDS['geography.1099'], 10, 0, 150]], (l, v) => { const a = M.coriolis(l, v); return `Coriolis acceleration: ${Math.abs(a).toFixed(5)} m/s²${a === 0 ? '. It is zero.' : a < 0 ? WORDS['geography.1100'] : WORDS['geography.1101']}`; });
      geoPick(body, 'ci-m', WORDS['geography.1102'], [['January', WORDS['geography.1103']], ['July', WORDS['geography.1104']], [WORDS['geography.1105'], WORDS['geography.1106']], [WORDS['geography.1107'], WORDS['geography.1108']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      [WORDS['geography.1109'], [WORDS['geography.1110'], WORDS['geography.1111'], WORDS['geography.1112'], WORDS['geography.1113']]],
      [WORDS['geography.1114'], [WORDS['geography.1115'], WORDS['geography.1116'], WORDS['geography.1117']]],
      [WORDS['geography.1118'], [WORDS['geography.1119'], WORDS['geography.1120']]],
      ['Africa', [WORDS['geography.1121'], WORDS['geography.1122']]]
    ],
    source: WORDS['geography.1123'],
    check: [[WORDS['geography.1124'], [WORDS['geography.1125'], WORDS['geography.1126'], '60° only', WORDS['geography.1127']]], [WORDS['geography.1128'], ['left', 'right', 'up', WORDS['geography.1129']]]],
    lesson: { title: WORDS['geography.1130'], both: 1, notes: [WORDS['geography.1131'], WORDS['geography.1132'], WORDS['geography.1133']], quiz: [[WORDS['geography.1134'], 'Hadley', ['Ferrel', 'polar', WORDS['geography.1135']]], [WORDS['geography.1136'], 'föhn', ['monsoon', 'trade', WORDS['geography.1137']]], [WORDS['geography.1138'], 'drought', ['snow', WORDS['geography.1139'], WORDS['geography.1140']]]] },
    exams: [
      ['x-ci1', 4, [WORDS['geography.1141']], WORDS['geography.1142'], WORDS['geography.1143'], [WORDS['geography.1144'], WORDS['geography.1145'], WORDS['geography.1146'], WORDS['geography.1147']]],
      ['x-ci2', 3, [WORDS['geography.1141']], 'Forces', WORDS['geography.1148'], [WORDS['geography.1149'], WORDS['geography.1150'], WORDS['geography.1151']]],
      ['x-ci3', 3, [WORDS['geography.1141']], 'Föhn', WORDS['geography.1152'], [WORDS['geography.1153'], WORDS['geography.1154'], WORDS['geography.1155']]]
    ]
  }));
})();
