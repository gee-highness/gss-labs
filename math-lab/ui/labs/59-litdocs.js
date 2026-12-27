ML.lab({ id: 'litdocs', area: 'num', title: 'Bills, budgets and break-even',
  about: 'Work out a bill with a fixed charge and a price per unit. Then see how many items you must sell to cover your costs. All prices are made up.',
  in: [['fixed', 'Fixed charge each month', 100, 0, 1000000, 'any'], ['rate', 'Price for each unit used', 2, 0, 100000, 'any'], ['used', 'Units used', 150, 0, 1000000, 'any'], ['costs', 'Fixed costs of the business', 600, 0, 1000000, 'any'], ['make', 'Cost to make one item', 4, 0, 100000, 'any'], ['sell', 'Selling price of one item', 10, 0, 100000, 'any']],
  run: v => { const { f, need } = ML.u, bill = v.fixed + v.rate * v.used, gain = v.sell - v.make;
    need(v.fixed >= 0 && v.rate >= 0 && v.used >= 0 && v.costs >= 0 && v.make >= 0 && v.sell >= 0, 'No amount can be less than 0.');
    const n = gain > 0 ? Math.ceil(v.costs / gain - 1e-9) : null;
    return { say: ['The bill is ' + f(bill, 2) + '.', n === null ? 'Each item loses money or makes nothing, so there is no break-even point.' : 'Break-even: sell ' + f(n) + ' items. Then income is at least as much as costs.'],
      table: { head: ['Items sold', 'Costs', 'Income', 'Profit or loss'], rows: [0, 0.5, 1, 1.5, 2].map(k => Math.round(k * (n || 100))).map(x => [f(x), f(v.costs + v.make * x, 2), f(v.sell * x, 2), f(x * gain - v.costs, 2)]) } };
  },
  steps: ['A tariff is the price list for a service.', 'Many bills have a fixed charge plus a price for each unit.', 'A budget plans income and spending before they happen. A statement shows what did happen.', 'Profit is income minus expenses. A loss means expenses are more than income.', 'Cost price is what an item costs you. Selling price is what you charge for it.', 'At the break-even point, income equals costs.'],
  cp: [['At the break-even point, profit is', ['zero', 'the largest', 'equal to income', 'equal to costs']], ['A plan of future income and spending is a', ['budget', 'statement', 'tariff', 'receipt']]],
  qs: [
    'litdocs|L10 L11 L12|A household earns R8 500 a month. It spends R3 200 on rent, R2 400 on food and R1 900 on other things. How much is left?|R1 000|Spending is R7 500;8 500 − 7 500',
    'litdocs|L10 L11 L12|A budget allows R600 for transport. The family spends R690. By what percentage is the budget over?|15%|690 − 600 = 90;90 ÷ 600 × 100',
    'litdocs|L10 L11 L12|A statement shows income of R12 400 and expenses of R13 150. How much is the loss?|R750|13 150 − 12 400',
    'litcost|L10 L11 L12|A seller buys a cap for R40 and adds a mark-up of 35% on cost price. What is the selling price?|R54|35% of 40 is 14;40 + 14',
    'litcost|L10 L11 L12|A loaf costs R9 to make and sells for R12. What is the profit on 250 loaves?|R750|R3 on each loaf;3 × 250',
    'litcost|L10 L11 L12|A bag sells for R180 at a profit of 20% on cost price. What was the cost price?|R150|180 is 120% of cost;180 ÷ 1.2',
    'littariff|L10 L11 L12|Water costs a R45 fixed charge plus R12 for each kilolitre. Find the bill for 18 kilolitres.|R261|12 × 18 = 216;216 + 45',
    'littariff|L10 L11 L12|Phone plan A is R99 a month with calls free. Plan B is R1.50 a minute. For 80 minutes, how much cheaper is plan A?|R21|B costs 80 × 1.50 = 120;120 − 99',
    'littariff|L10 L11 L12|Electricity costs R2 a unit for the first 50 units and R3 a unit after that. Find the cost of 80 units.|R190|50 × 2 = 100;30 × 3 = 90;100 + 90',
    'litbreak|L11 L12|Stall costs are R300. Each cake costs R5 to make and sells for R11. How many cakes must be sold to break even?|50|Gain on each cake is R6;300 ÷ 6',
    'litbreak|L11 L12|A printer pays R1 200 rent. Each shirt costs R35 and sells for R75. Find the break-even number of shirts.|30|Gain is R40;1 200 ÷ 40',
    'litbreak|L11 L12|Costs are R500 plus R4 an item. Items sell for R9. What is the profit on 160 items?|R300|Income 9 × 160 = 1 440;Costs 500 + 640 = 1 140;1 440 − 1 140'] });
