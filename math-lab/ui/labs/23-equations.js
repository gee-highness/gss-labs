ML.lab({ id: 'equations', area: 'alg', title: WORDS['math.551'],
  about: WORDS['math.552'],
  in: [['a', 'a', 3, -1000, 1000], ['b', 'b', 2, -1000, 1000], ['c', 'c', 0, -1000, 1000], ['d', 'd', 14, -1000, 1000]],
  run: v => { const { f, frac, term } = ML.u, { a, b, c, d } = v, side = (p, q) => (term(p, 'x', true) + (p ? term(q, '') : f(q))) || '0';
    const A = a - c, B = d - b, say = [side(a, b) + ' = ' + side(c, d)];
    if (!A) say.push(B ? WORDS['math.553'] : WORDS['math.554']);
    else say.push(WORDS['math.555'] + term(A, 'x', true) + ' = ' + f(B), WORDS['math.556'] + f(A) + ': x = ' + frac(B, A), WORDS['math.557'] + f((a * B) / A + b, 4) + '.');
    return { say };
  },
  steps: [WORDS['math.558'], WORDS['math.559'], WORDS['math.560'], WORDS['math.561'], WORDS['math.562'], WORDS['math.563']],
  cp: [['Solve 3x + 2 = 14.', ['x = 4', 'x = 12', 'x = 16/3', 'x = 6']], [WORDS['math.564'], ['t = (v − u)/a', 't = v − u − a', 't = (v + u)/a', 't = a(v − u)']]],
  qs: [WORDS['math.565'],
    WORDS['math.566'],
    WORDS['math.567'],
    WORDS['math.568'],
    WORDS['math.569'],
    WORDS['math.570'],
    WORDS['math.571'],
    WORDS['math.572'],
    WORDS['math.573'],
    WORDS['math.574'],
    WORDS['math.575'],
    WORDS['math.576'],
    WORDS['math.577'],
    WORDS['math.578'],
    WORDS['math.579']] });
