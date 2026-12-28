PL.lab({ id: 'statechange', area: 'energy', title: WORDS['physics.1392'],
  about: WORDS['physics.1393'],
  safety: WORDS['physics.1394'],
  leaves: WORDS['physics.1395'],
  in: [['m', WORDS['physics.1396'], 0.5, 0.01, 100, 0.01], ['P', WORDS['physics.1397'], 1000, 50, 100000, 1]],
  run: v => { const { f } = PL.u, parts = [[WORDS['physics.1398'], v.m * 2100 * 20], [WORDS['physics.1399'], v.m * 334000], [WORDS['physics.1400'], v.m * 4200 * 100], [WORDS['physics.1401'], v.m * 2260000]], temps = [-20, 0, 0, 100, 100]; let t = 0; const xs = [0]; for (const [, q] of parts) { t += q / v.P; xs.push(t / 60); }
    return { say: [WORDS['physics.1402'] + f(v.m, 2) + ' × 334 000 = ' + f(v.m * 334000, 0) + ' J.', WORDS['physics.1403'] + f(v.m * 2260000, 0) + WORDS['physics.1404'], WORDS['physics.1405'], WORDS['physics.1406']],
      line: { series: [{ name: 'Temperature in °C', xs, ys: temps }], o: { xlabel: WORDS['physics.1407'], label: WORDS['physics.1408'] } }, table: { head: ['Stage', WORDS['physics.1409']], rows: parts.map(([a, b]) => [a, f(b, 0)]) } };
  },
  steps: [WORDS['physics.1410'], WORDS['physics.1411'], WORDS['physics.1412'], WORDS['physics.1413'], WORDS['physics.1414']],
  cp: [[WORDS['physics.1415'], [WORDS['physics.248'], 'rises', 'falls', WORDS['physics.1416']]], [WORDS['physics.1417'], [WORDS['physics.1418'], WORDS['physics.1419'], WORDS['physics.1420'], WORDS['physics.1421']]]],
  qs: [WORDS['physics.1422'],
    WORDS['physics.1423'],
    WORDS['physics.1424'],
    WORDS['physics.1425']] });
