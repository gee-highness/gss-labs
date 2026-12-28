ML.lab({ id: 'solids', area: 'geo', title: WORDS['math.904'],
  about: WORDS['math.905'],
  in: [['s', 'Solid', ['cube', 'rectangular prism', 'triangular prism', 'tetrahedron', 'square pyramid', 'octahedron', 'dodecahedron', 'icosahedron', 'cylinder', 'cone', 'sphere']]],
  run: v => { const D = { cube: [6, 12, 8, WORDS['math.906'], 'square'], 'rectangular prism': [6, 12, 8, WORDS['math.907'], 'rectangle'], 'triangular prism': [5, 9, 6, WORDS['math.908'], WORDS['math.909']], tetrahedron: [4, 6, 4, WORDS['math.910'], 'triangle'], 'square pyramid': [5, 8, 5, WORDS['math.911'], WORDS['math.912']], octahedron: [8, 12, 6, WORDS['math.913'], ''], dodecahedron: [12, 30, 20, WORDS['math.914'], ''], icosahedron: [20, 30, 12, WORDS['math.915'], ''], cylinder: [3, 2, 0, WORDS['math.916'], WORDS['math.917']], cone: [2, 1, 1, WORDS['math.918'], WORDS['math.919']], sphere: [1, 0, 0, WORDS['math.920'], WORDS['math.921']] }, [F, E, V, faces, view] = D[v.s];
    const R = (x, y, w = 2, h = 2) => ['rect', x, y, w, h], P = p => ['poly', p];
    const net = { cube: [R(3, 0), R(3, 2), R(3, 4), R(3, 6), R(1, 4), R(5, 4)], 'rectangular prism': [R(3, 0, 3, 1), R(3, 1, 3, 2), R(3, 3, 3, 1), R(3, 4, 3, 2), R(2, 1, 1, 2), R(6, 1, 1, 2)], 'triangular prism': [R(1, 2, 2, 3), R(3, 2, 2, 3), R(5, 2, 2, 3), P([[3, 5], [5, 5], [4, 6.7]]), P([[3, 2], [5, 2], [4, 0.3]])], tetrahedron: [P([[2, 0.5], [8, 0.5], [5, 5.7]]), P([[3.5, 3.1], [6.5, 3.1], [5, 0.5]])], 'square pyramid': [R(4, 3), P([[4, 5], [6, 5], [5, 7.5]]), P([[4, 3], [6, 3], [5, 0.5]]), P([[4, 3], [4, 5], [1.5, 4]]), P([[6, 3], [6, 5], [8.5, 4]])], cylinder: [R(1.5, 2.5, 6.3, 3), ['circle', 4.6, 6.5, 1, 's'], ['circle', 4.6, 1.5, 1, 's']], cone: [['sector', 5, 7, 4, 210, 330], ['circle', 5, 2, 1.33, 's']] }[v.s];
    return { say: ['A ' + v.s + ' has ' + F + (F === 1 ? ' face, ' : ' faces, ') + E + (E === 1 ? WORDS['math.922'] : WORDS['math.923']) + V + (V === 1 ? ' vertex.' : ' vertices.'), WORDS['math.924'] + faces + '.', V > 3 ? 'Check: V − E + F = ' + V + ' − ' + E + ' + ' + F + ' = 2.' : WORDS['math.925'], view ? 'Views: ' + view + '.' : WORDS['math.926']], svg: net ? { box: [0, 0, 10, 8], alt: WORDS['math.927'] + v.s, items: net } : null };
  },
  steps: [WORDS['math.928'], WORDS['math.929'], WORDS['math.930'], WORDS['math.931'], WORDS['math.932'], WORDS['math.933']],
  cp: [[WORDS['math.934'], ['12', '8', '6', '10']], [WORDS['math.935'], ['octahedron', 'cylinder', 'square pyramid', 'triangular prism']]],
  qs: [WORDS['math.936'],
    WORDS['math.937'],
    WORDS['math.938'],
    WORDS['math.939'],
    WORDS['math.940'],
    WORDS['math.941'],
    WORDS['math.942'],
    WORDS['math.943'],
    WORDS['math.944'],
    WORDS['math.945'],
    WORDS['math.946'],
    WORDS['math.947'],
    WORDS['math.948'],
    WORDS['math.949']] });
