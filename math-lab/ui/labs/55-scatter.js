ML.lab({ id: 'scatter', area: 'data', title: 'Scatter plots and regression',
  about: 'Type x values and y values. See the points, the best line and the correlation.',
  in: [['xs', 'x values', '1, 2, 3, 4, 5'], ['ys', 'y values', '3, 5, 7, 9, 11'], ['at', 'Predict y at x =', 6, -10000, 10000, 'any']],
  run: v => { const { f, need, term } = ML.u, parse = s => String(s).split(/[,;]+/).map(t => t.trim()).filter(Boolean).map(Number), x = parse(v.xs), y = parse(v.ys);
    need(x.length === y.length && x.length >= 2 && x.length <= 100 && [...x, ...y].every(n => Number.isFinite(n) && Math.abs(n) <= 1e6), 'Type the same number of x and y values, at least 2, with commas.');
    const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n, sxx = x.reduce((a, t) => a + (t - mx) ** 2, 0), syy = y.reduce((a, t) => a + (t - my) ** 2, 0), sxy = x.reduce((a, t, i) => a + (t - mx) * (y[i] - my), 0);
    need(sxx > 0, 'The x values must not all be the same.'); const b = sxy / sxx, a = my - b * mx, r = syy ? Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy))) : 0, s = Math.abs(r);
    const inside = v.at >= Math.min(...x) && v.at <= Math.max(...x), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y, 0), y1 = Math.max(...y), px = (x1 - x0) / 10 || 1, py = (y1 - y0) / 10 || 1;
    return { say: ['Regression line: y = ' + f(+a.toFixed(3)) + (b < 0 ? ' − ' : ' + ') + f(Math.abs(+b.toFixed(3))) + 'x.', 'r = ' + f(r, 4) + ': ' + (s > 0.8 ? 'strong ' : s > 0.5 ? 'moderate ' : s > 0.2 ? 'weak ' : 'no clear ') + (s > 0.2 ? (r > 0 ? 'positive ' : 'negative ') : '') + 'correlation.', 'At x = ' + f(v.at) + ' the line gives y = ' + f(a + b * v.at, 2) + (inside ? '.' : '. This is outside the data, so do not trust it much.'), 'Correlation does not show that one thing causes the other.'],
      svg: { box: [x0 - px, y0 - py, x1 + px, y1 + py], grid: true, tall: 300, alt: 'Scatter plot with best line', items: [['line', x0, a + b * x0, x1, a + b * x1, 'a'], ...x.map((t, i) => ['dot', t, y[i]])] } };
  },
  steps: ['A scatter plot shows two measures for each thing.', 'Positive correlation: both rise together. Negative: one rises, one falls.', 'A line of best fit follows the trend.', 'Least squares gives y = a + bx.', 'r is between −1 and 1. Near 0 means no straight-line link.', 'Some data fits a curve better: quadratic or exponential.'],
  cp: [['An r value of −0.95 shows', ['strong negative correlation', 'weak positive correlation', 'no correlation', 'strong positive correlation']], ['Guessing far outside the data is', ['risky', 'always exact', 'required', 'impossible']]],
  qs: ['scatter|9 E I|As the temperature rises, hot drink sales fall. What correlation is this?|negative|One goes up while the other goes down',
    'scatter|E I|A line of best fit is y = 2x + 10. Predict y when x = 7.|24|2 × 7 + 10',
    'scatter|12|Points rise faster and faster. Which fits best: linear or exponential?|exponential|The growth multiplies',
    'scatter|9 12|A scatter plot shows points with no pattern. What is r close to?|0|No straight-line link',
    'regression|12|Find the least squares line for (1 ; 3), (2 ; 5), (3 ; 7), (4 ; 9).|y = 1 + 2x|b = 2 from the calculator;a = 1',
    'regression|12|Find r for (1 ; 2), (2 ; 4), (3 ; 5), (4 ; 9), to 2 decimals.|0.96|Use the statistics mode of a calculator'] });
