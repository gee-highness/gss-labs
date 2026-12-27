const sum = (n, t) => Array.from({ length: n }, (_, i) => t(i + 1)).reduce((a, b) => a + b, 0);
let k = 0; while (sum(k, i => 2 * i) < 930) k++;
export default { cases: [[{}, 'a ÷ (1 − r) = 16'], [{ kind: 'arithmetic', a: 1, d: 1, n: 60 }, '1 830'], [{ d: 2 }, 'no sum to infinity']],
  a: [5 + 29 * 4, sum(40, i => 5 * i - 2), k, sum(25, i => 2 * i + 1), 3 * 2 ** 7, sum(6, i => 4 * 3 ** (i - 1)), sum(60, i => 18 / 3 ** (i - 1)), [1, 3]], cp: [sum(100, i => i), null] };
