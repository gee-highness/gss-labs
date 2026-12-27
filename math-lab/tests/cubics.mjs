const ev = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
export default { cases: [[{}, 'roots: 1, 2, 3'], [{ k: 4 }, 'remainder is 6'], [{ b: 0, c: 1, d: 1 }, 'no turning points']],
  a: [ev([2, -1, 4, -5], 1), { e: 'x**3-6*x*x+11*x-6' }, (4 - 8) / 2, 2 * -1 * -4, [-1, 3], 1], cp: [ev([1, 0, 0, 1], 2), null] };
