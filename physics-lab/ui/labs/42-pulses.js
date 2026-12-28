PL.lab({ id: 'pulses', area: 'waves', title: WORDS['physics.1495'],
  about: WORDS['physics.1496'],
  leaves: WORDS['physics.1497'],
  in: [['a', WORDS['physics.1498'], 3, -10, 10, 0.5], ['b', WORDS['physics.1499'], -2, -10, 10, 0.5], ['t', WORDS['physics.104'], 4, 0, 8, 0.5]],
  run: v => { const { f, range } = PL.u, bump = (x, c, h) => Math.abs(x - c) < 1 ? h * (1 - Math.abs(x - c)) : 0, c1 = v.t, c2 = 8 - v.t, xs = range(-1, 9, 100), ys = xs.map(x => bump(x, c1, v.a) + bump(x, c2, v.b)), peak = v.a + v.b;
    return { say: [v.t === 4 ? WORDS['physics.1500'] + f(v.a, 1) + ' + (' + f(v.b, 1) + ') = ' + f(peak, 1) + ' cm.' : Math.abs(c1 - c2) < 2 ? WORDS['physics.1501'] : v.t < 4 ? WORDS['physics.1502'] : WORDS['physics.1503'], v.a * v.b > 0 ? WORDS['physics.1504'] : v.a * v.b < 0 ? WORDS['physics.1505'] : WORDS['physics.1506']],
      line: { series: [{ name: 'Rope displacement in cm', xs, ys }], o: { xlabel: WORDS['physics.99'], label: WORDS['physics.1507'], ymin: -20, ymax: 20 } } };
  },
  steps: [WORDS['physics.1508'], WORDS['physics.1509'], WORDS['physics.1510'], WORDS['physics.1511'], WORDS['physics.1512']],
  cp: [[WORDS['physics.1513'], [WORDS['physics.1514'], WORDS['physics.1515'], WORDS['physics.1516'], 'broken']], [WORDS['physics.1517'], [WORDS['physics.1518'], 'stop', WORDS['physics.1519'], 'disappear']]],
  qs: [WORDS['physics.1520'],
    WORDS['physics.1521'],
    WORDS['physics.1522'],
    WORDS['physics.1523']] });
