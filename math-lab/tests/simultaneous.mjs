const two = (a, b, c, d, e, f) => { for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) if (a * x + b * y === c && d * x + e * y === f) return [x, y]; throw new Error('none'); };
export default { cases: [[{}, 'x = 4 and y = 3'], [{ d: 1, e: 1, g: 2 }, 'parallel'], [{ a: -1, b: 1, c: 2, two: 'the parabola y = x²' }, '(−1 ; 1) and (2 ; 4)'], [{ b: 0, two: 'the parabola y = x²' }, 'not 0']],
  a: [two(2, 1, 11, 1, -1, 4), two(3, 2, 4, 5, -3, 13), two(2, 3, 55, 4, 1, 65), [-1, 1, 2, 4], [2, 3, 3, 2], 3], cp: [null, null] };
