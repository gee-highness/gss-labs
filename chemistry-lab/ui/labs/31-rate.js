CL.lab({ id: 'rate', area: 'react', title: WORDS['chemistry.848'],
  about: WORDS['chemistry.849'],
  safety: WORDS['chemistry.850'], haz: [WORDS['chemistry.804'], 'hydrogen'],
  leaves: WORDS['chemistry.851'],
  in: [['T', WORDS['chemistry.172'], 20, 10, 60, 5], ['c', WORDS['chemistry.852'], 1, 0.5, 2, 0.5], ['size', WORDS['chemistry.853'], ['ribbon', 'powder', 'lumps']], ['cat', 'Catalyst', ['no', 'yes']], ['V', WORDS['chemistry.854'], 60, 10, 200, 10], ['t', WORDS['chemistry.855'], 30, 1, 600, 1]],
  run: v => { const { f, range } = CL.u, k = 0.046 * 2 ** ((v.T - 20) / 10) * v.c * { ribbon: 1, powder: 3, lumps: 0.4 }[v.size] * (v.cat === 'yes' ? 2 : 1);
    // the first 30 s of the default run collect the whole volume
    const end = 1.38 / k, vol = t => v.V * (t < end ? 1 - (1 - t / end) ** 2 : 1), xs = range(0, Math.max(end * 1.5, v.t), 60), at = vol(v.t);
    return { say: [WORDS['chemistry.856'] + f(v.t) + WORDS['chemistry.857'] + f(at, 1) + ' − 0) ÷ ' + f(v.t) + ' = ' + f(at / v.t, 2) + ' cm³/s.', WORDS['chemistry.858'] + f(end, 0) + ' s with ' + f(v.V) + WORDS['chemistry.859']],
      line: { series: [{ name: 'Gas in cm³', xs, ys: xs.map(vol) }], o: { xlabel: WORDS['chemistry.860'], label: WORDS['chemistry.861'], ymin: 0 } } };
  },
  steps: [WORDS['chemistry.862'], WORDS['chemistry.863'], WORDS['chemistry.864'], WORDS['chemistry.865'], WORDS['chemistry.866'], WORDS['chemistry.867']],
  cp: [[WORDS['chemistry.868'], [WORDS['chemistry.869'], WORDS['chemistry.870'], WORDS['chemistry.871'], WORDS['chemistry.872']]], [WORDS['chemistry.873'], ['2 cm³/s', '800 cm³/s', '0.5 cm³/s', '20 cm³/s']]],
  qs: [WORDS['chemistry.874'],
    WORDS['chemistry.875'],
    WORDS['chemistry.876'],
    WORDS['chemistry.877'],
    WORDS['chemistry.878'],
    WORDS['chemistry.879'],
    WORDS['chemistry.880']] });
