ML.lab({ id: 'percent', area: 'num', title: 'Percentages',
  about: 'Change an amount by a percentage. Or work back to the first amount.',
  in: [['a', 'Amount', 150, 0, 10000000, 'any'], ['p', 'Percentage', 20, 0, 1000, 'any'], ['how', 'Work', ['decrease by the percentage', 'increase by the percentage', 'find the percentage of it', 'find the amount before an increase', 'find the amount before a decrease']]],
  run: v => { const { f, need } = ML.u, { a, p, how } = v, k = p / 100;
    if (how === 'find the percentage of it') return { say: [f(p) + '% of ' + f(a) + ' = ' + f(a * k, 4)], bars: { cats: ['Whole', 'Part'], series: [{ name: 'Amount', values: [a, a * k] }], label: 'Whole and part' } };
    const up = /increase/.test(how), m = up ? 1 + k : 1 - k;
    if (/before/.test(how)) { need(m > 0, 'A decrease of 100% or more leaves nothing to work back from.'); return { say: ['The multiplier is ' + f(m, 4) + '.', 'Before the change it was ' + f(a, 4) + ' ÷ ' + f(m, 4) + ' = ' + f(a / m, 2) + '.'] }; }
    need(m >= 0, 'You cannot decrease by more than 100%.');
    return { say: ['The multiplier is ' + f(m, 4) + '.', 'New amount: ' + f(a, 4) + ' × ' + f(m, 4) + ' = ' + f(a * m, 2) + '.'], bars: { cats: ['Before', 'After'], series: [{ name: 'Amount', values: [a, a * m] }], label: 'Before and after' } };
  },
  steps: ['Per cent means out of 100.', 'To find 20% of a number, multiply by 0.2.', 'To increase by 20%, multiply by 1.2.', 'To decrease by 20%, multiply by 0.8.', 'To undo a change, divide by the same multiplier.'],
  cp: [['What is 20% off R150?', ['R120', 'R130', 'R30', 'R180']], ['A price is R230 after a 15% rise. What was it before?', ['R200', 'R195.50', 'R215', 'R264.50']]],
  qs: ['percentof|6 E|Find 25% of 360.|90|25% is a quarter;360 ÷ 4',
    'percentof|6 E|A class of 40 has 60% girls. How many girls are there?|24|60% = 0.6;0.6 × 40',
    'percentchange|7|Write 18 out of 45 as a percentage.|40%|18 ÷ 45 = 0.4;Multiply by 100',
    'percentchange|7 8 E I|A price rises from R80 to R92. Find the percentage increase.|15%|The change is 12;12 ÷ 80 × 100',
    'percentchange|9 E I|A phone costs R2 400 and is sold at a 12% discount. Find the sale price.|R2 112|The multiplier is 0.88;2 400 × 0.88',
    'percentchange|E I|A town grows from 12 500 to 13 250 people. What is the percentage change?|6%|The change is 750;750 ÷ 12 500 × 100',
    'reverse|E I|A coat costs R595 after a 30% discount. Find the price before the discount.|R850|The multiplier is 0.7;595 ÷ 0.7',
    'reverse|E I|A wage is R6 420 after a 7% increase. What was it before?|R6 000|The multiplier is 1.07;6 420 ÷ 1.07'] });
