CL.lab({ id: 'ionic', area: 'atom', title: WORDS['chemistry.379'],
  about: WORDS['chemistry.380'],
  leaves: WORDS['chemistry.381'],
  in: [['m', 'Metal', ['Na', 'Li', 'K', 'Mg', 'Ca', 'Al']], ['x', 'Non-metal', ['Cl', 'F', 'Br', 'O', 'S']]],
  run: v => { const q = { Na: 1, Li: 1, K: 1, Mg: 2, Ca: 2, Al: 3 }[v.m], p = { Cl: 1, F: 1, Br: 1, O: 2, S: 2 }[v.x], g = CL.u.gcd(q, p), nm = p / g, nx = q / g, c = CL.chem;
    const shells = s => c.config(c.EL[s].z).shells.join(','), ion = (s, ch) => c.config(c.EL[s].z - ch).shells.join(',');
    const sup = n => CL.u.sup(n > 1 ? n : ''), items = [];
    const t = nm + nx, wide = t === 5 ? 5 : 6; for (let i = 0; i < wide; i++) for (let j = 0; j < 4; j++) { const a = (i + j) % t >= nm; items.push(['atom', i, j, a ? 0.45 : 0.36, a ? v.x : v.m, a ? '#1e7a38' : '#7a58b8']); } // the ions appear in the ratio of the formula
    return { say: [v.m + ' (' + shells(v.m) + ') gives ' + q + ' electron' + (q > 1 ? 's' : '') + WORDS['chemistry.382'] + v.m + sup(q) + '⁺ (' + ion(v.m, q) + ').', v.x + ' (' + shells(v.x) + ') takes ' + p + WORDS['chemistry.382'] + v.x + sup(p) + '⁻ (' + ion(v.x, -p) + ').', 'Formula: ' + c.sub(v.m + (nm > 1 ? nm : '') + v.x + (nx > 1 ? nx : '')) + '. Total charge: ' + nm + ' × (+' + q + ') + ' + nx + ' × (−' + p + ') = ' + (nm * q - nx * p) + '.'],
      svg: { box: [-1, -0.7, 6, 3.7], items, alt: WORDS['chemistry.383'] } };
  },
  steps: [WORDS['chemistry.384'], WORDS['chemistry.385'], WORDS['chemistry.386'], WORDS['chemistry.387'], WORDS['chemistry.388'], WORDS['chemistry.389']],
  cp: [[WORDS['chemistry.390'], [WORDS['chemistry.391'], WORDS['chemistry.392'], WORDS['chemistry.393'], WORDS['chemistry.394']]], [WORDS['chemistry.395'], [WORDS['chemistry.396'], WORDS['chemistry.397'], WORDS['chemistry.398'], WORDS['chemistry.399']]]],
  qs: [WORDS['chemistry.400'],
    WORDS['chemistry.401'],
    WORDS['chemistry.402'],
    WORDS['chemistry.403'],
    WORDS['chemistry.404'],
    WORDS['chemistry.405']] });
