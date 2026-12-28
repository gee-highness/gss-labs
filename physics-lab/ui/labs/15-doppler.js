PL.lab({ id: 'doppler', area: 'waves', title: WORDS['physics.533'],
  about: WORDS['physics.534'],
  leaves: WORDS['physics.535'],
  in: [['fs', WORDS['physics.536'], 400, 20, 100000, 1], ['c', WORDS['physics.537'], 340, 300, 1600, 1], ['vs', WORDS['physics.538'], 20, 0, 250], ['sd', WORDS['physics.539'], [WORDS['physics.540'], WORDS['physics.541']]], ['vl', WORDS['physics.542'], 0, 0, 100], ['ld', WORDS['physics.543'], [WORDS['physics.544'], WORDS['physics.545']]]],
  run: v => { const { f, need } = PL.u, top = v.c + (v.ld.startsWith('towards') ? v.vl : -v.vl), bot = v.c + (v.sd.startsWith('towards') ? -v.vs : v.vs); need(bot > 0 && top > 0, WORDS['physics.546']); const fl = v.fs * top / bot;
    return { say: [WORDS['physics.547'] + f(v.fs, 0) + ' × ' + f(top, 0) + ' ÷ ' + f(bot, 0) + ' = ' + f(fl, 1) + ' Hz.', Math.abs(fl - v.fs) < 1e-9 ? WORDS['physics.548'] : fl > v.fs ? WORDS['physics.549'] : WORDS['physics.550'], WORDS['physics.551'], WORDS['physics.552']],
      bars: { label: WORDS['physics.553'], cats: ['Source', 'Listener'], series: [{ name: 'Hz', values: [v.fs, fl] }] } };
  },
  steps: [WORDS['physics.554'], WORDS['physics.555'], WORDS['physics.556'], WORDS['physics.557'], WORDS['physics.558']],
  cp: [[WORDS['physics.559'], ['higher', 'lower', WORDS['physics.214'], 'silent']], [WORDS['physics.560'], [WORDS['physics.561'], WORDS['physics.562'], WORDS['physics.134'], WORDS['physics.563']]]],
  qs: [WORDS['physics.564'],
    WORDS['physics.565'],
    WORDS['physics.566'],
    WORDS['physics.567'],
    WORDS['physics.568']] });
