(function () {
  geoLab('cyclonedeep', WORDS['geography.1462'], { eswatini: WORDS['geography.1463'], caps: WORDS['geography.1464'] }, geoUnit('cyclonedeep', {
    intro: WORDS['geography.1465'],
    model: body => geoPick(body, 'cd-s', 'Stage', [['1 Formation', WORDS['geography.1466']], ['2 Immature', WORDS['geography.1467']], ['3 Mature', WORDS['geography.1468']], ['4 Decaying', WORDS['geography.1469']]], ([, t]) => window.GEO.h('p', { text: t })),
    cards: [
      ['Structure', [WORDS['geography.1470'], WORDS['geography.1471']]],
      [WORDS['geography.1472'], [WORDS['geography.1473']]],
      ['Hazards', [WORDS['geography.1474'], WORDS['geography.1475'], WORDS['geography.1476']]],
      [WORDS['geography.1477'], [WORDS['geography.1478'], WORDS['geography.1479'], WORDS['geography.1480']]],
      [WORDS['geography.1481'], [WORDS['geography.1482'], WORDS['geography.1483']]]
    ],
    source: WORDS['geography.1484'],
    check: [[WORDS['geography.1485'], ['eye', WORDS['geography.1486'], WORDS['geography.1487'], 'front']], [WORDS['geography.1488'], [WORDS['geography.1489'], 'a tornado', WORDS['geography.1490'], WORDS['geography.1491']]]],
    lesson: { title: 'Cyclones', both: 1, notes: [WORDS['geography.1492'], WORDS['geography.1493'], WORDS['geography.1494']], quiz: [[WORDS['geography.1495'], 'land', [WORDS['geography.1496'], WORDS['geography.1497'], WORDS['geography.1498']]], [WORDS['geography.1499'], WORDS['geography.1500'], ['upwelling', 'runoff', 'backwash']], [WORDS['geography.1501'], WORDS['geography.1502'], [WORDS['geography.1503'], WORDS['geography.1504'], WORDS['geography.1505']]]] },
    exams: [
      ['x-cd1', 4, [WORDS['geography.1506']], 'Formation', WORDS['geography.1507'], [WORDS['geography.1508'], WORDS['geography.1509'], WORDS['geography.1510'], WORDS['geography.1511']]],
      ['x-cd2', 3, [WORDS['geography.1506']], 'Structure', WORDS['geography.1512'], [WORDS['geography.1513'], WORDS['geography.1514'], WORDS['geography.1515']]],
      ['x-cd3', 3, [WORDS['geography.1506']], 'Management', WORDS['geography.1516'], [WORDS['geography.1517'], WORDS['geography.1518'], WORDS['geography.1519']]]
    ]
  }));
})();
