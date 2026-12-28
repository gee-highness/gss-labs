CL.lab({ id: 'idealgas', area: 'atom', title: WORDS['chemistry.564'],
  about: WORDS['chemistry.565'],
  safety: WORDS['chemistry.566'],
  leaves: WORDS['chemistry.567'],
  in: [['n', WORDS['chemistry.568'], 1, 0.01, 100, 0.1], ['T', WORDS['chemistry.569'], 273, 1, 3000, 1], ['V', WORDS['chemistry.570'], 22.4, 0.1, 10000, 0.1]],
  run: v => { const { f, range } = CL.u, R = 8.31, P = V => v.n * R * v.T / (V / 1000) / 1000, p = P(v.V), vol = v.n * R * v.T / 101300 * 1000, xs = range(v.V * 0.5, v.V * 3, 40);
    return { say: [WORDS['chemistry.571'] + f(+p.toPrecision(4)) + ' kPa.', WORDS['chemistry.572'] + f(+vol.toPrecision(3)) + ' dm³.', p > 1000 || v.T < 150 ? WORDS['chemistry.573'] : WORDS['chemistry.574']],
      line: { series: [{ name: 'Pressure in kPa', xs, ys: xs.map(P) }], o: { xlabel: WORDS['chemistry.570'], label: WORDS['chemistry.575'], ymin: 0 } } };
  },
  steps: [WORDS['chemistry.576'], WORDS['chemistry.577'], WORDS['chemistry.578'], WORDS['chemistry.579'], WORDS['chemistry.580']],
  cp: [[WORDS['chemistry.581'], [WORDS['chemistry.582'], WORDS['chemistry.583'], WORDS['chemistry.584'], WORDS['chemistry.585']]], [WORDS['chemistry.586'], ['273 K', '0 K', '100 K', '−273 K']]],
  qs: [WORDS['chemistry.587'],
    WORDS['chemistry.588'],
    WORDS['chemistry.589'],
    WORDS['chemistry.590'],
    WORDS['chemistry.591'],
    WORDS['chemistry.592']] });
