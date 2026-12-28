PL.lab({ id: 'logic', area: 'elec', title: WORDS['physics.1921'],
  about: WORDS['physics.1922'],
  leaves: WORDS['physics.1923'],
  in: [['g', 'Gate', ['AND', 'OR', 'NOT', 'NAND', 'NOR', WORDS['physics.1924']]], ['A', WORDS['physics.1925'], ['0', '1']], ['B', WORDS['physics.1926'], ['0', '1']], ['C', WORDS['physics.1927'], ['0', '1']]],
  only: { B: ['AND', 'OR', 'NAND', 'NOR', WORDS['physics.1924']], C: [WORDS['physics.1924']] },
  run: v => { const G = { AND: (a, b) => a && b, OR: (a, b) => a || b, NOT: a => !a, NAND: (a, b) => !(a && b), NOR: (a, b) => !(a || b) }, al = v.g.startsWith('alarm'), a = +v.A, b = +v.B, c = +v.C, out = Number(al ? a && (b || c) : G[v.g](a, b));
    const rows = al ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = i >> 2 & 1, y = i >> 1 & 1, z = i & 1; return [x, y, z, Number(x && (y || z))]; }) : v.g === 'NOT' ? [[0, 1], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]].map(([x, y]) => [x, y, Number(G[v.g](x, y))]);
    return { say: ['Output = ' + out + (out ? ' (on).' : ' (off).'), al ? WORDS['physics.1928'] : v.g + ' gate.'], table: { head: al ? ['A', 'B', 'C', 'Out'] : v.g === 'NOT' ? ['A', 'Out'] : ['A', 'B', 'Out'], rows } };
  },
  steps: [WORDS['physics.1929'], WORDS['physics.1930'], WORDS['physics.1931'], WORDS['physics.1932'], WORDS['physics.1933']],
  cp: [[WORDS['physics.1934'], [WORDS['physics.1935'], WORDS['physics.1936'], WORDS['physics.1937'], WORDS['physics.1938']]], [WORDS['physics.1939'], ['1', '0', '2', 'nothing']]],
  qs: [WORDS['physics.1940'],
    WORDS['physics.1941'],
    WORDS['physics.1942'],
    WORDS['physics.1943'],
    WORDS['physics.1944']] });
