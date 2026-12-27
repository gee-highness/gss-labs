const facs = n => Array.from({ length: n }, (_, i) => i + 1).filter(i => n % i === 0), isP = n => facs(n).length === 2;
const hcf = (a, b) => Math.max(...facs(a).filter(x => b % x === 0)), lcm = (a, b) => { let m = a; while (m % b) m += a; return m; };
export default { cases: [[{ a: 24, b: 36 }, 'factor: 12. Lowest common multiple: 72'], [{ a: 7, b: 1 }, 'multiple: 7']],
  a: [[1, 2, 3, 4].map(i => 7 * i), facs(36), [2, 2, 3, 5], Array.from({ length: 16 }, (_, i) => 30 + i).filter(isP), hcf(84, 126), lcm(18, 24), lcm(12, 15)], cp: [29, lcm(4, 6)] };
