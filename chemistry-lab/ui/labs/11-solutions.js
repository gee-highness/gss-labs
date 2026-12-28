CL.lab({ id: 'solutions', area: 'matter', title: WORDS['chemistry.308'],
  about: WORDS['chemistry.309'],
  safety: WORDS['chemistry.310'],
  leaves: WORDS['chemistry.311'],
  in: [['m', WORDS['chemistry.312'], 5.85, 0, 1000, 0.5], ['V', WORDS['chemistry.313'], 0.5, 0.01, 100, 0.1], ['T', WORDS['chemistry.172'], 20, 0, 100, 5], ['how', WORDS['chemistry.314'], ['nothing', 'stir', WORDS['chemistry.315']]]],
  run: v => { const { f } = CL.u, limit = 357 + 0.35 * v.T, max = limit * v.V, dis = Math.min(v.m, max), n = dis / 58.5;
    return { say: [f(+dis.toFixed(2)) + ' g dissolves' + (v.m > max ? ', and ' + f(+(v.m - max).toFixed(2)) + WORDS['chemistry.316'] : '. More could still dissolve.'), 'Concentration = n ÷ V = (' + f(+dis.toFixed(2)) + ' ÷ 58.5) ÷ ' + f(v.V) + ' = ' + f(+(n / v.V).toPrecision(3)) + ' mol/dm³.', v.how === 'nothing' ? WORDS['chemistry.317'] : WORDS['chemistry.318'], WORDS['chemistry.319']] };
  },
  steps: [WORDS['chemistry.320'], WORDS['chemistry.321'], WORDS['chemistry.322'], WORDS['chemistry.323'], WORDS['chemistry.324'], WORDS['chemistry.325']],
  cp: [[WORDS['chemistry.326'], ['solute', 'solvent', 'solution', 'filter']], [WORDS['chemistry.327'], [WORDS['chemistry.328'], WORDS['chemistry.329'], WORDS['chemistry.330'], WORDS['chemistry.331']]]],
  qs: [WORDS['chemistry.332'],
    WORDS['chemistry.333'],
    WORDS['chemistry.334'],
    WORDS['chemistry.335'],
    WORDS['chemistry.336'],
    WORDS['chemistry.337']] });
