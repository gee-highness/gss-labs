const R = Math.PI / 180, solve = f => [...Array(361).keys()].filter(x => Math.abs(f(x * R)) < 1e-9);
export default { cases: [[{}, 'x = 30°, 150°'], [{ k: 2 }, 'no solution'], [{ fn: 'cos', k: -1 }, 'x = 180°'], [{ b: 2 }, 'Period 180°']],
  a: [+Math.cos(120 * R).toFixed(10), 180 - 150, -3 / 5, [3, 360 / 2], 2 + 1, 30, solve(x => 2 * Math.cos(x) + 1), solve(x => Math.tan(x) - 1), solve(x => Math.sin(x) + 0.5), { s: '−cos x' }, { s: 'cos x' }, Math.round(Math.sin(330 * R) * 10) / 10], cp: [null, 180] };
