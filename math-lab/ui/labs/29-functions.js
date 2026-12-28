ML.lab({ id: 'functions', area: 'alg', title: WORDS['math.724'],
  about: WORDS['math.725'],
  in: [['kind', 'Function', [WORDS['math.726'], 'exponential aˣ']], ['a', 'a', 2, -10, 10, 'any'], ['b', WORDS['math.727'], 3, -20, 20, 'any'], ['x', 'Input x', 4, -20, 20, 'any']],
  run: v => { const { f, need, range, term } = ML.u, { kind, a, b, x } = v, exp = kind === 'exponential aˣ';
    if (exp) need(a > 0 && a !== 1, WORDS['math.728']); else need(a !== 0, WORDS['math.729']);
    const F = t => exp ? a ** t : a * t + b, G = t => exp ? Math.log(t) / Math.log(a) : (t - b) / a;
    const say = ['f(' + f(x) + ') = ' + f(F(x), 4) + '.', exp ? WORDS['math.730'] + f(a) + ' of x.' : 'Inverse: f⁻¹(x) = (x ' + (b < 0 ? '+ ' + f(-b) : '− ' + f(b)) + ') ÷ ' + f(a) + '.', exp ? (x > 0 ? WORDS['math.731'] + f(a) + ' of ' + f(x) + ' = ' + f(G(x), 4) + '.' : WORDS['math.732']) : 'f(f(' + f(x) + ')) = ' + f(F(F(x)), 4) + '.'];
    return { say, svg: { box: [-8, -8, 8, 8], grid: true, alt: WORDS['math.733'], items: [['line', -8, -8, 8, 8, 'd'], ['path', range(-8, 8, 160).map(t => [t, F(t)])], ['path', range(exp ? 0.001 : -8, 8, 320).map(t => [t, G(t)]), 'l']] } };
  },
  steps: [WORDS['math.734'], WORDS['math.735'], WORDS['math.736'], WORDS['math.737'], WORDS['math.738'], WORDS['math.739']],
  cp: [[WORDS['math.740'], ['(x − 3)/2', '(x + 3)/2', '2x − 3', '1/(2x + 3)']], ['log₂ 32 =', ['5', '16', '64', '4']]],
  qs: [WORDS['math.741'],
    WORDS['math.742'],
    WORDS['math.743'],
    WORDS['math.744'],
    WORDS['math.745'],
    WORDS['math.746'],
    WORDS['math.747'],
    WORDS['math.748'],
    WORDS['math.749']] });
