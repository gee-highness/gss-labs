ML.lab({ id: 'percent', area: 'num', title: 'Percentages',
  about: WORDS['math.200'],
  in: [['a', 'Amount', 150, 0, 10000000, 'any'], ['p', 'Percentage', 20, 0, 1000, 'any'], ['how', 'Work', [WORDS['math.201'], WORDS['math.202'], 'find the percentage of it', WORDS['math.203'], WORDS['math.204']]]],
  run: v => { const { f, need } = ML.u, { a, p, how } = v, k = p / 100;
    if (how === 'find the percentage of it') return { say: [f(p) + '% of ' + f(a) + ' = ' + f(a * k, 4)], bars: { cats: ['Whole', 'Part'], series: [{ name: 'Amount', values: [a, a * k] }], label: WORDS['math.205'] } };
    const up = /increase/.test(how), m = up ? 1 + k : 1 - k;
    if (/before/.test(how)) { need(m > 0, WORDS['math.206']); return { say: [WORDS['math.207'] + f(m, 4) + '.', WORDS['math.208'] + f(a, 4) + ' ÷ ' + f(m, 4) + ' = ' + f(a / m, 2) + '.'] }; }
    need(m >= 0, WORDS['math.209']);
    return { say: [WORDS['math.207'] + f(m, 4) + '.', WORDS['math.210'] + f(a, 4) + ' × ' + f(m, 4) + ' = ' + f(a * m, 2) + '.'], bars: { cats: ['Before', 'After'], series: [{ name: 'Amount', values: [a, a * m] }], label: WORDS['math.211'] } };
  },
  steps: [WORDS['math.212'], WORDS['math.213'], WORDS['math.214'], WORDS['math.215'], WORDS['math.216']],
  cp: [[WORDS['math.217'], ['R120', 'R130', 'R30', 'R180']], [WORDS['math.218'], ['R200', 'R195.50', 'R215', 'R264.50']]],
  qs: [WORDS['math.219'],
    WORDS['math.220'],
    WORDS['math.221'],
    WORDS['math.222'],
    WORDS['math.223'],
    WORDS['math.224'],
    WORDS['math.225'],
    WORDS['math.226']] });
