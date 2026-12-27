ML.lab({ id: 'averages', area: 'data', title: 'Averages and spread',
  about: 'Type a list of numbers with commas. See averages, quartiles and spread.',
  in: [['data', 'Numbers', '2, 4, 4, 5, 10']],
  run: v => { const { f, need, range } = ML.u, d = String(v.data).split(/[,;]+/).map(s => s.trim()).filter(s => s !== '').map(Number);
    need(d.length >= 1 && d.length <= 200 && d.every(x => Number.isFinite(x) && Math.abs(x) <= 1e9), 'Type 1 to 200 numbers with commas between them.');
    d.sort((a, b) => a - b); const n = d.length, mean = d.reduce((a, b) => a + b, 0) / n, at = p => { const h = (n - 1) * p, i = Math.floor(h); return d[i] + (d[Math.min(n - 1, i + 1)] - d[i]) * (h - i); };
    const med = l => l.length % 2 ? l[(l.length - 1) / 2] : (l[l.length / 2 - 1] + l[l.length / 2]) / 2, M = med(d), Q1 = n > 1 ? med(d.slice(0, Math.floor(n / 2))) : M, Q3 = n > 1 ? med(d.slice(Math.ceil(n / 2))) : M;
    const count = new Map(); d.forEach(x => count.set(x, (count.get(x) || 0) + 1)); const top = Math.max(...count.values()), modes = top === 1 ? [] : [...count].filter(c => c[1] === top).map(c => c[0]);
    const sd = Math.sqrt(d.reduce((a, x) => a + (x - mean) ** 2, 0) / n), lo = d[0], hi = d[n - 1], w = (hi - lo) || 1, out = d.filter(x => x < Q1 - 1.5 * (Q3 - Q1) || x > Q3 + 1.5 * (Q3 - Q1));
    return { say: ['Ordered: ' + d.slice(0, 30).map(x => f(x)).join(', ') + (n > 30 ? ' …' : '') + '.'],
      table: { head: ['Measure', 'Value'], rows: [['Mean', f(mean, 3)], ['Median', f(M, 3)], ['Mode', modes.length ? modes.slice(0, 5).map(x => f(x)).join(', ') : 'none'], ['Range', f(hi - lo, 3)], ['Lower quartile', f(Q1, 3)], ['Upper quartile', f(Q3, 3)], ['Interquartile range', f(Q3 - Q1, 3)], ['Variance', f(sd * sd, 3)], ['Standard deviation', f(sd, 3)], ['Outliers', out.length ? out.slice(0, 5).map(x => f(x)).join(', ') : 'none']] },
      svg: { box: [lo - w * 0.08, -1, hi + w * 0.08, 1.4], tall: 130, alt: 'Box and whisker plot', items: [['line', lo, 0, Q1, 0], ['line', Q3, 0, hi, 0], ['rect', Q1, -0.4, Q3 - Q1, 0.8], ['line', M, -0.4, M, 0.4, 'a'], ['line', lo, -0.25, lo, 0.25], ['line', hi, -0.25, hi, 0.25], ['text', lo, 0.75, f(lo)], ['text', hi, 0.75, f(hi)], ['text', M, -0.85, 'median ' + f(M, 2)]] } };
  },
  steps: ['Put the data in order first.', 'Mean: add all the values and divide by how many.', 'Median: the middle value. Mode: the most common.', 'Range: biggest minus smallest.', 'Quartiles cut the data into four parts. A box plot shows them.', 'Standard deviation measures spread around the mean.', 'For grouped data, use mid-points to estimate the mean.', 'A cumulative frequency curve, or ogive, gives the median and quartiles.'],
  cp: [['The median of 3, 9, 4, 7, 5 is', ['5', '4', '7', '5.6']], ['The mean of 2, 4, 4, 5, 10 is', ['5', '4', '8', '25']]],
  qs: ['mode|4|Find the mode of 3, 5, 5, 7, 8.|5|It appears most often',
    'mode|5|Find the median of 12, 7, 9, 15, 10.|10|Order: 7, 9, 10, 12, 15;Take the middle',
    'mode|6|Find the median of 4, 9, 2, 7, 11, 6.|6.5|Order: 2, 4, 6, 7, 9, 11;Halfway between 6 and 7',
    'mean|7 8 E|Find the mean and range of 6, 11, 9, 14, 10.|10 and 8|Sum is 50;50 ÷ 5;14 − 6',
    'mean|9 E|The mean of five numbers is 12. Four are 8, 10, 15 and 16. Find the fifth.|11|Total 60;60 − 49',
    'mean|9|A data set is 4, 6, 7, 8, 41. Which is a better average, mean or median?|median|41 is an outlier that pulls the mean up',
    'quartiles|10 I|Write the five number summary of 2, 3, 5, 7, 8, 11, 13.|2, 3, 7, 11, 13|Median 7;Lower half 2, 3, 5 and upper half 8, 11, 13',
    'quartiles|I|For that set 2, 3, 5, 7, 8, 11, 13 find the interquartile range.|8|11 − 3',
    'boxplot|10 11|A box plot has lower quartile 14 and upper quartile 30. Find the interquartile range.|16|30 − 14',
    'boxplot|10 11|A box plot reads: minimum 2, lower quartile 4, median 5, upper quartile 9, maximum 20. Is it skewed left or right?|right|The longer whisker is on the right',
    'stddev|11|Find the variance of 2, 4, 6, 8.|5|Mean 5;Squared gaps 9, 1, 1, 9;20 ÷ 4',
    'stddev|11|Find the standard deviation of 3, 7, 7, 19, to 2 decimals.|6|Mean 9;Squared gaps 36, 4, 4, 100;√36',
    'groupmean|E I|Classes 0–10, 10–20 and 20–30 have frequencies 4, 10 and 6. Estimate the mean.|16|Mid-points 5, 15, 25;(20 + 150 + 150) ÷ 20',
    'groupmean|E I|Which class is the modal class: 0–5 (7), 5–10 (12) or 10–15 (9)?|5–10|It has the highest frequency',
    'ogive|11 E I|There are 80 values on a cumulative frequency curve. At which positions do you read the median and lower quartile?|40 and 20|Half of 80;A quarter of 80',
    'ogive|11 E I|Cumulative frequency is 30 at 50 marks. There are 45 learners. How many scored more than 50?|15|45 − 30'] });
