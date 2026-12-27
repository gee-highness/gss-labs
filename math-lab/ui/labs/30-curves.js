ML.lab({ id: 'curves', area: 'alg', title: 'Graphs of curves',
  about: 'Change a, p and q. Watch the graph move and stretch.',
  in: [['kind', 'Graph', ['parabola a(x − p)² + q', 'hyperbola a/(x − p) + q', 'exponential a·2^(x − p) + q']], ['a', 'a', 1, -10, 10, 'any'], ['p', 'p (shift right)', 2, -6, 6, 'any'], ['q', 'q (shift up)', -1, -6, 6, 'any'], ['x1', 'Average gradient from x =', 0, -8, 8, 'any'], ['x2', 'to x =', 3, -8, 8, 'any']],
  run: v => { const { f, range, need } = ML.u, { kind, a, p, q, x1, x2 } = v; need(a !== 0, 'a cannot be 0. Choose another a.');
    const par = kind[0] === 'p', hyp = kind[0] === 'h', y = x => par ? a * (x - p) ** 2 + q : hyp ? (x === p ? Infinity : a / (x - p) + q) : a * 2 ** (x - p) + q;
    const say = [par ? 'Turning point (' + f(p) + ' ; ' + f(q) + '). Axis of symmetry x = ' + f(p) + '. ' + (a > 0 ? 'Minimum ' : 'Maximum ') + 'value ' + f(q) + '.' : hyp ? 'Asymptotes x = ' + f(p) + ' and y = ' + f(q) + '.' : 'Horizontal asymptote y = ' + f(q) + '.'];
    if (par) { const d = -q / a; say.push(d < 0 ? 'It does not cut the x-axis.' : 'x-intercepts: ' + [...new Set([p - Math.sqrt(d), p + Math.sqrt(d)])].map(t => f(t, 3)).join(' and ') + '.'); }
    const y1 = y(x1), y2 = y(x2);
    if (x1 !== x2 && isFinite(y1) && isFinite(y2)) say.push('Average gradient: ' + f((y2 - y1) / (x2 - x1), 3) + '.'); else say.push('Choose two different x values on the graph for an average gradient.');
    const pts = [], xs = range(-8, 8, 320); let prev = null; for (const x of xs) { if (hyp && prev !== null && prev < p && x >= p) pts.push([x, Infinity]); pts.push([x, y(x)]); prev = x; }
    const items = [['path', pts]]; if (hyp) items.push(['line', p, -10, p, 10, 'd'], ['line', -8, q, 8, q, 'd']); if (!par && !hyp) items.push(['line', -8, q, 8, q, 'd']);
    return { say, svg: { box: [-8, -10, 8, 10], grid: true, tall: 360, alt: kind, items } };
  },
  steps: ['In y = a(x − p)² + q the turning point is (p ; q).', 'A negative a turns a parabola upside down.', 'p moves the graph right and q moves it up.', 'A hyperbola has two asymptotes that it never reaches.', 'To solve f(x) = g(x) on a graph, read where they cross.', 'Average gradient is the change in y over the change in x.'],
  cp: [['The turning point of y = (x − 2)² − 1 is', ['(2 ; −1)', '(−2 ; −1)', '(2 ; 1)', '(−1 ; 2)']], ['The asymptotes of y = 3/x + 2 are', ['x = 0 and y = 2', 'x = 2 and y = 0', 'x = 3 and y = 2', 'y = 3 only']]],
  qs: ['parabola|10 E|Write the turning point of y = x² − 4x + 3.|(2 ; −1)|x = −b ÷ 2a = 2;y = 4 − 8 + 3',
    'parabola|10 11 E|Where does y = 2x² − 8 cut the x-axis?|x = −2 and x = 2|2x² = 8',
    'parabola|11|The graph y = x² is moved 3 left and 4 up. Write its equation.|y = (x + 3)² + 4|Left 3 gives x + 3;Up 4 adds 4',
    'parabola|11|y = a(x − 1)² + 2 passes through (3 ; −6). Find a.|−2|−6 = 4a + 2',
    'hyperbola|10 E I|Write the asymptotes of y = 6/(x − 1) − 3.|x = 1 and y = −3|The bottom is 0 at x = 1;The curve gets close to y = −3',
    'hyperbola|10 E I|Find the y-intercept of y = 3 × 2ˣ − 5.|−2|Put x = 0: 3 − 5',
    'graphsolve|E I|Where does the line y = x meet y = x² − 6? Give the x values.|x = −2 and x = 3|x² − x − 6 = 0',
    'graphsolve|E I|The graph of y = x² − 4x is used to solve x² − 4x = −3. Which line do you draw, and what are the solutions?|y = −3; x = 1 and x = 3|Draw the horizontal line y = −3;Read where it cuts the curve',
    'avggrad|11 E I|Find the average gradient of y = x² from x = 1 to x = 4.|5|(16 − 1) ÷ 3',
    'avggrad|E I|A tangent to a curve passes through (1 ; 2) and (5 ; 14). Estimate the gradient at the point it touches.|3|12 ÷ 4'] });
