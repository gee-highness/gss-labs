ML.lab({ id: 'circlegeom', area: 'geo', title: WORDS['math.1079'],
  about: WORDS['math.1080'],
  in: [['a', WORDS['math.1081'], 1, -20, 20], ['b', WORDS['math.1082'], 2, -20, 20], ['r', 'Radius', 5, 1, 30, 'any'], ['t', WORDS['math.1083'], 53, 0, 360]],
  run: v => { const { f, term } = ML.u, { a, b, r, t } = v, br = (n, s) => n ? '(' + s + (n > 0 ? ' − ' : ' + ') + f(Math.abs(n)) + ')²' : s + '²';
    const c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180), x = a + r * c, y = b + r * s, flat = Math.abs(s) < 1e-9, up = Math.abs(c) < 1e-9;
    const tan = flat ? 'x = ' + f(x, 2) : up ? 'y = ' + f(y, 2) : (() => { const m = -c / s, k = y - m * x; return 'y = ' + term(+m.toFixed(2), 'x', true) + (Math.abs(k) > 0.005 ? term(+k.toFixed(2), '') : ''); })();
    const w = r * 1.6;
    return { say: ['Equation: ' + br(a, 'x') + ' + ' + br(b, 'y') + ' = ' + f(r * r, 3) + '.', WORDS['math.1084'] + f(x, 2) + ' ; ' + f(y, 2) + WORDS['math.1085'] + tan + '.', WORDS['math.1086']],
      svg: { box: [a - w, b - w, a + w, b + w], grid: true, alt: WORDS['math.1087'], items: [['circle', a, b, r, 'a'], ['line', a, b, x, y], ['line', x + w * s, y - w * c, x - w * s, y + w * c, 'd'], ['dot', a, b], ['dot', x, y]] } };
  },
  steps: [WORDS['math.1088'], WORDS['math.1089'], WORDS['math.1090'], WORDS['math.1091'], WORDS['math.1092']],
  cp: [[WORDS['math.1093'], ['(3 ; −1)', '(−3 ; 1)', '(3 ; 1)', '(16 ; 0)']], [WORDS['math.1094'], ['7', '49', '24.5', '14']]],
  qs: [WORDS['math.1095'],
    WORDS['math.1096'],
    WORDS['math.1097'],
    WORDS['math.1098']] });
