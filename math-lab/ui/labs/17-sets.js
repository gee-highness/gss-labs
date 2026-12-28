ML.lab({ id: 'sets', area: 'data', title: WORDS['math.406'],
  about: WORDS['math.407'],
  in: [['n', WORDS['math.408'], 30, 0, 100000], ['a', 'n(A)', 18, 0, 100000], ['b', 'n(B)', 12, 0, 100000], ['ab', 'n(A ∩ B)', 5, 0, 100000]],
  run: v => { const { f, need } = ML.u, { n, a, b, ab } = v; need(ab <= a && ab <= b, WORDS['math.409']); const none = n - (a + b - ab); need(none >= 0, WORDS['math.410']);
    return { say: ['n(A ∪ B) = ' + f(a) + ' + ' + f(b) + ' − ' + f(ab) + ' = ' + f(a + b - ab) + '.', WORDS['math.411'] + f(none) + '.'],
      svg: { box: [0, 0, 10, 6], alt: WORDS['math.412'], items: [['rect', 0.2, 0.2, 9.6, 5.6, 'l'], ['circle', 3.8, 3, 2.3, 'l'], ['circle', 6.2, 3, 2.3, 'l'], ['text', 2.3, 2.8, f(a - ab)], ['text', 5, 2.8, f(ab)], ['text', 7.7, 2.8, f(b - ab)], ['text', 2.2, 5.1, 'A'], ['text', 7.8, 5.1, 'B'], ['text', 9, 0.6, f(none)]] } };
  },
  steps: [WORDS['math.413'], WORDS['math.414'], WORDS['math.415'], WORDS['math.416'], WORDS['math.417']],
  cp: [[WORDS['math.418'], ['12', '14', '16', '10']], [WORDS['math.419'], [WORDS['math.420'], WORDS['math.421'], WORDS['math.422'], WORDS['math.423']]]],
  qs: [WORDS['math.424'],
    WORDS['math.425'],
    WORDS['math.426'],
    WORDS['math.427'],
    WORDS['math.428'],
    WORDS['math.429']] });
