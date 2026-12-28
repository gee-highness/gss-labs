ML.lab({ id: 'trigright', area: 'trig', title: WORDS['math.1337'],
  about: WORDS['math.1338'],
  in: [['A', WORDS['math.951'], 30, 1, 89, 'any'], ['h', 'Hypotenuse', 10, 0.1, 10000, 'any']],
  run: v => { const { f } = ML.u, { A, h } = v, r = A * Math.PI / 180, adj = h * Math.cos(r), opp = h * Math.sin(r);
    const EX = { 30: WORDS['math.1339'], 45: WORDS['math.1340'], 60: WORDS['math.1341'] };
    return { say: ['Opposite = ' + f(opp, 3) + '. Adjacent = ' + f(adj, 3) + '.', 'sin = ' + f(Math.sin(r), 4) + ', cos = ' + f(Math.cos(r), 4) + ', tan = ' + f(Math.tan(r), 4) + '.', EX[A] || WORDS['math.1342']], svg: { box: [-h * 0.1, -h * 0.12, Math.max(adj, h / 3) * 1.2, Math.max(opp, adj / 3) * 1.15], alt: WORDS['math.1343'], items: [['poly', [[0, 0], [adj, 0], [adj, opp]]], ['text', h * 0.16, h * 0.02, f(A) + '°'], ['text', adj / 2, -h * 0.08, 'adjacent'], ['text', adj + h * 0.02, opp / 2, 'opposite', 'start']] } };
  },
  steps: [WORDS['math.1344'], WORDS['math.1345'], WORDS['math.1346'], WORDS['math.1347'], WORDS['math.1348'], WORDS['math.1349']],
  cp: [['sin 30° =', ['0.5', '0.866', '1', '0.577']], [WORDS['math.1350'], [WORDS['math.1351'], WORDS['math.1352'], WORDS['math.1353'], WORDS['math.1354']]]],
  qs: [WORDS['math.1355'],
    WORDS['math.1356'],
    WORDS['math.1357'],
    WORDS['math.1358'],
    WORDS['math.1359'],
    WORDS['math.1360'],
    WORDS['math.1361'],
    WORDS['math.1362'],
    WORDS['math.1363'],
    WORDS['math.1364'],
    WORDS['math.1365'],
    WORDS['math.1366']] });
