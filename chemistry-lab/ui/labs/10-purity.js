CL.lab({ id: 'purity', area: 'matter', title: WORDS['chemistry.274'],
  about: WORDS['chemistry.275'],
  safety: WORDS['chemistry.276'], haz: ['ethanol'],
  leaves: WORDS['chemistry.277'],
  in: [['spot', WORDS['chemistry.278'], 4.2, 0, 100, 0.1], ['front', WORDS['chemistry.279'], 7, 0.1, 100, 0.1], ['mp', WORDS['chemistry.280'], 76, -100, 500, 1], ['mp2', 'to (°C)', 80, -100, 500, 1]],
  run: v => { const { f, need } = CL.u; need(v.spot <= v.front, WORDS['chemistry.281']); const rf = v.spot / v.front, range = v.mp2 - v.mp; need(range >= 0, WORDS['chemistry.282']);
    return { say: [WORDS['chemistry.283'] + f(v.spot) + ' ÷ ' + f(v.front) + ' = ' + f(+rf.toFixed(2)) + '.', range <= 1 ? WORDS['chemistry.284'] : WORDS['chemistry.285'] + f(range) + WORDS['chemistry.286']], svg: { box: [-4, -1, 8, 10], items: [['rect', 0, 0, 4, 9, 's'], ['line', -2, -0.6, 6, -0.6, 'l'], ['line', -2, -0.6, -2, 7, 'l'], ['line', 6, -0.6, 6, 7, 'l'], ['line', -2, 7, -2.6, 7.6, 'l'], ['line', -2, 0.4, 6, 0.4, 'd'], ['line', -2.5, 9.2, 6.5, 9.2, 'a'], ['line', 0, 1, 4, 1, 'x'], ['line', 0, 8, 4, 8, 'd'], ['dot', 2, 1], ['atom', 2, 1 + 7 * rf, 0.35, '', '#c2255c'], ['text', 4.3, 1, 'start', 'start'], ['text', 4.3, 8, WORDS['chemistry.287'], 'start']].map(i => i[0] === 'text' ? ['text', i[1], i[2], i[3], 'start'] : i), alt: WORDS['chemistry.288'] } };
  },
  steps: [WORDS['chemistry.289'], WORDS['chemistry.290'], WORDS['chemistry.291'], WORDS['chemistry.292'], WORDS['chemistry.293'], WORDS['chemistry.294']],
  cp: [[WORDS['chemistry.295'], ['pencil', 'ink', WORDS['chemistry.296'], 'paint']], [WORDS['chemistry.297'], [WORDS['chemistry.298'], WORDS['chemistry.299'], WORDS['chemistry.300'], WORDS['chemistry.301']]]],
  qs: [WORDS['chemistry.302'],
    WORDS['chemistry.303'],
    WORDS['chemistry.304'],
    WORDS['chemistry.305'],
    WORDS['chemistry.306'],
    WORDS['chemistry.307']] });
