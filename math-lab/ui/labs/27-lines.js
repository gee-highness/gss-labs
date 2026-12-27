ML.lab({ id: 'lines', area: 'alg', title: 'Straight-line graphs',
  about: 'Choose two points. See the gradient, length, mid-point and equation.',
  in: [['x1', 'x of point A', 1, -100, 100], ['y1', 'y of point A', 2, -100, 100], ['x2', 'x of point B', 4, -100, 100], ['y2', 'y of point B', 6, -100, 100]],
  run: v => { const { f, frac, term, need } = ML.u, { x1, y1, x2, y2 } = v, dx = x2 - x1, dy = y2 - y1; need(dx || dy, 'Choose two different points.');
    const say = ['Length AB = ' + f(Math.hypot(dx, dy), 3) + '. Mid-point = (' + f((x1 + x2) / 2) + ' ; ' + f((y1 + y2) / 2) + ').'];
    if (!dx) say.push('The line is vertical: x = ' + f(x1) + '. It has no gradient. It makes 90° with the x-axis.');
    else { const m = dy / dx, c = y1 - m * x1, angle = (Math.atan(m) * 180 / Math.PI + 180) % 180;
      say.push('Gradient m = ' + frac(dy, dx) + '. Equation: y = ' + (dy ? (m === 1 ? 'x' : m === -1 ? '−x' : Number.isInteger(m) ? f(m) + 'x' : '(' + frac(dy, dx) + ')x') + (c ? (c > 0 ? ' + ' : ' − ') + frac(Math.abs(y1 * dx - dy * x1), Math.abs(dx)) : '') : frac(y1, 1)) + '.', 'Inclination: ' + f(angle, 1) + '°.', dy ? 'A perpendicular line has gradient ' + frac(-dx, dy) + '.' : 'A perpendicular line is vertical.'); }
    const lo = Math.min(x1, x2, y1, y2, 0) - 2, hi = Math.max(x1, x2, y1, y2, 0) + 2;
    return { say, svg: { box: [lo, lo, hi, hi], grid: true, alt: 'Line through A and B', items: [dx ? ['line', lo, y1 + dy / dx * (lo - x1), hi, y1 + dy / dx * (hi - x1), 'd'] : ['line', x1, lo, x1, hi, 'd'], ['line', x1, y1, x2, y2, 'a'], ['dot', x1, y1], ['dot', x2, y2], ['text', x1, y1, 'A'], ['text', x2, y2, 'B']] } };
  },
  steps: ['A point is written (x ; y): across first, then up.', 'Gradient is the change in y over the change in x.', 'In y = mx + c, m is the gradient and c is where it cuts the y-axis.', 'Parallel lines have equal gradients. Perpendicular ones multiply to −1.', 'Length is found with Pythagoras.', 'The inclination θ has tan θ = m.'],
  cp: [['The distance from (1 ; 2) to (4 ; 6) is', ['5', '7', '25', '√7']], ['The gradient of y = 3 − 2x is', ['−2', '3', '2', '−3']]],
  qs: ['plot|8 9|Which point is 3 left of the origin and 2 up?|(−3 ; 2)|Left is negative x',
    'plot|E I|The line y = 2x − 5 passes through (4 ; k). Find k.|3|2 × 4 − 5',
    'lineq|9 E I|Find the gradient of the line through (2 ; 1) and (6 ; 9).|2|(9 − 1) ÷ (6 − 2)',
    'lineq|9 E I|Where does y = 3x − 12 cut the x-axis and the y-axis?|x = 4 and y = −12|Put y = 0;Put x = 0',
    'lineeq2|11 E I|Find the equation of the line through (1 ; 3) and (3 ; 11).|y = 4x − 1|Gradient 8 ÷ 2 = 4;3 = 4 + c',
    'perp|10 E I|Find the gradient of a line perpendicular to y = 4x + 1.|−1/4|The product of the gradients is −1',
    'perp|10 E I|Find the equation of the line through (0 ; 5) parallel to y = −2x + 1.|y = −2x + 5|Same gradient −2;c = 5',
    'distance|10 E I|Find the length from (−2 ; 3) to (6 ; −3).|10|√(8² + 6²)',
    'distance|10 E I|Find the mid-point of (3 ; −4) and (9 ; 10).|(6 ; 3)|Average the x values and the y values',
    'incline|11|Find the inclination of a line with gradient −1.|135°|tan θ = −1;θ is between 90° and 180°',
    'lineq|9|The table x = 0, 1, 2 gives y = 3, 5, 7. Write the equation of the graph.|y = 2x + 3|Gradient 2;y is 3 when x is 0',
    'incline|11|Find the gradient of a line with inclination 45°.|1|tan 45°'] });
