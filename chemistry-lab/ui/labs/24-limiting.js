CL.lab({ id: 'limiting', area: 'amount', title: WORDS['chemistry.729'],
  about: WORDS['chemistry.730'],
  safety: WORDS['chemistry.731'],
  leaves: WORDS['chemistry.732'],
  in: [['do', WORDS['chemistry.207'], [WORDS['chemistry.733'], 'percentage yield', 'empirical formula']], ['a', WORDS['chemistry.734'], 10, 0, 1000, 0.5], ['b', WORDS['chemistry.735'], 3, 0, 1000, 0.5], ['got', WORDS['chemistry.736'], 40, 0, 100000, 1], ['max', WORDS['chemistry.737'], 50, 0.1, 100000, 1], ['c', WORDS['chemistry.738'], 2.4, 0, 1000, 0.1], ['h', WORDS['chemistry.739'], 0.4, 0, 1000, 0.1], ['o', WORDS['chemistry.740'], 3.2, 0, 1000, 0.1], ['M', WORDS['chemistry.741'], 60, 1, 1000, 1]],
  only: { a: [WORDS['chemistry.733']], b: [WORDS['chemistry.733']], got: ['percentage yield'], max: ['percentage yield'], c: ['empirical formula'], h: ['empirical formula'], o: ['empirical formula'], M: ['empirical formula'] },
  run: v => { const { f, need } = CL.u, d = x => f(+x.toFixed(3));
    if (v.do === 'percentage yield') { need(v.got <= v.max, WORDS['chemistry.742']); return { say: [WORDS['chemistry.743'] + d(v.got) + ' ÷ ' + d(v.max) + ' × 100 = ' + d(v.got / v.max * 100) + '%.'] }; }
    if (v.do === 'empirical formula') { const n = [v.c / 12, v.h / 1, v.o / 16], small = Math.min(...n.filter(x => x > 0)); need(isFinite(small), WORDS['chemistry.744']); let k = 1; while (k < 6 && n.some(x => Math.abs(x / small * k - Math.round(x / small * k)) > 0.08)) k++; const r = n.map(x => Math.round(x / small * k)), form = ['C', 'H', 'O'].map((s, i) => r[i] ? s + (r[i] > 1 ? r[i] : '') : '').join(''), m = CL.chem.mass(form), t = Math.round(v.M / m);
      return { say: ['Moles: C ' + d(n[0]) + ', H ' + d(n[1]) + ', O ' + d(n[2]) + '.', WORDS['chemistry.745'] + CL.chem.sub(form) + ' (mass ' + f(m) + ').', t >= 1 && Math.abs(v.M / m - t) < 0.05 ? WORDS['chemistry.746'] + f(v.M) + ': ' + CL.chem.sub(['C', 'H', 'O'].map((s, i) => r[i] ? s + (r[i] * t > 1 ? r[i] * t : '') : '').join('')) + '.' : WORDS['chemistry.747']] }; }
    const x = Math.min(v.a / 2, v.b / 1), left = v.a / 2 < v.b ? [WORDS['chemistry.748'] + d(v.b - x) + ' mol.'] : v.a / 2 > v.b ? [WORDS['chemistry.749'] + d(v.a - 2 * x) + ' mol.'] : [WORDS['chemistry.750']];
    return { say: [WORDS['chemistry.751'] + d(v.a) + ' ÷ 2 = ' + d(v.a / 2) + ', O₂ ' + d(v.b) + ' ÷ 1 = ' + d(v.b) + '.', ...left, WORDS['chemistry.752'] + d(2 * x) + ' mol.'] };
  },
  steps: [WORDS['chemistry.753'], WORDS['chemistry.754'], WORDS['chemistry.755'], WORDS['chemistry.756'], WORDS['chemistry.757'], WORDS['chemistry.758']],
  cp: [[WORDS['chemistry.759'], [WORDS['chemistry.760'], WORDS['chemistry.761'], WORDS['chemistry.762'], WORDS['chemistry.763']]], [WORDS['chemistry.764'], ['CH₃', 'C₂H₆', 'CH₂', 'CH']]],
  qs: [WORDS['chemistry.765'],
    WORDS['chemistry.766'],
    WORDS['chemistry.767'],
    WORDS['chemistry.768'],
    WORDS['chemistry.769'],
    WORDS['chemistry.770']] });
