ML.lab({ id: 'fracops', area: 'num', title: WORDS['math.148'],
  about: WORDS['math.149'],
  in: [['a', WORDS['math.121'], 1, 0, 1000], ['b', WORDS['math.122'], 2, 1, 1000], ['op', 'Operation', ['+', '−', '×', '÷']], ['c', WORDS['math.123'], 1, 0, 1000], ['d', WORDS['math.124'], 3, 1, 1000]],
  run: v => { const { gcd, frac, need } = ML.u, { a, b, c, d, op } = v; need(b !== 0 && d !== 0, WORDS['math.126']); const A = a + '/' + b, C = c + '/' + d, say = [];
    let n, m;
    if (op === '+' || op === '−') { m = b * d / gcd(b, d); const p = a * m / b, q = c * m / d; n = op === '+' ? p + q : p - q; say.push(WORDS['math.150'] + p + '/' + m + ' ' + op + ' ' + q + '/' + m + '.'); }
    else if (op === '×') { n = a * c; m = b * d; say.push(WORDS['math.151']); }
    else { need(c !== 0, WORDS['math.152']); n = a * d; m = b * c; say.push(WORDS['math.153'] + A + ' × ' + d + '/' + c + '.'); }
    say.push(A + ' ' + op + ' ' + C + ' = ' + frac(n, m));
    return { say };
  },
  steps: [WORDS['math.154'], WORDS['math.155'], WORDS['math.156'], WORDS['math.157'], WORDS['math.158']],
  cp: [[WORDS['math.159'], ['5/6', '2/5', '1/6', '2/6']], [WORDS['math.160'], ['5/6', '8/15', '6/5', '2/15']]],
  qs: [WORDS['math.161'],
    WORDS['math.162'],
    WORDS['math.163'],
    WORDS['math.164'],
    WORDS['math.165'],
    WORDS['math.166'],
    WORDS['math.167'],
    WORDS['math.168'],
    WORDS['math.169']] });
