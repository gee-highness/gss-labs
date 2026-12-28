ML.lab({ id: 'integers', area: 'num', title: WORDS['math.96'],
  about: WORDS['math.97'],
  in: [['a', WORDS['math.98'], -3, -1000, 1000], ['op', 'Operation', ['−', '+', '×', '÷']], ['b', WORDS['math.99'], 5, -1000, 1000]],
  run: v => { const { f, need } = ML.u, { a, b, op } = v, w = x => x < 0 ? '(' + f(x) + ')' : f(x);
    if (op === '÷') need(b !== 0, WORDS['math.32']);
    const r = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b, say = [w(a) + ' ' + op + ' ' + w(b) + ' = ' + f(r, op === '÷' ? 4 : 0)];
    if (op === '×' || op === '÷') { say.push(r === 0 ? WORDS['math.100'] : r > 0 ? WORDS['math.101'] : WORDS['math.102']); return { say }; }
    const lo = Math.min(a, r, 0), hi = Math.max(a, r, 0), pad = (hi - lo) / 8 || 1;
    say.push(WORDS['math.103'] + f(a) + '. Move ' + f(Math.abs(r - a)) + WORDS['math.104'] + (r >= a ? 'right' : 'left') + '.');
    return { say, svg: { box: [lo - pad, -1, hi + pad, 1], tall: 120, items: [['line', lo - pad, 0, hi + pad, 0], ['line', 0, -0.15, 0, 0.15], ['text', 0, -0.6, '0'], ['line', a, 0.3, r, 0.3, 'a'], ['dot', a, 0], ['dot', r, 0], ['text', a, 0.65, 'start ' + f(a)], ['text', r, -0.6, f(r)]] } };
  },
  steps: [WORDS['math.105'], WORDS['math.106'], WORDS['math.107'], WORDS['math.108'], WORDS['math.109']],
  cp: [[WORDS['math.110'], ['−8', '8', '−2', '2']], [WORDS['math.111'], ['24', '−24', '10', '−10']]],
  qs: [WORDS['math.112'],
    WORDS['math.113'],
    WORDS['math.114'],
    WORDS['math.115'],
    WORDS['math.116'],
    WORDS['math.117'],
    WORDS['math.118']] });
