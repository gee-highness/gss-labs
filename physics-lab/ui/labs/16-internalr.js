PL.lab({ id: 'internalr', area: 'elec', title: WORDS['physics.569'],
  about: WORDS['physics.570'],
  safety: WORDS['physics.571'],
  leaves: WORDS['physics.572'],
  in: [['emf', WORDS['physics.573'], 12, 0.5, 48, 0.1], ['r', WORDS['physics.574'], 1, 0.01, 20, 0.01], ['R', WORDS['physics.575'], 5, 0.1, 10000, 0.1]],
  run: v => { const { f, range } = PL.u, s = PL.sim.circuit([{ id: 'V', type: 'V', a: 'e', b: 'n', value: v.emf }, { id: 'r', type: 'R', a: 'e', b: 'p', value: v.r }, { id: 'R', type: 'R', a: 'p', b: 'n', value: v.R }]), I = s.i.R, V = s.v.p, max = v.emf / v.r, xs = range(0, max, 20);
    return { say: ['Current I = ε ÷ (R + r) = ' + f(v.emf, 2) + ' ÷ ' + f(v.R + v.r, 2) + ' = ' + f(I, 3) + ' A.', WORDS['physics.576'] + f(V, 2) + ' V.', WORDS['physics.577'] + f(I * v.r, 2) + WORDS['physics.578'], WORDS['physics.579']],
      line: { series: [{ name: 'Terminal voltage in V', xs, ys: xs.map(i => v.emf - i * v.r) }], o: { xlabel: WORDS['physics.362'], label: WORDS['physics.580'], ymin: 0 } } };
  },
  steps: [WORDS['physics.581'], WORDS['physics.582'], WORDS['physics.583'], WORDS['physics.584'], WORDS['physics.585'], WORDS['physics.586']],
  cp: [[WORDS['physics.587'], [WORDS['physics.588'], WORDS['physics.589'], WORDS['physics.590'], WORDS['physics.591']]], [WORDS['physics.592'], ['smaller', 'larger', WORDS['physics.371'], WORDS['physics.593']]]],
  qs: [WORDS['physics.594'],
    WORDS['physics.595'],
    WORDS['physics.596'],
    WORDS['physics.597'],
    WORDS['physics.598']] });
