ML.lab({ id: 'fracops', area: 'num', title: 'Calculating with fractions',
  about: 'Add, subtract, multiply or divide two fractions.',
  in: [['a', 'Top of first', 1, 0, 1000], ['b', 'Bottom of first', 2, 1, 1000], ['op', 'Operation', ['+', '−', '×', '÷']], ['c', 'Top of second', 1, 0, 1000], ['d', 'Bottom of second', 3, 1, 1000]],
  run: v => { const { gcd, frac, need } = ML.u, { a, b, c, d, op } = v; need(b !== 0 && d !== 0, 'The bottom of a fraction cannot be 0.'); const A = a + '/' + b, C = c + '/' + d, say = [];
    let n, m;
    if (op === '+' || op === '−') { m = b * d / gcd(b, d); const p = a * m / b, q = c * m / d; n = op === '+' ? p + q : p - q; say.push('Same bottom number: ' + p + '/' + m + ' ' + op + ' ' + q + '/' + m + '.'); }
    else if (op === '×') { n = a * c; m = b * d; say.push('Multiply the tops and multiply the bottoms.'); }
    else { need(c !== 0, 'You cannot divide by zero. Choose a second top above 0.'); n = a * d; m = b * c; say.push('Turn the second fraction over, then multiply: ' + A + ' × ' + d + '/' + c + '.'); }
    say.push(A + ' ' + op + ' ' + C + ' = ' + frac(n, m));
    return { say };
  },
  steps: ['To add or subtract, the bottom numbers must be the same.', 'Then add or subtract only the tops.', 'To multiply, multiply tops and multiply bottoms.', 'To divide, turn the second fraction over and multiply.', 'Change mixed numbers to top-heavy fractions first.'],
  cp: [['What is 1/2 + 1/3?', ['5/6', '2/5', '1/6', '2/6']], ['What is 2/3 ÷ 4/5?', ['5/6', '8/15', '6/5', '2/15']]],
  qs: ['fracadd|4|Calculate 2/7 + 3/7.|5/7|Keep the bottom number and add the tops',
    'fracadd|5|Calculate 1 3/5 + 2 4/5.|4 2/5|1 + 2 = 3;3/5 + 4/5 = 7/5 = 1 2/5',
    'fracadd|6|Calculate 3/4 − 1/8.|5/8|3/4 = 6/8;6/8 − 1/8',
    'fracadd|7 E|Calculate 2/3 + 3/5.|1 4/15|Use fifteenths: 10/15 + 9/15;19/15',
    'fracmul|7|Calculate 1 1/2 × 2/5.|3/5|1 1/2 = 3/2;3/2 × 2/5 = 6/10',
    'fracmul|8 9 E|Calculate 3 1/3 ÷ 5/6.|4|3 1/3 = 10/3;10/3 × 6/5 = 60/15',
    'fracmul|9|Calculate (2/3 + 1/6) × 3/10.|1/4|2/3 + 1/6 = 5/6;5/6 × 3/10 = 15/60',
    'fracroot|8|Calculate the square root of 16/81.|4/9|√16 = 4 and √81 = 9',
    'fracroot|8|Calculate the cube of 2/3.|8/27|2 × 2 × 2 over 3 × 3 × 3'] });
