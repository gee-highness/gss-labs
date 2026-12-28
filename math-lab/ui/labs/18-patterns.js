ML.lab({ id: 'patterns', area: 'alg', title: WORDS['math.430'],
  about: WORDS['math.431'],
  in: [['start', WORDS['math.432'], 3, -1000, 1000], ['step', 'Step', 4, -100, 100], ['rule', 'Rule', ['add the step each time', 'multiply by the step each time', 'square numbers', 'triangle numbers']]],
  run: v => { const { f } = ML.u, { start, step, rule } = v;
    const t = Array.from({ length: 6 }, (_, i) => rule === 'add the step each time' ? start + step * i : rule === 'multiply by the step each time' ? start * step ** i : rule === 'square numbers' ? (i + 1) ** 2 : (i + 1) * (i + 2) / 2);
    const tri = rule === 'triangle numbers', sq = rule === 'square numbers', dots = [];
    if (tri || sq) { let x = 0; for (let k = 1; k <= 4; k++) { for (let r = 0; r < k; r++) for (let c = 0; c < (sq ? k : r + 1); c++) dots.push(['dot', x + c, sq ? r : k - 1 - r]); x += k + 1.5; } }
    return { say: [WORDS['math.433'] + t.map(x => f(x)).join(', ') + '.'], table: { head: ['Input n', 'Output'], rows: t.map((x, i) => [i + 1, f(x)]) }, svg: dots.length ? { box: [-1, -1, 15, 5], alt: WORDS['math.434'], items: dots } : null };
  },
  steps: [WORDS['math.435'], WORDS['math.436'], WORDS['math.437'], WORDS['math.438'], WORDS['math.439']],
  cp: [[WORDS['math.440'], ['19', '18', '20', '22']], [WORDS['math.441'], ['11', '12', '8', '10']]],
  qs: [WORDS['math.442'],
    WORDS['math.443'],
    WORDS['math.444'],
    WORDS['math.445'],
    WORDS['math.446'],
    WORDS['math.447'],
    WORDS['math.448'],
    WORDS['math.449'],
    WORDS['math.450'],
    WORDS['math.451'],
    WORDS['math.452'],
    WORDS['math.453'],
    WORDS['math.454'],
    WORDS['math.455'],
    WORDS['math.456'],
    WORDS['math.457']] });
