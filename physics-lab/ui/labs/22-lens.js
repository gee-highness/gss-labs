PL.lab({ id: 'lens', area: 'waves', title: WORDS['physics.781'],
  about: WORDS['physics.782'],
  safety: WORDS['physics.783'],
  leaves: WORDS['physics.784'],
  in: [['what', WORDS['physics.785'], [WORDS['physics.786'], 'the eye']], ['type', 'Lens', ['converging', 'diverging']], ['F', WORDS['physics.787'], 10, 1, 200, 0.5], ['u', WORDS['physics.788'], 30, 1, 1000, 0.5], ['sight', 'Eyesight', ['normal', 'short sight', 'long sight']]],
  only: { type: [WORDS['physics.786']], F: [WORDS['physics.786']], u: [WORDS['physics.786']], sight: ['the eye'] },
  run: v => { const { f } = PL.u;
    if (v.what === 'the eye') return { say: { normal: [WORDS['physics.789']], 'short sight': [WORDS['physics.790'], WORDS['physics.791']], 'long sight': [WORDS['physics.792'], WORDS['physics.793']] }[v.sight] };
    const F = v.type === 'converging' ? v.F : -v.F, inv = 1 / F - 1 / v.u;
    if (Math.abs(inv) < 1e-12) return { say: [WORDS['physics.794']] };
    const d = 1 / inv, m = -d / v.u, real = d > 0, size = Math.abs(Math.abs(m) - 1) < 1e-9 ? WORDS['physics.795'] : Math.abs(m) > 1 ? 'enlarged' : 'diminished', hi = 3, W = Math.max(v.u, Math.abs(d), Math.abs(F)) * 1.15, H = Math.max(4, Math.abs(m) * hi) * 1.3;
    return { say: [WORDS['physics.796'] + f(d, 2) + ' cm.', WORDS['physics.797'] + (real ? WORDS['physics.798'] : WORDS['physics.799']) + ' and ' + size + '. Magnification = ' + f(Math.abs(m), 2) + '.', real ? WORDS['physics.800'] : WORDS['physics.801']],
      svg: { box: [-W, -H, W, H], tall: 280, alt: WORDS['physics.802'], items: [['line', -W, 0, W, 0, 'x'], ['line', 0, -H * 0.9, 0, H * 0.9, 'a'], ['line', -v.u, 0, -v.u, hi, 'l'], ['text', -v.u, -H * 0.15, 'object'], ['line', d, 0, d, m * hi, 'd'], ['text', d, H * 0.8, 'image'], ['dot', Math.abs(F), 0], ['dot', -Math.abs(F), 0], ['line', -v.u, hi, 0, hi, 'l'], ['line', 0, hi, W, hi - hi * W / F, 'l'], ['line', -v.u, hi, W, -hi * W / v.u, 'l'], ...(real ? [] : [['line', 0, hi, d, m * hi, 'd'], ['line', -v.u, hi, d, m * hi, 'd']])] } };
  },
  steps: [WORDS['physics.803'], WORDS['physics.804'], WORDS['physics.805'], WORDS['physics.806'], WORDS['physics.807'], WORDS['physics.808']],
  cp: [[WORDS['physics.809'], ['real', 'virtual', 'upright', 'imaginary']], [WORDS['physics.810'], [WORDS['physics.811'], WORDS['physics.812'], WORDS['physics.813'], 'prism']]],
  qs: [WORDS['physics.814'],
    WORDS['physics.815'],
    WORDS['physics.816'],
    WORDS['physics.817'],
    WORDS['physics.818']] });
