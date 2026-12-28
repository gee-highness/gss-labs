ML.lab({ id: 'tmnumbers', area: 'num', title: 'Binary and complex numbers',
  about: 'Change a number to binary. Then add and multiply two complex numbers.',
  in: [['n', 'Whole number', 13, 0, 1000000], ['a', 'First number: real part', 3, -1000, 1000, 'any'], ['b', 'First number: imaginary part', 2, -1000, 1000, 'any'], ['c', 'Second number: real part', 1, -1000, 1000, 'any'], ['d', 'Second number: imaginary part', -4, -1000, 1000, 'any']],
  run: v => { const { f, need } = ML.u, { n, a, b, c, d } = v; need(Number.isInteger(n) && n >= 0 && n <= 1000000, 'Use a whole number from 0 to 1 000 000.');
    const z = (x, y) => f(x, 4) + (y < 0 ? ' − ' : ' + ') + f(Math.abs(y), 4) + 'i';
    return { say: [f(n) + ' in binary is ' + n.toString(2) + '.', 'Sum: ' + z(a + c, b + d) + '.', 'Product: ' + z(a * c - b * d, a * d + b * c) + '.', 'Modulus of the first number: ' + f(Math.hypot(a, b), 3) + '.'] };
  },
  steps: ['Binary uses only the digits 0 and 1.', 'Each binary place is worth twice the place to its right: 8, 4, 2, 1.', 'In binary, 1 + 1 = 10.', 'i is the number whose square is −1.', 'A complex number a + bi has a real part a and an imaginary part b.', 'Add the real parts together and the imaginary parts together.'],
  cp: [['The binary number 101 equals', ['5', '3', '101', '6']], ['i² equals', ['−1', '1', 'i', '0']]],
  qs: [
    'tmbinary|T10|Write 1011 (binary) as a decimal number.|11|8 + 0 + 2 + 1',
    'tmbinary|T10|Write 22 in binary.|10110|22 = 16 + 4 + 2',
    'tmbinary|T10|Add the binary numbers 110 and 11. Give the answer in binary.|1001|6 + 3 = 9',
    'tmcomplex|T12|Add 2 + 5i and 4 − 3i. Give the real part.|6|2 + 4',
    'tmcomplex|T12|Work out (1 + 2i)(3 + i). Give the imaginary part.|7|3 + i + 6i + 2i²;1 + 7i',
    'tmcomplex|T12|Find the modulus of 6 + 8i.|10|√(36 + 64)'] });
