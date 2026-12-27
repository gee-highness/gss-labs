ML.lab({ id: 'solids', area: 'geo', title: 'Solids, nets and views',
  about: 'Choose a solid. See its faces, edges, vertices and net.',
  in: [['s', 'Solid', ['cube', 'rectangular prism', 'triangular prism', 'tetrahedron', 'square pyramid', 'octahedron', 'dodecahedron', 'icosahedron', 'cylinder', 'cone', 'sphere']]],
  run: v => { const D = { cube: [6, 12, 8, 'six equal squares', 'square'], 'rectangular prism': [6, 12, 8, 'three pairs of rectangles', 'rectangle'], 'triangular prism': [5, 9, 6, 'two triangles and three rectangles', 'rectangle or triangle'], tetrahedron: [4, 6, 4, 'four triangles', 'triangle'], 'square pyramid': [5, 8, 5, 'one square and four triangles', 'square from above, triangle from the side'], octahedron: [8, 12, 6, 'eight triangles', ''], dodecahedron: [12, 30, 20, 'twelve pentagons', ''], icosahedron: [20, 30, 12, 'twenty triangles', ''], cylinder: [3, 2, 0, 'two circles and one curved face', 'circle from above, rectangle from the side'], cone: [2, 1, 1, 'one circle and one curved face', 'circle from above, triangle from the side'], sphere: [1, 0, 0, 'one curved surface', 'circle from every side'] }, [F, E, V, faces, view] = D[v.s];
    const R = (x, y, w = 2, h = 2) => ['rect', x, y, w, h], P = p => ['poly', p];
    const net = { cube: [R(3, 0), R(3, 2), R(3, 4), R(3, 6), R(1, 4), R(5, 4)], 'rectangular prism': [R(3, 0, 3, 1), R(3, 1, 3, 2), R(3, 3, 3, 1), R(3, 4, 3, 2), R(2, 1, 1, 2), R(6, 1, 1, 2)], 'triangular prism': [R(1, 2, 2, 3), R(3, 2, 2, 3), R(5, 2, 2, 3), P([[3, 5], [5, 5], [4, 6.7]]), P([[3, 2], [5, 2], [4, 0.3]])], tetrahedron: [P([[2, 0.5], [8, 0.5], [5, 5.7]]), P([[3.5, 3.1], [6.5, 3.1], [5, 0.5]])], 'square pyramid': [R(4, 3), P([[4, 5], [6, 5], [5, 7.5]]), P([[4, 3], [6, 3], [5, 0.5]]), P([[4, 3], [4, 5], [1.5, 4]]), P([[6, 3], [6, 5], [8.5, 4]])], cylinder: [R(1.5, 2.5, 6.3, 3), ['circle', 4.6, 6.5, 1, 's'], ['circle', 4.6, 1.5, 1, 's']], cone: [['sector', 5, 7, 4, 210, 330], ['circle', 5, 2, 1.33, 's']] }[v.s];
    return { say: ['A ' + v.s + ' has ' + F + (F === 1 ? ' face, ' : ' faces, ') + E + (E === 1 ? ' edge and ' : ' edges and ') + V + (V === 1 ? ' vertex.' : ' vertices.'), 'Made of ' + faces + '.', V > 3 ? 'Check: V − E + F = ' + V + ' − ' + E + ' + ' + F + ' = 2.' : 'It has a curved surface.', view ? 'Views: ' + view + '.' : 'It is one of the five Platonic solids.'], svg: net ? { box: [0, 0, 10, 8], alt: 'Net of a ' + v.s, items: net } : null };
  },
  steps: ['A face is a flat or curved side. An edge is where faces meet. A vertex is a corner.', 'A prism has the same cross-section all along.', 'A pyramid has a base and faces that meet at a point.', 'A net is a flat shape that folds into a solid.', 'The five Platonic solids have identical regular faces.', 'A solid looks different from above, the front and the side.'],
  cp: [['How many edges does a cube have?', ['12', '8', '6', '10']], ['Which is a Platonic solid?', ['octahedron', 'cylinder', 'square pyramid', 'triangular prism']]],
  qs: ['solids|4|How many faces does a cube have?|6|Count top, bottom and four sides',
    'solids|5|Name the solid with one circle and one point.|cone|It has a curved face that ends in a point',
    'solids|6 E I|A tetrahedron has how many edges?|6|3 round the base and 3 up to the top',
    'solids|7 E I|A solid has 8 faces and 12 vertices. Use V − E + F = 2 to find the edges.|18|12 − E + 8 = 2',
    'platonic|8 9|How many faces does an icosahedron have?|20|Icosa means twenty',
    'platonic|8 9|Which Platonic solid has pentagon faces?|dodecahedron|It has 12 of them',
    'nets|7 8 E I|A net has two circles and one rectangle. Which solid does it make?|cylinder|The rectangle wraps round the circles',
    'nets|9 E I|A cube net has 6 squares of side 4 cm. What is the area of the net?|96 cm²|6 × 16',
    'solidsym|E I|How many planes of symmetry does a square pyramid have?|4|Two through the diagonals;Two through the middles of the base edges',
    'solidsym|E I|What is the order of rotational symmetry of an equilateral triangular prism about the axis through its end faces?|3|The end face has order 3',
    'views|4|What shape do you see looking down on a tin can?|circle|The top of a cylinder is a circle',
    'views|5 6|A stack of 3 cubes stands upright. How many squares do you see from the front?|3|One square for each cube',
    'views|6|From above, a cone looks like which shape?|circle|You see the round base',
    'nets|7|How many rectangles are in the net of a box?|6|One for each face'] });
