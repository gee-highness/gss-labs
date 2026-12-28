PL.lab({ id: 'transformer', area: 'elec', title: WORDS['physics.900'],
  about: WORDS['physics.901'],
  safety: WORDS['physics.902'],
  leaves: WORDS['physics.903'],
  in: [['Vp', WORDS['physics.904'], 230, 1, 400000, 1], ['Np', WORDS['physics.905'], 1000, 1, 100000, 1], ['Ns', WORDS['physics.906'], 50, 1, 100000, 1], ['P', WORDS['physics.907'], 100, 1, 100000, 1], ['kV', WORDS['physics.908'], 11, 0.4, 765, 0.1], ['R', WORDS['physics.909'], 5, 0.1, 100, 0.1], ['supply', 'Supply', [WORDS['physics.910'], WORDS['physics.911']]]],
  run: v => { const { f } = PL.u; if (v.supply.startsWith('steady')) return { say: [WORDS['physics.912']] };
    const Vs = v.Vp * v.Ns / v.Np, I = v.P / v.kV, loss = I * I * v.R;
    return { say: [WORDS['physics.913'] + f(Vs, 2) + WORDS['physics.914'] + (Vs > v.Vp ? 'up' : 'down') + ' transformer.', WORDS['physics.915'] + f(I, 2) + ' A.', WORDS['physics.916'] + f(loss, 0) + ' W' + (loss < v.P * 1000 ? WORDS['physics.917'] + f(loss / (v.P * 1000) * 100, 2) + WORDS['physics.918'] : '. That is more than the power sent, so this line cannot carry it.'), WORDS['physics.919']],
      bars: { label: WORDS['physics.920'], cats: [WORDS['physics.921'], WORDS['physics.922']], series: [{ name: 'Loss in W', values: [loss, loss / 100] }] } };
  },
  steps: [WORDS['physics.923'], WORDS['physics.924'], WORDS['physics.925'], WORDS['physics.926'], WORDS['physics.927']],
  cp: [[WORDS['physics.928'], [WORDS['physics.929'], WORDS['physics.930'], WORDS['physics.931'], WORDS['physics.661']]], [WORDS['physics.932'], [WORDS['physics.933'], WORDS['physics.934'], WORDS['physics.935'], WORDS['physics.936']]]],
  qs: [WORDS['physics.937'],
    WORDS['physics.938'],
    WORDS['physics.939'],
    WORDS['physics.940'],
    WORDS['physics.941'],
    WORDS['physics.942']] });
