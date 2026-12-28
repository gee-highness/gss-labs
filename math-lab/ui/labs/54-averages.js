ML.lab({ id: 'averages', area: 'data', title: WORDS['math.1492'],
  about: WORDS['math.1493'],
  in: [['data', 'Numbers', '2, 4, 4, 5, 10']],
  run: v => { const { f, need, range } = ML.u, d = String(v.data).split(/[,;]+/).map(s => s.trim()).filter(s => s !== '').map(Number);
    need(d.length >= 1 && d.length <= 200 && d.every(x => Number.isFinite(x) && Math.abs(x) <= 1e9), WORDS['math.1494']);
    d.sort((a, b) => a - b); const n = d.length, mean = d.reduce((a, b) => a + b, 0) / n, at = p => { const h = (n - 1) * p, i = Math.floor(h); return d[i] + (d[Math.min(n - 1, i + 1)] - d[i]) * (h - i); };
    const med = l => l.length % 2 ? l[(l.length - 1) / 2] : (l[l.length / 2 - 1] + l[l.length / 2]) / 2, M = med(d), Q1 = n > 1 ? med(d.slice(0, Math.floor(n / 2))) : M, Q3 = n > 1 ? med(d.slice(Math.ceil(n / 2))) : M;
    const count = new Map(); d.forEach(x => count.set(x, (count.get(x) || 0) + 1)); const top = Math.max(...count.values()), modes = top === 1 ? [] : [...count].filter(c => c[1] === top).map(c => c[0]);
    const sd = Math.sqrt(d.reduce((a, x) => a + (x - mean) ** 2, 0) / n), lo = d[0], hi = d[n - 1], w = (hi - lo) || 1, out = d.filter(x => x < Q1 - 1.5 * (Q3 - Q1) || x > Q3 + 1.5 * (Q3 - Q1));
    return { say: ['Ordered: ' + d.slice(0, 30).map(x => f(x)).join(', ') + (n > 30 ? ' …' : '') + '.'],
      table: { head: ['Measure', 'Value'], rows: [['Mean', f(mean, 3)], ['Median', f(M, 3)], ['Mode', modes.length ? modes.slice(0, 5).map(x => f(x)).join(', ') : 'none'], ['Range', f(hi - lo, 3)], [WORDS['math.1495'], f(Q1, 3)], [WORDS['math.1496'], f(Q3, 3)], [WORDS['math.1497'], f(Q3 - Q1, 3)], ['Variance', f(sd * sd, 3)], [WORDS['math.1498'], f(sd, 3)], ['Outliers', out.length ? out.slice(0, 5).map(x => f(x)).join(', ') : 'none']] },
      svg: { box: [lo - w * 0.08, -1, hi + w * 0.08, 1.4], tall: 130, alt: WORDS['math.1499'], items: [['line', lo, 0, Q1, 0], ['line', Q3, 0, hi, 0], ['rect', Q1, -0.4, Q3 - Q1, 0.8], ['line', M, -0.4, M, 0.4, 'a'], ['line', lo, -0.25, lo, 0.25], ['line', hi, -0.25, hi, 0.25], ['text', lo, 0.75, f(lo)], ['text', hi, 0.75, f(hi)], ['text', M, -0.85, 'median ' + f(M, 2)]] } };
  },
  steps: [WORDS['math.1500'], WORDS['math.1501'], WORDS['math.1502'], WORDS['math.1503'], WORDS['math.1504'], WORDS['math.1505'], WORDS['math.1506'], WORDS['math.1507']],
  cp: [[WORDS['math.1508'], ['5', '4', '7', '5.6']], [WORDS['math.1509'], ['5', '4', '8', '25']]],
  qs: [WORDS['math.1510'],
    WORDS['math.1511'],
    WORDS['math.1512'],
    WORDS['math.1513'],
    WORDS['math.1514'],
    WORDS['math.1515'],
    WORDS['math.1516'],
    WORDS['math.1517'],
    WORDS['math.1518'],
    WORDS['math.1519'],
    WORDS['math.1520'],
    WORDS['math.1521'],
    WORDS['math.1522'],
    WORDS['math.1523'],
    WORDS['math.1524'],
    WORDS['math.1525']] });
