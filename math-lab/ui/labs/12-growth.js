ML.lab({ id: 'growth', area: 'num', title: WORDS['math.285'],
  about: WORDS['math.286'],
  in: [['P', WORDS['math.287'], 1000, 1, 10000000, 'any'], ['r', WORDS['math.288'], 10, 0, 90, 'any'], ['n', 'Years', 8, 1, 60], ['how', 'Model', ['compound growth', 'simple growth', 'reducing balance decay', WORDS['math.289']]], ['m', WORDS['math.290'], ['1', '2', '4', '12']]],
  run: v => { const { f } = ML.u, { P, n, how } = v, i = v.r / 100, m = +v.m;
    const A = t => how === 'compound growth' ? P * (1 + i / m) ** (m * t) : how === 'simple growth' ? P * (1 + i * t) : how === 'reducing balance decay' ? P * (1 - i) ** t : Math.max(0, P * (1 - i * t));
    const xs = Array.from({ length: n + 1 }, (_, t) => t), say = ['After ' + n + ' years: ' + f(A(n), 2) + '.'];
    if (how === 'compound growth') { say.push(WORDS['math.291'] + f(((1 + i / m) ** m - 1) * 100, 3) + '%.'); if (i > 0) say.push(WORDS['math.292'] + f(Math.log(2) / (m * Math.log(1 + i / m)), 2) + WORDS['math.293']); }
    return { say, line: { series: [{ name: 'Amount', xs, ys: xs.map(A) }], o: { xlabel: 'Years', label: WORDS['math.294'], ymin: 0, xmax: n } } };
  },
  steps: [WORDS['math.295'], WORDS['math.296'], WORDS['math.297'], WORDS['math.298'], WORDS['math.299']],
  cp: [[WORDS['math.300'], ['R1 210', 'R1 200', 'R1 100', 'R1 020']], [WORDS['math.301'], [WORDS['math.289'], 'reducing balance decay', 'compound growth', WORDS['math.302']]]],
  qs: [WORDS['math.303'],
    WORDS['math.304'],
    WORDS['math.305'],
    WORDS['math.306'],
    WORDS['math.307'],
    WORDS['math.308'],
    WORDS['math.309'],
    WORDS['math.310'],
    WORDS['math.311'],
    WORDS['math.312']] });
