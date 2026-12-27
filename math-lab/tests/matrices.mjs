const mul = (m, v) => [m[0] * v[0] + m[1] * v[1], m[2] * v[0] + m[3] * v[1]];
export default { cases: [[{}, 'A⁻¹ = [3  −1 ; −5  2]'], [{ a: 1, b: 2, c: 2, d: 4 }, 'no inverse'], [{}, 'Determinant of A = 1']],
  a: [[2, 3], mul([1, 2, 3, 4], [5, 6]), [9 - 4, 7 - 2], 4 * 5 - 2 * 3, [2, -1, -5, 3], [3, 1], { s: 'reflection in the y-axis' }, mul([0, -1, 1, 0], [3, 2]), [3, 0, 0, 3]], cp: [1, null] };
