ML.lab({ id: 'decimals', area: 'num', title: 'Decimals',
  about: 'Work with two decimals. Or change a recurring decimal into a fraction.',
  in: [['a', 'First decimal', 0.45, 0, 100000, 'any'], ['b', 'Second decimal', 0.5, 0, 100000, 'any'], ['rec', 'Repeating digits after the point', 27, 1, 999999]],
  run: v => { const { f, frac, need } = ML.u, { a, b, rec } = v, d = 10 ** String(rec).length - 1;
    const say = [f(a) + (a < b ? ' is smaller than ' : a > b ? ' is bigger than ' : ' is equal to ') + f(b) + '.'];
    const rows = [['Sum', f(a + b)], ['Difference', f(a - b)], ['Product', f(a * b)], ['First ÷ second', b ? f(a / b, 6) : 'cannot divide by 0'], ['First × 10', f(a * 10)], ['First × 100', f(a * 100)], ['First to 2 places', f(a, 2)]];
    say.push('0.(' + rec + ') repeating = ' + frac(rec, d) + '.');
    return { say, table: { head: ['Work', 'Answer'], rows } };
  },
  steps: ['The places after the point are tenths, hundredths and thousandths.', 'Line up the points to add and subtract.', 'Times 10 moves each digit one place left.', 'To multiply, count the decimal places in both numbers.', 'A recurring decimal can be written as a fraction.'],
  cp: [['Which is bigger?', ['0.5', '0.45', '0.405', '0.049']], ['What is 0.4 × 0.2?', ['0.08', '0.8', '8', '0.008']]],
  qs: ['decimals|6|Write 3.4, 3.04 and 3.44 from smallest to largest.|3.04, 3.4, 3.44|Compare tenths first, then hundredths',
    'decimals|7 8|Round 12.4576 to 2 decimal places.|12.46|The third decimal is 7, so round up',
    'decimals|E I|Write <, > or = between 0.7 and 0.69.|>|0.7 is 0.70, which is more than 0.69',
    'decops|6|Calculate 12.75 + 8.6.|21.35|Line up the points and add',
    'decops|7|Calculate 3.6 × 0.25.|0.9|36 × 25 = 900;Three decimal places: 0.900',
    'decops|7|Calculate 14.4 ÷ 6.|2.4|Divide as usual and keep the point in place',
    'decops|8 9 E|Calculate 7.5 ÷ 0.15.|50|Multiply both by 100;750 ÷ 15',
    'power10|6|Calculate 4.07 × 100.|407|Each digit moves two places left',
    'recurring|I|Write 0.272727… as a fraction in simplest form.|3/11|100x − x = 27;x = 27/99;Divide by 9',
    'recurring|I|Write 0.1666… as a fraction.|1/6|10x = 1.666… and 100x = 16.666…;90x = 15',
    'decops|8|Calculate 2.4 × 1.5.|3.6|24 × 15 = 360;Two decimal places',
    'decops|9|Calculate 4.5 − 1.2 × 3.|0.9|Multiply first: 3.6;4.5 − 3.6',
    'decops|9|Calculate (0.3)² ÷ 0.45.|0.2|0.09 ÷ 0.45'] });
