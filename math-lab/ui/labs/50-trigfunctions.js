ML.lab({ id: 'trigfunctions', area: 'trig', title: 'Trigonometric graphs and equations',
  about: 'Change the graph. Then solve sin, cos or tan equal to k.',
  in: [['fn', 'Function', ['sin', 'cos', 'tan']], ['a', 'a in a·f(bx + p) + q', 1, -4, 4, 'any'], ['b', 'b', 1, 1, 4], ['p', 'p in degrees', 0, -180, 180], ['q', 'q', 0, -3, 3, 'any'], ['k', 'Solve basic f(x) = k', 0.5, -10, 10, 'any']],
  run: v => { const { f, range } = ML.u, { fn, a, b, p, q, k } = v, R = Math.PI / 180, g = Math[fn];
    const say = [fn === 'tan' ? 'Period ' + f(180 / b, 2) + '°. It has asymptotes and no amplitude.' : 'Amplitude ' + f(Math.abs(a)) + '. Period ' + f(360 / b, 2) + '°. Range ' + f(q - Math.abs(a)) + ' to ' + f(q + Math.abs(a)) + '.'];
    if (fn !== 'tan' && Math.abs(k) > 1) say.push(fn + ' x = ' + f(k) + ' has no solution, because ' + fn + ' stays from −1 to 1.');
    else { const base = Math['a' + fn](k) / R, raw = fn === 'sin' ? [base, 180 - base] : fn === 'cos' ? [base, 360 - base] : [base, base + 180], sols = [...new Set(raw.flatMap(x => [x - 360, x, x + 360]).filter(x => x >= -1e-9 && x <= 360 + 1e-9).map(x => +x.toFixed(1)))].sort((x, y) => x - y);
      say.push(fn + ' x = ' + f(k) + ' for 0° to 360°: x = ' + sols.map(x => f(x) + '°').join(', ') + '.', 'General solution: x = ' + f(base, 1) + '° + n·' + (fn === 'tan' ? '180°' : '360°, or x = ' + f(fn === 'sin' ? 180 - base : -base, 1) + '° + n·360°') + ', n a whole number.'); }
    const Q = fn === 'sin' ? 'positive in quadrants 1 and 2' : fn === 'cos' ? 'positive in quadrants 1 and 4' : 'positive in quadrants 1 and 3';
    say.push(fn + ' is ' + Q + '.');
    const pts = []; let prev = 0; for (const x of range(0, 360, 360)) { let y = a * g((b * x + p) * R) + q; if (fn === 'tan' && (Math.abs(y - prev) > 8 || Math.abs(y) > 30)) { pts.push([x, Infinity]); } pts.push([x, y]); prev = y; }
    const top = fn === 'tan' ? 7 : Math.max(2, Math.ceil(Math.abs(q) + Math.abs(a)) + 1);
    return { say, svg: { box: [-30, -top, 385, top], tall: 300, alt: 'Graph from 0 to 360 degrees', items: [['line', 0, 0, 360, 0, 'x'], ['line', 0, -top, 0, top, 'x'], ...[90, 180, 270, 360].flatMap(x => [['line', x, -top, x, top, 'g'], ['text', x, -top * 0.12, x + '°']]), ...[-4, -2, -1, 1, 2, 4].filter(y => Math.abs(y) < top).map(y => ['text', -15, y, f(y)]), ['path', pts]] } };
  },
  steps: ['sin and cos repeat every 360°. tan repeats every 180°.', 'a stretches the graph up. q moves it up.', 'b changes the period. p shifts it sideways.', 'For sin x = k there are usually two answers in one turn.', 'Reduction: sin(180° − x) = sin x and cos(180° − x) = −cos x.'],
  cp: [['sin x = 0.5 for 0° to 360° gives', ['30° and 150°', '30° only', '60° and 120°', '30° and 330°']], ['The period of y = sin 2x is', ['180°', '360°', '720°', '90°']]],
  qs: ['trigquad|10 E|Is cos 120° positive or negative? Give its value.|negative, −0.5|120° is in quadrant 2;cos 120° = −cos 60°',
    'trigquad|10 E|sin 150° = sin θ for an acute θ. Find θ.|30°|180 − 150',
    'trigquad|10|A point (−3 ; 4) makes angle θ. Find cos θ.|−3/5|r = 5;cos is x over r',
    'trigraph|10 11 E I|Write the amplitude and period of y = 3 cos 2x.|3 and 180°|Amplitude 3;Period 360 ÷ 2',
    'trigraph|10 11 E I|What is the greatest value of y = 2 sin x + 1?|3|2 × 1 + 1',
    'trigraph|11 I|The graph y = sin(x − 30°) is y = sin x moved which way, and how far?|right 30°|x − 30 means a shift to the right',
    'trigeq|11 E I|Solve 2 cos x + 1 = 0 for 0° ≤ x ≤ 360°.|x = 120° or 240°|cos x = −0.5;Reference angle 60° in quadrants 2 and 3',
    'trigeq|11 E I|Solve tan x = 1 for 0° ≤ x ≤ 360°.|x = 45° or 225°|tan repeats every 180°',
    'trigeq|11 E I|Solve sin x = −0.5 for 0° ≤ x ≤ 360°.|x = 210° or 330°|Reference angle 30° in quadrants 3 and 4',
    'reduction|11|Simplify cos(180° + x).|−cos x|Cosine is negative in quadrant 3',
    'reduction|11|Simplify sin(90° − x).|cos x|Co-ratios swap',
    'reduction|11|Find sin 330° without a calculator.|−0.5|330 = 360 − 30;−sin 30°'] });
