CL.lab({ id: 'metallic', area: 'atom', title: WORDS['chemistry.436'],
  about: WORDS['chemistry.437'],
  safety: WORDS['chemistry.438'],
  leaves: WORDS['chemistry.439'],
  in: [['base', WORDS['chemistry.440'], ['copper', 'iron', 'aluminium']], ['add', WORDS['chemistry.441'], 30, 0, 50, 5], ['push', WORDS['chemistry.442'], ['no', 'yes']]],
  run: v => { const { f } = CL.u, sym = { copper: 'Cu', iron: 'Fe', aluminium: 'Al' }[v.base], other = { copper: 'Zn', iron: 'C', aluminium: 'Mg' }[v.base], items = [], alloy = v.add > 0, slide = v.push === 'yes' ? (alloy ? 0.15 : 0.8) : 0;
    for (let i = 0; i < 28; i++) { const col = i % 7, row = Math.floor(i / 7), x = col + (row >= 2 ? slide : 0), odd = alloy && (i * 37 % 100) < v.add; items.push(['atom', x, row, odd ? 0.5 : 0.4, odd ? other : sym, odd ? '#9d7ad6' : '#c9a227']); }
    return { say: [v.base + ' with ' + f(v.add) + WORDS['chemistry.443'] + f(100 - v.add) + '% is ' + v.base + '.', alloy ? WORDS['chemistry.444'] : WORDS['chemistry.445'], WORDS['chemistry.446']], svg: { box: [-1, -1, 8, 4], items, alt: WORDS['chemistry.447'] + (slide ? WORDS['chemistry.448'] : '') } };
  },
  steps: [WORDS['chemistry.449'], WORDS['chemistry.450'], WORDS['chemistry.451'], WORDS['chemistry.452'], WORDS['chemistry.453']],
  cp: [[WORDS['chemistry.454'], [WORDS['chemistry.455'], WORDS['chemistry.456'], 'protons', 'neutrons']], [WORDS['chemistry.457'], [WORDS['chemistry.458'], WORDS['chemistry.459'], WORDS['chemistry.460'], WORDS['chemistry.461']]]],
  qs: [WORDS['chemistry.462'],
    WORDS['chemistry.463'],
    WORDS['chemistry.464'],
    WORDS['chemistry.465'],
    WORDS['chemistry.466']] });
