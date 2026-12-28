ML.lab({ id: 'transforms', area: 'geo', title: WORDS['math.1099'],
  about: WORDS['math.1100'],
  in: [['t', 'Transformation', ['reflect in the y-axis', 'reflect in the x-axis', 'reflect in y = x', 'reflect in y = −x', 'rotate 90° anticlockwise', 'rotate 180°', 'rotate 90° clockwise', 'translate', 'enlarge', 'reflect in the y-axis, then translate']], ['a', WORDS['math.1101'], 3, -10, 10], ['b', WORDS['math.1102'], -2, -10, 10], ['k', WORDS['math.1103'], 2, -3, 3, 'any']],
  run: v => { const { f, need } = ML.u, { t, a, b, k } = v, A = [[1, 1], [4, 1], [1, 3]];
    const F = { 'reflect in the y-axis': (x, y) => [-x, y], 'reflect in the x-axis': (x, y) => [x, -y], 'reflect in y = x': (x, y) => [y, x], 'reflect in y = −x': (x, y) => [-y, -x], 'rotate 90° anticlockwise': (x, y) => [-y, x], 'rotate 180°': (x, y) => [-x, -y], 'rotate 90° clockwise': (x, y) => [y, -x], translate: (x, y) => [x + a, y + b], enlarge: (x, y) => [k * x, k * y], 'reflect in the y-axis, then translate': (x, y) => [-x + a, y + b] }[t];
    if (t === 'enlarge') need(k !== 0, WORDS['math.1104']);
    const B = A.map(([x, y]) => F(x, y)), pt = p => '(' + f(p[0]) + ' ; ' + f(p[1]) + ')';
    const say = [t === 'enlarge' ? WORDS['math.1105'] + f(k) + WORDS['math.1106'] + f(k * k, 3) + '.' : WORDS['math.1107']];
    const m = Math.max(6, ...B.flat().map(Math.abs)) + 1;
    return { say, table: { head: ['Corner', 'Image'], rows: A.map((p, i) => [pt(p), pt(B[i])]) }, svg: { box: [-m, -m, m, m], grid: true, alt: WORDS['math.1108'], items: [['poly', A], ['poly', B, 'l'], ['text', 2, 1.7, 'object']] } };
  },
  steps: [WORDS['math.1109'], WORDS['math.1110'], WORDS['math.1111'], WORDS['math.1112'], WORDS['math.1113'], WORDS['math.1114']],
  cp: [[WORDS['math.1115'], ['(3 ; 2)', '(−2 ; 3)', '(2 ; −3)', '(−3 ; −2)']], [WORDS['math.1116'], ['4', '2', '1', '8']]],
  qs: [WORDS['math.1117'],
    WORDS['math.1118'],
    WORDS['math.1119'],
    WORDS['math.1120'],
    WORDS['math.1121'],
    WORDS['math.1122'],
    WORDS['math.1123'],
    WORDS['math.1124'],
    WORDS['math.1125'],
    WORDS['math.1126'],
    WORDS['math.1127'],
    WORDS['math.1128'],
    WORDS['math.1129']] });
