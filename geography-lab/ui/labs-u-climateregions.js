(function () {
  const { h } = window.GEO, M = window.GEO_MODEL;
  const PLACES = ['Pretoria', 'Johannesburg', 'Durban', WORDS['geography.740'], WORDS['geography.1222'], 'Kimberley', 'Upington', 'Mbabane', WORDS['geography.565'], 'Manaus', 'Cairo', WORDS['geography.1223']];
  geoLab('climateregions', WORDS['geography.1224'], { eswatini: WORDS['geography.1225'], caps: WORDS['geography.1226'] }, geoUnit('climateregions', {
    intro: WORDS['geography.1227'],
    model: body => {
      const box = window.GEO.out(), s = h('select', { id: 'cr-p' }, ...PLACES.map(p => h('option', { value: p, text: p }))); body.append(h('label', {}, 'Place ', h('br'), s), box);
      let D; const draw = () => { if (!D) return; const p = D.places.find(x => x.name === s.value), a = M.annual(p.temp), total = p.rain.reduce((x, y) => x + y, 0), summer = (p.lat < 0 ? [10, 11, 0, 1, 2, 3] : [4, 5, 6, 7, 8, 9]).reduce((x, i) => x + p.rain[i], 0);
        box.replaceChildren(h('div', { text: `January ${p.temp[0]} °C, July ${p.temp[6]} °C. Mean ${a.mean.toFixed(1)} °C, range ${a.range.toFixed(1)} °C.` }), window.GEO.note(window.GEO.placeSrc(p)), h('div', { text: `Rain: about ${Math.round(total)} mm a year, ${total ? Math.round(100 * summer / total) : 0}% in the summer half.` })); };
      s.onchange = draw; geoData('climate').then(d => { D = d; draw(); }).catch(() => { box.textContent = WORDS['geography.1228']; });
    },
    cards: [
      [WORDS['geography.1229'], [WORDS['geography.1230'], WORDS['geography.1231'], WORDS['geography.1232']]],
      [WORDS['geography.1233'], [WORDS['geography.1234'], WORDS['geography.1235'], WORDS['geography.1236']]],
      [WORDS['geography.1237'], [WORDS['geography.1238'], WORDS['geography.1239'], WORDS['geography.1240']]],
      [WORDS['geography.1241'], [WORDS['geography.1242'], WORDS['geography.1243'], WORDS['geography.1244'], WORDS['geography.1245'], WORDS['geography.1246']]],
      [WORDS['geography.1247'], [WORDS['geography.1248'], WORDS['geography.1249'], WORDS['geography.1250']]],
      ['Antarctica', [WORDS['geography.1251'], WORDS['geography.1252'], WORDS['geography.1253'], WORDS['geography.1254']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.1256'],
    check: [[WORDS['geography.1257'], [WORDS['geography.1258'], WORDS['geography.1259'], WORDS['geography.1260'], WORDS['geography.1261']]], [WORDS['geography.1262'], [WORDS['geography.1263'], WORDS['geography.1264'], WORDS['geography.1265'], WORDS['geography.1266']]]],
    lesson: { title: WORDS['geography.1267'], both: 1, notes: [WORDS['geography.1268'], WORDS['geography.1269'], WORDS['geography.1270']], quiz: [[WORDS['geography.1271'], WORDS['geography.1272'], [WORDS['geography.1273'], WORDS['geography.1274'], WORDS['geography.1275']]], [WORDS['geography.1276'], WORDS['geography.1277'], [WORDS['geography.1278'], WORDS['geography.1279'], WORDS['geography.1280']]], [WORDS['geography.1281'], 'whales', ['camels', 'monkeys', 'cattle']]] },
    exams: [
      ['x-cr1', 4, [WORDS['geography.1282']], WORDS['geography.1283'], WORDS['geography.1284'], [WORDS['geography.1285'], WORDS['geography.1286'], WORDS['geography.1287'], WORDS['geography.1288']]],
      ['x-cr2', 3, [WORDS['geography.1282']], 'Range', WORDS['geography.1289'], ['30 − 14 (1)', '16 °C (1)', WORDS['geography.1290']]],
      ['x-cr3', 3, [WORDS['geography.1282']], 'Adaptations', WORDS['geography.1291'], [WORDS['geography.1292'], WORDS['geography.1293'], WORDS['geography.1294']]],
      ['x-cr4', 3, [WORDS['geography.1295']], WORDS['geography.1296'], WORDS['geography.1297'], [WORDS['geography.1298'], WORDS['geography.1299'], WORDS['geography.1300']]],
      ['x-cr5', 3, [WORDS['geography.1295']], 'Antarctica', WORDS['geography.1301'], [WORDS['geography.1302'], WORDS['geography.1303'], WORDS['geography.1304']]],
      ['x-cr6', 3, [WORDS['geography.1295'], WORDS['geography.1305']], WORDS['geography.1306'], WORDS['geography.1307'], [WORDS['geography.1308'], WORDS['geography.1309'], WORDS['geography.1310']]],
      ['x-cr7', 3, [WORDS['geography.1305']], WORDS['geography.1311'], WORDS['geography.1312'], [WORDS['geography.1313'], WORDS['geography.1314'], WORDS['geography.1315']]],
      ['x-cr8', 3, [WORDS['geography.1305']], WORDS['geography.1316'], WORDS['geography.1317'], [WORDS['geography.1318'], WORDS['geography.1319'], WORDS['geography.1320']]],
      ['x-cr9', 3, [WORDS['geography.1321']], 'Controls', WORDS['geography.1322'], [WORDS['geography.1323'], WORDS['geography.1324'], WORDS['geography.1325']]],
      ['x-cr10', 3, [WORDS['geography.1321']], WORDS['geography.1326'], WORDS['geography.1327'], [WORDS['geography.1328'], WORDS['geography.1329'], WORDS['geography.1330']]],
      ['x-cr11', 2, [WORDS['geography.1321']], WORDS['geography.1331'], WORDS['geography.1332'], ['Mediterranean (1)', WORDS['geography.1333']]]
    ]
  }));
})();
