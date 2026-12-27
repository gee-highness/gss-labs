ML.lab({ id: 'position', area: 'geo', title: 'Grid references and directions',
  about: 'Move around a grid map. Name the block you are in.',
  in: [['col', 'Column', ['B', 'A', 'C', 'D', 'E', 'F']], ['row', 'Row', 3, 1, 5], ['dir', 'Then walk', ['right', 'left', 'up', 'down']], ['n', 'Number of blocks', 2, 0, 5]],
  run: v => { const C = 'ABCDEF', x = C.indexOf(v.col), y = v.row - 1, d = { right: [1, 0], left: [-1, 0], up: [0, 1], down: [0, -1] }[v.dir], X = x + d[0] * v.n, Y = y + d[1] * v.n, out = X < 0 || X > 5 || Y < 0 || Y > 4;
    const items = [...[0, 1, 2, 3, 4, 5, 6].map(i => ['line', i, 0, i, 5, 'g']), ...[0, 1, 2, 3, 4, 5].map(i => ['line', 0, i, 6, i, 'g']), ...[...C].map((c, i) => ['text', i + 0.5, -0.45, c]), ...[1, 2, 3, 4, 5].map(i => ['text', -0.35, i - 0.65, i]), ['dot', x + 0.5, y + 0.5]];
    if (!out) items.push(['line', x + 0.5, y + 0.5, X + 0.5, Y + 0.5, 'a'], ['circle', X + 0.5, Y + 0.5, 0.3, 's']);
    return { say: ['You start in block ' + v.col + v.row + '.', out ? 'That walk goes off the map. Choose fewer blocks.' : 'After walking ' + v.n + ' ' + v.dir + ' you are in block ' + C[X] + (Y + 1) + '.'], svg: { box: [-0.7, -0.8, 6.2, 5.2], alt: 'Grid map', items } };
  },
  steps: ['A grid has columns with letters and rows with numbers.', 'Say the letter first, then the number.', 'B3 means column B, row 3.', 'Directions: left, right, forward, back.'],
  cp: [['You are in B3 and go 1 block right. Where are you?', ['C3', 'B4', 'A3', 'B2']], ['In the reference D2, what is D?', ['the column', 'the row', 'the distance', 'the map']]],
  qs: ['gridref|4|A school is in column C, row 4. Write its grid reference.|C4|Letter first, then number',
    'gridref|5|From C4 you walk 2 blocks left. Which block are you in?|A4|The row stays 4',
    'gridref|6|From B1 you go 3 up and 2 right. Write the new block.|D4|Rows go 1 to 4;Columns go B to D'] });
