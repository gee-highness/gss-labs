ML.lab({ id: 'decimals', area: 'num', title: 'Decimals',
  about: WORDS['math.170'],
  in: [['a', WORDS['math.171'], 0.45, 0, 100000, 'any'], ['b', WORDS['math.172'], 0.5, 0, 100000, 'any'], ['rec', WORDS['math.173'], 27, 1, 999999]],
  run: v => { const { f, frac, need } = ML.u, { a, b, rec } = v, d = 10 ** String(rec).length - 1;
    const say = [f(a) + (a < b ? WORDS['math.174'] : a > b ? WORDS['math.175'] : WORDS['math.176']) + f(b) + '.'];
    const rows = [['Sum', f(a + b)], ['Difference', f(a - b)], ['Product', f(a * b)], [WORDS['math.177'], b ? f(a / b, 6) : WORDS['math.178']], ['First × 10', f(a * 10)], ['First × 100', f(a * 100)], [WORDS['math.179'], f(a, 2)]];
    say.push('0.(' + rec + ') repeating = ' + frac(rec, d) + '.');
    return { say, table: { head: ['Work', 'Answer'], rows } };
  },
  steps: [WORDS['math.180'], WORDS['math.181'], WORDS['math.182'], WORDS['math.183'], WORDS['math.184']],
  cp: [[WORDS['math.185'], ['0.5', '0.45', '0.405', '0.049']], [WORDS['math.186'], ['0.08', '0.8', '8', '0.008']]],
  qs: [WORDS['math.187'],
    WORDS['math.188'],
    WORDS['math.189'],
    WORDS['math.190'],
    WORDS['math.191'],
    WORDS['math.192'],
    WORDS['math.193'],
    WORDS['math.194'],
    WORDS['math.195'],
    WORDS['math.196'],
    WORDS['math.197'],
    WORDS['math.198'],
    WORDS['math.199']] });
