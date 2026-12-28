ML.lab({ id: 'curves', area: 'alg', title: WORDS['math.750'],
  about: WORDS['math.751'],
  in: [['kind', 'Graph', ['parabola a(x − p)² + q', 'hyperbola a/(x − p) + q', 'exponential a·2^(x − p) + q']], ['a', 'a', 1, -10, 10, 'any'], ['p', WORDS['math.752'], 2, -6, 6, 'any'], ['q', WORDS['math.753'], -1, -6, 6, 'any'], ['x1', WORDS['math.754'], 0, -8, 8, 'any'], ['x2', 'to x =', 3, -8, 8, 'any']],
  run: v => { const { f, range, need } = ML.u, { kind, a, p, q, x1, x2 } = v; need(a !== 0, WORDS['math.755']);
    const par = kind[0] === 'p', hyp = kind[0] === 'h', y = x => par ? a * (x - p) ** 2 + q : hyp ? (x === p ? Infinity : a / (x - p) + q) : a * 2 ** (x - p) + q;
    const say = [par ? WORDS['math.756'] + f(p) + ' ; ' + f(q) + WORDS['math.757'] + f(p) + '. ' + (a > 0 ? 'Minimum ' : 'Maximum ') + 'value ' + f(q) + '.' : hyp ? 'Asymptotes x = ' + f(p) + ' and y = ' + f(q) + '.' : WORDS['math.758'] + f(q) + '.'];
    if (par) { const d = -q / a; say.push(d < 0 ? WORDS['math.759'] : 'x-intercepts: ' + [...new Set([p - Math.sqrt(d), p + Math.sqrt(d)])].map(t => f(t, 3)).join(' and ') + '.'); }
    const y1 = y(x1), y2 = y(x2);
    if (x1 !== x2 && isFinite(y1) && isFinite(y2)) say.push(WORDS['math.760'] + f((y2 - y1) / (x2 - x1), 3) + '.'); else say.push(WORDS['math.761']);
    const pts = [], xs = range(-8, 8, 320); let prev = null; for (const x of xs) { if (hyp && prev !== null && prev < p && x >= p) pts.push([x, Infinity]); pts.push([x, y(x)]); prev = x; }
    const items = [['path', pts]]; if (hyp) items.push(['line', p, -10, p, 10, 'd'], ['line', -8, q, 8, q, 'd']); if (!par && !hyp) items.push(['line', -8, q, 8, q, 'd']);
    return { say, svg: { box: [-8, -10, 8, 10], grid: true, tall: 360, alt: kind, items } };
  },
  steps: [WORDS['math.762'], WORDS['math.763'], WORDS['math.764'], WORDS['math.765'], WORDS['math.766'], WORDS['math.767']],
  cp: [[WORDS['math.768'], ['(2 ; −1)', '(−2 ; −1)', '(2 ; 1)', '(−1 ; 2)']], [WORDS['math.769'], ['x = 0 and y = 2', 'x = 2 and y = 0', 'x = 3 and y = 2', 'y = 3 only']]],
  qs: [WORDS['math.770'],
    WORDS['math.771'],
    WORDS['math.772'],
    WORDS['math.773'],
    WORDS['math.774'],
    WORDS['math.775'],
    WORDS['math.776'],
    WORDS['math.777'],
    WORDS['math.778'],
    WORDS['math.779']] });
