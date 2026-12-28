PL.lab({ id: 'forces', area: 'mech', title: WORDS['physics.127'],
  about: WORDS['physics.128'],
  leaves: WORDS['physics.129'],
  in: [['push', WORDS['physics.130'], 20, 0, 500], ['fr', WORDS['physics.131'], 12, 0, 500], ['m', WORDS['physics.132'], 4, 0.5, 200, 0.5], ['moving', WORDS['physics.133'], [WORDS['physics.134'], 'sliding to the right']]],
  run: v => { const { f } = PL.u, slide = v.moving === 'sliding to the right', friction = slide ? v.fr : Math.min(v.push, v.fr), net = v.push - friction, W = v.m * 9.8, a = net / v.m;
    return { say: [WORDS['physics.135'] + f(friction, 1) + WORDS['physics.136'], WORDS['physics.137'] + f(v.push, 1) + ' − ' + f(friction, 1) + ' = ' + f(net, 1) + ' N' + (net > 0 ? WORDS['physics.138'] : net < 0 ? WORDS['physics.139'] : '.'), net > 0 ? WORDS['physics.140'] + f(a, 2) + ' m/s².' : net < 0 ? WORDS['physics.141'] + f(-a, 2) + WORDS['physics.142'] : slide ? WORDS['physics.143'] : WORDS['physics.144'], WORDS['physics.145'] + f(W, 1) + WORDS['physics.146'] + f(W, 1) + ' N up.'],
      svg: { box: [-10, -5, 10, 5], alt: WORDS['physics.147'], items: [['rect', -2, -1.5, 4, 3], ['rect', -1.6, -1.1, 3.2, 2.2, 'l'], ['line', -1.6, -1.1, 1.6, 1.1, 'l'], ['line', -1.6, 1.1, 1.6, -1.1, 'l'], ['line', -10, -1.5, 10, -1.5, 'x'], ['line', 2, 0, 2 + Math.min(7, 1 + v.push / 80), 0, 'a'], ['text', 6, 0.6, 'push ' + f(v.push, 0)], ['line', -2, 0, -2 - Math.min(7, 1 + friction / 80), 0, 'd'], ['text', -6, 0.6, 'friction ' + f(friction, 0)], ['line', 0, 1.5, 0, 4, 'l'], ['text', 2.6, 3.6, 'normal'], ['line', 0, -1.5, 0, -4, 'l'], ['text', 2.6, -4, 'weight']] } };
  },
  steps: [WORDS['physics.148'], WORDS['physics.149'], WORDS['physics.150'], WORDS['physics.151'], WORDS['physics.152']],
  cp: [[WORDS['physics.153'], ['zero', 'forwards', 'backwards', WORDS['physics.154']]], [WORDS['physics.155'], ['weight', 'friction', 'tension', WORDS['physics.156']]]],
  qs: [WORDS['physics.157'],
    WORDS['physics.158'],
    WORDS['physics.159'],
    WORDS['physics.160'],
    WORDS['physics.161'],
    WORDS['physics.162'],
    WORDS['physics.163'],
    WORDS['physics.164'],
    WORDS['physics.165']] });
