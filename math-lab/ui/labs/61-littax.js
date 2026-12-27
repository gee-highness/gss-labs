ML.lab({ id: 'littax', area: 'num', title: 'VAT, payslips and exchange',
  about: 'Add VAT to a price, work out tax from a made-up tax table, and change money. Real tax tables change, so this one is invented.',
  in: [['price', 'Price before VAT', 200, 0, 10000000, 'any'], ['vat', 'VAT percent', 15, 0, 100, 'any'], ['pay', 'Gross pay each month', 12000, 0, 10000000, 'any'], ['ex', 'Home money for 1 foreign unit', 18, 0.01, 100000, 'any'], ['amount', 'Home money to change', 900, 0, 10000000, 'any']],
  run: v => { const { f, need } = ML.u; need(v.price >= 0 && v.vat >= 0 && v.pay >= 0 && v.amount >= 0, 'No amount can be less than 0.'); need(v.ex > 0, 'The exchange rate must be more than 0.');
    const tax = Math.max(0, Math.min(v.pay, 15000) - 5000) * 0.18 + Math.max(0, v.pay - 15000) * 0.26;
    return { say: ['Price with VAT: ' + f(v.price * (1 + v.vat / 100), 2) + '.', 'Made-up tax on the pay: ' + f(tax, 2) + '. Pay after tax: ' + f(v.pay - tax, 2) + '.', f(v.amount, 2) + ' buys ' + f(v.amount / v.ex, 2) + ' foreign units.'],
      table: { head: ['Part of monthly pay', 'Tax rate in this lab'], rows: [['Up to 5 000', '0%'], ['5 001 to 15 000', '18%'], ['Above 15 000', '26%']] } };
  },
  steps: ['VAT is a tax added to the price of most goods.', 'In South Africa the standard VAT rate is 15%.', 'To take 15% VAT out of a price, divide by 1.15.', 'Gross pay is pay before deductions. Net pay is what is left.', 'Income tax uses brackets. Each rate applies only to the pay inside its bracket.', 'An exchange rate is the price of one currency in another.'],
  cp: [['Pay that is left after deductions is called', ['net pay', 'gross pay', 'taxable pay', 'bonus pay']], ['A price of R230 includes 15% VAT. The price without VAT is', ['R200', 'R195.50', 'R215', 'R264.50']]],
  qs: [
    'litvat|L10 L11 L12|A chair costs R400 before 15% VAT. What is the price with VAT?|R460|15% of 400 is 60',
    'litvat|L10 L11 L12|A bill of R575 includes 15% VAT. What is the price without VAT?|R500|575 ÷ 1.15',
    'litvat|L10 L11 L12|A price of R920 includes 15% VAT. How much is the VAT?|R120|920 ÷ 1.15 = 800;920 − 800',
    'litinctax|L11 L12|Tax is 0% on the first R5 000 and 18% above that. Find the tax on R9 000.|R720|9 000 − 5 000 = 4 000;18% of 4 000',
    'litinctax|L11 L12|Gross pay is R14 000. Tax is R1 620 and other deductions are R140. What is the net pay?|R12 240|1 620 + 140 = 1 760;14 000 − 1 760',
    'litinctax|L11 L12|A fund takes 1% of gross pay. How much does it take from R11 500?|R115|11 500 ÷ 100',
    'litexchange|L11 L12|1 dollar costs R18. How many dollars can you buy with R900?|50|900 ÷ 18',
    'litexchange|L11 L12|1 euro costs R20. What do 35 euros cost in rand?|R700|35 × 20',
    'litexchange|L11 L12|A rate moves from R18 to R19.80 for 1 dollar. By what percentage did the dollar get dearer?|10%|1.80 ÷ 18 × 100'] });
