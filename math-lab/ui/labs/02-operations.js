ML.lab({ id: 'operations', area: 'num', title: WORDS['math.28'],
  about: WORDS['math.29'],
  in: [['a', WORDS['math.30'], 476, 0, 999999], ['op', 'Operation', ['×', '+', '−', '÷']], ['b', WORDS['math.31'], 23, 0, 9999]],
  run: v => { const { f, need } = ML.u, { a, b, op } = v;
    if (op === '+') return { say: [f(a) + ' + ' + f(b) + ' = ' + f(a + b), 'Check: ' + f(a + b) + ' − ' + f(b) + ' = ' + f(a)] };
    if (op === '−') return { say: [f(a) + ' − ' + f(b) + ' = ' + f(a - b), 'Check: ' + f(a - b) + ' + ' + f(b) + ' = ' + f(a)] };
    if (op === '÷') { need(b !== 0, WORDS['math.32']); const q = Math.floor(a / b), m = a % b; return { say: [f(a) + ' ÷ ' + f(b) + ' = ' + f(q) + ' remainder ' + f(m), 'Check: ' + f(q) + ' × ' + f(b) + ' + ' + f(m) + ' = ' + f(a)] }; }
    const parts = [...String(b)].map((d, i, s) => +d * 10 ** (s.length - 1 - i)).filter(x => x);
    return { say: [f(a) + ' × ' + f(b) + ' = ' + f(a * b)], table: { head: ['Part', 'Result'], rows: (parts.length ? parts : [0]).map(p => [f(a) + ' × ' + f(p), f(a * p)]) } };
  },
  steps: [WORDS['math.33'], WORDS['math.34'], WORDS['math.35'], WORDS['math.36'], WORDS['math.37']],
  cp: [[WORDS['math.38'], ['14', '20', '24', '9']], [WORDS['math.39'], ['3 remainder 2', '2 remainder 3', '3 remainder 5', '5 remainder 2']]],
  qs: [WORDS['math.40'],
    WORDS['math.41'],
    WORDS['math.42'],
    WORDS['math.43'],
    WORDS['math.44'],
    WORDS['math.45'],
    WORDS['math.46'],
    WORDS['math.47'],
    WORDS['math.48'],
    WORDS['math.49'],
    WORDS['math.50'],
    WORDS['math.51'],
    WORDS['math.52'],
    WORDS['math.53'],
    WORDS['math.54'],
    WORDS['math.55'],
    WORDS['math.56']] });
