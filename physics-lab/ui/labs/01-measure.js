PL.lab({ id: 'measure', area: 'mech', title: WORDS['physics.1'],
  about: WORDS['physics.2'],
  leaves: WORDS['physics.3'],
  in: [['tool', 'Tool', ['stopwatch and pendulum', WORDS['physics.4'], 'micrometer', 'repeat readings']], ['time', WORDS['physics.5'], 18.4, 0.1, 1000, 0.1], ['n', WORDS['physics.6'], 20, 1, 100], ['main', WORDS['physics.7'], 23, 0, 150, 0.5], ['div', WORDS['physics.8'], 4, 0, 49], ['zero', WORDS['physics.9'], 0, -1, 1, 0.01], ['data', WORDS['physics.10'], '2.4, 2.6, 2.5']],
  only: { time: ['stopwatch and pendulum'], n: ['stopwatch and pendulum'], main: [WORDS['physics.4'], 'micrometer'], div: [WORDS['physics.4'], 'micrometer'], zero: [WORDS['physics.4'], 'micrometer'], data: ['repeat readings'] },
  run: v => { const { f, need } = PL.u;
    if (v.tool === 'stopwatch and pendulum') { need(Number.isInteger(v.n) && v.n >= 1, WORDS['physics.11']); const T = v.time / v.n;
      return { say: [WORDS['physics.12'] + f(v.time, 2) + ' s ÷ ' + v.n + ' = ' + f(T, 3) + ' s.', WORDS['physics.13'] + f(0.2 / v.time * 100, 2) + WORDS['physics.14'] + f(0.2 / T * 100, 1) + '%.'] }; }
    if (v.tool === 'repeat readings') { const xs = String(v.data).split(',').map(s => s.trim()).filter(Boolean).map(Number); need(xs.length >= 2 && xs.length <= 20 && xs.every(x => isFinite(x) && x > 0 && x < 1e9), WORDS['physics.15']);
      const mean = xs.reduce((a, x) => a + x, 0) / xs.length, half = (Math.max(...xs) - Math.min(...xs)) / 2;
      return { say: ['Mean = ' + f(mean, 3) + '.', WORDS['physics.16'] + f(half, 3) + '. Write the result as ' + f(mean, 3) + ' ± ' + f(half, 3) + '.', WORDS['physics.17'] + f(half / mean * 100, 2) + '%.'], table: { head: ['Reading', 'Value', WORDS['physics.18']], rows: xs.map((x, i) => [i + 1, f(x, 3), f(x - mean, 3)]) } }; }
    const mic = v.tool === 'micrometer', step = mic ? 0.01 : 0.1; need(Number.isInteger(v.div) && v.div <= (mic ? 49 : 9), mic ? WORDS['physics.19'] : WORDS['physics.20']);
    const main = mic ? Math.floor(v.main * 2) / 2 : Math.floor(v.main), shown = main + v.div * step, real = shown - v.zero;
    return { say: [WORDS['physics.21'] + f(main, 2) + ' mm + ' + v.div + ' × ' + step + ' mm = ' + f(shown, 2) + ' mm.', WORDS['physics.22'] + f(shown, 2) + ' − (' + f(v.zero, 2) + ') = ' + f(real, 2) + ' mm.'] };
  },
  steps: [WORDS['physics.23'], WORDS['physics.24'], WORDS['physics.25'], WORDS['physics.26'], WORDS['physics.27'], WORDS['physics.28']],
  cp: [[WORDS['physics.29'], ['4.4 mm', '4.8 mm', '4.6 mm', '0.2 mm']], [WORDS['physics.30'], [WORDS['physics.31'], WORDS['physics.32'], WORDS['physics.33'], WORDS['physics.34']]]],
  qs: [WORDS['physics.35'],
    WORDS['physics.36'],
    WORDS['physics.37'],
    WORDS['physics.38'],
    WORDS['physics.39'],
    WORDS['physics.40'],
    WORDS['physics.41'],
    WORDS['physics.42'],
    WORDS['physics.43'],
    WORDS['physics.44'],
    WORDS['physics.45'],
    WORDS['physics.46'],
    WORDS['physics.47'],
    WORDS['physics.48'],
    WORDS['physics.49'],
    WORDS['physics.50'],
    WORDS['physics.51'],
    WORDS['physics.52']] });
