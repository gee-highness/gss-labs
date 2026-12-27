const two = (bag, keep, ok) => { let y = 0, t = 0; bag.forEach((a, i) => bag.forEach((b, j) => { if (keep || i !== j) { t++; if (ok(a, b)) y++; } })); return y / t; };
export default { cases: [[{}, 'P(at least one red) = 21/25'], [{ back: 'is kept out' }, 'red, red 3/10'], [{ r: 1, b: 0 }, 'at least 2']],
  a: [1 / 12, two(['r', 'r', 'r', 'r', 'g', 'g', 'g', 'g', 'g', 'g'], false, (a, b) => a === 'r' && b === 'r'), 0.7, 30 / 60, 0.18, { s: 'no' }, two(['w', 'w', 'b', 'b', 'b'], false, (a, b) => a !== b), 10 / 25, [4, 5, 6].filter(x => x % 2 === 0).length / 3], cp: [0.25, null] };
