PL.lab({ id: 'reflect', area: 'waves', title: WORDS['physics.819'],
  about: WORDS['physics.820'],
  safety: WORDS['physics.821'],
  leaves: WORDS['physics.822'],
  in: [['g', WORDS['physics.823'], 35, 1, 90, 1], ['d', WORDS['physics.824'], 20, 1, 500, 1]],
  run: v => { const { f } = PL.u, i = 90 - v.g, R = i * Math.PI / 180, t = PL.sim.trace([-5 * Math.sin(R), 5 * Math.cos(R)], [Math.sin(R), -Math.cos(R)], [{ type: 'mirror', p: [-10, 0], q: [10, 0] }], { reach: 5 }), end = t.points[t.points.length - 1];
    return { say: [WORDS['physics.825'] + v.g + '° = ' + f(i, 0) + '°.', WORDS['physics.826'] + f(i, 0) + WORDS['physics.827'], WORDS['physics.797'] + f(v.d, 0) + WORDS['physics.828'] + f(2 * v.d, 0) + WORDS['physics.829'], WORDS['physics.830']],
      svg: { box: [-6, -2, 6, 6], alt: WORDS['physics.831'], items: [['line', -6, 0, 6, 0, 'a'], ['line', 0, 0, 0, 5.5, 'd'], ['line', t.points[0][0], t.points[0][1], 0, 0, 'l'], ['line', 0, 0, end[0], end[1], 'l'], ['text', 0.9, 5.4, 'normal'], ['text', 4, -1, 'mirror']] } };
  },
  steps: [WORDS['physics.832'], WORDS['physics.833'], WORDS['physics.834'], WORDS['physics.835'], WORDS['physics.836']],
  cp: [[WORDS['physics.837'], ['normal', 'mirror', 'floor', 'eye']], [WORDS['physics.838'], [WORDS['physics.839'], WORDS['physics.840'], WORDS['physics.841'], WORDS['physics.842']]]],
  qs: [WORDS['physics.843'],
    WORDS['physics.844'],
    WORDS['physics.845'],
    WORDS['physics.846'],
    WORDS['physics.847']] });
