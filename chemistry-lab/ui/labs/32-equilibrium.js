CL.lab({ id: 'equilibrium', area: 'react', title: WORDS['chemistry.881'],
  about: WORDS['chemistry.882'],
  safety: WORDS['chemistry.883'], haz: [WORDS['chemistry.884']],
  leaves: WORDS['chemistry.885'],
  in: [['what', 'Change', ['add SO₂', 'remove SO₃', 'raise the pressure', 'raise the temperature', 'add a catalyst', 'lower the temperature', 'lower the pressure']]],
  run: v => { const R = { 'add SO₂': [1, WORDS['chemistry.886'], 'same'], 'remove SO₃': [1, WORDS['chemistry.887'], 'same'], 'raise the pressure': [1, WORDS['chemistry.888'], 'same'], 'lower the pressure': [-1, WORDS['chemistry.889'], 'same'], 'raise the temperature': [-1, WORDS['chemistry.890'], 'smaller'], 'lower the temperature': [1, WORDS['chemistry.891'], 'larger'], 'add a catalyst': [0, WORDS['chemistry.892'], 'same'] }[v.what];
    const [d, why, K] = R;
    return { say: [(d > 0 ? WORDS['chemistry.893'] : d < 0 ? WORDS['chemistry.894'] : WORDS['chemistry.895']) + ' ' + why, WORDS['chemistry.896'] + (K === 'same' ? WORDS['chemistry.897'] : WORDS['chemistry.898'] + K + '.')] };
  },
  steps: [WORDS['chemistry.899'], WORDS['chemistry.900'], WORDS['chemistry.901'], WORDS['chemistry.902'], WORDS['chemistry.903'], WORDS['chemistry.904']],
  cp: [[WORDS['chemistry.905'], [WORDS['chemistry.906'], WORDS['chemistry.907'], WORDS['chemistry.908'], WORDS['chemistry.909']]], [WORDS['chemistry.910'], [WORDS['chemistry.911'], WORDS['chemistry.912'], WORDS['chemistry.913'], WORDS['chemistry.914']]]],
  qs: [WORDS['chemistry.915'],
    WORDS['chemistry.916'],
    WORDS['chemistry.917'],
    WORDS['chemistry.918'],
    WORDS['chemistry.919'],
    WORDS['chemistry.920'],
    WORDS['chemistry.921']] });
