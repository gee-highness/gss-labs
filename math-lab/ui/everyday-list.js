// Everyday missions for adults. Prices and rates are made up.
(() => {
  const BAGS = { '2 kg': [2, 38], '5 kg': [5, 85], '10 kg': [10, 185] };
  EVERYDAY.add({ id: 'perkilo', title: 'Compare prices per kilogram', goal: 'The biggest bag is not always cheapest. Which maize meal costs least per kilogram?', start: { bag: '' },
    draw: (s, k) => [k.bars('Three bags and their prices', Object.entries(BAGS).map(([n, [, r]]) => [n, r, s.bag === n ? 'c2' : 'c3', 'R' + r])), k.pick('Choose a bag', 'bag', Object.keys(BAGS)), k.say(s.bag ? 'R' + BAGS[s.bag][1] + ' ÷ ' + BAGS[s.bag][0] + ' = R' + BAGS[s.bag][1] / BAGS[s.bag][0] + ' per kg.' : 'Made-up prices. Price ÷ kilograms.')],
    done: s => s.bag === '5 kg', solve: { bag: '5 kg' }, won: 'R17 a kilogram. Check the shelf label or divide: the bigger bag here costs more per kilogram.' });
  const pay = n => Math.round(10000 * 0.02 / (1 - Math.pow(1.02, -n)));
  EVERYDAY.add({ id: 'loan', title: 'What a loan really costs', goal: 'You borrow R10 000 at 2% a month. Find the term where you pay back the least.', start: { term: '' },
    draw: (s, k) => [k.bars('Total paid back for three terms', [12, 24, 36].map(n => [n + ' months', pay(n) * n, s.term === n + ' months' ? 'c2' : 'c7', s.term === n + ' months' ? 'R' + pay(n) * n : '?']), 15000), k.pick('Term', 'term', ['36 months', '24 months', '12 months']), k.say(s.term ? 'R' + pay(parseInt(s.term, 10)) + ' a month, R' + pay(parseInt(s.term, 10)) * parseInt(s.term, 10) + ' in total.' : 'Made-up rate. No fees counted.')],
    done: s => s.term === '12 months', solve: { term: '12 months' }, won: 'A longer loan has smaller payments but costs more in total. Before you sign, ask the lender for the total, with fees.' });
  EVERYDAY.add({ id: 'ratio', title: 'Mix in a ratio', goal: 'Make 10 litres of paint: 2 parts blue to 3 parts white.', start: { blue: 1, white: 1 },
    draw: (s, k) => [k.bars('Litres of blue and white', [['blue', s.blue, 'c3', s.blue + ' L'], ['white', s.white, 'c7', s.white + ' L'], ['total', s.blue + s.white, 'c2', s.blue + s.white + ' L']], 20), k.slide('blue, litres', 'blue', 0, 10, 1), k.slide('white, litres', 'white', 0, 10, 1), k.say('For fertiliser or chemicals, follow the label on the pack.')],
    done: s => s.blue === 4 && s.white === 6, solve: { blue: 4, white: 6 }, won: '2 + 3 = 5 parts. 10 litres ÷ 5 = 2 litres a part: 4 blue and 6 white.' });
  EVERYDAY.add({ id: 'payslip', title: 'Read a payslip', goal: 'Pay is R8 000. Pension takes 7.5%, tax 10% and insurance 1%. What reaches you?', start: { net: '' },
    draw: (s, k) => [k.bars('Pay and what comes off', [['pay', 8000, 'c2', 'R8 000'], ['pension', 600, 'c7', '7.5%'], ['tax', 800, 'c5', '10%'], ['insurance', 80, 'c3', '1%']]), k.pick('You receive', 'net', ['R7 400', 'R6 520', 'R6 600']), k.say(s.net === 'R6 520' ? '8 000 − 600 − 800 − 80 = 6 520.' : s.net ? 'Not that. Work out each percentage of R8 000.' : 'Made-up rates. Ask your payroll office about yours.')],
    done: s => s.net === 'R6 520', solve: { net: 'R6 520' }, won: 'R6 520. Check each line of your own payslip, and ask payroll about anything you do not know.' });
})();
