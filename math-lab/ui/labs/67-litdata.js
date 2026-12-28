ML.lab({ id: 'litdata', area: 'data', title: 'Collect, sum up and show data',
  about: 'Type a list of numbers. See the list in order, its averages, its spread and a bar chart.',
  in: [['list', 'Numbers, with commas', '12, 15, 11, 15, 20, 17']],
  run: v => { const { f, need } = ML.u, a = String(v.list).split(/[,;\s]+/).filter(Boolean).map(Number); need(a.length > 1 && a.length <= 30 && a.every(x => isFinite(x) && x >= 0), 'Type 2 to 30 numbers, none below 0.');
    const s = [...a].sort((x, y) => x - y), n = s.length, mean = s.reduce((t, x) => t + x, 0) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, c = new Map(); for (const x of s) c.set(x, (c.get(x) || 0) + 1);
    const top = Math.max(...c.values()), mode = top > 1 ? [...c].filter(([, k]) => k === top).map(([x]) => f(x)).join(' and ') : 'none';
    return { say: ['In order: ' + s.map(x => f(x)).join(', ') + '.', 'Mean: ' + f(mean, 2) + '. Median: ' + f(med, 2) + '. Mode: ' + mode + '.', 'Range: ' + f(s[n - 1] - s[0], 2) + '.'],
      bars: { cats: a.map((_, i) => '' + (i + 1)), series: [{ name: 'value', values: a }], label: 'Each number in the list, in the order typed' } };
  },
  steps: ['Start with a clear question, then decide who to ask and how.', 'A small or one-sided sample can mislead.', 'Sort data into order or into groups with a tally.', 'Mean, median and mode are three kinds of average. The range shows the spread.', 'Bar charts compare groups. Line graphs show change over time. Pie charts show parts of a whole.', 'Check the scale and the source of a graph before you trust it.'],
  cp: [['The middle value of sorted data is the', ['median', 'mean', 'mode', 'range']], ['A graph that shows parts of a whole is a', ['pie chart', 'line graph', 'scatter plot', 'timetable']]],
  qs: [
    'litcollect|L10 L11 L12|You ask only your friends which sport is best. Is this a fair sample of the school? Answer yes or no.|no|Friends often think alike',
    'litcollect|L10 L11 L12|A survey asks 40 of the 800 learners in a school. What percentage is asked?|5%|40 ÷ 800 × 100',
    'litcollect|L10 L11 L12|A tally shows two groups of five and 3 more. What number is that?|13|5 + 5 + 3',
    'litsummary|L10 L11 L12|Find the mean of 8, 12, 9, 15 and 6.|10|The total is 50;50 ÷ 5',
    'litsummary|L10 L11 L12|Find the median of 7, 3, 11, 5 and 9.|7|In order: 3, 5, 7, 9, 11',
    'litsummary|L10 L11 L12|Find the range of 34, 21, 45 and 28.|24|45 − 21',
    'litrepresent|L10 L11 L12|In a pie chart, a quarter of the learners walk. What is the angle of that slice in degrees?|90|360 ÷ 4',
    'litrepresent|L10 L11 L12|A pictogram uses one symbol for 20 books. How many books do 6 symbols show?|120|6 × 20',
    'litrepresent|L10 L11 L12|Which graph best shows how a temperature changes through a day?|line graph|Change over time',
    'litanalyse|L10 L11 L12|Class A has a mean of 62 and class B of 67. By how many marks is class B higher?|5|67 − 62',
    'litanalyse|L10 L11 L12|Two shops have the same mean sales. Shop A has a range of 40 and shop B of 12. Which shop is steadier?|B|A smaller range means less spread',
    'litanalyse|L10 L11 L12|Sales rose from 200 to 260. What is the percentage increase?|30%|60 ÷ 200 × 100'] });
