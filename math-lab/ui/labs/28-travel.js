ML.lab({ id: 'travel', area: 'meas', title: WORDS['math.692'],
  about: WORDS['math.693'],
  in: [['v', WORDS['math.694'], 20, 1, 100], ['t1', WORDS['math.695'], 10, 1, 1000], ['t2', WORDS['math.696'], 30, 0, 1000], ['t3', WORDS['math.697'], 5, 1, 1000]],
  run: v => { const { f } = ML.u, { v: V, t1, t2, t3 } = v, T = t1 + t2 + t3, s = V * (t1 / 2 + t2 + t3 / 2);
    return { say: ['Acceleration: ' + f(V / t1, 3) + ' m/s². Deceleration: ' + f(V / t3, 3) + ' m/s².', WORDS['math.698'] + f(s, 1) + ' m.', WORDS['math.699'] + f(s / T, 2) + WORDS['math.700'] + f(s / T * 3.6, 2) + ' km/h.'],
      line: { series: [{ name: 'Speed in m/s', xs: [0, t1, t1 + t2, T], ys: [0, V, V, 0] }], o: { xlabel: WORDS['math.701'], label: WORDS['math.702'], ymin: 0, xmax: T } } };
  },
  steps: [WORDS['math.703'], WORDS['math.704'], WORDS['math.705'], WORDS['math.706'], WORDS['math.707']],
  cp: [[WORDS['math.708'], ['75 km/h', '300 km/h', '152 km/h', '50 km/h']], [WORDS['math.709'], [WORDS['math.710'], WORDS['math.711'], WORDS['math.712'], WORDS['math.713']]]],
  qs: [WORDS['math.714'],
    WORDS['math.715'],
    WORDS['math.716'],
    WORDS['math.717'],
    WORDS['math.718'],
    WORDS['math.719'],
    WORDS['math.720'],
    WORDS['math.721'],
    WORDS['math.722'],
    WORDS['math.723']] });
