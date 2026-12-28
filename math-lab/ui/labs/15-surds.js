ML.lab({ id: 'surds', area: 'num', title: 'Surds',
  about: WORDS['math.365'],
  in: [['n', WORDS['math.366'], 50, 1, 100000], ['k', WORDS['math.367'], 1, 1, 1000]],
  run: v => { const { f, gcd } = ML.u, { n, k } = v; let out = 1; for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) { out = i; break; }
    const ins = n / (out * out), s = (c, r) => r === 1 ? f(c) : (c === 1 ? '' : f(c)) + '√' + f(r);
    const den = out * ins, g = gcd(k, ins === 1 ? out : den), top = k / g, bot = (ins === 1 ? out : den) / g;
    return { say: ['√' + f(n) + ' = ' + s(out, ins) + (ins === 1 ? WORDS['math.368'] : '.'), k + ' ÷ √' + f(n) + ' = ' + (ins === 1 ? f(top) : s(top, ins)) + (bot === 1 ? '' : ' / ' + f(bot)) + WORDS['math.369'], WORDS['math.370'] + f(n) + ' ≈ ' + f(Math.sqrt(n), 4) + '.'] };
  },
  steps: [WORDS['math.371'], '√(ab) = √a × √b.', WORDS['math.372'], WORDS['math.373'], WORDS['math.374']],
  cp: [[WORDS['math.375'], ['5√2', '2√5', '25√2', '10√5']], ['1 ÷ √2 equals', ['√2 ÷ 2', '√2', '2√2', '1 ÷ 2']]],
  qs: [WORDS['math.376'],
    WORDS['math.377'],
    WORDS['math.378'],
    WORDS['math.379'],
    WORDS['math.380']] });
