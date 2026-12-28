ML.lab({ id: 'money', area: 'num', title: WORDS['math.254'],
  about: WORDS['math.255'],
  in: [['c', WORDS['math.256'], 200, 0, 10000000, 'any'], ['s', WORDS['math.257'], 250, 0, 10000000, 'any'], ['vat', WORDS['math.258'], 15, 0, 100, 'any'], ['r', WORDS['math.259'], 8, 0, 100, 'any'], ['t', 'Years', 3, 0, 100], ['ex', WORDS['math.260'], 18, 0.01, 10000, 'any']],
  run: v => { const { f } = ML.u, { c, s, vat, r, t, ex } = v, p = s - c, I = c * r * t / 100;
    return { say: [(p >= 0 ? 'Profit: ' + f(p, 2) : 'Loss: ' + f(-p, 2)) + (c ? WORDS['math.261'] + f(Math.abs(p) / c * 100, 2) + WORDS['math.262'] : '.')],
      table: { head: ['Work', 'Answer'], rows: [[WORDS['math.263'], f(s * vat / 100, 2)], [WORDS['math.264'], f(s * (1 + vat / 100), 2)], [WORDS['math.265'], f(I, 2)], [WORDS['math.266'], f(c + I, 2)], [WORDS['math.267'], f(s / ex, 2)]] } };
  },
  steps: [WORDS['math.268'], WORDS['math.269'], WORDS['math.270'], WORDS['math.271'], WORDS['math.272']],
  cp: [[WORDS['math.273'], ['R120', 'R40', 'R620', 'R1 200']], [WORDS['math.274'], ['R30', 'R34.50', 'R15', 'R200']]],
  qs: [WORDS['math.275'],
    WORDS['math.276'],
    WORDS['math.277'],
    WORDS['math.278'],
    WORDS['math.279'],
    WORDS['math.280'],
    WORDS['math.281'],
    WORDS['math.282'],
    WORDS['math.283'],
    WORDS['math.284']] });
