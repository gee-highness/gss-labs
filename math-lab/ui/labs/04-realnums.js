ML.lab({ id: 'realnums', area: 'num', title: WORDS['math.76'],
  about: WORDS['math.77'],
  in: [['n', 'Number n', 20, -10000, 10000], ['form', WORDS['math.78'], ['the square root of n', 'n itself', 'n divided by 3']]],
  run: v => { const { f } = ML.u, n = v.n; let x = n, name = f(n), whole = true, rat = true, real = true;
    if (v.form === 'n divided by 3') { x = n / 3; name = f(n) + ' ÷ 3'; whole = n % 3 === 0; }
    if (v.form === 'the square root of n') { name = '√' + f(n); if (n < 0) real = rat = whole = false; else { x = Math.sqrt(n); whole = rat = Number.isInteger(x); } }
    if (!real) return { say: [name + WORDS['math.79']] };
    const yes = b => b ? 'yes' : 'no';
    const say = [name + ' is ' + (rat ? 'rational' : 'irrational') + '.'];
    if (v.form === 'the square root of n' && !rat) say.push(name + WORDS['math.80'] + Math.floor(x) + ' and ' + (Math.floor(x) + 1) + '.');
    return { say, table: { head: ['Set', WORDS['math.81']], rows: [['Natural (1, 2, 3 …)', yes(whole && x > 0)], ['Whole (0, 1, 2 …)', yes(whole && x >= 0)], ['Integer (… −1, 0, 1 …)', yes(whole)], [WORDS['math.82'], yes(rat)], ['Irrational', yes(!rat)], ['Real', 'yes']] } };
  },
  steps: [WORDS['math.83'], WORDS['math.84'], WORDS['math.85'], WORDS['math.86'], WORDS['math.87']],
  cp: [[WORDS['math.88'], ['√2', '√9', '0.25', '−7']], [WORDS['math.89'], ['4 and 5', '5 and 6', '9 and 11', '19 and 21']]],
  qs: [WORDS['math.90'],
    WORDS['math.91'],
    WORDS['math.92'],
    WORDS['math.93'],
    WORDS['math.94'],
    WORDS['math.95']] });
