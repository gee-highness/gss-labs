ML.lab({ id: 'operations', area: 'num', title: 'The four operations',
  about: 'Pick two numbers and an operation. See the answer and a way to check it.',
  in: [['a', 'First number', 476, 0, 999999], ['op', 'Operation', ['×', '+', '−', '÷']], ['b', 'Second number', 23, 0, 9999]],
  run: v => { const { f, need } = ML.u, { a, b, op } = v;
    if (op === '+') return { say: [f(a) + ' + ' + f(b) + ' = ' + f(a + b), 'Check: ' + f(a + b) + ' − ' + f(b) + ' = ' + f(a)] };
    if (op === '−') return { say: [f(a) + ' − ' + f(b) + ' = ' + f(a - b), 'Check: ' + f(a - b) + ' + ' + f(b) + ' = ' + f(a)] };
    if (op === '÷') { need(b !== 0, 'You cannot divide by 0. Choose another second number.'); const q = Math.floor(a / b), m = a % b; return { say: [f(a) + ' ÷ ' + f(b) + ' = ' + f(q) + ' remainder ' + f(m), 'Check: ' + f(q) + ' × ' + f(b) + ' + ' + f(m) + ' = ' + f(a)] }; }
    const parts = [...String(b)].map((d, i, s) => +d * 10 ** (s.length - 1 - i)).filter(x => x);
    return { say: [f(a) + ' × ' + f(b) + ' = ' + f(a * b)], table: { head: ['Part', 'Result'], rows: (parts.length ? parts : [0]).map(p => [f(a) + ' × ' + f(p), f(a * p)]) } };
  },
  steps: ['Add and subtract in columns. Line up the places.', 'To multiply, break one number into parts.', 'Division shares into equal groups. What is left is the remainder.', 'Do brackets first. Then × and ÷. Then + and −.', 'Check an answer with the opposite operation.'],
  cp: [['What is 2 + 3 × 4?', ['14', '20', '24', '9']], ['What is 17 ÷ 5?', ['3 remainder 2', '2 remainder 3', '3 remainder 5', '5 remainder 2']]],
  qs: ['addsub|4|Calculate 3 456 + 2 789.|6 245|Add the units, tens, hundreds, then thousands;Carry when a place makes 10 or more',
    'addsub|5|Calculate 52 004 − 17 638.|34 366|Subtract in columns;Regroup where the top digit is smaller',
    'addsub|6|Calculate 405 210 + 98 795.|504 005|Line up the places and add',
    'mul|4|Calculate 47 × 36.|1 692|47 × 30 = 1 410;47 × 6 = 282;Add the two parts',
    'mul|5|Calculate 326 × 47.|15 322|326 × 40 = 13 040;326 × 7 = 2 282;Add the two parts',
    'mul|6 7|Calculate 2 345 × 126.|295 470|2 345 × 100 = 234 500;2 345 × 26 = 60 970;Add the two parts',
    'mul|8|A school buys 1 275 books at R84 each. What is the total cost?|R107 100|Multiply 1 275 by 84',
    'div|4|Calculate 852 ÷ 6.|142|Divide the hundreds, then tens, then units',
    'div|5|Calculate 888 ÷ 24.|37|24 goes into 88 three times;24 goes into 168 seven times',
    'div|6 7|Calculate 7 560 ÷ 135.|56|135 × 50 = 6 750;135 × 6 = 810;50 + 6 = 56',
    'order|6 E I|Calculate 18 − 12 ÷ (2 + 4) × 3.|12|Brackets: 2 + 4 = 6;12 ÷ 6 = 2, then 2 × 3 = 6;18 − 6',
    'mental|4|Use doubling to find 4 × 35.|140|Double 35 is 70;Double 70 is 140',
    'mental|5|Estimate 398 + 205 by rounding to the nearest 100.|600|400 + 200',
    'mental|6 E I|A pupil says 49 × 21 = 2 009. Estimate, then say what the answer should be near.|1 000|Round to 50 × 20;So the pupil’s answer is too big',
    'props|4 5|Fill the gap: 8 × 6 + 8 × 4 = 8 × ?|10|Take 8 out as the common part;6 + 4',
    'props|6 7|What is 563 × 1 + 0?|563|Times 1 and plus 0 do not change a number',
    'props|7 8|Use the distributive property to calculate 25 × 104.|2 600|25 × 100 + 25 × 4'] });
