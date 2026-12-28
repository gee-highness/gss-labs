CL.lab({ id: 'shapes', area: 'atom', title: WORDS['chemistry.503'],
  about: WORDS['chemistry.504'],
  safety: WORDS['chemistry.505'],
  leaves: WORDS['chemistry.506'],
  in: [['mol', 'Molecule', ['BeCl2', 'BF3', 'CH4', 'NH3', 'H2O', 'CO2', 'PCl5', 'SF6']], ['turn', WORDS['chemistry.409'], 25, -180, 180, 5], ['x', WORDS['chemistry.507'], 3.5, 0.7, 4, 0.1], ['y', WORDS['chemistry.508'], 2.1, 0.7, 4, 0.1]],
  run: v => { const c = CL.chem, { f } = CL.u, M = { BeCl2: ['Be', 'Cl', 2, 0, false], BF3: ['B', 'F', 3, 0, false], CH4: ['C', 'H', 4, 0, false], NH3: ['N', 'H', 3, 1, true], H2O: ['O', 'H', 2, 2, true], CO2: ['C', 'O', 2, 0, false], PCl5: ['P', 'Cl', 5, 0, false], SF6: ['S', 'F', 6, 0, false] }[v.mol];
    const [mid, out, bp, lp, polar] = M, [shape, angle, dirs] = c.SHAPES[bp + ',' + lp], atoms = [[mid, 0, 0, 0], ...dirs.slice(0, bp).map(d => [out, d[0] * 1.4, d[1] * 1.4, d[2] * 1.4])], diff = Math.abs(v.x - v.y);
    return { say: [c.sub(v.mol) + ': ' + bp + WORDS['chemistry.509'] + lp + WORDS['chemistry.510'] + mid + '. Shape: ' + shape + WORDS['chemistry.511'] + angle + '.', polar ? WORDS['chemistry.512'] : WORDS['chemistry.513'], WORDS['chemistry.514'] + f(+diff.toFixed(2)) + ': a ' + (diff > 2.1 ? WORDS['chemistry.515'] : diff > 0.4 ? WORDS['chemistry.516'] : WORDS['chemistry.517']) + '.'], svg: c.ballStick(atoms, dirs.slice(0, bp).map((_, i) => [0, i + 1]), v.turn, 15, shape + ' molecule') };
  },
  steps: [WORDS['chemistry.518'], WORDS['chemistry.519'], WORDS['chemistry.520'], WORDS['chemistry.521'], WORDS['chemistry.522'], WORDS['chemistry.523']],
  cp: [[WORDS['chemistry.524'], ['tetrahedral', 'linear', 'bent', 'octahedral']], [WORDS['chemistry.525'], ['non-polar', 'polar', 'ionic', 'bent']]],
  qs: [WORDS['chemistry.526'],
    WORDS['chemistry.527'],
    WORDS['chemistry.528'],
    WORDS['chemistry.529'],
    WORDS['chemistry.530'],
    WORDS['chemistry.531']] });
