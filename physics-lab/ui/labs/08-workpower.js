PL.lab({ id: 'workpower', area: 'energy', title: WORDS['physics.263'],
  about: WORDS['physics.264'],
  leaves: WORDS['physics.265'],
  in: [['F', WORDS['physics.266'], 100, 0, 5000], ['th', WORDS['physics.267'], 0, 0, 90], ['d', WORDS['physics.268'], 10, 0, 1000, 0.5], ['fr', WORDS['physics.269'], 40, 0, 5000], ['t', WORDS['physics.270'], 5, 0.1, 3600, 0.1]],
  run: v => { const { f, need } = PL.u, along = v.F * Math.cos(v.th * Math.PI / 180), W = Math.abs(along) < 1e-9 ? 0 : along * v.d, Wf = -v.fr * v.d, net = W + Wf;
    need(along >= v.fr - 1e-9 || v.d === 0, WORDS['physics.271']);
    return { say: [WORDS['physics.272'] + f(W, 1) + ' J.', WORDS['physics.273'] + f(Wf, 1) + WORDS['physics.274'], WORDS['physics.275'] + f(net, 1) + WORDS['physics.276'], WORDS['physics.277'] + f(W / v.t, 1) + ' W.', W > 0 ? WORDS['physics.278'] + f(net / W * 100, 1) + WORDS['physics.279'] : WORDS['physics.280']],
      bars: { label: WORDS['physics.281'], cats: ['You', WORDS['physics.282'], 'Net'], series: [{ name: 'J', values: [W, -Wf, net] }] } };
  },
  steps: [WORDS['physics.283'], WORDS['physics.284'], WORDS['physics.285'], WORDS['physics.286'], WORDS['physics.287']],
  cp: [[WORDS['physics.288'], ['zero', 'positive', 'negative', WORDS['physics.154']]], [WORDS['physics.289'], [WORDS['physics.290'], WORDS['physics.291'], WORDS['physics.292'], WORDS['physics.293']]]],
  qs: [WORDS['physics.294'],
    WORDS['physics.295'],
    WORDS['physics.296'],
    WORDS['physics.297'],
    WORDS['physics.298'],
    WORDS['physics.299'],
    WORDS['physics.300'],
    WORDS['physics.301'],
    WORDS['physics.302'],
    WORDS['physics.303']] });
