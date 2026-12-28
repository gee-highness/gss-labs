(function () {
  geoLab('climatechange', WORDS['geography.1156'], { eswatini: WORDS['geography.1157'], caps: WORDS['geography.1158'] }, geoUnit('climatechange', {
    intro: WORDS['geography.1159'],
    model: body => geoPick(body, 'cc-c', 'Cause', [[WORDS['geography.1160'], WORDS['geography.1161']], ['Sunspots', WORDS['geography.1162']], ['Volcanoes', WORDS['geography.1163']], [WORDS['geography.1164'], WORDS['geography.1165']]], ([, t]) => window.GEO.h('p', { text: t })),
    cards: [
      [WORDS['geography.1166'], [WORDS['geography.1167']]],
      ['Evidence', [WORDS['geography.1168'], WORDS['geography.1169'], WORDS['geography.1170']]],
      ['Effects', [WORDS['geography.1171'], WORDS['geography.1172']]],
      ['Responses', [WORDS['geography.1173'], WORDS['geography.1174']]]
    ],
    source: WORDS['geography.1175'],
    check: [[WORDS['geography.1176'], [WORDS['geography.1177'], WORDS['geography.1178'], WORDS['geography.1179'], 'earthquakes']], [WORDS['geography.1180'], ['mitigation', 'adaptation', 'refraction', 'leaching']]],
    lesson: { title: WORDS['geography.1181'], both: 1, notes: [WORDS['geography.1182'], WORDS['geography.1183'], WORDS['geography.1184']], quiz: [[WORDS['geography.1185'], 'Paris', ['Kyoto', 'Rio', 'Durban']], [WORDS['geography.1186'], 'adaptation', ['mitigation', 'evidence', 'a cause']], [WORDS['geography.1187'], WORDS['geography.1188'], [WORDS['geography.1189'], WORDS['geography.1190'], WORDS['geography.1191']]]] },
    exams: [
      ['x-cc4', 4, [WORDS['geography.1192']], WORDS['geography.1193'], WORDS['geography.1194'], [WORDS['geography.1195'], WORDS['geography.1196'], WORDS['geography.1197'], WORDS['geography.1198']]],
      ['x-cc5', 3, [WORDS['geography.1192']], WORDS['geography.1199'], WORDS['geography.1200'], [WORDS['geography.1201'], WORDS['geography.1202'], WORDS['geography.1203']]],
      ['x-cc6', 3, [WORDS['geography.1192']], 'Actions', WORDS['geography.1204'], [WORDS['geography.1205'], WORDS['geography.1206'], WORDS['geography.1207']]],
      ['x-cc1', 4, [WORDS['geography.1208']], 'Causes', WORDS['geography.1209'], [WORDS['geography.1210'], WORDS['geography.1211'], WORDS['geography.1212'], WORDS['geography.1213']]],
      ['x-cc2', 3, [WORDS['geography.1208']], 'Evidence', WORDS['geography.1214'], [WORDS['geography.1215'], WORDS['geography.1216'], WORDS['geography.1217']]],
      ['x-cc3', 3, [WORDS['geography.1208']], 'Responses', WORDS['geography.1218'], [WORDS['geography.1219'], WORDS['geography.1220'], WORDS['geography.1221']]]
    ]
  }));
})();
