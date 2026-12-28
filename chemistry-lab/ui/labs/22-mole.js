CL.lab({ id: 'mole', area: 'amount', title: WORDS['chemistry.667'],
  about: WORDS['chemistry.668'],
  leaves: WORDS['chemistry.669'],
  in: [['f', 'Formula', 'H2O'], ['m', WORDS['chemistry.670'], 9, 0, 100000, 0.1], ['room', WORDS['chemistry.671'], [WORDS['chemistry.672'], WORDS['chemistry.673']]], ['V', WORDS['chemistry.674'], 0.5, 0.001, 1000, 0.1]],
  run: v => { const c = CL.chem, { f } = CL.u, M = c.mass(v.f), n = v.m / M, Vm = v.room.startsWith('STP') ? 22.4 : 24, at = c.parse(v.f).atoms;
    return { say: [WORDS['chemistry.675'] + f(M, 2) + ' g/mol.', 'Moles n = m ÷ M = ' + f(v.m, 3) + ' ÷ ' + f(M, 2) + ' = ' + f(+n.toPrecision(4)) + ' mol.', WORDS['chemistry.676'] + f(+(n * 6.02).toPrecision(3)) + ' × 10²³.', WORDS['chemistry.677'] + f(+(n * Vm).toPrecision(4)) + ' dm³.', 'Concentration c = n ÷ V = ' + f(+(n / v.V).toPrecision(4)) + WORDS['chemistry.678']],
      table: { head: ['Element', WORDS['chemistry.679']], rows: Object.entries(at).map(([e, k]) => [e, f(k * c.mass(e) / M * 100, 1) + '%']) } };
  },
  steps: [WORDS['chemistry.680'], WORDS['chemistry.681'], WORDS['chemistry.682'], WORDS['chemistry.683'], WORDS['chemistry.684'], WORDS['chemistry.685']],
  cp: [[WORDS['chemistry.686'], ['2 mol', '18 mol', '0.5 mol', '54 mol']], [WORDS['chemistry.687'], ['6.02 × 10²³', '6.02 × 10²', '1000', '22.4']]],
  qs: [WORDS['chemistry.688'],
    WORDS['chemistry.689'],
    WORDS['chemistry.690'],
    WORDS['chemistry.691'],
    WORDS['chemistry.692'],
    WORDS['chemistry.693'],
    WORDS['chemistry.694'],
    WORDS['chemistry.695']] });
