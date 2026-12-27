ML.lab({ id: 'circlegeom', area: 'geo', title: 'Equations of circles',
  about: 'Choose a centre and a radius. See the equation and a tangent.',
  in: [['a', 'x of the centre', 1, -20, 20], ['b', 'y of the centre', 2, -20, 20], ['r', 'Radius', 5, 1, 30, 'any'], ['t', 'Tangent point angle in degrees', 53, 0, 360]],
  run: v => { const { f, term } = ML.u, { a, b, r, t } = v, br = (n, s) => n ? '(' + s + (n > 0 ? ' − ' : ' + ') + f(Math.abs(n)) + ')²' : s + '²';
    const c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180), x = a + r * c, y = b + r * s, flat = Math.abs(s) < 1e-9, up = Math.abs(c) < 1e-9;
    const tan = flat ? 'x = ' + f(x, 2) : up ? 'y = ' + f(y, 2) : (() => { const m = -c / s, k = y - m * x; return 'y = ' + term(+m.toFixed(2), 'x', true) + (Math.abs(k) > 0.005 ? term(+k.toFixed(2), '') : ''); })();
    const w = r * 1.6;
    return { say: ['Equation: ' + br(a, 'x') + ' + ' + br(b, 'y') + ' = ' + f(r * r, 3) + '.', 'Point on the circle: (' + f(x, 2) + ' ; ' + f(y, 2) + '). Tangent there: ' + tan + '.', 'The tangent is at 90° to the radius.'],
      svg: { box: [a - w, b - w, a + w, b + w], grid: true, alt: 'Circle and tangent', items: [['circle', a, b, r, 'a'], ['line', a, b, x, y], ['line', x + w * s, y - w * c, x - w * s, y + w * c, 'd'], ['dot', a, b], ['dot', x, y]] } };
  },
  steps: ['A circle is all the points at distance r from the centre.', 'Its equation is (x − a)² + (y − b)² = r².', 'To read the centre, change the signs.', 'Complete the square to get this form.', 'A tangent is perpendicular to the radius at that point.'],
  cp: [['The centre of (x − 3)² + (y + 1)² = 16 is', ['(3 ; −1)', '(−3 ; 1)', '(3 ; 1)', '(16 ; 0)']], ['The radius of x² + y² = 49 is', ['7', '49', '24.5', '14']]],
  qs: ['circleeq|12|Write the equation of the circle with centre (2 ; −3) and radius 4.|(x − 2)² + (y + 3)² = 16|Change the signs of the centre;Square the radius',
    'circleeq|12|Find the radius of x² + y² − 6x + 8y = 0.|5|(x − 3)² + (y + 4)² = 25',
    'circleeq|12|Find the equation of the tangent to x² + y² = 25 at (3 ; 4).|3x + 4y = 25|The radius has gradient 4/3;The tangent has gradient −3/4',
    'circleeq|12|Does the point (6 ; 1) lie inside, on or outside (x − 2)² + (y − 1)² = 25?|inside|The distance squared is 16;16 is less than 25'] });
