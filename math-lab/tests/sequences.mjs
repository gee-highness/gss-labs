const fits = (s, f) => { if (![1, 2, 3, 4].every(n => f(n) === s[n - 1])) throw new Error('bad ' + s); };
fits([3, 6, 11, 18], n => n * n + 2); fits([4, 13, 26, 43], n => 2 * n * n + 3 * n - 1); fits([2, 9, 28, 65], n => n ** 3 + 1); fits([3, 9, 27, 81], n => 3 ** n); fits([7, 12, 17, 22], n => 5 * n + 2);
export default { cases: [[{}, 'n² + 2'], [{ a: 0, b: 3, c: 2 }, '3n + 2'], [{ a: 3 }, 'always 6']],
  a: [{ s: '5n + 2' }, 4 - 3 * 49, (165 + 3) / 6, { s: 'n² + 2' }, { s: '2n² + 3n − 1' }, { s: 'n³ + 1' }, { s: '3ⁿ' }], cp: [null, 3] };
