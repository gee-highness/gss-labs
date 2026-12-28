PL.lab({ id: 'photo', area: 'waves', title: WORDS['physics.676'],
  about: WORDS['physics.677'],
  safety: WORDS['physics.678'],
  leaves: WORDS['physics.679'],
  in: [['metal', WORDS['physics.680'], ['sodium', 'zinc', 'calcium', 'copper', 'your own']], ['W', WORDS['physics.681'], 6.9, 0.5, 20, 0.1], ['f', WORDS['physics.682'], 12, 1, 100, 0.1], ['bright', 'Brightness', ['dim', 'bright']]],
  only: { W: ['your own'] },
  run: v => { const { f } = PL.u, h = 6.63e-34, W = (v.metal === 'your own' ? v.W : { sodium: 3.8, zinc: 6.9, calcium: 4.6, copper: 7.5 }[v.metal]) * 1e-19, E = h * v.f * 1e14, K = E - W, f0 = W / h, xs = PL.u.range(0, Math.max(v.f, f0 / 1e14) * 1.3, 40);
    return { say: [WORDS['physics.683'] + f(E / 1e-19, 3) + ' × 10⁻¹⁹ J.', WORDS['physics.684'] + f(f0 / 1e14, 2) + ' × 10¹⁴ Hz.', K > 0 ? WORDS['physics.685'] + f(K / 1e-19, 3) + ' × 10⁻¹⁹ J.' : WORDS['physics.686'], K > 0 ? (v.bright === 'bright' ? WORDS['physics.687'] : WORDS['physics.688']) : WORDS['physics.689']],
      line: { series: [{ name: 'Greatest kinetic energy in 10⁻¹⁹ J', xs, ys: xs.map(x => Math.max(0, (h * x * 1e14 - W) / 1e-19)) }], o: { xlabel: WORDS['physics.690'], label: WORDS['physics.691'], ymin: 0 } } };
  },
  steps: [WORDS['physics.692'], WORDS['physics.693'], WORDS['physics.694'], WORDS['physics.695'], WORDS['physics.696']],
  cp: [[WORDS['physics.697'], [WORDS['physics.698'], WORDS['physics.699'], WORDS['physics.700'], WORDS['physics.701']]], [WORDS['physics.702'], ['frequency', 'brightness', WORDS['physics.703'], 'direction']]],
  qs: [WORDS['physics.704'],
    WORDS['physics.705'],
    WORDS['physics.706'],
    WORDS['physics.707'],
    WORDS['physics.708']] });
