ML.lab({ id: 'surds', area: 'num', title: 'Surds',
  about: 'Simplify a square root. Then rationalise a denominator.',
  in: [['n', 'Number under the root', 50, 1, 100000], ['k', 'Top of the fraction k ÷ √n', 1, 1, 1000]],
  run: v => { const { f, gcd } = ML.u, { n, k } = v; let out = 1; for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) { out = i; break; }
    const ins = n / (out * out), s = (c, r) => r === 1 ? f(c) : (c === 1 ? '' : f(c)) + '√' + f(r);
    const den = out * ins, g = gcd(k, ins === 1 ? out : den), top = k / g, bot = (ins === 1 ? out : den) / g;
    return { say: ['√' + f(n) + ' = ' + s(out, ins) + (ins === 1 ? ', a whole number.' : '.'), k + ' ÷ √' + f(n) + ' = ' + (ins === 1 ? f(top) : s(top, ins)) + (bot === 1 ? '' : ' / ' + f(bot)) + ', with no root below.', 'As a decimal: √' + f(n) + ' ≈ ' + f(Math.sqrt(n), 4) + '.'] };
  },
  steps: ['A surd is a root that is not a whole number or fraction.', '√(ab) = √a × √b.', 'Take out the biggest square: √50 = √25 × √2 = 5√2.', 'Add only like surds: 2√3 + 4√3 = 6√3.', 'To rationalise, multiply top and bottom by the surd.'],
  cp: [['√50 simplifies to', ['5√2', '2√5', '25√2', '10√5']], ['1 ÷ √2 equals', ['√2 ÷ 2', '√2', '2√2', '1 ÷ 2']]],
  qs: ['surds|11 I|Simplify √72.|6√2|72 = 36 × 2',
    'surds|11 I|Simplify √200 − √32.|6√2|√200 = 10√2;√32 = 4√2',
    'surds|11 I|Rationalise the denominator of 10 ÷ √5.|2√5|Multiply top and bottom by √5;10√5 ÷ 5',
    'surds|11 I|Expand (√3 + 2)(√3 − 2).|−1|Difference of two squares: 3 − 4',
    'surds|I|Rationalise 1 ÷ (√3 − 1). Give your answer with a denominator of 2.|(√3 + 1)/2|Multiply top and bottom by √3 + 1;The bottom becomes 3 − 1'] });
