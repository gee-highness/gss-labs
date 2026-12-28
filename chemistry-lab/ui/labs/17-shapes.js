CL.lab({ id: 'shapes', area: 'atom', title: 'Shapes and polar molecules',
  about: 'Count bonding pairs and lone pairs on the middle atom. Turn the shape. Is the molecule polar?',
  safety: 'A model only.',
  leaves: 'bond lengths; how lone pairs squeeze angles exactly',
  in: [['mol', 'Molecule', ['BeCl2', 'BF3', 'CH4', 'NH3', 'H2O', 'CO2', 'PCl5', 'SF6']], ['turn', 'Turn it, in degrees', 25, -180, 180, 5], ['x', 'Electronegativity of one atom', 3.5, 0.7, 4, 0.1], ['y', 'Electronegativity of the other', 2.1, 0.7, 4, 0.1]],
  run: v => { const c = CL.chem, { f } = CL.u, M = { BeCl2: ['Be', 'Cl', 2, 0, false], BF3: ['B', 'F', 3, 0, false], CH4: ['C', 'H', 4, 0, false], NH3: ['N', 'H', 3, 1, true], H2O: ['O', 'H', 2, 2, true], CO2: ['C', 'O', 2, 0, false], PCl5: ['P', 'Cl', 5, 0, false], SF6: ['S', 'F', 6, 0, false] }[v.mol];
    const [mid, out, bp, lp, polar] = M, [shape, angle, dirs] = c.SHAPES[bp + ',' + lp], atoms = [[mid, 0, 0, 0], ...dirs.slice(0, bp).map(d => [out, d[0] * 1.4, d[1] * 1.4, d[2] * 1.4])], diff = Math.abs(v.x - v.y);
    return { say: [c.sub(v.mol) + ': ' + bp + ' bonding groups and ' + lp + ' lone pairs on ' + mid + '. Shape: ' + shape + ', bond angle ' + angle + '.', polar ? 'Polar molecule: the bond pulls do not cancel.' : 'Non-polar molecule: the bond pulls cancel by symmetry, even if each bond is polar.', 'Electronegativity difference = ' + f(+diff.toFixed(2)) + ': a ' + (diff > 2.1 ? 'bond with ionic character' : diff > 0.4 ? 'polar covalent bond' : 'non-polar or weakly polar covalent bond') + '.'], svg: c.ballStick(atoms, dirs.slice(0, bp).map((_, i) => [0, i + 1]), v.turn, 15, shape + ' molecule') };
  },
  steps: ['Electron pairs around the middle atom push each other away. They sit as far apart as they can (VSEPR).', 'Two groups give a linear shape, three trigonal planar, four tetrahedral, five trigonal bipyramidal, six octahedral.', 'Lone pairs take room but are not seen in the shape name: NH₃ is pyramidal and H₂O is bent.', 'Electronegativity is how strongly an atom pulls a shared pair. Unequal pull makes a polar bond.', 'A molecule is polar if it has polar bonds that do not cancel.', 'School tables print rounded electronegativities. Use the ones in your exam.'],
  cp: [['The shape of CH₄ is', ['tetrahedral', 'linear', 'bent', 'octahedral']], ['CO₂ has polar bonds. The molecule is', ['non-polar', 'polar', 'ionic', 'bent']]],
  qs: ['shapes.shape|11|Give the shape of BF₃.|trigonal planar|Three bonding pairs, no lone pair',
    'shapes.shape|11|Give the shape of NH₃.|trigonal pyramidal|Three bonding pairs and one lone pair',
    'shapes.shape|11|Give the bond angle in a linear molecule.|180°|The two groups are opposite',
    'shapes.polar|11|Find the difference for electronegativities 3.5 and 2.1.|1.4|3.5 − 2.1',
    'shapes.polar|11|Is water a polar or a non-polar molecule?|polar|It is bent, so the pulls do not cancel',
    'shapes.polar|11|Why is CCl₄ non-polar?|its polar bonds cancel|The tetrahedron is symmetrical'] });
