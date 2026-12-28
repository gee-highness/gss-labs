ML.lab({ id: 'angles', area: 'geo', title: 'Angles',
  about: WORDS['math.950'],
  in: [['a', WORDS['math.951'], 50, 0, 360], ['n', WORDS['math.952'], 6, 3, 100]],
  run: v => { const { f } = ML.u, { a, n } = v, type = a === 0 ? 'zero' : a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : a === 180 ? 'straight' : a < 360 ? 'reflex' : 'a full turn';
    const say = [f(a) + '° is ' + (type === 'a full turn' ? type : (/^[ao]/.test(type) ? 'an ' : 'a ') + type + ' angle') + '.'];
    if (a <= 180) say.push(WORDS['math.953'] + f(180 - a) + '°.', WORDS['math.954'] + f(a) + WORDS['math.955'] + f(180 - a) + '°.');
    say.push(WORDS['math.956'] + n + WORDS['math.957'] + f((n - 2) * 180) + WORDS['math.958'] + f((n - 2) * 180 / n, 2) + WORDS['math.959'] + f(360 / n, 2) + '°.');
    const t = a * Math.PI / 180;
    return { say, svg: { box: [-6, -4, 6, 4], alt: WORDS['math.960'] + a + ' degrees', items: [['sector', 0, 0, 1.2, 0, a], ['line', 0, 0, 4, 0], ['line', 0, 0, 3.5 * Math.cos(t), 3.5 * Math.sin(t), 'a'], ['text', 4.8, 0, f(a) + '°']] } };
  },
  steps: [WORDS['math.961'], WORDS['math.962'], WORDS['math.963'], WORDS['math.964'], WORDS['math.965'], WORDS['math.966']],
  cp: [[WORDS['math.967'], ['reflex', 'obtuse', 'acute', 'straight']], [WORDS['math.968'], ['720°', '540°', '360°', '1 080°']]],
  qs: [WORDS['math.969'],
    WORDS['math.970'],
    WORDS['math.971'],
    WORDS['math.972'],
    WORDS['math.973'],
    WORDS['math.974'],
    WORDS['math.975'],
    WORDS['math.976'],
    WORDS['math.977'],
    WORDS['math.978'],
    WORDS['math.979'],
    WORDS['math.980'],
    WORDS['math.981']] });
