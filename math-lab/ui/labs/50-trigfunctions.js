ML.lab({ id: 'trigfunctions', area: 'trig', title: WORDS['math.1367'],
  about: WORDS['math.1368'],
  in: [['fn', 'Function', ['sin', 'cos', 'tan']], ['a', WORDS['math.1369'], 1, -4, 4, 'any'], ['b', 'b', 1, 1, 4], ['p', WORDS['math.1370'], 0, -180, 180], ['q', 'q', 0, -3, 3, 'any'], ['k', WORDS['math.1371'], 0.5, -10, 10, 'any']],
  run: v => { const { f, range } = ML.u, { fn, a, b, p, q, k } = v, R = Math.PI / 180, g = Math[fn];
    const say = [fn === 'tan' ? 'Period ' + f(180 / b, 2) + WORDS['math.1372'] : 'Amplitude ' + f(Math.abs(a)) + '. Period ' + f(360 / b, 2) + '°. Range ' + f(q - Math.abs(a)) + ' to ' + f(q + Math.abs(a)) + '.'];
    if (fn !== 'tan' && Math.abs(k) > 1) say.push(fn + ' x = ' + f(k) + WORDS['math.1373'] + fn + WORDS['math.1374']);
    else { const base = Math['a' + fn](k) / R, raw = fn === 'sin' ? [base, 180 - base] : fn === 'cos' ? [base, 360 - base] : [base, base + 180], sols = [...new Set(raw.flatMap(x => [x - 360, x, x + 360]).filter(x => x >= -1e-9 && x <= 360 + 1e-9).map(x => +x.toFixed(1)))].sort((x, y) => x - y);
      say.push(fn + ' x = ' + f(k) + WORDS['math.1375'] + sols.map(x => f(x) + '°').join(', ') + '.', WORDS['math.1376'] + f(base, 1) + '° + n·' + (fn === 'tan' ? '180°' : '360°, or x = ' + f(fn === 'sin' ? 180 - base : -base, 1) + '° + n·360°') + WORDS['math.1377']); }
    const Q = fn === 'sin' ? WORDS['math.1378'] : fn === 'cos' ? WORDS['math.1379'] : WORDS['math.1380'];
    say.push(fn + ' is ' + Q + '.');
    const pts = []; let prev = 0; for (const x of range(0, 360, 360)) { let y = a * g((b * x + p) * R) + q; if (fn === 'tan' && (Math.abs(y - prev) > 8 || Math.abs(y) > 30)) { pts.push([x, Infinity]); } pts.push([x, y]); prev = y; }
    const top = fn === 'tan' ? 7 : Math.max(2, Math.ceil(Math.abs(q) + Math.abs(a)) + 1);
    return { say, svg: { box: [-30, -top, 385, top], tall: 300, alt: WORDS['math.1381'], items: [['line', 0, 0, 360, 0, 'x'], ['line', 0, -top, 0, top, 'x'], ...[90, 180, 270, 360].flatMap(x => [['line', x, -top, x, top, 'g'], ['text', x, -top * 0.12, x + '°']]), ...[-4, -2, -1, 1, 2, 4].filter(y => Math.abs(y) < top).map(y => ['text', -15, y, f(y)]), ['path', pts]] } };
  },
  steps: [WORDS['math.1382'], WORDS['math.1383'], WORDS['math.1384'], WORDS['math.1385'], WORDS['math.1386']],
  cp: [[WORDS['math.1387'], ['30° and 150°', '30° only', '60° and 120°', '30° and 330°']], [WORDS['math.1388'], ['180°', '360°', '720°', '90°']]],
  qs: [WORDS['math.1389'],
    WORDS['math.1390'],
    WORDS['math.1391'],
    WORDS['math.1392'],
    WORDS['math.1393'],
    WORDS['math.1394'],
    WORDS['math.1395'],
    WORDS['math.1396'],
    WORDS['math.1397'],
    WORDS['math.1398'],
    WORDS['math.1399'],
    WORDS['math.1400']] });
