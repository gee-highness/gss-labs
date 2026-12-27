const roots = (a, b, c) => [-1, 1].map(s => (-b + s * Math.sqrt(b * b - 4 * a * c)) / (2 * a)).sort((x, y) => x - y);
export default { cases: [[{}, 'x = 2 or x = 3'], [{ b: 0, c: 1 }, 'no real roots'], [{ a: -1, b: 0, c: 4 }, 'x < −2 or x > 2'], [{ b: 4, c: -1 }, 'irrational']],
  a: [[4, -7], roots(1, 2, -24), roots(2, -7, 3), roots(1, 4, -1), [7, 10], 36 / 4, null, 25 + 24, roots(1, -1, -12), [-5, 5]], cp: [null, null] };
