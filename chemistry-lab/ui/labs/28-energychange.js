CL.lab({ id: 'energychange', area: 'react', title: WORDS['chemistry.771'],
  about: WORDS['chemistry.772'],
  safety: WORDS['chemistry.773'], haz: ['hydrogen', 'chlorine'],
  leaves: WORDS['chemistry.774'],
  in: [['r', 'Reaction', ['H₂ + Cl₂ → 2HCl', 'H₂ + Br₂ → 2HBr', 'N₂ + 3H₂ → 2NH₃', '2HCl → H₂ + Cl₂']], ['cat', 'Catalyst', ['no', 'yes']]],
  run: v => { const E = { HH: 436, ClCl: 242, HCl: 431, BrBr: 193, HBr: 366, NN: 945, NH: 391 }, { f } = CL.u;
    const [broke, made, hill] = { 'H₂ + Cl₂ → 2HCl': [E.HH + E.ClCl, 2 * E.HCl, 200], 'H₂ + Br₂ → 2HBr': [E.HH + E.BrBr, 2 * E.HBr, 200], 'N₂ + 3H₂ → 2NH₃': [E.NN + 3 * E.HH, 6 * E.NH, 400], '2HCl → H₂ + Cl₂': [2 * E.HCl, E.HH + E.ClCl, 430] }[v.r];
    const dH = broke - made, Ea = v.cat === 'yes' ? hill / 2 : hill, top = Math.max(Ea, dH + 30), xs = CL.u.range(0, 10, 50), y = x => x < 3 ? 0 : x > 7 ? dH : x < 5 ? top * Math.sin((x - 3) / 2 * Math.PI / 2) ** 2 : dH + (top - dH) * Math.cos((x - 5) / 2 * Math.PI / 2) ** 2;
    return { say: [WORDS['chemistry.775'] + f(broke) + ' − ' + f(made) + ' = ' + f(dH) + ' kJ/mol.', dH < 0 ? WORDS['chemistry.776'] : WORDS['chemistry.777'], v.cat === 'yes' ? WORDS['chemistry.778'] : WORDS['chemistry.779']],
      line: { series: [{ name: 'Energy', xs, ys: xs.map(y) }], o: { xlabel: WORDS['chemistry.780'], label: WORDS['chemistry.781'] + v.r } } };
  },
  steps: [WORDS['chemistry.782'], WORDS['chemistry.783'], WORDS['chemistry.784'], WORDS['chemistry.785'], WORDS['chemistry.786'], WORDS['chemistry.787']],
  cp: [[WORDS['chemistry.788'], [WORDS['chemistry.789'], WORDS['chemistry.790'], WORDS['chemistry.791'], WORDS['chemistry.792']]], [WORDS['chemistry.793'], ['negative', 'positive', 'zero', WORDS['chemistry.794']]]],
  qs: [WORDS['chemistry.795'],
    WORDS['chemistry.796'],
    WORDS['chemistry.797'],
    WORDS['chemistry.798'],
    WORDS['chemistry.799'],
    WORDS['chemistry.800']] });
