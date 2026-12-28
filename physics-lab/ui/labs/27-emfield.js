PL.lab({ id: 'emfield', area: 'elec', title: WORDS['physics.977'],
  about: WORDS['physics.978'],
  safety: WORDS['physics.979'],
  leaves: WORDS['physics.980'],
  in: [['shape', WORDS['physics.981'], ['straight wire', WORDS['physics.982']]], ['I', WORDS['physics.362'], 10, 0, 100, 0.1], ['r', WORDS['physics.983'], 5, 0.1, 100, 0.1], ['N', WORDS['physics.602'], 200, 1, 10000, 1], ['L', WORDS['physics.984'], 10, 1, 200, 0.5], ['core', WORDS['physics.985'], ['air', WORDS['physics.986']]]],
  only: { r: ['straight wire'], N: [WORDS['physics.982']], L: [WORDS['physics.982']], core: [WORDS['physics.982']] },
  run: v => { const { f } = PL.u, mu = 4e-7 * Math.PI;
    if (v.shape === 'straight wire') { const B = mu * v.I / (2 * Math.PI * v.r / 100); return { say: ['B = μ₀I ÷ 2πr = ' + f(B / 1e-5, 3) + ' × 10⁻⁵ T.', WORDS['physics.987'], WORDS['physics.988']],
      line: { series: [{ name: 'B in 10⁻⁵ T', xs: PL.u.range(1, 20, 40), ys: PL.u.range(1, 20, 40).map(r => mu * v.I / (2 * Math.PI * r / 100) / 1e-5) }], o: { xlabel: WORDS['physics.989'], label: WORDS['physics.990'], ymin: 0 } } }; }
    const B = mu * v.N * v.I / (v.L / 100) * (v.core === 'air' ? 1 : 200);
    return { say: [WORDS['physics.991'] + f(B, 4) + ' T.', WORDS['physics.992'], WORDS['physics.993'], WORDS['physics.994']] };
  },
  steps: [WORDS['physics.995'], WORDS['physics.996'], WORDS['physics.997'], WORDS['physics.998'], WORDS['physics.999']],
  cp: [[WORDS['physics.1000'], ['circles', WORDS['physics.1001'], WORDS['physics.1002'], 'none']], [WORDS['physics.1003'], [WORDS['physics.1004'], WORDS['physics.1005'], WORDS['physics.1006'], WORDS['physics.1007']]]],
  qs: [WORDS['physics.1008'],
    WORDS['physics.1009'],
    WORDS['physics.1010'],
    WORDS['physics.1011'],
    WORDS['physics.1012']] });
