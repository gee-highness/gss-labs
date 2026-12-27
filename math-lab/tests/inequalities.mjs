let best = 0; for (let x = 0; x <= 5; x++) for (let y = 0; x + y <= 8; y++) best = Math.max(best, 4 * x + 3 * y);
export default { cases: [[{}, 'x > −3'], [{ cap: 8, mx: 5, p: 4, q: 3 }, 'is 29 at (5 ; 3)'], [{ a: 0 }, 'every x']],
  a: [20 / 4, 12 / -3, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter(x => 2 * x + 3 > -5 && 2 * x + 3 <= 9), { s: 'yes' }, [2, 1], [2, 5, 40], best], cp: [null, null] };
