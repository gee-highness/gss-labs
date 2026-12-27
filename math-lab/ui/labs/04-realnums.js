ML.lab({ id: 'realnums', area: 'num', title: 'Kinds of numbers',
  about: 'Choose a number. See which number sets it belongs to.',
  in: [['n', 'Number n', 20, -10000, 10000], ['form', 'Look at', ['the square root of n', 'n itself', 'n divided by 3']]],
  run: v => { const { f } = ML.u, n = v.n; let x = n, name = f(n), whole = true, rat = true, real = true;
    if (v.form === 'n divided by 3') { x = n / 3; name = f(n) + ' ÷ 3'; whole = n % 3 === 0; }
    if (v.form === 'the square root of n') { name = '√' + f(n); if (n < 0) real = rat = whole = false; else { x = Math.sqrt(n); whole = rat = Number.isInteger(x); } }
    if (!real) return { say: [name + ' is not a real number. No real number squared is negative.'] };
    const yes = b => b ? 'yes' : 'no';
    const say = [name + ' is ' + (rat ? 'rational' : 'irrational') + '.'];
    if (v.form === 'the square root of n' && !rat) say.push(name + ' lies between ' + Math.floor(x) + ' and ' + (Math.floor(x) + 1) + '.');
    return { say, table: { head: ['Set', 'In it?'], rows: [['Natural (1, 2, 3 …)', yes(whole && x > 0)], ['Whole (0, 1, 2 …)', yes(whole && x >= 0)], ['Integer (… −1, 0, 1 …)', yes(whole)], ['Rational (a fraction of integers)', yes(rat)], ['Irrational', yes(!rat)], ['Real', 'yes']] } };
  },
  steps: ['Natural numbers count: 1, 2, 3 and so on.', 'Integers also include 0 and negative whole numbers.', 'A rational number can be written as a fraction of integers.', 'An irrational number cannot, like √2 or π.', 'A negative number has no real square root.'],
  cp: [['Which number is irrational?', ['√2', '√9', '0.25', '−7']], ['√20 lies between', ['4 and 5', '5 and 6', '9 and 11', '19 and 21']]],
  qs: ['realnums|9 E I|From −3, 0.5, √16, √7 and π, list the irrational numbers.|√7 and π|√16 = 4 is rational;0.5 is a fraction',
    'realnums|10 E I|Write the reciprocal of 2/5 as a decimal.|2.5|Turn the fraction over to get 5/2',
    'realnums|11|Is the square root of −4 a real number? Give a reason.|No, it is non-real|No real number squared gives a negative',
    'realnums|9 10 11 E I|From −5, 0, 1/3 and 8, write down all the natural numbers.|8|Natural numbers start at 1',
    'surdrange|10|Between which two integers does √50 lie?|7 and 8|7² = 49 and 8² = 64;50 is between them',
    'surdrange|10|Between which two integers does √(90) lie?|9 and 10|81 < 90 < 100'] });
