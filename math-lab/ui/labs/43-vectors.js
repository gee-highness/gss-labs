ML.lab({ id: 'vectors', area: 'geo', title: 'Vectors',
  about: WORDS['math.1152'],
  in: [['a', 'a: across', 3, -50, 50], ['b', 'a: up', 4, -50, 50], ['c', 'b: across', 2, -50, 50], ['d', 'b: up', -1, -50, 50], ['k', 'Scalar k', 2, -5, 5]],
  run: v => { const { f } = ML.u, { a, b, c, d, k } = v, V = (x, y) => '(' + f(x) + ' ; ' + f(y) + ')', par = a * d - b * c === 0 && (a || b) && (c || d);
    const m = Math.max(3, Math.abs(a), Math.abs(b), Math.abs(a + c), Math.abs(b + d), Math.abs(c), Math.abs(d)) + 1;
    return { say: [WORDS['math.1153'] + f(Math.hypot(a, b), 3) + '. Length of b = ' + f(Math.hypot(c, d), 3) + '.', par ? WORDS['math.1154'] : WORDS['math.1155']],
      table: { head: ['Vector', 'Components'], rows: [['a + b', V(a + c, b + d)], ['a − b', V(a - c, b - d)], ['k a', V(k * a, k * b)], [WORDS['math.1156'], V(c - a, d - b)], [WORDS['math.1157'], V((a + c) / 2, (b + d) / 2)]] },
      svg: { box: [-m, -m, m, m], grid: true, alt: WORDS['math.1158'], items: [['line', 0, 0, a, b, 'a'], ['line', a, b, a + c, b + d, 'l'], ['line', 0, 0, a + c, b + d, 'd'], ['dot', a, b], ['dot', a + c, b + d], ['text', a / 2, b / 2, 'a'], ['text', a + c / 2, b + d / 2, 'b']] } };
  },
  steps: [WORDS['math.1159'], WORDS['math.1160'], WORDS['math.1161'], WORDS['math.1162'], WORDS['math.1163'], WORDS['math.1164']],
  cp: [[WORDS['math.1165'], ['5', '7', '25', '12']], [WORDS['math.1166'], ['(4 ; 6)', '(3 ; 2)', '(2 ; −3)', '(4 ; 5)']]],
  qs: [WORDS['math.1167'],
    WORDS['math.1168'],
    WORDS['math.1169'],
    WORDS['math.1170'],
    WORDS['math.1171'],
    WORDS['math.1172']] });
