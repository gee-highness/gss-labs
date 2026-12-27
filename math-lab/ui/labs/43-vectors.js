ML.lab({ id: 'vectors', area: 'geo', title: 'Vectors',
  about: 'Draw two vectors. See their sum, difference and length.',
  in: [['a', 'a: across', 3, -50, 50], ['b', 'a: up', 4, -50, 50], ['c', 'b: across', 2, -50, 50], ['d', 'b: up', -1, -50, 50], ['k', 'Scalar k', 2, -5, 5]],
  run: v => { const { f } = ML.u, { a, b, c, d, k } = v, V = (x, y) => '(' + f(x) + ' ; ' + f(y) + ')', par = a * d - b * c === 0 && (a || b) && (c || d);
    const m = Math.max(3, Math.abs(a), Math.abs(b), Math.abs(a + c), Math.abs(b + d), Math.abs(c), Math.abs(d)) + 1;
    return { say: ['Length of a = ' + f(Math.hypot(a, b), 3) + '. Length of b = ' + f(Math.hypot(c, d), 3) + '.', par ? 'a and b are parallel: one is a multiple of the other.' : 'a and b are not parallel.'],
      table: { head: ['Vector', 'Components'], rows: [['a + b', V(a + c, b + d)], ['a − b', V(a - c, b - d)], ['k a', V(k * a, k * b)], ['From A(a) to B(b): b − a', V(c - a, d - b)], ['Mid-point of AB', V((a + c) / 2, (b + d) / 2)]] },
      svg: { box: [-m, -m, m, m], grid: true, alt: 'Vectors a, b and a plus b', items: [['line', 0, 0, a, b, 'a'], ['line', a, b, a + c, b + d, 'l'], ['line', 0, 0, a + c, b + d, 'd'], ['dot', a, b], ['dot', a + c, b + d], ['text', a / 2, b / 2, 'a'], ['text', a + c / 2, b + d / 2, 'b']] } };
  },
  steps: ['A vector has a size and a direction.', 'Write it as (across ; up).', 'Add vectors by adding the parts.', 'Length of (x ; y) is √(x² + y²).', 'From A to B is b − a.', 'Points are collinear if the vectors between them are parallel and share a point.'],
  cp: [['The length of (3 ; 4) is', ['5', '7', '25', '12']], ['Which is parallel to (2 ; 3)?', ['(4 ; 6)', '(3 ; 2)', '(2 ; −3)', '(4 ; 5)']]],
  qs: ['vector|E I|a = (2 ; −5) and b = (−3 ; 1). Find a + b.|(−1 ; −4)|2 + (−3);−5 + 1',
    'vector|E I|Find 3a − b when a = (1 ; 4) and b = (5 ; −2).|(−2 ; 14)|3a = (3 ; 12)',
    'vector|E I|Find the magnitude of (−5 ; 12).|13|√(25 + 144)',
    'vectorgeo|E I|A is (1 ; 2) and B is (7 ; 10). Write the vector AB.|(6 ; 8)|b − a',
    'vectorgeo|E I|OA = (2 ; 1), OB = (8 ; 4). M is the mid-point of AB. Find OM.|(5 ; 2.5)|(a + b) ÷ 2',
    'vectorgeo|E I|A(0 ; 0), B(2 ; 3), C(6 ; k) are collinear. Find k.|9|AC is a multiple of AB;6 = 3 × 2'] });
