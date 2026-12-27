const save = (x, i, n) => { let b = 0; for (let k = 0; k < n; k++) b = b * (1 + i) + x; return b; };
const payFor = (loan, i, n) => { let lo = 0, hi = loan; for (let t = 0; t < 100; t++) { const m = (lo + hi) / 2; let b = loan; for (let k = 0; k < n; k++) b = b * (1 + i) - m; b > 0 ? lo = m : hi = m; } return lo; };
export default { cases: [[{}, 'gives 1 268.25'], [{ r: 0.1, n: 1 }, 'gives 100'], [{ loan: 1200, r: 12, n: 12 }, 'you pay 106.62']],
  a: [save(500, 0.0075, 60), payFor(250000, 0.11 / 12, 240), 80000 / save(1, 0.005, 48), 90 * 2300 - 60 * 3100], cp: [null, null] };
