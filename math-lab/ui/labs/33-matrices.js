ML.lab({ id: 'matrices', area: 'alg', title: 'Matrices',
  about: 'Fill two 2 by 2 matrices. See the sum, product, determinant and inverse.',
  in: [['a', 'A top left', 2, -100, 100], ['b', 'A top right', 1, -100, 100], ['c', 'A bottom left', 5, -100, 100], ['d', 'A bottom right', 3, -100, 100], ['e', 'B top left', 0, -100, 100], ['g', 'B top right', -1, -100, 100], ['h', 'B bottom left', 1, -100, 100], ['i', 'B bottom right', 0, -100, 100]],
  run: v => { const { f, frac } = ML.u, { a, b, c, d, e, g, h, i } = v, det = a * d - b * c, M = r => '[' + r[0] + '  ' + r[1] + ' ; ' + r[2] + '  ' + r[3] + ']';
    const n = x => f(x);
    return { say: ['Matrices are written [top row ; bottom row].', 'Determinant of A = ' + f(det) + '.', det ? 'A⁻¹ = ' + M([frac(d, det), frac(-b, det), frac(-c, det), frac(a, det)]) : 'A has no inverse, because its determinant is 0.'],
      table: { head: ['Work', 'Answer'], rows: [['A + B', M([a + e, b + g, c + h, d + i].map(n))], ['A − B', M([a - e, b - g, c - h, d - i].map(n))], ['3A', M([3 * a, 3 * b, 3 * c, 3 * d].map(n))], ['AB', M([a * e + b * h, a * g + b * i, c * e + d * h, c * g + d * i].map(n))], ['BA', M([e * a + g * c, e * b + g * d, h * a + i * c, h * b + i * d].map(n))], ['A times the point (1 ; 0)', '(' + f(a) + ' ; ' + f(c) + ')']] } };
  },
  steps: ['A matrix is a grid of numbers. Its order is rows × columns.', 'Add matrices entry by entry.', 'To multiply, take a row of the first with a column of the second.', 'The identity matrix is [1 0 ; 0 1].', 'The determinant of [a b ; c d] is ad − bc.', 'A matrix can move a point: that is a transformation.'],
  cp: [['The determinant of [2 1 ; 5 3] is', ['1', '11', '−1', '6']], ['[1 0 ; 0 1] is called the', ['identity matrix', 'zero matrix', 'inverse matrix', 'singular matrix']]],
  qs: ['matrix|E|What is the order of a matrix with 2 rows and 3 columns?|2 × 3|Rows first, then columns',
    'matrix|E|Find [1 2 ; 3 4] × [5 ; 6].|[17 ; 39]|1 × 5 + 2 × 6 = 17;3 × 5 + 4 × 6 = 39',
    'matrix|E|[x 3 ; 2 y] + [4 1 ; 0 2] = [9 4 ; 2 7]. Find x and y.|x = 5 and y = 5|x + 4 = 9;y + 2 = 7',
    'inverse2|E|Find the determinant of [4 2 ; 3 5].|14|4 × 5 − 2 × 3',
    'inverse2|E|Find the inverse of [3 1 ; 5 2].|[2 −1 ; −5 3]|The determinant is 1;Swap the diagonal and change the other signs',
    'inverse2|E|Solve [2 1 ; 1 1] [x ; y] = [7 ; 4] using the inverse.|x = 3 and y = 1|The determinant is 1;The inverse is [1 −1 ; −1 2]',
    'mattransform|E|What does [−1 0 ; 0 1] do to a shape?|reflection in the y-axis|(x ; y) goes to (−x ; y)',
    'mattransform|E|Find the image of (3 ; 2) under [0 −1 ; 1 0].|(−2 ; 3)|x′ = −2 and y′ = 3;This is a 90° turn anticlockwise',
    'mattransform|E|Which matrix enlarges by scale factor 3 about the origin?|[3 0 ; 0 3]|It multiplies both x and y by 3'] });
