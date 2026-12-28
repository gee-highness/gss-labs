PL.lab({ id: 'heatcap', area: 'energy', title: WORDS['physics.1361'],
  about: WORDS['physics.1362'],
  safety: WORDS['physics.1363'],
  leaves: WORDS['physics.1364'],
  in: [['what', 'Try', ['heat one thing', WORDS['physics.1365']]], ['m', WORDS['physics.228'], 2, 0.01, 1000, 0.01], ['mat', 'Material', ['water', 'cooking oil', 'aluminium', 'copper']], ['dT', WORDS['physics.1366'], 30, 0, 1000, 1], ['mh', WORDS['physics.1367'], 1, 0.01, 100, 0.01], ['th', WORDS['physics.1368'], 80, 1, 100, 1], ['mc', WORDS['physics.1369'], 3, 0.01, 100, 0.01], ['tc', WORDS['physics.1370'], 20, 0, 99, 1]],
  only: { m: ['heat one thing'], mat: ['heat one thing'], dT: ['heat one thing'], mh: [WORDS['physics.1365']], th: [WORDS['physics.1365']], mc: [WORDS['physics.1365']], tc: [WORDS['physics.1365']] },
  run: v => { const { f, need } = PL.u, C = { water: 4200, 'cooking oil': 2000, aluminium: 900, copper: 390 };
    if (v.what !== 'heat one thing') { need(v.th > v.tc, WORDS['physics.1371']); const T = (v.mh * v.th + v.mc * v.tc) / (v.mh + v.mc), Q = v.mh * C.water * (v.th - T);
      return { say: [WORDS['physics.1372'], WORDS['physics.1373'] + f(T, 1) + ' °C.', WORDS['physics.1374'] + f(Q, 0) + ' J.'] }; }
    const c = C[v.mat], Q = v.m * c * v.dT;
    return { say: ['Q = mcΔT = ' + f(v.m, 2) + ' × ' + c + ' × ' + f(v.dT, 0) + ' = ' + f(Q, 0) + ' J.', WORDS['physics.1375']], bars: { label: WORDS['physics.1376'], cats: Object.keys(C), series: [{ name: 'J', values: Object.values(C).map(x => v.m * x * v.dT) }] } };
  },
  steps: [WORDS['physics.1377'], WORDS['physics.1378'], WORDS['physics.1379'], WORDS['physics.1380'], WORDS['physics.1381']],
  cp: [[WORDS['physics.1382'], ['copper', 'water', 'cooking oil', WORDS['physics.1383']]], [WORDS['physics.1384'], [WORDS['physics.1385'], WORDS['physics.1386'], 'vanishes', WORDS['physics.249']]]],
  qs: [WORDS['physics.1387'],
    WORDS['physics.1388'],
    WORDS['physics.1389'],
    WORDS['physics.1390'],
    WORDS['physics.1391']] });
