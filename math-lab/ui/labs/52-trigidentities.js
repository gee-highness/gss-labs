ML.lab({ id: 'trigidentities', area: 'trig', title: WORDS['math.1427'],
  about: WORDS['math.1428'],
  in: [['A', WORDS['math.1403'], 45, -360, 360, 'any'], ['B', WORDS['math.1429'], 30, -360, 360, 'any']],
  run: v => { const { f } = ML.u, R = Math.PI / 180, a = v.A * R, b = v.B * R, S = Math.sin, C = Math.cos, g = x => f(x, 4);
    return { say: [WORDS['math.1430']], table: { head: ['Identity', WORDS['math.1431'], WORDS['math.1432']], rows: [[WORDS['math.1433'], g(S(a) ** 2 + C(a) ** 2), '1'], [WORDS['math.1434'], Math.abs(C(a)) < 1e-9 ? WORDS['math.390'] : g(Math.tan(a)), Math.abs(C(a)) < 1e-9 ? WORDS['math.390'] : g(S(a) / C(a))], [WORDS['math.1435'], g(S(a + b)), g(S(a) * C(b) + C(a) * S(b))], [WORDS['math.1436'], g(C(a - b)), g(C(a) * C(b) + S(a) * S(b))], [WORDS['math.1437'], g(S(2 * a)), g(2 * S(a) * C(a))], [WORDS['math.1438'], g(C(2 * a)), g(1 - 2 * S(a) ** 2)]] } };
  },
  steps: [WORDS['math.1439'], WORDS['math.1440'], WORDS['math.1441'], WORDS['math.1442'], WORDS['math.1443'], WORDS['math.1444']],
  cp: [[WORDS['math.1445'], ['sin²x', 'cos²x', 'tan²x', '1']], [WORDS['math.1446'], [WORDS['math.1447'], '2 sin A', 'sin²A', WORDS['math.1448']]]],
  qs: [WORDS['math.1449'],
    WORDS['math.1450'],
    WORDS['math.1451'],
    WORDS['math.1452'],
    WORDS['math.1453'],
    WORDS['math.1454']] });
