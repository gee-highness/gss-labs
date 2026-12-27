ML.lab({ id: 'fractions', area: 'num', title: 'Understanding fractions',
  about: 'Build two fractions. Compare them and see their equal forms.',
  in: [['a', 'Top of first', 2, 0, 100], ['b', 'Bottom of first', 3, 1, 100], ['c', 'Top of second', 3, 0, 100], ['d', 'Bottom of second', 4, 1, 100], ['n', 'Find the first fraction of', 24, 0, 100000]],
  run: v => { const { f, frac, need } = ML.u, { a, b, c, d, n } = v; need(b !== 0 && d !== 0, 'The bottom of a fraction cannot be 0.');
    const x = a / b, y = c / d, sign = Math.abs(x - y) < 1e-12 ? 'is equal to' : x < y ? 'is smaller than' : 'is bigger than';
    const bar = (p, q, yy) => [['rect', 0, yy, 1, 0.6, 'l'], ['rect', 0, yy, Math.min(1, p / q), 0.6, 's'], ...(q <= 24 ? Array.from({ length: q - 1 }, (_, i) => ['line', (i + 1) / q, yy, (i + 1) / q, yy + 0.6]) : [])];
    return { say: [a + '/' + b + ' ' + sign + ' ' + c + '/' + d + '.', a + '/' + b + ' of ' + f(n) + ' = ' + f(a * n / b, 2) + '.', 'Equal forms: ' + [2, 3, 4].map(k => a * k + '/' + b * k).join(', ') + '. Simplest form: ' + frac(a, b) + '. Decimal: ' + f(x, 4) + '. Percentage: ' + f(100 * x, 2) + '%.'],
      svg: { box: [-0.02, -0.1, 1.02, 1.6], tall: 130, alt: 'Two fraction bars', items: [...bar(a, b, 0.9), ...bar(c, d, 0)] } };
  },
  steps: ['The bottom number says how many equal parts make a whole.', 'The top number says how many parts you have.', 'Multiply top and bottom by the same number. The value stays the same.', 'To compare, give both the same bottom number.', 'To find 3/4 of 20, divide by 4, then multiply by 3.'],
  cp: [['Which fraction equals 1/2?', ['4/8', '2/3', '3/5', '1/4']], ['What is 3/4 of 20?', ['15', '12', '16', '5']]],
  qs: ['fraccompare|4|Which is bigger, 3/8 or 1/4?|3/8|1/4 is 2/8;3 eighths is more than 2 eighths',
    'fraccompare|5|Count on in quarters: 3/4, 1, then write the next two numbers.|1 1/4, 1 1/2|Add a quarter each time',
    'fraccompare|6|Write 5/6, 3/4 and 2/3 from smallest to largest.|2/3, 3/4, 5/6|Use twelfths: 10/12, 9/12, 8/12',
    'fracequiv|4|Complete: 2/3 = ?/12|8|12 is 3 × 4;So multiply 2 by 4',
    'fracequiv|5|Write 12/18 in its simplest form.|2/3|Divide top and bottom by 6',
    'fracequiv|6 7 E|Write 0.35 as a fraction in simplest form.|7/20|0.35 = 35/100;Divide by 5',
    'fracequiv|6 7 E|Write 3/8 as a percentage.|37.5%|3 ÷ 8 = 0.375;Multiply by 100',
    'fracof|4|A bag has 30 sweets. You eat 2/5 of them. How many do you eat?|12|30 ÷ 5 = 6;6 × 2',
    'fracof|5 6|Find 5/9 of 108.|60|108 ÷ 9 = 12;12 × 5'] });
