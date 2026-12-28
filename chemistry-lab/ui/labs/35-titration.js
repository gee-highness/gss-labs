CL.lab({ id: 'titration', area: 'acid', title: 'Titration',
  about: WORDS['chemistry.981'],
  safety: WORDS['chemistry.982'], haz: [WORDS['chemistry.804'], WORDS['chemistry.954'], 'ethanoic acid'],
  leaves: WORDS['chemistry.983'],
  in: [['acid', WORDS['chemistry.984'], [WORDS['chemistry.804'], 'ethanoic acid', 'sulfuric acid']], ['ca', WORDS['chemistry.852'], 0.1, 0.01, 2, 0.01], ['va', WORDS['chemistry.985'], 25, 5, 100, 1], ['cb', WORDS['chemistry.986'], 0.125, 0.01, 2, 0.005], ['vb', WORDS['chemistry.987'], 10, 0, 200, 0.1], ['ind', 'Indicator', ['phenolphthalein', 'methyl orange']]],
  run: v => { const { f, range } = CL.u, c = CL.chem, n = v.acid === 'sulfuric acid' ? 2 : 1, flask = { kind: 'acid', c: v.ca, V: v.va, n, K: v.acid === 'ethanoic acid' ? 1.8e-5 : null }, end = n * v.ca * v.va / v.cb;
    const p = c.titration(flask, v.cb, v.vb), col = v.ind === 'phenolphthalein' ? (p > 8.5 ? 'pink' : 'colourless') : p < 3.1 ? 'red' : p < 4.4 ? 'orange' : 'yellow', xs = range(0, Math.max(end * 1.6, v.vb), 80);
    return { say: [WORDS['chemistry.988'] + f(p, 2) + '. The ' + v.ind + ' is ' + col + '.', WORDS['chemistry.989'] + f(end, 2) + WORDS['chemistry.990'] + (n === 2 ? '2 × ' : '') + WORDS['chemistry.991'], WORDS['chemistry.992'] + f(v.cb, 3) + ' × ' + f(end, 2) + ' ÷ ' + (n === 2 ? '(2 × ' + f(v.va) + ')' : f(v.va)) + ' = ' + f(v.ca, 3) + ' mol/dm³.', v.acid === 'ethanoic acid' && v.ind === 'methyl orange' ? WORDS['chemistry.993'] : WORDS['chemistry.994']],
      line: { series: [{ name: 'pH', xs, ys: xs.map(x => c.titration(flask, v.cb, x)) }], o: { xlabel: WORDS['chemistry.995'], label: WORDS['chemistry.996'] + v.acid, ymin: 0, ymax: 14 } } };
  },
  steps: [WORDS['chemistry.997'], WORDS['chemistry.998'], WORDS['chemistry.999'], WORDS['chemistry.1000'], WORDS['chemistry.1001']],
  cp: [[WORDS['chemistry.1002'], [WORDS['chemistry.1003'], WORDS['chemistry.1004'], WORDS['chemistry.1005'], WORDS['chemistry.1006']]], [WORDS['chemistry.1007'], ['phenolphthalein', 'methyl orange', WORDS['chemistry.1008'], 'limewater']]],
  qs: [WORDS['chemistry.1009'],
    WORDS['chemistry.1010'],
    WORDS['chemistry.1011'],
    WORDS['chemistry.1012'],
    WORDS['chemistry.1013'],
    WORDS['chemistry.1014'],
    WORDS['chemistry.1015']] });
