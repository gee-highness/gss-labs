PL.lab({ id: 'springs', area: 'mech', title: WORDS['physics.1223'],
  about: WORDS['physics.1224'],
  leaves: WORDS['physics.1225'],
  in: [['what', 'Stretch', ['a spring', 'a wire']], ['F', WORDS['physics.1226'], 10, 0, 100000, 0.5], ['k', WORDS['physics.1227'], 200, 1, 100000, 1], ['lim', WORDS['physics.1228'], 20, 1, 100000, 1], ['A', WORDS['physics.1229'], 1, 0.01, 1000, 0.01], ['L', WORDS['physics.1230'], 2, 0.1, 100, 0.1], ['E', WORDS['physics.1231'], 200, 1, 1000, 1]],
  only: { k: ['a spring'], lim: ['a spring'], A: ['a wire'], L: ['a wire'], E: ['a wire'] },
  run: v => { const { f, range } = PL.u;
    if (v.what === 'a wire') { const stress = v.F / (v.A * 1e-6), strain = stress / (v.E * 1e9); return { say: ['Stress = F ÷ A = ' + f(stress / 1e6, 2) + ' MPa.', WORDS['physics.1232'] + f(strain * 100, 4) + '%.', WORDS['physics.1233'] + f(strain * v.L * 1000, 3) + ' mm.', stress > 250e6 ? WORDS['physics.1234'] : WORDS['physics.1235']] }; }
    const x = F => F <= v.lim ? F / v.k : v.lim / v.k + (F - v.lim) / v.k * (1 + (F - v.lim) / v.lim * 2), top = Math.max(v.F, v.lim) * 1.3, xs = range(0, top, 40);
    return { say: ['Extension = ' + f(x(v.F) * 100, 2) + ' cm.', v.F <= v.lim ? WORDS['physics.1236'] + f(v.F, 1) + ' = ' + f(v.k, 0) + ' × ' + f(x(v.F), 4) + '.' : WORDS['physics.1237']], line: { series: [{ name: 'Extension in cm', xs, ys: xs.map(F => x(F) * 100) }], o: { xlabel: WORDS['physics.1226'], label: WORDS['physics.1238'], ymin: 0 } } };
  },
  steps: [WORDS['physics.1239'], WORDS['physics.1240'], WORDS['physics.1241'], WORDS['physics.1242'], WORDS['physics.1243']],
  cp: [[WORDS['physics.1244'], ['extension', WORDS['physics.1245'], WORDS['physics.1246'], 'mass']], [WORDS['physics.1247'], ['a larger k', 'a smaller k', 'no k', WORDS['physics.1248']]]],
  qs: [WORDS['physics.1249'],
    WORDS['physics.1250'],
    WORDS['physics.1251'],
    WORDS['physics.1252'],
    WORDS['physics.1253'],
    WORDS['physics.1254'],
    WORDS['physics.1255']] });
