ML.lab({ id: 'ratio', area: 'num', title: 'Ratio, rate and proportion',
  about: 'Share an amount in a ratio. Then see direct and inverse proportion.',
  in: [['total', 'Amount to share', 40, 0, 10000000], ['a', 'First part of ratio', 3, 1, 1000], ['b', 'Second part of ratio', 5, 1, 1000], ['kind', 'Proportion graph', ['direct', 'inverse']], ['k', 'Constant k', 12, 1, 1000]],
  run: v => { const { f, frac, gcd, range } = ML.u, { total, a, b, k, kind } = v, g = gcd(a, b), one = total / (a + b);
    const xs = range(1, 10, 18), ys = xs.map(x => kind === 'direct' ? k * x : k / x);
    return { say: [f(total) + ' shared in ' + a + ' : ' + b + ' gives ' + f(one * a, 2) + ' and ' + f(one * b, 2) + '.', 'Simplest ratio: ' + a / g + ' : ' + b / g + '.', kind === 'direct' ? 'Direct: y = ' + k + 'x. Double x and y doubles.' : 'Inverse: y = ' + k + ' ÷ x. Double x and y halves.'],
      line: { series: [{ name: 'y', xs, ys }], o: { xlabel: 'x', label: kind + ' proportion graph', ymin: 0, xmax: 10 } } };
  },
  steps: ['A ratio compares two amounts of the same kind.', 'A rate compares different kinds, like km in one hour.', 'To share in 3 : 5, make 8 equal parts.', 'In direct proportion both amounts grow together.', 'In inverse proportion one grows as the other shrinks.'],
  cp: [['Share 40 in the ratio 3 : 5.', ['15 and 25', '12 and 28', '30 and 10', '3 and 5']], ['4 pens cost R20. What do 7 pens cost?', ['R35', 'R27', 'R140', 'R23']]],
  qs: ['ratio|4|Share 24 sweets equally among 5 children. How many are left over?|4|24 ÷ 5 = 4 remainder 4',
    'ratio|5|A car uses 6 litres of fuel for 90 km. How far does it go on 1 litre?|15 km|90 ÷ 6',
    'ratio|6|There are 12 boys and 18 girls. Write the ratio of boys to girls in simplest form.|2 : 3|Divide both by 6',
    'ratio|7 E I|Share R840 in the ratio 2 : 5.|R240 and R600|7 parts in all;One part is R120',
    'ratio|E I|Increase 60 in the ratio 7 : 5.|84|Multiply by 7/5',
    'proportion|8 9 E I|Six workers take 10 days to build a wall. How long would 4 workers take at the same rate?|15 days|This is inverse proportion;6 × 10 = 60 worker days;60 ÷ 4',
    'proportion|8 9 E I|y is directly proportional to x, and y = 21 when x = 3. Find y when x = 8.|56|k = 21 ÷ 3 = 7;y = 7 × 8',
    'proportion|E I|y is inversely proportional to the square of x. y = 8 when x = 3. Find y when x = 6.|2|k = 8 × 3² = 72;y = 72 ÷ 36',
    'proportion|E|z varies jointly as x and y. z = 24 when x = 2 and y = 3. Find z when x = 5 and y = 4.|80|k = 24 ÷ (2 × 3) = 4;z = 4 × 5 × 4'] });
