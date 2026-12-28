ML.lab({ id: 'circles', area: 'geo', title: WORDS['math.1052'],
  about: WORDS['math.1053'],
  in: [['c', WORDS['math.1054'], 100, 10, 170], ['p', WORDS['math.1055'], 270, 120, 420]],
  run: v => { const { f } = ML.u, { c } = v, a = 90 - c / 2, b = 90 + c / 2, at = d => [5 * Math.cos(d * Math.PI / 180), 5 * Math.sin(d * Math.PI / 180)];
    let p = v.p; const n = ((p % 360) + 360) % 360; if (n > a - 8 && n < b + 8) p = 270;
    const A = at(a), B = at(b), P = at(p);
    return { say: [WORDS['math.1056'] + f(c) + WORDS['math.1057'] + f(c / 2) + WORDS['math.1058'], WORDS['math.1059'] + f(180 - c / 2) + WORDS['math.1060'], WORDS['math.1061'] + f(c / 2) + '°.'],
      svg: { box: [-7, -6.5, 7, 6.5], alt: WORDS['math.1062'], items: [['circle', 0, 0, 5], ['line', 0, 0, A[0], A[1], 'a'], ['line', 0, 0, B[0], B[1], 'a'], ['line', A[0], A[1], B[0], B[1]], ['line', P[0], P[1], A[0], A[1]], ['line', P[0], P[1], B[0], B[1]], ['dot', 0, 0], ['text', A[0] * 1.15, A[1] * 1.15, 'A'], ['text', B[0] * 1.15, B[1] * 1.15, 'B'], ['text', P[0] * 1.15, P[1] * 1.15, 'P'], ['text', 0, -0.8, 'O']] } };
  },
  steps: [WORDS['math.1063'], WORDS['math.1064'], WORDS['math.1065'], WORDS['math.1066'], WORDS['math.1067'], WORDS['math.1068'], WORDS['math.1069']],
  cp: [[WORDS['math.1070'], ['50°', '100°', '200°', '80°']], [WORDS['math.1071'], ['90°', '180°', '45°', '60°']]],
  qs: [WORDS['math.1072'],
    WORDS['math.1073'],
    WORDS['math.1074'],
    WORDS['math.1075'],
    WORDS['math.1076'],
    WORDS['math.1077'],
    WORDS['math.1078']] });
