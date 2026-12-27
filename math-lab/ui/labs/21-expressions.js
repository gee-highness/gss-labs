ML.lab({ id: 'expressions', area: 'alg', title: 'Algebra: letters and brackets',
  about: 'Choose the numbers in two brackets. See the product and test it with x.',
  in: [['a', 'a', 1, -50, 50], ['b', 'b', 3, -50, 50], ['c', 'c', 1, -50, 50], ['d', 'd', -5, -50, 50], ['x', 'Test value of x', 2, -100, 100]],
  run: v => { const { f, poly, term } = ML.u, { a, b, c, d, x } = v, br = (p, q) => '(' + (term(p, 'x', true) || '') + (p ? term(q, '') : f(q)) + ')';
    const P = [a * c, a * d + b * c, b * d];
    return { say: [br(a, b) + br(c, d) + ' = ' + poly(P) + '.', 'At x = ' + f(x) + ': brackets give ' + f((a * x + b) * (c * x + d)) + ' and the expansion gives ' + f(P[0] * x * x + P[1] * x + P[2]) + '.'],
      table: { head: ['×', term(c, 'x', true) || '0', f(d)], rows: [[term(a, 'x', true) || '0', term(a * c, 'x²', true) || '0', term(a * d, 'x', true) || '0'], [f(b), term(b * c, 'x', true) || '0', f(b * d)]] } };
  },
  steps: ['A letter stands for a number. It is called a variable.', 'Like terms have the same letters and powers. Only they can be added.', 'To expand, multiply everything in the bracket.', 'Two brackets give four products.', 'Substitute means put a number in place of a letter.'],
  cp: [['Expand (x + 3)(x − 5).', ['x² − 2x − 15', 'x² + 2x − 15', 'x² − 15', 'x² − 2x + 15']], ['Simplify 3a + 2b − a + 5b.', ['2a + 7b', '4a + 7b', '9ab', '2a + 3b']]],
  qs: ['algebra|7|In the expression 4x + 9, what is the 9 called?|constant|It does not change when x changes',
    'algebra|8 E|Simplify 5a² − 3a + 2a² + 8a.|7a² + 5a|Add the a² terms;Add the a terms',
    'algebra|E I|Write an expression for the cost of x pens at R6 and y books at R25.|6x + 25y|6 for each pen;25 for each book',
    'substitute|7 8|Find the value of 3x² − 2 when x = −4.|46|(−4)² = 16;3 × 16 − 2',
    'substitute|E I|v = u + at. Find v when u = 5, a = −2 and t = 7.|−9|5 + (−2)(7)',
    'expand|8 9 E I|Expand and simplify 3x(2x − 5) − 4(x − 2).|6x² − 19x + 8|6x² − 15x;−4x + 8',
    'expand|9 10 E I|Expand (2x + 3)².|4x² + 12x + 9|Square the first and last;Twice the product is 12x',
    'expand|10 E I|Expand (x + 2)(x² − 3x + 4).|x³ − x² − 2x + 8|x times the trinomial;2 times the trinomial;Collect like terms',
    'algebra|7|In 6y + 2, what is the number 6 called?|coefficient|It multiplies the variable',
    'algebra|7|Write in algebra: five less than a number n.|n − 5|Start with n and take away 5'] });
