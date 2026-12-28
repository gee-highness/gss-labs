ML.lab({ id: 'combined', area: 'data', title: WORDS['math.1580'],
  about: WORDS['math.1581'],
  in: [['r', WORDS['math.1582'], 3, 0, 1000], ['b', WORDS['math.1583'], 2, 0, 1000], ['back', WORDS['math.1584'], ['is put back', WORDS['math.1585']]]],
  run: v => { const { f, frac, need } = ML.u, { r, b } = v, n = r + b, keep = v.back === 'is put back'; need(n >= 2, WORDS['math.1586']);
    const m = keep ? n : n - 1, rr = r * (keep ? r : r - 1), rb = r * b, br = b * r, bb = b * (keep ? b : b - 1), D = n * m, second = (first, colour) => frac((colour === 'R' ? r : b) - (keep || first !== colour ? 0 : 1), m);
    const items = []; [['R', r, 3], ['B', b, -3]].forEach(([c, k, y]) => { items.push(['line', 0, 0, 3, y], ['text', 1.2, y * 0.75, frac(k, n)], ['text', 3.4, y, c]); [['R', 1.5], ['B', -1.5]].forEach(([d, dy]) => { items.push(['line', 3.9, y, 7, y + dy], ['text', 5, y + dy * 0.9 + (dy > 0 ? 0.3 : -0.5), second(c, d)], ['text', 7.5, y + dy, c + d]); }); });
    return { say: [keep ? WORDS['math.1587'] : WORDS['math.1588'], WORDS['math.1589'] + frac(D - bb, D) + '.', r ? WORDS['math.1590'] + second('R', 'R') + '.' : WORDS['math.1591']],
      table: { head: ['Result', 'Probability'], rows: [[WORDS['math.1592'], frac(rr, D)], [WORDS['math.1593'], frac(rb, D)], [WORDS['math.1594'], frac(br, D)], [WORDS['math.1595'], frac(bb, D)]] }, svg: { box: [-0.3, -5.3, 8.3, 5.3], alt: WORDS['math.1596'], items } };
  },
  steps: [WORDS['math.1597'], WORDS['math.1598'], WORDS['math.1599'], WORDS['math.1600'], WORDS['math.1601'], WORDS['math.1602']],
  cp: [[WORDS['math.1603'], ['1/4', '1/2', '3/4', '1/8']], [WORDS['math.1604'], [WORDS['math.1605'], 'independent', 'certain', 'impossible']]],
  qs: [WORDS['math.1606'],
    WORDS['math.1607'],
    WORDS['math.1608'],
    WORDS['math.1609'],
    WORDS['math.1610'],
    WORDS['math.1611'],
    WORDS['math.1612'],
    WORDS['math.1613'],
    WORDS['math.1614']] });
