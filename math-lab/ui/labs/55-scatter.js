ML.lab({ id: 'scatter', area: 'data', title: WORDS['math.1526'],
  about: WORDS['math.1527'],
  in: [['xs', 'x values', '1, 2, 3, 4, 5'], ['ys', 'y values', '3, 5, 7, 9, 11'], ['at', WORDS['math.1528'], 6, -10000, 10000, 'any']],
  run: v => { const { f, need, term } = ML.u, parse = s => String(s).split(/[,;]+/).map(t => t.trim()).filter(Boolean).map(Number), x = parse(v.xs), y = parse(v.ys);
    need(x.length === y.length && x.length >= 2 && x.length <= 100 && [...x, ...y].every(n => Number.isFinite(n) && Math.abs(n) <= 1e6), WORDS['math.1529']);
    const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n, sxx = x.reduce((a, t) => a + (t - mx) ** 2, 0), syy = y.reduce((a, t) => a + (t - my) ** 2, 0), sxy = x.reduce((a, t, i) => a + (t - mx) * (y[i] - my), 0);
    need(sxx > 0, WORDS['math.1530']); const b = sxy / sxx, a = my - b * mx, r = syy ? Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy))) : 0, s = Math.abs(r);
    const inside = v.at >= Math.min(...x) && v.at <= Math.max(...x), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y, 0), y1 = Math.max(...y), px = (x1 - x0) / 10 || 1, py = (y1 - y0) / 10 || 1;
    return { say: [WORDS['math.1531'] + f(+a.toFixed(3)) + (b < 0 ? ' − ' : ' + ') + f(Math.abs(+b.toFixed(3))) + 'x.', 'r = ' + f(r, 4) + ': ' + (s > 0.8 ? 'strong ' : s > 0.5 ? 'moderate ' : s > 0.2 ? 'weak ' : WORDS['math.1532']) + (s > 0.2 ? (r > 0 ? 'positive ' : 'negative ') : '') + 'correlation.', 'At x = ' + f(v.at) + WORDS['math.1533'] + f(a + b * v.at, 2) + (inside ? '.' : '. This is outside the data, so do not trust it much.'), WORDS['math.1534']],
      svg: { box: [x0 - px, y0 - py, x1 + px, y1 + py], grid: true, tall: 300, alt: WORDS['math.1535'], items: [['line', x0, a + b * x0, x1, a + b * x1, 'a'], ...x.map((t, i) => ['dot', t, y[i]])] } };
  },
  steps: [WORDS['math.1536'], WORDS['math.1537'], WORDS['math.1538'], WORDS['math.1539'], WORDS['math.1540'], WORDS['math.1541']],
  cp: [[WORDS['math.1542'], [WORDS['math.1543'], WORDS['math.1544'], WORDS['math.1545'], WORDS['math.1546']]], [WORDS['math.1547'], ['risky', WORDS['math.1548'], 'required', 'impossible']]],
  qs: [WORDS['math.1549'],
    WORDS['math.1550'],
    WORDS['math.1551'],
    WORDS['math.1552'],
    WORDS['math.1553'],
    WORDS['math.1554']] });
