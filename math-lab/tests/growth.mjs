const pow = (b, n) => { let x = 1; for (let i = 0; i < n; i++) x *= b; return x; };
let n = 0, x = 2000; while (x <= 3000) { x *= 1.07; n++; }
export default { cases: [[{ n: 2, m: '1' }, 'After 2 years: 1 210'], [{ how: 'straight line decay', r: 90, n: 60 }, 'After 60 years: 0'], [{ r: 0 }, 'After 8 years: 1 000']],
  a: [5000 * pow(1.08, 3), 200000 * pow(1.05, 4), Math.round(20000 * pow(0.97, 5)), 800 + 800 * 9 * 5 / 100, 90000 * pow(0.85, 4), 12000 - 3 * 2400, (pow(1.01, 12) - 1) * 100, (pow(1.02, 4) - 1) * 100, n, Math.log(2) / -Math.log(0.88)], cp: [1000 * 1.1 * 1.1, null] };
