ML.lab({ id: 'calculus', area: 'alg', title: 'Differential calculus',
  about: 'Choose a cubic. See the gradient and the tangent at any point.',
  in: [['a', 'a in ax³ + bx² + cx + d', 0, -10, 10, 'any'], ['b', 'b', 1, -20, 20, 'any'], ['c', 'c', 0, -50, 50, 'any'], ['d', 'd', 0, -50, 50, 'any'], ['x', 'Tangent at x =', 3, -10, 10, 'any'], ['h', 'Step h for the limit', 0.001, 0.000001, 2, 'any']],
  run: v => { const { f, poly, range, term } = ML.u, { a, b, c, d, x, h } = v, F = t => a * t ** 3 + b * t * t + c * t + d, m = 3 * a * x * x + 2 * b * x + c, y = F(x), k = y - m * x;
    const say = ['f(x) = ' + poly([a, b, c, d]) + ', so f′(x) = ' + poly([3 * a, 2 * b, c]) + '.', '(f(x + h) − f(x)) ÷ h = ' + f((F(x + h) - y) / h, 4) + '. As h gets smaller it tends to ' + f(m, 4) + '.', 'Tangent at x = ' + f(x) + ': ' + (m ? 'y = ' + (term(+m.toFixed(4), 'x', true)) + (k ? term(+k.toFixed(4), '') : '') : 'y = ' + f(k, 4)) + '.'];
    const A = 3 * a, B = 2 * b; const sp = A ? (B * B - 4 * A * c > 0 ? [(-B - Math.sqrt(B * B - 4 * A * c)) / (2 * A), (-B + Math.sqrt(B * B - 4 * A * c)) / (2 * A)].sort((p, q) => p - q) : []) : B ? [-c / B] : [];
    say.push(sp.length ? 'Stationary points: ' + sp.map(s => '(' + f(s, 3) + ' ; ' + f(F(s), 3) + ') ' + (6 * a * s + 2 * b > 0 ? 'minimum' : 'maximum')).join(', ') + '.' : 'There is no maximum or minimum.');
    const pts = range(x - 5, x + 5, 80).map(t => [t, F(t)]), ys = pts.map(p => p[1]), lo = Math.min(0, ...ys), hi = Math.max(1, ...ys);
    return { say, svg: { box: [x - 5, lo, x + 5, hi], tall: 300, grid: true, alt: 'Curve and tangent', items: [['path', pts], ['line', x - 2, y - 2 * m, x + 2, y + 2 * m, 'l'], ['dot', x, y]] } };
  },
  steps: ['A limit is the value something gets close to.', 'f′(x) = limit of (f(x + h) − f(x)) ÷ h as h tends to 0.', 'The derivative of axⁿ is naxⁿ⁻¹.', 'f′(x) is the gradient of the tangent.', 'At a maximum or minimum, f′(x) = 0.', 'Speed is the rate of change of distance.'],
  cp: [['The derivative of x³ is', ['3x²', '3x', 'x²', '2x³']], ['The gradient of y = x² at x = 3 is', ['6', '9', '3', '2']]],
  qs: ['limits|12|Find the limit of (x² − 4)/(x − 2) as x tends to 2.|4|Factorise: x + 2',
    'limits|12|Use first principles to differentiate f(x) = 3x².|6x|(3(x + h)² − 3x²) ÷ h = 6x + 3h;Let h tend to 0',
    'deriv|12 E I|Differentiate y = 4x³ − 5x + 7.|12x² − 5|Multiply by the power and lower it by 1;A constant gives 0',
    'deriv|12|Differentiate y = 6/x².|−12/x³|Write as 6x⁻²;−12x⁻³',
    'deriv|12 E I|Find the gradient of y = x² − 6x at x = 5.|4|dy/dx = 2x − 6',
    'tangentline|12|Find the equation of the tangent to y = x² at x = 2.|y = 4x − 4|Gradient 4 and point (2 ; 4);4 = 8 + c',
    'optimise|12 E I|Find the minimum point of y = x² − 8x + 3.|(4 ; −13)|2x − 8 = 0;y = 16 − 32 + 3',
    'optimise|E I|Find the turning points of y = x³ − 3x. Give the maximum point.|(−1 ; 2)|3x² − 3 = 0;At x = −1 the gradient goes from positive to negative',
    'optimise|12|A rectangle has perimeter 40 m. Find the greatest possible area.|100 m²|A = x(20 − x);A′ = 20 − 2x = 0;x = 10',
    'optimise|12|A ball has height h = 30t − 5t² metres. When is it highest, and how high?|3 s and 45 m|h′ = 30 − 10t = 0;h(3) = 90 − 45'] });
