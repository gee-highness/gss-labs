CL.lab({ id: 'kc', area: 'react', title: WORDS['chemistry.922'],
  about: WORDS['chemistry.923'],
  safety: WORDS['chemistry.924'], haz: ['hydrogen', 'iodine'],
  leaves: WORDS['chemistry.925'],
  in: [['h', WORDS['chemistry.926'], 0.4, 0, 10, 0.1], ['i', WORDS['chemistry.927'], 0.4, 0, 10, 0.1], ['p', WORDS['chemistry.928'], 0, 0, 10, 0.1], ['K', 'Kc', 4, 0.001, 1000, 0.1]],
  run: v => { const { f } = CL.u, r = CL.chem.equilibrium([{ c: v.h, nu: -1 }, { c: v.i, nu: -1 }, { c: v.p, nu: 2 }], v.K), d = x => f(+x.toFixed(3));
    return { say: [WORDS['chemistry.929'] + d(r.c[0]) + ', [I₂] = ' + d(r.c[1]) + ', [HI] = ' + d(r.c[2]) + ' mol/dm³.', WORDS['chemistry.930'] + d(r.c[2]) + '² ÷ (' + d(r.c[0]) + ' × ' + d(r.c[1]) + ') = ' + f(v.K, 3) + '.', v.K > 1 ? WORDS['chemistry.931'] : v.K < 1 ? WORDS['chemistry.932'] : WORDS['chemistry.933']],
      table: { head: ['', 'H₂', 'I₂', 'HI'], rows: [['Start', d(v.h), d(v.i), d(v.p)], ['Change', d(-r.x), d(-r.x), d(2 * r.x)], ['End', d(r.c[0]), d(r.c[1]), d(r.c[2])]] } };
  },
  steps: [WORDS['chemistry.934'], WORDS['chemistry.935'], WORDS['chemistry.936'], WORDS['chemistry.937'], WORDS['chemistry.938']],
  cp: [[WORDS['chemistry.939'], [WORDS['chemistry.940'], 'underneath', 'outside', 'nowhere']], [WORDS['chemistry.941'], [WORDS['chemistry.942'], 'a gas', WORDS['chemistry.943'], WORDS['chemistry.944']]]],
  qs: [WORDS['chemistry.945'],
    WORDS['chemistry.946'],
    WORDS['chemistry.947'],
    WORDS['chemistry.948'],
    WORDS['chemistry.949'],
    WORDS['chemistry.950']] });
