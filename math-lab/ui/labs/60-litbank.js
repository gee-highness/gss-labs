ML.lab({ id: 'litbank', area: 'num', title: 'Saving, loans and inflation',
  about: 'Compare simple and compound interest, and see what inflation does to a price. This is maths practice, not money advice.',
  in: [['p', 'Amount at the start', 1000, 0, 10000000, 'any'], ['r', 'Interest percent a year', 10, 0, 100, 'any'], ['t', 'Years', 3, 0, 50], ['i', 'Inflation percent a year', 6, 0, 100, 'any']],
  run: v => { const { f, need } = ML.u, { p, r, t, i } = v; need(p >= 0 && r >= 0 && i >= 0, 'No amount can be less than 0.'); need(Number.isInteger(t) && t >= 0 && t <= 50, 'Use a whole number of years from 0 to 50.');
    return { say: ['Compound interest: ' + f(p, 2) + ' grows to ' + f(p * (1 + r / 100) ** t, 2) + ' after ' + t + ' years.', 'Simple interest gives ' + f(p * (1 + r * t / 100), 2) + '.', 'With inflation, something that costs ' + f(p, 2) + ' now would cost ' + f(p * (1 + i / 100) ** t, 2) + '.'],
      table: { head: ['Year', 'Simple', 'Compound', 'Price with inflation'], rows: Array.from({ length: Math.min(t, 10) + 1 }, (_, n) => [f(n), f(p * (1 + r * n / 100), 2), f(p * (1 + r / 100) ** n, 2), f(p * (1 + i / 100) ** n, 2)]) } };
  },
  steps: ['Interest is the cost of borrowing money, or the reward for saving it.', 'Simple interest is worked out on the starting amount only.', 'Compound interest is also worked out on the interest already added.', 'The total cost of a loan is all the payments added up.', 'Inflation is a general rise in prices over time.'],
  cp: [['Interest worked out on interest already added is', ['compound interest', 'simple interest', 'inflation', 'a fee']], ['When prices rise by inflation, the same money buys', ['less', 'more', 'the same', 'nothing']]],
  qs: [
    'litinterest|L10 L11 L12|R2 000 earns simple interest at 7% a year. How much interest is there after 3 years?|R420|7% of 2 000 is 140;140 × 3',
    'litinterest|L10 L11 L12|R5 000 earns 10% compound interest a year. What is the amount after 2 years?|R6 050|After year 1: 5 500;5 500 × 1.1',
    'litinterest|L10 L11 L12|A bank account pays 6% a year. The balance is R1 500 for a full year. How much interest is added?|R90|0.06 × 1 500',
    'litloan|L10 L11 L12|A loan of R10 000 is paid back with 24 payments of R520. How much more than the loan is paid?|R2 480|24 × 520 = 12 480;12 480 − 10 000',
    'litloan|L10 L11 L12|A fridge costs R6 000 cash. On terms it is a R600 deposit and 12 payments of R500. How much extra do the terms cost?|R600|600 + 6 000 = 6 600;6 600 − 6 000',
    'litloan|L10 L11 L12|A savings plan puts in R250 each month for 2 years. It ends with R6 420. How much of that is interest?|R420|24 × 250 = 6 000;6 420 − 6 000',
    'litinflation|L11 L12|A basket costs R800. Prices rise by 5% in a year. What does the basket cost then?|R840|5% of 800 is 40',
    'litinflation|L11 L12|A ticket cost R50 and a year later costs R54. What is the percentage rise?|8%|4 ÷ 50 × 100',
    'litinflation|L11 L12|Prices rise by 10% a year. Something costs R200 now. What will it cost after 2 years?|R242|200 × 1.1 = 220;220 × 1.1'] });
