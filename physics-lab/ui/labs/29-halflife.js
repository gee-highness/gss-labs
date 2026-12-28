PL.lab({ id: 'halflife', area: 'atom', title: 'Half-life',
  about: WORDS['physics.1051'],
  safety: WORDS['physics.1052'],
  leaves: WORDS['physics.1053'],
  in: [['N0', WORDS['physics.1054'], 800, 1, 1000000, 1], ['T', 'Half-life', 8, 0.001, 100000, 0.001], ['t', WORDS['physics.1055'], 24, 0, 1000000, 0.001], ['bg', WORDS['physics.1056'], 0, 0, 1000, 1], ['dice', WORDS['physics.1057'], 100, 6, 1000, 1]],
  run: v => { const { f, range } = PL.u, left = v.N0 * 0.5 ** (v.t / v.T), n = v.t / v.T, ts = range(0, Math.max(5 * v.T, v.t), 60);
    // the same "random" throws every time, so a test can check them
    let seed = 1, alive = v.dice; const rows = [[0, alive]]; for (let k = 1; k <= 8 && alive; k++) { let d = 0; for (let i = 0; i < alive; i++) { seed = seed * 48271 % 2147483647; if (seed % 6 === 0) d++; } alive -= d; rows.push([k, alive]); }
    return { say: [WORDS['physics.1058'] + f(n, 3) + '.', WORDS['physics.1059'] + f(v.N0, 0) + ' × ½^' + f(n, 3) + ' = ' + f(left, 3) + '.', WORDS['physics.1060'] + f(left + v.bg, 3) + '. Take the background ' + f(v.bg, 0) + WORDS['physics.1061'], WORDS['physics.1062']],
      line: { series: [{ name: 'Count rate from the source', xs: ts, ys: ts.map(t => v.N0 * 0.5 ** (t / v.T)) }], o: { xlabel: 'Time', label: WORDS['physics.1063'], ymin: 0 } }, table: { head: ['Throw', WORDS['physics.1064']], rows } };
  },
  steps: [WORDS['physics.1065'], WORDS['physics.1066'], WORDS['physics.1067'], WORDS['physics.1068'], WORDS['physics.1069']],
  cp: [[WORDS['physics.1070'], [WORDS['physics.1071'], WORDS['physics.1072'], 'nothing', WORDS['physics.1073']]], [WORDS['physics.1074'], [WORDS['physics.1075'], WORDS['physics.1076'], 'doubled', WORDS['physics.1077']]]],
  qs: [WORDS['physics.1078'],
    WORDS['physics.1079'],
    WORDS['physics.1080'],
    WORDS['physics.1081'],
    WORDS['physics.1082']] });
