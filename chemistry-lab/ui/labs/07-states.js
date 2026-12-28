CL.lab({ id: 'states', area: 'matter', title: WORDS['chemistry.168'],
  about: WORDS['chemistry.169'],
  safety: WORDS['chemistry.170'],
  haz: ['bromine', 'ethanol'],
  leaves: WORDS['chemistry.171'],
  in: [['s', 'Substance', ['water', 'ethanol', 'bromine', 'oxygen', 'iron', 'mercury']], ['T', WORDS['chemistry.172'], 25, -273, 4000, 1]],
  run: v => { const c = CL.chem, K = { water: [273.15, 373.15], ethanol: [159, 351.5], bromine: [c.EL.Br.mp, c.EL.Br.bp], oxygen: [c.EL.O.mp, c.EL.O.bp], iron: [c.EL.Fe.mp, c.EL.Fe.bp], mercury: [c.EL.Hg.mp, c.EL.Hg.bp] }[v.s], mp = Math.round(K[0] - 273.15), bp = Math.round(K[1] - 273.15);
    const state = v.T < mp ? 'solid' : v.T < bp ? 'liquid' : 'gas';
    const items = [['line', 0, 0, 10, 0, 'x'], ['line', 0, 0, 0, 6, 'x'], ['line', 10, 0, 10, 6, 'x']];
    for (let i = 0; i < 24; i++) { const col = i % 8, row = Math.floor(i / 8); let x = 1.5 + col, y = 0.55 + row * 0.95; if (state === 'liquid') { x = 0.7 + (i * 3.9) % 8.6; y = 0.5 + Math.floor(i / 8) * 0.9 + ((i * 7) % 5) * 0.12; } if (state === 'gas') { x = 0.6 + (i * 3.7) % 8.8; y = 0.5 + (i * 2.3) % 5; } items.push(['atom', x, y, 0.42, '', '#3b5bdb']); }
    return { say: ['At ' + CL.u.f(v.T) + ' °C, ' + v.s + ' is a ' + state + '.', WORDS['chemistry.173'] + CL.u.f(mp) + WORDS['chemistry.174'] + CL.u.f(bp) + ' °C.', { solid: WORDS['chemistry.175'], liquid: WORDS['chemistry.176'], gas: WORDS['chemistry.177'] }[state]],
      svg: { box: [-1, -0.5, 11, 6.5], items, alt: WORDS['chemistry.178'] + state } };
  },
  steps: [WORDS['chemistry.179'], WORDS['chemistry.180'], WORDS['chemistry.181'], WORDS['chemistry.182'], WORDS['chemistry.183'], WORDS['chemistry.184'], WORDS['chemistry.185']],
  cp: [[WORDS['chemistry.186'], [WORDS['chemistry.187'], WORDS['chemistry.188'], WORDS['chemistry.189'], WORDS['chemistry.190']]], [WORDS['chemistry.191'], [WORDS['chemistry.192'], WORDS['chemistry.193'], 'falls', 'doubles']]],
  qs: [WORDS['chemistry.194'],
    WORDS['chemistry.195'],
    WORDS['chemistry.196'],
    WORDS['chemistry.197'],
    WORDS['chemistry.198'],
    WORDS['chemistry.199'],
    WORDS['chemistry.200'],
    WORDS['chemistry.201'],
    WORDS['chemistry.202']] });
