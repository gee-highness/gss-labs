ML.lab({ id: 'datacharts', area: 'data', title: 'Collecting data and charts',
  about: 'Type how many chose each fruit. See the tally, bar chart and pie angles.',
  in: [['apple', 'Apples', 9, 0, 10000], ['banana', 'Bananas', 12, 0, 10000], ['mango', 'Mangoes', 6, 0, 10000], ['orange', 'Oranges', 9, 0, 10000]],
  run: v => { const { f, need } = ML.u, names = ['apple', 'banana', 'mango', 'orange'], n = names.map(k => v[k]), tot = n.reduce((a, b) => a + b, 0); need(tot > 0, 'Type at least one count above 0.');
    const tally = x => x > 40 ? f(x) : '||||/ '.repeat(Math.floor(x / 5)) + '|'.repeat(x % 5);
    let at = 0; const items = []; n.forEach((x, i) => { const s = x / tot * 360; if (x) { items.push(['sector', 0, 0, 4, at, at + s, i % 2 ? 's' : 'l']); const m = (at + s / 2) * Math.PI / 180; items.push(['text', 5 * Math.cos(m), 5 * Math.sin(m), names[i]]); } at += s; });
    return { say: ['Total: ' + f(tot) + '.'], table: { head: ['Fruit', 'Tally', 'Count', 'Percent', 'Pie angle'], rows: names.map((k, i) => [k, tally(n[i]), f(n[i]), f(n[i] / tot * 100, 1) + '%', f(n[i] / tot * 360, 1) + '°']) }, bars: { cats: names, series: [{ name: 'Number of learners', values: n }], label: 'Bar chart of fruit choices' }, svg: { box: [-7, -5.6, 7, 5.6], alt: 'Pie chart of fruit choices', items } };
  },
  steps: ['Collect data with a tally. Bundle marks in fives.', 'A pictograph uses one picture for a number of things.', 'Bar graphs compare groups. Double bar graphs compare two sets.', 'A pie chart angle is count ÷ total × 360°.', 'A stem-and-leaf plot keeps every value in order.', 'In a histogram with unequal widths, height = frequency ÷ width.', 'A sample should be fair and large enough. A biased one misleads.'],
  cp: [['In a pie chart, 9 out of 36 is a slice of', ['90°', '9°', '25°', '36°']], ['Frequency density is', ['frequency ÷ class width', 'frequency × class width', 'class width ÷ frequency', 'frequency − class width']]],
  qs: ['tally|4|What number is four bundles of five and 3 more tally marks?|23|4 × 5 + 3',
    'tally|5 6|Order these counts from smallest to largest: 14, 9, 21, 12.|9, 12, 14, 21|Compare the values',
    'tally|E I|Which is better to record favourite colours: a tally table or a ruler?|tally table|It counts each choice',
    'bargraph|4|A picture of one book stands for one book. There are 7 pictures. How many books?|7|One picture for one',
    'bargraph|5|In a pictograph each sun stands for 10 days. How many days are 4 and a half suns?|45|4.5 × 10',
    'bargraph|6|A double bar graph shows 18 boys and 23 girls. How many more girls are there?|5|23 − 18',
    'pie|4 5|A pie chart is split into 4 equal slices. What fraction is one slice?|1/4|Four equal parts',
    'pie|6 E|30 of 120 people walk to school. What angle is their slice?|90°|30 ÷ 120 × 360',
    'pie|E|A slice of 72° stands for 50 people. How many people are there in all?|250|72° is one fifth of 360°;50 × 5',
    'stemleaf|7 8 E I|In a stem-and-leaf plot, stem 3 has leaves 2, 5, 9. Write the values.|32, 35, 39|The stem is tens and each leaf is units',
    'stemleaf|8 E I|Stem 1 has leaves 4 and 8, and stem 2 has leaves 1 and 6. Find the range.|12|Smallest 14 and largest 26',
    'histogram|7 8|Heights are grouped 140–150 (5), 150–160 (12), 160–170 (8). How many learners in all?|25|5 + 12 + 8',
    'histogram|E I|A class 10 ≤ t < 30 has frequency 50. Find its frequency density.|2.5|50 ÷ 20',
    'histogram|E I|A bar has width 5 and frequency density 3.2. Find the frequency.|16|3.2 × 5',
    'sample|7 8|To find the favourite sport at a school, you ask only the soccer team. Is this sample fair?|no|The team is not like the whole school',
    'sample|9|A school has 800 learners and you choose 10% at random. How many is that?|80|10% of 800',
    'bias|7 8 9|A graph’s axis starts at 90 instead of 0. What can this do?|make differences look bigger|Small changes fill the whole graph',
    'bias|E I|Data from 3 friends is used to describe a whole town. Why is the conclusion weak?|the sample is too small and not random|Three people cannot stand for everyone'] });
