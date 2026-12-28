ML.lab({ id: 'lines', area: 'alg', title: WORDS['math.660'],
  about: WORDS['math.661'],
  in: [['x1', WORDS['math.662'], 1, -100, 100], ['y1', WORDS['math.663'], 2, -100, 100], ['x2', WORDS['math.664'], 4, -100, 100], ['y2', WORDS['math.665'], 6, -100, 100]],
  run: v => { const { f, frac, term, need } = ML.u, { x1, y1, x2, y2 } = v, dx = x2 - x1, dy = y2 - y1; need(dx || dy, WORDS['math.666']);
    const say = [WORDS['math.667'] + f(Math.hypot(dx, dy), 3) + '. Mid-point = (' + f((x1 + x2) / 2) + ' ; ' + f((y1 + y2) / 2) + ').'];
    if (!dx) say.push(WORDS['math.668'] + f(x1) + '. It has no gradient. It makes 90° with the x-axis.');
    else { const m = dy / dx, c = y1 - m * x1, angle = (Math.atan(m) * 180 / Math.PI + 180) % 180;
      say.push('Gradient m = ' + frac(dy, dx) + '. Equation: y = ' + (dy ? (m === 1 ? 'x' : m === -1 ? '−x' : Number.isInteger(m) ? f(m) + 'x' : '(' + frac(dy, dx) + ')x') + (c ? (c > 0 ? ' + ' : ' − ') + frac(Math.abs(y1 * dx - dy * x1), Math.abs(dx)) : '') : frac(y1, 1)) + '.', 'Inclination: ' + f(angle, 1) + '°.', dy ? WORDS['math.669'] + frac(-dx, dy) + '.' : WORDS['math.670']); }
    const lo = Math.min(x1, x2, y1, y2, 0) - 2, hi = Math.max(x1, x2, y1, y2, 0) + 2;
    return { say, svg: { box: [lo, lo, hi, hi], grid: true, alt: WORDS['math.671'], items: [dx ? ['line', lo, y1 + dy / dx * (lo - x1), hi, y1 + dy / dx * (hi - x1), 'd'] : ['line', x1, lo, x1, hi, 'd'], ['line', x1, y1, x2, y2, 'a'], ['dot', x1, y1], ['dot', x2, y2], ['text', x1, y1, 'A'], ['text', x2, y2, 'B']] } };
  },
  steps: [WORDS['math.672'], WORDS['math.673'], WORDS['math.674'], WORDS['math.675'], WORDS['math.676'], WORDS['math.677']],
  cp: [[WORDS['math.678'], ['5', '7', '25', '√7']], [WORDS['math.679'], ['−2', '3', '2', '−3']]],
  qs: [WORDS['math.680'],
    WORDS['math.681'],
    WORDS['math.682'],
    WORDS['math.683'],
    WORDS['math.684'],
    WORDS['math.685'],
    WORDS['math.686'],
    WORDS['math.687'],
    WORDS['math.688'],
    WORDS['math.689'],
    WORDS['math.690'],
    WORDS['math.691']] });
