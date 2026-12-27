const d = (f, x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
export default { cases: [[{}, 'tends to 6'], [{}, 'y = 6x − 9'], [{ a: 1, b: 0, c: -3 }, '(−1 ; 2) maximum'], [{ a: 0, b: 0, c: 0 }, 'no maximum']],
  a: [+((2.000001 ** 2 - 4) / 0.000001).toFixed(3), { e: '6*x' }, { e: '12*x*x-5' }, { e: '-12/x**3' }, Math.round(d(x => x * x - 6 * x, 5)), { s: 'y = 4x − 4' }, [4, 16 - 32 + 3], [-1, -1 + 3], Math.max(...[...Array(2001)].map((_, i) => i / 100 * (20 - i / 100))), [3, 30 * 3 - 45]], cp: [null, 6] };
