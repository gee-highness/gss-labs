ML.lab({ id: 'annuity', area: 'num', title: WORDS['math.313'],
  about: WORDS['math.314'],
  in: [['x', WORDS['math.315'], 100, 1, 1000000, 'any'], ['r', WORDS['math.316'], 12, 0.1, 60, 'any'], ['n', WORDS['math.317'], 12, 1, 600], ['loan', WORDS['math.318'], 100000, 1, 100000000, 'any']],
  run: v => { const { f } = ML.u, { x, n, loan } = v, i = v.r / 1200;
    const F = x * ((1 + i) ** n - 1) / i, P = x * (1 - (1 + i) ** -n) / i, pay = loan * i / (1 - (1 + i) ** -n);
    return { say: ['Saving ' + f(x, 2) + WORDS['math.319'] + n + WORDS['math.320'] + f(F, 2) + '.', WORDS['math.321'] + f(P, 2) + ' today.', WORDS['math.322'] + f(loan, 2) + WORDS['math.323'] + f(pay, 2) + ' a month.'],
      table: { head: ['Months', WORDS['math.315'], WORDS['math.324']], rows: [...new Set([n, n * 2, n * 3])].map(m => { const y = loan * i / (1 - (1 + i) ** -m); return [f(m), f(y, 2), f(y * m, 2)]; }) } };
  },
  steps: [WORDS['math.325'], WORDS['math.326'], WORDS['math.327'], WORDS['math.328'], WORDS['math.329']],
  cp: [[WORDS['math.330'], ['P = x(1 − (1 + i)⁻ⁿ) ÷ i', 'F = x((1 + i)ⁿ − 1) ÷ i', 'A = P(1 + in)', 'A = P(1 − i)ⁿ']], [WORDS['math.331'], [WORDS['math.332'], WORDS['math.333'], WORDS['math.334'], WORDS['math.335']]]],
  qs: [WORDS['math.336'],
    WORDS['math.337'],
    WORDS['math.338'],
    WORDS['math.339']] });
