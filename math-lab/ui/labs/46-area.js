ML.lab({ id: 'area', area: 'meas', title: 'Perimeter and area',
  about: 'Choose a shape and its sizes. See the perimeter and area.',
  in: [['s', 'Shape', ['rectangle', 'triangle', 'circle', 'parallelogram', 'trapezium', 'sector', 'rectangle with a semicircle']], ['a', 'Length, base or radius', 7, 0.1, 1000, 'any'], ['b', 'Width or height', 5, 0.1, 1000, 'any'], ['c', 'Top side of trapezium', 3, 0.1, 1000, 'any'], ['t', 'Sector angle in degrees', 90, 1, 360]],
  run: v => { const { f } = ML.u, { s, a, b, c, t } = v, PI = Math.PI; let A, P, how, items, box = [-1, -1, a + 1, b + 1];
    if (s === 'rectangle') { A = a * b; P = 2 * (a + b); how = 'Area = length × width.'; items = [['rect', 0, 0, a, b]]; }
    if (s === 'triangle') { A = a * b / 2; P = a + Math.hypot(a / 2, b) * 2; how = 'Area = ½ × base × height. Perimeter is for an isosceles triangle.'; items = [['poly', [[0, 0], [a, 0], [a / 2, b]]], ['line', a / 2, 0, a / 2, b, 'd']]; }
    if (s === 'circle') { A = PI * a * a; P = 2 * PI * a; how = 'Area = πr². Circumference = 2πr.'; items = [['circle', 0, 0, a, 's'], ['line', 0, 0, a, 0]]; box = [-a * 1.1, -a * 1.1, a * 1.1, a * 1.1]; }
    if (s === 'parallelogram') { const off = b / 2; A = a * b; P = 2 * (a + Math.hypot(off, b)); how = 'Area = base × height.'; items = [['poly', [[0, 0], [a, 0], [a + off, b], [off, b]]], ['line', off, 0, off, b, 'd']]; box = [-1, -1, a + off + 1, b + 1]; }
    if (s === 'trapezium') { const off = (a - c) / 2; A = (a + c) * b / 2; P = a + c + 2 * Math.hypot(off, b); how = 'Area = ½ × (sum of parallel sides) × height.'; const lo = Math.min(0, off); items = [['poly', [[0, 0], [a, 0], [off + c, b], [off, b]]]]; box = [lo - 1, -1, Math.max(a, off + c) + 1, b + 1]; }
    if (s === 'sector') { A = t / 360 * PI * a * a; const arc = t / 360 * 2 * PI * a; P = t === 360 ? arc : arc + 2 * a; how = 'Arc = θ/360 × 2πr = ' + f(arc, 3) + '. Area = θ/360 × πr².'; items = [['sector', 0, 0, a, 0, t]]; box = [-a * 1.1, -a * 1.1, a * 1.1, a * 1.1]; }
    if (s === 'rectangle with a semicircle') { A = a * b + PI * b * b / 8; P = 2 * a + b + PI * b / 2; how = 'Split the shape into a rectangle and a half circle.'; items = [['rect', 0, 0, a, b], ['sector', a, b / 2, b / 2, -90, 90]]; box = [-1, -1, a + b / 2 + 1, b + 1]; }
    const w = box[2] - box[0], h = box[3] - box[1]; if (h > w) { box[0] -= (h - w) / 2; box[2] += (h - w) / 2; } if (w > 3 * h) { box[1] -= (w / 3 - h) / 2; box[3] += (w / 3 - h) / 2; }
    return { say: ['Area = ' + f(A, 2) + ' square units.', 'Perimeter = ' + f(P, 2) + ' units.', how], svg: { box, alt: s, items } };
  },
  steps: ['Perimeter is the distance round a shape.', 'Area is the number of unit squares inside it.', 'Rectangle: length × width. Triangle: half of base × height.', 'Circle: area πr², circumference 2πr.', 'A sector is a slice: take θ/360 of the circle.', 'The height is always at right angles to the base.'],
  cp: [['A rectangle is 6 by 4. Its area is', ['24', '20', '10', '12']], ['A rectangle is 6 by 4. Its perimeter is', ['20', '24', '10', '28']]],
  qs: ['perimeter|4|A square has sides of 6 cm. What is its perimeter?|24 cm|4 × 6',
    'perimeter|5 6|A rectangle is 12 m long and 7 m wide. Find the distance round it.|38 m|2 × (12 + 7)',
    'perimeter|7|A regular pentagon has sides of 9 cm. Find its perimeter.|45 cm|5 × 9',
    'countarea|4|A shape covers 3 rows of 5 squares. What is its area in squares?|15|3 × 5',
    'countarea|5|A shape covers 8 whole squares and 4 half squares. What is its area?|10|Two halves make one;8 + 2',
    'rectarea|6|Find the area of a rectangle 9 cm by 6 cm.|54 cm²|9 × 6',
    'rectarea|6|A square has area 49 cm². What is its side?|7 cm|7 × 7 = 49',
    'triarea|7 E I|Find the area of a triangle with base 10 cm and height 7 cm.|35 cm²|½ × 10 × 7',
    'triarea|E I|Find the area of a trapezium with parallel sides 8 and 12 and height 5.|50|½ × 20 × 5',
    'circlearea|8 9 E|Find the area of a circle of radius 7 cm, to 2 decimal places.|153.94 cm²|π × 7²',
    'circlearea|8 9 E|Find the circumference of a circle of diameter 10 cm, to 2 decimal places.|31.42 cm|π × 10',
    'arc|E I|Find the arc length of a sector of radius 9 cm and angle 80°, to 2 decimals.|12.57 cm|80/360 × 2π × 9',
    'arc|E I|Find the area of a sector of radius 6 and angle 150°, to 2 decimals.|47.12|150/360 × π × 36',
    'composite|I|A square of side 10 cm has a circle of radius 5 cm cut out. Find the area left, to 2 decimals.|21.46 cm²|100 − 25π'] });
