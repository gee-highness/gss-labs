PL.lab({ id: 'gaslaws', area: 'energy', title: WORDS['physics.1464'],
  about: WORDS['physics.1465'],
  safety: WORDS['physics.1466'],
  leaves: WORDS['physics.1467'],
  in: [['p1', WORDS['physics.1468'], 100, 1, 10000, 1], ['V1', WORDS['physics.1469'], 3, 0.1, 100, 0.1], ['V2', WORDS['physics.1470'], 1.5, 0.1, 100, 0.1], ['t1', WORDS['physics.1471'], 27, -270, 1000, 1], ['t2', WORDS['physics.1472'], 27, -270, 1000, 1]],
  run: v => { const { f, need } = PL.u, T1 = v.t1 + 273, T2 = v.t2 + 273; need(T1 > 0 && T2 > 0, WORDS['physics.1473']); const p2 = v.p1 * v.V1 * T2 / (T1 * v.V2);
    let seed = 3; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647, w = Math.min(9, Math.max(1, v.V2 * 3)), items = [['line', 0, 0, 10, 0, 'l'], ['line', 0, 4, 10, 4, 'l'], ['line', 0, 0, 0, 4, 'l'], ['rect', w, 0.05, 0.35, 3.9, 's'], ['line', w + 0.35, 2, 10, 2, 'a'], ['line', 10, 1.3, 10, 2.7, 'a']]; for (let i = 0; i < 30; i++) { const x = 0.3 + rnd() * (w - 0.6), y = 0.3 + rnd() * 3.4, a = rnd() * 6.283, s = 0.2 * Math.sqrt(T2 / 300); items.push(['dot', x, y], ['line', x, y, x + s * Math.cos(a), y + s * Math.sin(a), 'd']); }
    return { say: [WORDS['physics.1474'], WORDS['physics.1475'] + f(p2, 1) + ' kPa.', WORDS['physics.1476']], svg: { box: [0, -0.5, 10, 4.5], items, alt: WORDS['physics.1477'] } };
  },
  steps: [WORDS['physics.1478'], WORDS['physics.1479'], WORDS['physics.1480'], WORDS['physics.1481'], WORDS['physics.1482']],
  cp: [[WORDS['physics.1483'], ['doubles', 'halves', 'stays', WORDS['physics.249']]], [WORDS['physics.1484'], [WORDS['physics.1485'], WORDS['physics.1486'], WORDS['physics.1487'], WORDS['physics.1488']]]],
  qs: [WORDS['physics.1489'],
    WORDS['physics.1490'],
    WORDS['physics.1491'],
    WORDS['physics.1492'],
    WORDS['physics.1493'],
    WORDS['physics.1494']] });
