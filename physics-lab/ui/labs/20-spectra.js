PL.lab({ id: 'spectra', area: 'waves', title: WORDS['physics.709'],
  about: WORDS['physics.710'],
  leaves: WORDS['physics.711'],
  in: [['kind', 'Spectrum', ['emission', 'absorption']], ['hi', WORDS['physics.712'], ['3', '2', '4', '5', '6']], ['lo', WORDS['physics.713'], ['2', '1', '3']]],
  run: v => { const { f, need } = PL.u, a = +v.hi, b = +v.lo; need(a > b, WORDS['physics.714']); const E = n => -13.6 / (n * n), gap = E(a) - E(b), J = gap * 1.6e-19, nu = J / 6.63e-34, nm = 3e8 / nu * 1e9;
    const col = nm < 400 ? 'ultraviolet' : nm < 450 ? 'violet' : nm < 495 ? 'blue' : nm < 570 ? 'green' : nm < 590 ? 'yellow' : nm < 620 ? 'orange' : nm <= 750 ? 'red' : 'infrared';
    return { say: [WORDS['physics.715'] + f(E(a), 2) + WORDS['physics.716'] + f(E(b), 2) + WORDS['physics.717'] + f(gap, 2) + ' eV.', WORDS['physics.718'] + f(nu / 1e14, 2) + WORDS['physics.719'] + f(nm, 0) + ' nm (' + col + ').', v.kind === 'emission' ? WORDS['physics.720'] : WORDS['physics.721']],
      table: { head: ['Level', WORDS['physics.722']], rows: [1, 2, 3, 4, 5, 6].map(n => [n, f(E(n), 2)]) } };
  },
  steps: [WORDS['physics.723'], WORDS['physics.724'], WORDS['physics.725'], WORDS['physics.726'], WORDS['physics.727']],
  cp: [[WORDS['physics.728'], [WORDS['physics.729'], WORDS['physics.730'], WORDS['physics.731'], WORDS['physics.732']]], [WORDS['physics.733'], [WORDS['physics.734'], WORDS['physics.735'], WORDS['physics.736'], WORDS['physics.737']]]],
  qs: [WORDS['physics.738'],
    WORDS['physics.739'],
    WORDS['physics.740'],
    WORDS['physics.741']] });
