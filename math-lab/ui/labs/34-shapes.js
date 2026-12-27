ML.lab({ id: 'shapes', area: 'geo', title: 'Flat shapes',
  about: 'Choose a shape. See it, count its sides and read its properties.',
  in: [['s', 'Shape', ['square', 'rectangle', 'parallelogram', 'rhombus', 'kite', 'trapezium', 'equilateral triangle', 'isosceles triangle', 'right-angled triangle', 'scalene triangle', 'pentagon', 'hexagon', 'heptagon', 'octagon', 'circle']]],
  run: v => { const reg = n => Array.from({ length: n }, (_, i) => [5 + 3 * Math.cos(Math.PI / 2 + 2 * Math.PI * i / n), 3.3 + 3 * Math.sin(Math.PI / 2 + 2 * Math.PI * i / n)]);
    const S = { square: [[[3, 1], [7, 1], [7, 5], [3, 5]], 'All sides equal. Four right angles. Diagonals equal and cross at right angles.'], rectangle: [[[2, 1.5], [8, 1.5], [8, 5], [2, 5]], 'Opposite sides equal. Four right angles. Diagonals equal.'], parallelogram: [[[1.5, 1.5], [7, 1.5], [8.5, 5], [3, 5]], 'Opposite sides parallel and equal. Opposite angles equal. Diagonals halve each other.'], rhombus: [[[2, 1], [5.5, 1], [8, 4], [4.5, 4]], 'All sides equal. Opposite sides parallel. Diagonals cross at right angles.'], kite: [[[5, 0.5], [7.5, 4], [5, 5.8], [2.5, 4]], 'Two pairs of equal sides next to each other. Diagonals cross at right angles.'], trapezium: [[[1.5, 1.5], [8.5, 1.5], [6.5, 5], [3, 5]], 'One pair of parallel sides.'], 'equilateral triangle': [[[2.5, 1], [7.5, 1], [5, 5.33]], 'Three equal sides. Each angle is 60°.'], 'isosceles triangle': [[[3, 1], [7, 1], [5, 6]], 'Two equal sides. The base angles are equal.'], 'right-angled triangle': [[[2, 1], [8, 1], [2, 5.5]], 'One angle is 90°. The longest side faces it.'], 'scalene triangle': [[[1.5, 1], [8.5, 1.5], [3, 5]], 'No equal sides. No equal angles.'], pentagon: [reg(5), 'Five sides. If regular, each angle is 108°.'], hexagon: [reg(6), 'Six sides. If regular, each angle is 120°.'], heptagon: [reg(7), 'Seven sides.'], octagon: [reg(8), 'Eight sides. If regular, each angle is 135°.'], circle: [null, 'One curved edge. Every point is the radius from the centre.'] };
    const [pts, text] = S[v.s];
    return { say: ['A ' + v.s + ': ' + (pts ? pts.length + ' straight sides.' : 'no straight sides.'), text], svg: { box: [0, 0, 10, 6.6], alt: 'A ' + v.s, items: pts ? [['poly', pts]] : [['circle', 5, 3.3, 3, 's'], ['dot', 5, 3.3], ['line', 5, 3.3, 8, 3.3], ['text', 6.5, 3.6, 'radius'], ['line', 2.9, 1.2, 7.1, 5.4, 'd'], ['text', 3.2, 2.4, 'diameter'], ['line', 2.6, 5, 5.5, 6.25], ['text', 3, 6, 'chord']] } };
  },
  steps: ['A polygon is a flat shape with straight sides.', 'Triangles are named by their sides and angles.', 'A quadrilateral has four sides.', 'A square is also a rectangle and a rhombus.', 'A circle has a radius, diameter, chord, arc, sector, segment and tangent.', 'Shapes tessellate when they fit with no gaps.'],
  cp: [['Which shape has exactly one pair of parallel sides?', ['trapezium', 'kite', 'rhombus', 'square']], ['A line from the centre of a circle to its edge is the', ['radius', 'chord', 'diameter', 'tangent']]],
  qs: ['shapes|4|How many sides does a hexagon have?|6|Count the straight sides',
    'shapes|5|Name the shape with 7 straight sides.|heptagon|Hepta means seven',
    'shapes|6|Which has more sides, an octagon or a pentagon? How many more?|octagon, by 3|8 − 5',
    'tess|4|Do squares tessellate? Say yes or no.|yes|Four corners of 90 degrees meet at a point;4 × 90 = 360',
    'triangles|7|A triangle has sides 5 cm, 5 cm and 8 cm. What kind is it?|isosceles|Two sides are equal',
    'triangles|8|An isosceles triangle has a top angle of 40°. Find each base angle.|70°|180 − 40 = 140;140 ÷ 2',
    'triangles|7 8|A right-angled triangle has one angle of 35°. Find the third angle.|55°|180 − 90 − 35',
    'quads|7 8|Which quadrilateral has four equal sides but no right angle?|rhombus|All sides equal, angles not 90°',
    'quads|8 9 10|Three angles of a quadrilateral are 80°, 95° and 110°. Find the fourth.|75°|The sum is 360°;360 − 285',
    'quads|9 10|The diagonals of a rectangle are 2x + 1 and x + 7. Find x.|6|Diagonals of a rectangle are equal;2x + 1 = x + 7',
    'circleparts|7 E I|A circle has radius 6 cm. What is its diameter?|12 cm|Twice the radius',
    'circleparts|7 E I|What do we call a straight line that touches a circle at one point?|tangent|It meets the circle once',
    'circleparts|E I|What is the region between a chord and an arc called?|segment|A sector is between two radii'] });
