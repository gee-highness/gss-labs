ML.lab({ id: 'bounds', area: 'num', title: WORDS['math.381'],
  about: WORDS['math.382'],
  in: [['a', 'Length', 7, 0, 100000, 'any'], ['b', 'Width', 4, 0, 100000, 'any'], ['u', WORDS['math.383'], ['1', '0.1', '10', '0.01']]],
  run: v => { const { f, need } = ML.u, { a, b } = v, h = +v.u / 2; need(a >= h && b >= h, WORDS['math.384']);
    const L = [a - h, b - h], U = [a + h, b + h];
    return { say: [f(a) + WORDS['math.385'] + f(L[0], 4) + WORDS['math.386'] + f(U[0], 4) + '.'], table: { head: ['', WORDS['math.387'], WORDS['math.388']], rows: [['Length', f(L[0], 4), f(U[0], 4)], ['Width', f(L[1], 4), f(U[1], 4)], ['Perimeter', f(2 * (L[0] + L[1]), 4), f(2 * (U[0] + U[1]), 4)], ['Area', f(L[0] * L[1], 6), f(U[0] * U[1], 6)], [WORDS['math.389'], U[1] ? f(L[0] / U[1], 4) : WORDS['math.390'], L[1] ? f(U[0] / L[1], 4) : WORDS['math.390']]] } };
  },
  steps: [WORDS['math.391'], WORDS['math.392'], WORDS['math.393'], WORDS['math.394'], WORDS['math.395']],
  cp: [[WORDS['math.396'], ['7.5 cm', '7 cm', '8 cm', '7.95 cm']], [WORDS['math.397'], [WORDS['math.398'], WORDS['math.399'], WORDS['math.400'], WORDS['math.401']]]],
  qs: [WORDS['math.402'],
    WORDS['math.403'],
    WORDS['math.404'],
    WORDS['math.405']] });
