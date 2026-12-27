ML.lab({ id: 'pythagoras', area: 'trig', title: 'Pythagoras',
  about: 'Choose two sides of a right-angled triangle. Then test three sides.',
  in: [['a', 'Side a', 3, 0.1, 10000, 'any'], ['b', 'Side b', 4, 0.1, 10000, 'any'], ['c', 'Third side to test', 5, 0.1, 20000, 'any']],
  run: v => { const { f } = ML.u, { a, b, c } = v, h = Math.hypot(a, b), [x, y, z] = [a, b, c].slice().sort((p, q) => p - q), right = Math.abs(x * x + y * y - z * z) < 1e-9 * z * z;
    return { say: ['Longest side = √(' + f(a * a) + ' + ' + f(b * b) + ') = ' + f(h, 4) + '.', f(a) + ', ' + f(b) + ' and ' + f(c) + (right ? ' make a right-angled triangle.' : x + y <= z ? ' cannot make a triangle.' : ' do not make a right angle.')], svg: { box: [-h * 0.15, -h * 0.15, Math.max(a, b) * 1.3, Math.max(b, a / 2) * 1.2], alt: 'Right-angled triangle', items: [['poly', [[0, 0], [a, 0], [0, b]]], ['rect', 0, 0, h * 0.06, h * 0.06, 'l'], ['text', a / 2, -h * 0.09, 'a'], ['text', -h * 0.07, b / 2, 'b'], ['text', a / 2 + h * 0.05, b / 2 + h * 0.03, 'c']] } };
  },
  steps: ['In a right-angled triangle, c² = a² + b².', 'c is the hypotenuse, the side facing the right angle.', 'To find a short side, subtract: a² = c² − b².', 'If c² = a² + b², the triangle has a right angle.', 'An answer may be left as a surd, like √13.'],
  cp: [['Legs 3 and 4. The hypotenuse is', ['5', '7', '25', '1']], ['Which sides make a right angle?', ['5, 12, 13', '4, 5, 6', '2, 3, 4', '6, 7, 8']]],
  qs: ['pyth|8 9 E I|The legs of a right-angled triangle are 8 cm and 15 cm. Find the hypotenuse.|17 cm|64 + 225 = 289;√289',
    'pyth|8 9 E I|A ladder 5 m long leans on a wall. Its foot is 1.4 m from the wall. How high does it reach?|4.8 m|5² − 1.4² = 23.04;√23.04',
    'pyth|9|The legs are 2 and 3. Give the hypotenuse in surd form.|√13|4 + 9 = 13',
    'pythtest|8|Is a triangle with sides 7, 24 and 25 right-angled? Say yes or no.|yes|49 + 576 = 625',
    'pythtest|8|Is a triangle with sides 8, 9 and 12 right-angled? Say yes or no.|no|64 + 81 = 145, not 144'] });
