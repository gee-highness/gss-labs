ML.lab({ id: 'transforms', area: 'geo', title: 'Transformations and symmetry',
  about: 'Move a triangle. See where each corner goes.',
  in: [['t', 'Transformation', ['reflect in the y-axis', 'reflect in the x-axis', 'reflect in y = x', 'reflect in y = −x', 'rotate 90° anticlockwise', 'rotate 180°', 'rotate 90° clockwise', 'translate', 'enlarge', 'reflect in the y-axis, then translate']], ['a', 'Translate across', 3, -10, 10], ['b', 'Translate up', -2, -10, 10], ['k', 'Scale factor', 2, -3, 3, 'any']],
  run: v => { const { f, need } = ML.u, { t, a, b, k } = v, A = [[1, 1], [4, 1], [1, 3]];
    const F = { 'reflect in the y-axis': (x, y) => [-x, y], 'reflect in the x-axis': (x, y) => [x, -y], 'reflect in y = x': (x, y) => [y, x], 'reflect in y = −x': (x, y) => [-y, -x], 'rotate 90° anticlockwise': (x, y) => [-y, x], 'rotate 180°': (x, y) => [-x, -y], 'rotate 90° clockwise': (x, y) => [y, -x], translate: (x, y) => [x + a, y + b], enlarge: (x, y) => [k * x, k * y], 'reflect in the y-axis, then translate': (x, y) => [-x + a, y + b] }[t];
    if (t === 'enlarge') need(k !== 0, 'A scale factor of 0 squashes the shape to a point. Choose another.');
    const B = A.map(([x, y]) => F(x, y)), pt = p => '(' + f(p[0]) + ' ; ' + f(p[1]) + ')';
    const say = [t === 'enlarge' ? 'Enlargement with scale factor ' + f(k) + ' about the origin. Area × ' + f(k * k, 3) + '.' : 'The image is congruent to the object.'];
    const m = Math.max(6, ...B.flat().map(Math.abs)) + 1;
    return { say, table: { head: ['Corner', 'Image'], rows: A.map((p, i) => [pt(p), pt(B[i])]) }, svg: { box: [-m, -m, m, m], grid: true, alt: 'Object and image triangles', items: [['poly', A], ['poly', B, 'l'], ['text', 2, 1.7, 'object']] } };
  },
  steps: ['Reflection flips a shape in a mirror line.', 'Rotation turns it about a point.', 'Translation slides it without turning.', 'Enlargement changes its size by a scale factor.', 'A negative factor puts the image on the other side of the centre.', 'A line of symmetry folds a shape onto itself. Rotational symmetry turns it onto itself.'],
  cp: [['Reflect (2 ; 3) in y = x.', ['(3 ; 2)', '(−2 ; 3)', '(2 ; −3)', '(−3 ; −2)']], ['How many lines of symmetry has a square?', ['4', '2', '1', '8']]],
  qs: ['transform|5|A shape slides to a new place without turning. What is this called?|translation|It only moves',
    'transform|7 8 E I|Reflect the point (4 ; −2) in the x-axis.|(4 ; 2)|The y value changes sign',
    'transform|8 9 E I|Translate (−1 ; 5) by 4 right and 7 down.|(3 ; −2)|Add 4 to x;Take 7 from y',
    'transform|9 E I|Rotate (2 ; 5) by 90° anticlockwise about the origin.|(−5 ; 2)|(x ; y) goes to (−y ; x)',
    'transform|E I|Describe fully the transformation taking (x ; y) to (y ; x).|reflection in the line y = x|The coordinates swap',
    'enlarge|6 7|A 2 cm by 3 cm rectangle is enlarged by factor 3. Write the new size.|6 cm by 9 cm|Times each side by 3',
    'enlarge|8 9 I|(3 ; −1) is enlarged by factor −2 about the origin. Find the image.|(−6 ; 2)|Multiply both by −2',
    'enlarge|I|A shape of area 20 cm² is enlarged by factor 1/2. Find the new area.|5 cm²|Area × 1/4',
    'linesym|4 5 6|How many lines of symmetry does a rectangle that is not a square have?|2|One across and one down',
    'linesym|7 E I|What is the order of rotational symmetry of a regular hexagon?|6|It fits itself every 60°',
    'linesym|4 5|How many lines of symmetry does the letter A have?|1|One line down the middle',
    'combined|E|(1 ; 2) is reflected in the y-axis, then moved by 3 right and 1 up. Where is it?|(2 ; 3)|Reflect to (−1 ; 2);Then add (3 ; 1)',
    'combined|E|A shape is rotated 180° and then 180° again. What single thing happens?|it returns to its start|360° is a full turn'] });
