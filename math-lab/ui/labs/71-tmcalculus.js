ML.lab({ id: 'tmcalculus', area: 'func', title: 'Integrals and ellipses',
  about: 'Find the area under y = ax² + bx + c between two values. Then check a point on an ellipse.',
  in: [['a', 'a', 1, -100, 100, 'any'], ['b', 'b', 0, -100, 100, 'any'], ['c', 'c', 0, -100, 100, 'any'], ['lo', 'From x =', 0, -100, 100, 'any'], ['hi', 'To x =', 3, -100, 100, 'any'], ['p', 'Ellipse: half width', 5, 0.1, 1000, 'any'], ['q', 'Ellipse: half height', 3, 0.1, 1000, 'any']],
  run: v => { const { f, need } = ML.u, { a, b, c, lo, hi, p, q } = v; need(p > 0 && q > 0, 'The half width and half height must be more than 0.');
    const F = x => a * x ** 3 / 3 + b * x * x / 2 + c * x;
    return { say: ['The integral from ' + f(lo) + ' to ' + f(hi) + ' is ' + f(F(hi) - F(lo), 4) + '.', 'Area below the x-axis counts as negative.', 'Ellipse: x²/' + f(p * p, 3) + ' + y²/' + f(q * q, 3) + ' = 1. It crosses the axes at x = ±' + f(p) + ' and y = ±' + f(q) + '.'] };
  },
  steps: ['Integration reverses differentiation.', 'The integral of xⁿ is xⁿ⁺¹ ÷ (n + 1), when n is not −1.', 'An indefinite integral ends with + C.', 'A definite integral is F(top) − F(bottom).', 'An ellipse with centre at the origin has x²/a² + y²/b² = 1.', 'It crosses the x-axis at ±a and the y-axis at ±b.'],
  cp: [['The integral of 2x is', ['x² + C', '2 + C', '2x² + C', 'x + C']], ['The ellipse x²/16 + y²/9 = 1 crosses the x-axis at', ['±4', '±16', '±3', '±9']]],
  qs: [
    'tmintegral|T12|Integrate 3x² from x = 0 to x = 2.|8|x³;8 − 0',
    'tmintegral|T12|Integrate 2x + 1 from x = 1 to x = 4.|18|x² + x;20 − 2',
    'tmintegral|T12|Find the area under y = 4 from x = 2 to x = 7.|20|4 × 5',
    'tmellipse|T12|For x²/25 + y²/4 = 1, what is the positive y where it crosses the y-axis?|2|√4',
    'tmellipse|T12|An arch is half an ellipse 10 m wide. Its equation is x²/25 + y²/9 = 1. How high is it in metres?|3|√9',
    'tmellipse|T12|Is the point (3, 0) inside the ellipse x²/16 + y²/9 = 1? Answer yes or no.|yes|9 ÷ 16 is less than 1'] });
