ML.lab({ id: 'matrices', area: 'alg', title: 'Matrices',
  about: WORDS['math.831'],
  in: [['a', WORDS['math.832'], 2, -100, 100], ['b', WORDS['math.833'], 1, -100, 100], ['c', WORDS['math.834'], 5, -100, 100], ['d', WORDS['math.835'], 3, -100, 100], ['e', WORDS['math.836'], 0, -100, 100], ['g', WORDS['math.837'], -1, -100, 100], ['h', WORDS['math.838'], 1, -100, 100], ['i', WORDS['math.839'], 0, -100, 100]],
  run: v => { const { f, frac } = ML.u, { a, b, c, d, e, g, h, i } = v, det = a * d - b * c, M = r => '[' + r[0] + '  ' + r[1] + ' ; ' + r[2] + '  ' + r[3] + ']';
    const n = x => f(x);
    return { say: [WORDS['math.840'], WORDS['math.841'] + f(det) + '.', det ? 'A⁻¹ = ' + M([frac(d, det), frac(-b, det), frac(-c, det), frac(a, det)]) : WORDS['math.842']],
      table: { head: ['Work', 'Answer'], rows: [['A + B', M([a + e, b + g, c + h, d + i].map(n))], ['A − B', M([a - e, b - g, c - h, d - i].map(n))], ['3A', M([3 * a, 3 * b, 3 * c, 3 * d].map(n))], ['AB', M([a * e + b * h, a * g + b * i, c * e + d * h, c * g + d * i].map(n))], ['BA', M([e * a + g * c, e * b + g * d, h * a + i * c, h * b + i * d].map(n))], [WORDS['math.843'], '(' + f(a) + ' ; ' + f(c) + ')']] } };
  },
  steps: [WORDS['math.844'], WORDS['math.845'], WORDS['math.846'], WORDS['math.847'], WORDS['math.848'], WORDS['math.849']],
  cp: [[WORDS['math.850'], ['1', '11', '−1', '6']], ['[1 0 ; 0 1] is called the', [WORDS['math.851'], WORDS['math.852'], WORDS['math.853'], WORDS['math.854']]]],
  qs: [WORDS['math.855'],
    WORDS['math.856'],
    WORDS['math.857'],
    WORDS['math.858'],
    WORDS['math.859'],
    WORDS['math.860'],
    WORDS['math.861'],
    WORDS['math.862'],
    WORDS['math.863']] });
