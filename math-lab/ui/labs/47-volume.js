ML.lab({ id: 'volume', area: 'meas', title: WORDS['math.1273'],
  about: WORDS['math.1274'],
  in: [['s', 'Solid', ['rectangular prism', 'triangular prism', 'cylinder', 'cone', 'sphere', 'square pyramid', 'frustum of a cone']], ['a', WORDS['math.1275'], 3, 0.1, 1000, 'any'], ['b', WORDS['math.1276'], 2, 0.1, 1000, 'any'], ['h', 'Height', 4, 0.1, 1000, 'any'], ['k', WORDS['math.1277'], 1, 0.5, 4, 'any']],
  run: v => { const { f, need } = ML.u, PI = Math.PI, k = v.k, a = v.a * k, b = v.b * k, h = v.h * k, s = v.s; let V, S, how;
    if (s === 'rectangular prism') { V = a * b * h; S = 2 * (a * b + a * h + b * h); how = WORDS['math.1278']; }
    if (s === 'triangular prism') { V = a * b / 2 * h; S = a * b + h * (a + b + Math.hypot(a, b)); how = WORDS['math.1279']; }
    if (s === 'cylinder') { V = PI * a * a * h; S = 2 * PI * a * (a + h); how = WORDS['math.1280']; }
    if (s === 'cone') { const l = Math.hypot(a, h); V = PI * a * a * h / 3; S = PI * a * (a + l); how = WORDS['math.1281'] + f(l, 3) + '. Surface = πr² + πrl.'; }
    if (s === 'sphere') { V = 4 / 3 * PI * a ** 3; S = 4 * PI * a * a; how = WORDS['math.1282']; }
    if (s === 'square pyramid') { const l = Math.hypot(a / 2, h); V = a * a * h / 3; S = a * a + 2 * a * l; how = WORDS['math.1283']; }
    if (s === 'frustum of a cone') { need(b < a, WORDS['math.1284']); const l = Math.hypot(a - b, h); V = PI * h * (a * a + a * b + b * b) / 3; S = PI * (a * a + b * b + (a + b) * l); how = WORDS['math.1285']; }
    return { say: ['Volume = ' + f(V, 2) + WORDS['math.1286'], WORDS['math.1287'] + f(S, 2) + WORDS['math.1250'], how, k === 1 ? WORDS['math.1288'] : WORDS['math.1289'] + f(k) + ' gives ' + f(k * k, 3) + WORDS['math.1290'] + f(k ** 3, 3) + WORDS['math.1291']] };
  },
  steps: [WORDS['math.1292'], WORDS['math.1293'], WORDS['math.1294'], WORDS['math.1295'], WORDS['math.1296'], WORDS['math.1297']],
  cp: [[WORDS['math.1298'], ['24', '9', '52', '12']], [WORDS['math.1299'], [WORDS['math.1300'], WORDS['math.1301'], WORDS['math.1302'], WORDS['math.1303']]]],
  qs: [WORDS['math.1304'],
    WORDS['math.1305'],
    WORDS['math.1306'],
    WORDS['math.1307'],
    WORDS['math.1308'],
    WORDS['math.1309'],
    WORDS['math.1310'],
    WORDS['math.1311'],
    WORDS['math.1312'],
    WORDS['math.1313'],
    WORDS['math.1314'],
    WORDS['math.1315'],
    WORDS['math.1316'],
    WORDS['math.1317']] });
