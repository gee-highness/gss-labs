ML.lab({ id: 'position', area: 'geo', title: WORDS['math.1130'],
  about: WORDS['math.1131'],
  in: [['col', 'Column', ['B', 'A', 'C', 'D', 'E', 'F']], ['row', 'Row', 3, 1, 5], ['dir', WORDS['math.1132'], ['right', 'left', 'up', 'down']], ['n', WORDS['math.1133'], 2, 0, 5]],
  run: v => { const C = 'ABCDEF', x = C.indexOf(v.col), y = v.row - 1, d = { right: [1, 0], left: [-1, 0], up: [0, 1], down: [0, -1] }[v.dir], X = x + d[0] * v.n, Y = y + d[1] * v.n, out = X < 0 || X > 5 || Y < 0 || Y > 4;
    const items = [...[0, 1, 2, 3, 4, 5, 6].map(i => ['line', i, 0, i, 5, 'g']), ...[0, 1, 2, 3, 4, 5].map(i => ['line', 0, i, 6, i, 'g']), ...[...C].map((c, i) => ['text', i + 0.5, -0.45, c]), ...[1, 2, 3, 4, 5].map(i => ['text', -0.35, i - 0.65, i]), ['dot', x + 0.5, y + 0.5]];
    if (!out) items.push(['line', x + 0.5, y + 0.5, X + 0.5, Y + 0.5, 'a'], ['circle', X + 0.5, Y + 0.5, 0.3, 's']);
    return { say: [WORDS['math.1134'] + v.col + v.row + '.', out ? WORDS['math.1135'] : WORDS['math.1136'] + v.n + ' ' + v.dir + WORDS['math.1137'] + C[X] + (Y + 1) + '.'], svg: { box: [-0.7, -0.8, 6.2, 5.2], alt: WORDS['math.1138'], items } };
  },
  steps: [WORDS['math.1139'], WORDS['math.1140'], WORDS['math.1141'], WORDS['math.1142']],
  cp: [[WORDS['math.1143'], ['C3', 'B4', 'A3', 'B2']], [WORDS['math.1144'], [WORDS['math.1145'], WORDS['math.1146'], WORDS['math.1147'], WORDS['math.1148']]]],
  qs: [WORDS['math.1149'],
    WORDS['math.1150'],
    WORDS['math.1151']] });
