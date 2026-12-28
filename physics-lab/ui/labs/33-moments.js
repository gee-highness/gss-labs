PL.lab({ id: 'moments', area: 'mech', title: WORDS['physics.1178'],
  about: WORDS['physics.1179'],
  leaves: WORDS['physics.1180'],
  in: [['what', 'Try', [WORDS['physics.1181'], 'tipping bus']], ['F1', WORDS['physics.1182'], 300, 0, 10000, 1], ['d1', WORDS['physics.1183'], 1.5, 0, 10, 0.05], ['d2', WORDS['physics.1184'], 1, 0.05, 10, 0.05], ['F2', WORDS['physics.1185'], 450, 0, 100000, 1], ['wb', WORDS['physics.1186'], 2, 0.5, 4, 0.1], ['cg', WORDS['physics.1187'], 1.5, 0.2, 5, 0.1], ['tilt', WORDS['physics.1188'], 20, 0, 60, 1]],
  only: { F1: [WORDS['physics.1181']], d1: [WORDS['physics.1181']], d2: [WORDS['physics.1181']], F2: [WORDS['physics.1181']], wb: ['tipping bus'], cg: ['tipping bus'], tilt: ['tipping bus'] },
  run: v => { const { f } = PL.u;
    if (v.what === 'tipping bus') { const lim = Math.atan(v.wb / 2 / v.cg) * 180 / Math.PI; return { say: [WORDS['physics.1189'], WORDS['physics.1190'] + f(lim, 1) + '°. At ' + f(v.tilt, 0) + '° it ' + (v.tilt > lim ? WORDS['physics.1191'] : WORDS['physics.1192']), WORDS['physics.1193']] }; }
    const left = v.F1 * v.d1, right = v.F2 * v.d2, need = left / v.d2;
    return { say: [WORDS['physics.1194'] + f(v.F1, 0) + ' × ' + f(v.d1, 2) + ' = ' + f(left, 1) + ' N·m.', WORDS['physics.1195'] + f(v.F2, 0) + ' × ' + f(v.d2, 2) + ' = ' + f(right, 1) + ' N·m.', Math.abs(left - right) < 1e-6 ? WORDS['physics.1196'] : left > right ? WORDS['physics.1197'] : WORDS['physics.1198'], WORDS['physics.1199'] + f(need, 1) + WORDS['physics.1200'] + f(v.F1 + need, 1) + ' N.'],
      svg: { box: [-11, -4, 11, 4], alt: WORDS['physics.1201'], items: [['line', -10, 0, 10, 0, 'a'], ['poly', [[0, 0], [-1, -2], [1, -2]]], ['line', -v.d1, 0, -v.d1, -1.5 - Math.min(2, v.F1 / 500), 'l'], ['text', -v.d1 - 1, 1, f(v.F1, 0) + ' N'], ['line', v.d2, 0, v.d2, -1.5 - Math.min(2, v.F2 / 500), 'l'], ['text', v.d2 + 1, 1, f(v.F2, 0) + ' N']] } };
  },
  steps: [WORDS['physics.1202'], WORDS['physics.1203'], WORDS['physics.1204'], WORDS['physics.1205'], WORDS['physics.1206']],
  cp: [[WORDS['physics.1207'], [WORDS['physics.1208'], WORDS['physics.1209'], WORDS['physics.1210'], WORDS['physics.1211']]], [WORDS['physics.1212'], [WORDS['physics.1213'], WORDS['physics.1214'], WORDS['physics.1215'], WORDS['physics.1216']]]],
  qs: [WORDS['physics.1217'],
    WORDS['physics.1218'],
    WORDS['physics.1219'],
    WORDS['physics.1220'],
    WORDS['physics.1221'],
    WORDS['physics.1222']] });
