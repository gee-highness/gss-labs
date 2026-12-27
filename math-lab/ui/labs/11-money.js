ML.lab({ id: 'money', area: 'num', title: 'Money, tax and exchange',
  about: 'Work out profit, VAT, simple interest and exchange. This is maths practice, not money advice.',
  in: [['c', 'Cost price', 200, 0, 10000000, 'any'], ['s', 'Selling price', 250, 0, 10000000, 'any'], ['vat', 'VAT percent', 15, 0, 100, 'any'], ['r', 'Interest percent a year', 8, 0, 100, 'any'], ['t', 'Years', 3, 0, 100], ['ex', 'Units of home money for 1 foreign unit', 18, 0.01, 10000, 'any']],
  run: v => { const { f } = ML.u, { c, s, vat, r, t, ex } = v, p = s - c, I = c * r * t / 100;
    return { say: [(p >= 0 ? 'Profit: ' + f(p, 2) : 'Loss: ' + f(-p, 2)) + (c ? ', which is ' + f(Math.abs(p) / c * 100, 2) + '% of cost.' : '.')],
      table: { head: ['Work', 'Answer'], rows: [['VAT on the selling price', f(s * vat / 100, 2)], ['Selling price with VAT', f(s * (1 + vat / 100), 2)], ['Simple interest on the cost', f(I, 2)], ['Total after interest', f(c + I, 2)], ['Selling price in foreign units', f(s / ex, 2)]] } };
  },
  steps: ['Profit is selling price minus cost price.', 'A discount is money taken off the price.', 'VAT is a tax added to the price.', 'Simple interest is I = P × r × t ÷ 100.', 'To change money, multiply or divide by the exchange rate.'],
  cp: [['Simple interest on R500 at 8% for 3 years is', ['R120', 'R40', 'R620', 'R1 200']], ['A price with 15% VAT is R230. The VAT in it is', ['R30', 'R34.50', 'R15', 'R200']]],
  qs: ['money|7|A trader buys a shirt for R90 and sells it for R117. Find the profit percentage.|30%|Profit is R27;27 ÷ 90 × 100',
    'money|7|Lwazi earns R350 and saves 40% of it. How much does he spend?|R210|40% of 350 is 140;350 − 140',
    'money|8 9|A fridge costs R4 000. You pay a 10% deposit and 12 payments of R350. How much do you pay in all?|R4 600|Deposit R400;12 × 350 = 4 200',
    'money|8|An agent earns 6% commission on a sale of R45 000. How much is the commission?|R2 700|0.06 × 45 000',
    'money|9 10|1 US dollar costs R18.50. How many dollars can you buy with R740?|40|740 ÷ 18.50',
    'money|E I|Find the simple interest on R2 500 at 6% a year for 4 years.|R600|2 500 × 6 × 4 ÷ 100',
    'money|E I|An item costs R460 with 15% VAT included. Find the price without VAT.|R400|460 ÷ 1.15',
    'tax|E|Income tax is 0% on the first R4 000 a month and 20% above that. Find the tax on R9 500.|R1 100|Taxable part: 9 500 − 4 000 = 5 500;20% of 5 500',
    'tax|E|A water bill is a R45 fixed charge plus R12 for each kilolitre. Find the bill for 18 kl.|R261|18 × 12 = 216;216 + 45',
    'tax|E|A meal costs R300 before 15% tax. Find the total.|R345|Tax is R45'] });
