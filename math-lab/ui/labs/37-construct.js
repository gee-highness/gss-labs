ML.lab({ id: 'construct', extra: body => ML.geo.board(body), area: 'geo', title: WORDS['math.982'],
  about: WORDS['math.983'],
  in: [['a', WORDS['math.984'], 6, 1, 100, 'any'], ['b', WORDS['math.985'], 5, 1, 100, 'any'], ['c', WORDS['math.986'], 4, 1, 100, 'any'], ['brg', WORDS['math.987'], 60, 0, 359], ['map', WORDS['math.988'], 3, 0, 1000, 'any'], ['scale', WORDS['math.989'], 50000, 1, 10000000]],
  run: v => { const { f } = ML.u, { a, b, c, brg, map, scale } = v, three = x => String(x).padStart(3, '0');
    const say = [WORDS['math.990'] + three((brg + 180) % 360) + WORDS['math.991'] + three(brg) + '°.', f(map) + WORDS['math.992'] + f(map * scale / 100, 2) + WORDS['math.993']];
    if (a >= b + c || b >= a + c || c >= a + b) return { say: [WORDS['math.994'], ...say] };
    const x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)), lo = Math.min(0, x) - 1, hi = Math.max(a, x) + 1, ang = Math.atan2(y, x) * 180 / Math.PI;
    say.unshift(WORDS['math.995'] + f(a) + WORDS['math.996'] + f(c) + WORDS['math.997'] + f(b) + WORDS['math.998'], 'Angle B = ' + f(ang, 1) + '°.');
    return { say, svg: { box: [lo, -1, hi, Math.max(y + 1, (hi - lo) / 3)], alt: WORDS['math.999'], items: [['poly', [[0, 0], [a, 0], [x, y]]], ['dot', x, y], ['text', x, y + (hi - lo) / 30, 'A'], ['text', -(hi - lo) / 30, 0, 'B'], ['text', a + (hi - lo) / 30, 0, 'C']] } };
  },
  steps: [WORDS['math.1000'], WORDS['math.1001'], WORDS['math.1002'], WORDS['math.1003'], WORDS['math.1004'], WORDS['math.1005']],
  cp: [[WORDS['math.1006'], ['1 km', '100 km', '500 m', '2 km']], [WORDS['math.1007'], ['090°', '000°', '180°', '270°']]],
  qs: [WORDS['math.1008'],
    WORDS['math.1009'],
    WORDS['math.1010'],
    WORDS['math.1011'],
    WORDS['math.1012'],
    WORDS['math.1013'],
    WORDS['math.1014'],
    WORDS['math.1015'],
    WORDS['math.1016'],
    WORDS['math.1017'],
    WORDS['math.1018']] });
