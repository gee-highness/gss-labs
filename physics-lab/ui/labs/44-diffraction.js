PL.lab({ id: 'diffraction', area: 'waves', title: 'Diffraction',
  about: WORDS['physics.1561'],
  safety: WORDS['physics.1562'],
  leaves: WORDS['physics.1563'],
  in: [['wl', WORDS['physics.1564'], 650, 100, 100000, 1], ['w', WORDS['physics.1565'], 2000, 100, 1000000, 1]],
  run: v => { const { f, range } = PL.u, s = v.wl / v.w, th = s >= 1 ? null : Math.asin(s) * 180 / Math.PI, xs = range(-60, 60, 120), I = d => { const b = Math.PI * v.w * Math.sin(d * Math.PI / 180) / v.wl; return b === 0 ? 1 : (Math.sin(b) / b) ** 2; };
    return { say: [th === null ? WORDS['physics.1566'] : WORDS['physics.1567'] + f(th, 1) + '°.', WORDS['physics.1568'], WORDS['physics.1569']],
      line: { series: [{ name: 'Brightness', xs, ys: xs.map(I) }], o: { xlabel: WORDS['physics.1570'], label: WORDS['physics.1571'], ymin: 0 } } };
  },
  steps: [WORDS['physics.1572'], WORDS['physics.1573'], WORDS['physics.1574'], WORDS['physics.1575'], WORDS['physics.1576']],
  cp: [[WORDS['physics.1577'], [WORDS['physics.1578'], WORDS['physics.1579'], WORDS['physics.1580'], WORDS['physics.1581']]], [WORDS['physics.1582'], [WORDS['physics.1583'], WORDS['physics.1584'], WORDS['physics.1585'], WORDS['physics.1586']]]],
  qs: [WORDS['physics.1587'],
    WORDS['physics.1588'],
    WORDS['physics.1589'],
    WORDS['physics.1590']] });
