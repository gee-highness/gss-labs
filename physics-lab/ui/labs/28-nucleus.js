PL.lab({ id: 'nucleus', area: 'atom', title: WORDS['physics.1013'],
  about: WORDS['physics.1014'],
  safety: WORDS['physics.1015'],
  leaves: WORDS['physics.1016'],
  in: [['type', 'Radiation', ['alpha', 'beta', 'gamma']], ['shield', WORDS['physics.1017'], ['nothing', 'a sheet of paper', 'a few mm of aluminium', 'thick lead']], ['A', WORDS['physics.1018'], 238, 1, 300, 1], ['Z', WORDS['physics.1019'], 92, 1, 120, 1]],
  run: v => { const { need } = PL.u, level = { nothing: 0, 'a sheet of paper': 1, 'a few mm of aluminium': 2, 'thick lead': 3 }[v.shield], stop = { alpha: 1, beta: 2, gamma: 3 }[v.type];
    const A = v.type === 'alpha' ? v.A - 4 : v.A, Z = v.type === 'alpha' ? v.Z - 2 : v.type === 'beta' ? v.Z + 1 : v.Z; need(v.Z <= v.A, WORDS['physics.1020']); need(A >= 0 && Z >= 0 && Z <= A, WORDS['physics.1021']);
    return { say: [level >= stop ? (v.type === 'gamma' ? WORDS['physics.1022'] : 'The ' + v.type + WORDS['physics.1023']) : 'The ' + v.type + WORDS['physics.1024'], { alpha: WORDS['physics.1025'], beta: WORDS['physics.1026'], gamma: WORDS['physics.1027'] }[v.type], WORDS['physics.1028'] + v.A + ', Z = ' + v.Z + ') → daughter (A = ' + A + ', Z = ' + Z + ')' + (v.type === 'alpha' ? ' + alpha (4, 2).' : v.type === 'beta' ? ' + beta (0, −1).' : ' + gamma (0, 0).'), WORDS['physics.1029']],
      table: { head: ['Radiation', WORDS['physics.1030'], 'Ionising'], rows: [['alpha', 'paper', 'strong'], ['beta', WORDS['physics.1031'], 'medium'], ['gamma', WORDS['physics.1032'], 'weak']] } };
  },
  steps: [WORDS['physics.1033'], WORDS['physics.1034'], WORDS['physics.1035'], WORDS['physics.1036'], WORDS['physics.1037'], WORDS['physics.1038']],
  cp: [[WORDS['physics.1039'], ['alpha', 'beta', 'gamma', 'none']], [WORDS['physics.1040'], [WORDS['physics.1041'], WORDS['physics.1042'], WORDS['physics.1043'], WORDS['physics.248']]]],
  qs: [WORDS['physics.1044'],
    WORDS['physics.1045'],
    WORDS['physics.1046'],
    WORDS['physics.1047'],
    WORDS['physics.1048'],
    WORDS['physics.1049'],
    WORDS['physics.1050']] });
