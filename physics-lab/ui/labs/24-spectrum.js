PL.lab({ id: 'spectrum', area: 'waves', title: WORDS['physics.848'],
  about: WORDS['physics.849'],
  safety: WORDS['physics.850'],
  leaves: WORDS['physics.851'],
  in: [['band', 'Wave', ['your frequency', 'radio', 'microwave', 'infrared', 'visible', 'ultraviolet', 'X-rays', 'gamma rays']], ['m', WORDS['physics.852'], 1, 0.1, 999, 0.1], ['p', WORDS['physics.853'], 8, 3, 22, 1], ['colour', WORDS['physics.854'], ['red', 'green', 'blue', 'white', 'black']]],
  only: { m: ['your frequency'], p: ['your frequency'] },
  run: v => { const { f, sup } = PL.u, mid = { radio: 1e8, microwave: 2.4e9, infrared: 3e13, visible: 5e14, ultraviolet: 1.5e15, 'X-rays': 3e18, 'gamma rays': 3e20 }, nu = v.band === 'your frequency' ? v.m * 10 ** v.p : mid[v.band];
    const name = nu < 1e9 ? 'radio' : nu < 3e11 ? 'microwave' : nu < 4e14 ? 'infrared' : nu < 7.5e14 ? 'visible' : nu < 3e16 ? 'ultraviolet' : nu < 3e19 ? 'X-rays' : 'gamma rays';
    const info = { radio: [WORDS['physics.855'], WORDS['physics.856']], microwave: [WORDS['physics.857'], WORDS['physics.858']], infrared: [WORDS['physics.859'], WORDS['physics.860']], visible: [WORDS['physics.861'], WORDS['physics.862']], ultraviolet: [WORDS['physics.863'], WORDS['physics.864']], 'X-rays': [WORDS['physics.865'], WORDS['physics.866']], 'gamma rays': [WORDS['physics.867'], WORDS['physics.866']] }[name];
    const wl = 3e8 / nu, E = 6.63e-34 * nu, sci = x => { const e = Math.floor(Math.log10(x)); return f(x / 10 ** e, 3) + ' × 10' + sup(e); };
    return { say: [WORDS['physics.868'] + name + '.', 'Wavelength = c ÷ f = ' + (wl >= 0.01 && wl < 1e4 ? f(wl, 2) : sci(wl)) + ' m.', WORDS['physics.869'] + sci(E) + ' J.', 'Use: ' + info[0] + '. Risk: ' + info[1] + '.', name === 'ultraviolet' || name === 'X-rays' || name === 'gamma rays' ? WORDS['physics.870'] : WORDS['physics.871'], { red: WORDS['physics.872'], green: WORDS['physics.873'], blue: WORDS['physics.874'], white: WORDS['physics.875'], black: WORDS['physics.876'] }[v.colour]],
      table: { head: [WORDS['physics.877']], rows: ['radio', 'microwave', 'infrared', WORDS['physics.878'], 'ultraviolet', 'X-rays', 'gamma rays'].map(x => [x]) } };
  },
  steps: [WORDS['physics.879'], WORDS['physics.880'], WORDS['physics.881'], WORDS['physics.882'], WORDS['physics.883']],
  cp: [[WORDS['physics.884'], ['gamma rays', WORDS['physics.885'], 'microwaves', 'infrared']], [WORDS['physics.886'], ['speed', 'frequency', 'wavelength', WORDS['physics.887']]]],
  qs: [WORDS['physics.888'],
    WORDS['physics.889'],
    WORDS['physics.890'],
    WORDS['physics.891'],
    WORDS['physics.892'],
    WORDS['physics.893'],
    WORDS['physics.894'],
    WORDS['physics.895'],
    WORDS['physics.896'],
    WORDS['physics.897'],
    WORDS['physics.898'],
    WORDS['physics.899']] });
