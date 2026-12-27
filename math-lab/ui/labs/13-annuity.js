ML.lab({ id: 'annuity', area: 'num', title: 'Annuities and loans',
  about: 'Save or repay the same amount every month. Compare loans.',
  in: [['x', 'Monthly payment', 100, 1, 1000000, 'any'], ['r', 'Percent a year, compounded monthly', 12, 0.1, 60, 'any'], ['n', 'Number of months', 12, 1, 600], ['loan', 'Loan amount to repay', 100000, 1, 100000000, 'any']],
  run: v => { const { f } = ML.u, { x, n, loan } = v, i = v.r / 1200;
    const F = x * ((1 + i) ** n - 1) / i, P = x * (1 - (1 + i) ** -n) / i, pay = loan * i / (1 - (1 + i) ** -n);
    return { say: ['Saving ' + f(x, 2) + ' a month for ' + n + ' months gives ' + f(F, 2) + '.', 'Those payments are worth ' + f(P, 2) + ' today.', 'To repay ' + f(loan, 2) + ' you pay ' + f(pay, 2) + ' a month.'],
      table: { head: ['Months', 'Monthly payment', 'Total paid'], rows: [...new Set([n, n * 2, n * 3])].map(m => { const y = loan * i / (1 - (1 + i) ** -m); return [f(m), f(y, 2), f(y * m, 2)]; }) } };
  },
  steps: ['An annuity is a row of equal payments.', 'Future value of savings: F = x((1 + i)ⁿ − 1) ÷ i.', 'Present value of a loan: P = x(1 − (1 + i)⁻ⁿ) ÷ i.', 'Use the rate for one month, i, and count months, n.', 'A longer loan has smaller payments but costs more in total.'],
  cp: [['Which formula gives the loan you can get now?', ['P = x(1 − (1 + i)⁻ⁿ) ÷ i', 'F = x((1 + i)ⁿ − 1) ÷ i', 'A = P(1 + in)', 'A = P(1 − i)ⁿ']], ['A longer loan term usually means', ['more interest paid in total', 'less interest paid in total', 'the same total', 'no interest']]],
  qs: ['annuity|12|You save R500 at the end of each month for 5 years at 9% a year compounded monthly. Find the final amount.|R37 712.07|i = 0.0075 and n = 60;F = 500 × (1.0075⁶⁰ − 1) ÷ 0.0075',
    'annuity|12|A loan of R250 000 is repaid monthly over 20 years at 11% a year compounded monthly. Find the monthly payment.|R2 580.47|i = 0.11 ÷ 12 and n = 240;x = 250 000 × i ÷ (1 − (1 + i)⁻²⁴⁰)',
    'annuity|12|A machine must be replaced in 4 years for R80 000. Find the monthly sinking fund payment at 6% a year compounded monthly.|R1 478.80|i = 0.005 and n = 48;x = 80 000 × 0.005 ÷ (1.005⁴⁸ − 1)',
    'annuity|12|Loan A costs R3 100 a month for 60 months. Loan B costs R2 300 a month for 90 months. How much more is paid in total for B?|R21 000|A: 60 × 3 100 = 186 000;B: 90 × 2 300 = 207 000'] });
