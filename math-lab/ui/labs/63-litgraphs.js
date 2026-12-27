ML.lab({ id: 'litgraphs', area: 'data', title: 'Tables and graphs that tell a story',
  about: 'Compare a cost with a fixed charge, a cost that grows by a percentage, and a shared cost.',
  in: [['fixed', 'Fixed amount', 50, 0, 1000000, 'any'], ['per', 'Amount added for each step', 10, 0, 100000, 'any'], ['grow', 'Percentage growth for each step', 8, 0, 100, 'any'], ['share', 'Total cost to share', 1200, 0, 1000000, 'any']],
  run: v => { const { f, need } = ML.u, { fixed, per, grow, share } = v; need(fixed >= 0 && per >= 0 && grow >= 0 && share >= 0, 'No amount can be less than 0.');
    return { say: ['Linear: it starts at ' + f(fixed, 2) + ' and rises by ' + f(per, 2) + ' each step.', 'Compound: it starts at ' + f(fixed, 2) + ' and rises by ' + f(grow) + '% each step.', 'Inverse: more people sharing ' + f(share, 2) + ' means each pays less.'],
      table: { head: ['Step or people', 'Linear', 'Compound', 'Each pays'], rows: [1, 2, 3, 4, 5, 6].map(n => [f(n), f(fixed + per * n, 2), f(fixed * (1 + grow / 100) ** n, 2), f(share / n, 2)]) } };
  },
  steps: ['A table, a formula and a graph can show the same relationship.', 'A fixed relationship stays the same, such as a set monthly fee.', 'A linear relationship changes by the same amount each step.', 'In inverse proportion, doubling one amount halves the other.', 'In compound growth, each step adds a percentage of the latest amount.', 'Where two lines cross, the two options cost the same.'],
  cp: [['A graph of a fixed monthly fee against minutes used is', ['a flat line', 'a rising line', 'a falling curve', 'a circle']], ['A linear relationship changes by', ['the same amount each step', 'the same percentage each step', 'a halving each step', 'nothing']]],
  qs: [
    'litlinear|L10 L11 L12|A taxi charges R20 plus R9 per km. What does a 6 km ride cost?|R74|9 × 6 = 54;20 + 54',
    'litlinear|L10 L11 L12|A table shows 2 tickets cost R70 and 5 tickets cost R175. What do 8 tickets cost?|R280|Each ticket is R35;8 × 35',
    'litlinear|L10 L11 L12|Cost = 40 + 15 × n. For which n is the cost R190?|10|190 − 40 = 150;150 ÷ 15',
    'litinverse|L11 L12|A trip costs R900, shared equally. How much does each of 6 people pay?|R150|900 ÷ 6',
    'litinverse|L11 L12|A tank is filled by 2 pumps in 6 hours. How long do 3 equal pumps take?|4 hours|2 × 6 = 12 pump hours;12 ÷ 3',
    'litinverse|L11 L12|Each of 4 people pays R75. How much does each pay if 5 share the same cost?|R60|Total is R300;300 ÷ 5',
    'litcompound|L11 L12|A town of 2 000 people grows by 10% a year. How many people after 2 years?|2 420|2 200 after one year;2 200 × 1.1',
    'litcompound|L11 L12|A rent of R4 000 rises by 5% a year. What is it after 2 years?|R4 410|4 200 after one year;4 200 × 1.05',
    'litcompound|L11 L12|A count of 500 doubles every day. What is it after 3 days?|4 000|500 × 2 × 2 × 2',
    'littwo|L11 L12|Plan A is R100 plus R1 a minute. Plan B is R2 a minute. After how many minutes do they cost the same?|100|2m = 100 + m;m = 100',
    'littwo|L11 L12|Shop A charges R30 delivery and R8 an item. Shop B charges R10 an item. How much cheaper is A for 20 items?|R10|A is 190 and B is 200',
    'littwo|L11 L12|Costs are 200 + 5n and income is 13n. For which n are they equal?|25|8n = 200'] });
