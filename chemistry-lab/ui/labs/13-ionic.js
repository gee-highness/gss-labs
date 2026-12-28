CL.lab({ id: 'ionic', area: 'atom', title: 'Ionic bonds',
  about: 'Pick a metal and a non-metal. Electrons move across. See the ions and the lattice.',
  leaves: 'the real 3D lattice; that ions differ in size',
  in: [['m', 'Metal', ['Na', 'Li', 'K', 'Mg', 'Ca', 'Al']], ['x', 'Non-metal', ['Cl', 'F', 'Br', 'O', 'S']]],
  run: v => { const q = { Na: 1, Li: 1, K: 1, Mg: 2, Ca: 2, Al: 3 }[v.m], p = { Cl: 1, F: 1, Br: 1, O: 2, S: 2 }[v.x], g = CL.u.gcd(q, p), nm = p / g, nx = q / g, c = CL.chem;
    const shells = s => c.config(c.EL[s].z).shells.join(','), ion = (s, ch) => c.config(c.EL[s].z - ch).shells.join(',');
    const sup = n => CL.u.sup(n > 1 ? n : ''), items = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const a = (i + j) % 2; items.push(['atom', i, j, a ? 0.45 : 0.36, a ? v.x : v.m, a ? '#2b9348' : '#9d7ad6']); }
    return { say: [v.m + ' (' + shells(v.m) + ') gives ' + q + ' electron' + (q > 1 ? 's' : '') + ' and becomes ' + v.m + sup(q) + '⁺ (' + ion(v.m, q) + ').', v.x + ' (' + shells(v.x) + ') takes ' + p + ' and becomes ' + v.x + sup(p) + '⁻ (' + ion(v.x, -p) + ').', 'Formula: ' + c.sub(v.m + (nm > 1 ? nm : '') + v.x + (nx > 1 ? nx : '')) + '. Total charge: ' + nm + ' × (+' + q + ') + ' + nx + ' × (−' + p + ') = ' + (nm * q - nx * p) + '.'],
      svg: { box: [-1, -0.7, 6, 3.7], items, alt: 'A flat slice of an ionic lattice, positive and negative ions taking turns' } };
  },
  steps: ['Atoms react to get full outer shells.', 'A metal loses electrons and becomes a positive ion, a cation. A non-metal gains electrons and becomes a negative ion, an anion.', 'Opposite charges attract. That attraction is the ionic bond.', 'The ions form a giant lattice, with no separate molecules. The formula gives the simplest ratio.', 'Ionic solids have high melting points and are brittle. They do not conduct as solids.', 'Melted or dissolved in water, the ions can move, so the liquid conducts.'],
  cp: [['When sodium reacts with chlorine, sodium', ['loses one electron', 'gains one electron', 'shares a pair', 'loses a proton']], ['Solid sodium chloride', ['does not conduct', 'conducts well', 'is made of molecules', 'has a low melting point']]],
  qs: ['ionic.ion|10 E I|What charge does a magnesium ion have?|2+|Magnesium loses its two outer electrons',
    'ionic.ion|10 E I|Name a negative ion.|anion|A positive one is a cation',
    'ionic.ion|10 E I|How many electrons does an oxygen atom gain to form an oxide ion?|2|It has 6 outer electrons;It needs 8',
    'ionic.lattice|10 E I|Why does molten sodium chloride conduct electricity?|its ions can move|The lattice has broken up',
    'ionic.lattice|10 E I|Why do ionic compounds have high melting points?|strong forces between opposite ions|Much energy is needed to separate them',
    'ionic.lattice|10 E I|What is the simplest ratio of Mg²⁺ to Cl⁻ in magnesium chloride?|1 : 2|Charges must cancel'] });
