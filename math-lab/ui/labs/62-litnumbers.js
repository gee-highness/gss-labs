ML.lab({ id: 'litnumbers', area: 'num', title: 'Numbers at home and work',
  about: 'Share an amount in a ratio, work out a rate and change a value by a percentage.',
  in: [['amount', 'Amount to share', 600, 0, 10000000, 'any'], ['a', 'First part of the ratio', 2, 0, 1000, 'any'], ['b', 'Second part of the ratio', 3, 0, 1000, 'any'], ['pc', 'Percentage change', 10, -100, 1000, 'any'], ['dist', 'Distance in km', 120, 0, 100000, 'any'], ['hours', 'Time in hours', 1.5, 0, 10000, 'any']],
  run: v => { const { f, need } = ML.u, { amount, a, b, pc, dist, hours } = v; need(amount >= 0 && a >= 0 && b >= 0 && dist >= 0 && hours >= 0, 'These values cannot be less than 0.'); need(a + b > 0, 'The ratio needs at least one part.'); need(pc >= -100, 'A value cannot fall by more than 100%.');
    return { say: ['Shares: ' + f(amount * a / (a + b), 2) + ' and ' + f(amount * b / (a + b), 2) + '.', 'After a change of ' + f(pc) + '%, the amount is ' + f(amount * (1 + pc / 100), 2) + '.', hours > 0 ? 'Average speed: ' + f(dist / hours, 2) + ' km per hour.' : 'Give a time above 0 to find a speed.'] };
  },
  steps: ['Estimate first, then calculate, then check that the answer makes sense.', 'Do brackets first, then multiply and divide, then add and subtract.', 'A ratio compares parts. Add the parts to find the size of one share.', 'A rate compares two different units, such as rand per kilogram.', 'In direct proportion both amounts grow together. In inverse proportion one grows as the other falls.', 'Round up or down to suit the situation.'],
  cp: [['You need 3.2 tins of paint. How many whole tins must you buy?', ['4', '3', '3.2', '5']], ['Sharing in the ratio 1 : 3 gives the smaller share', ['one quarter', 'one third', 'one half', 'three quarters']]],
  qs: [
    'litcalc|L10 L11 L12|Work out 20 + 6 × 4.|44|6 × 4 = 24 first;20 + 24',
    'litcalc|L10 L11 L12|A class of 43 goes by taxi. Each taxi takes 15 people. How many taxis are needed?|3|43 ÷ 15 is just under 3;Round up',
    'litcalc|L10 L11 L12|A rope of 10 m is cut into pieces of 1.5 m. How many whole pieces are there?|6|10 ÷ 1.5 is 6 and a bit;Round down',
    'litratio|L10 L11 L12|Share R600 in the ratio 2 : 3. What is the larger share?|R360|5 parts, so one part is R120;3 × 120',
    'litratio|L10 L11 L12|A recipe uses 3 cups of flour to 2 cups of milk. How much milk is needed for 12 cups of flour?|8 cups|12 is 4 times 3;4 × 2',
    'litratio|L10 L11 L12|4 workers paint a hall in 6 days. How long do 8 workers take at the same rate?|3 days|4 × 6 = 24 worker days;24 ÷ 8',
    'litrate|L10 L11 L12|A car goes 180 km in 2 hours. What is its average speed in km per hour?|90|180 ÷ 2',
    'litrate|L10 L11 L12|5 kg of meal costs R60. What is the price per kilogram?|R12|60 ÷ 5',
    'litrate|L10 L11 L12|A car uses 7 litres for each 100 km. How many litres for 350 km?|24.5|350 ÷ 100 = 3.5;3.5 × 7',
    'litpercent|L10 L11 L12|What is 15% of 260?|39|10% is 26;5% is 13',
    'litpercent|L10 L11 L12|A price goes up from R80 to R92. What is the percentage increase?|15%|12 ÷ 80 × 100',
    'litpercent|L10 L11 L12|A shirt of R250 is sold at 20% off. What is the new price?|R200|20% of 250 is 50;250 − 50'] });
