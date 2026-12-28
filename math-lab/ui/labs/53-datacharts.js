ML.lab({ id: 'datacharts', area: 'data', title: WORDS['math.1455'],
  about: WORDS['math.1456'],
  in: [['apple', 'Apples', 9, 0, 10000], ['banana', 'Bananas', 12, 0, 10000], ['mango', 'Mangoes', 6, 0, 10000], ['orange', 'Oranges', 9, 0, 10000]],
  run: v => { const { f, need } = ML.u, names = ['apple', 'banana', 'mango', 'orange'], n = names.map(k => v[k]), tot = n.reduce((a, b) => a + b, 0); need(tot > 0, WORDS['math.1457']);
    const tally = x => x > 40 ? f(x) : '||||/ '.repeat(Math.floor(x / 5)) + '|'.repeat(x % 5);
    let at = 0; const items = []; n.forEach((x, i) => { const s = x / tot * 360; if (x) { items.push(['sector', 0, 0, 4, at, at + s, i % 2 ? 's' : 'l']); const m = (at + s / 2) * Math.PI / 180; items.push(['text', 5 * Math.cos(m), 5 * Math.sin(m), names[i]]); } at += s; });
    return { say: ['Total: ' + f(tot) + '.'], table: { head: ['Fruit', 'Tally', 'Count', 'Percent', WORDS['math.1458']], rows: names.map((k, i) => [k, tally(n[i]), f(n[i]), f(n[i] / tot * 100, 1) + '%', f(n[i] / tot * 360, 1) + '°']) }, bars: { cats: names, series: [{ name: 'Number of learners', values: n }], label: WORDS['math.1459'] }, svg: { box: [-7, -5.6, 7, 5.6], alt: WORDS['math.1460'], items } };
  },
  steps: [WORDS['math.1461'], WORDS['math.1462'], WORDS['math.1463'], WORDS['math.1464'], WORDS['math.1465'], WORDS['math.1466'], WORDS['math.1467']],
  cp: [[WORDS['math.1468'], ['90°', '9°', '25°', '36°']], [WORDS['math.1469'], [WORDS['math.1470'], WORDS['math.1471'], WORDS['math.1472'], WORDS['math.1473']]]],
  qs: [WORDS['math.1474'],
    WORDS['math.1475'],
    WORDS['math.1476'],
    WORDS['math.1477'],
    WORDS['math.1478'],
    WORDS['math.1479'],
    WORDS['math.1480'],
    WORDS['math.1481'],
    WORDS['math.1482'],
    WORDS['math.1483'],
    WORDS['math.1484'],
    WORDS['math.1485'],
    WORDS['math.1486'],
    WORDS['math.1487'],
    WORDS['math.1488'],
    WORDS['math.1489'],
    WORDS['math.1490'],
    WORDS['math.1491']] });
