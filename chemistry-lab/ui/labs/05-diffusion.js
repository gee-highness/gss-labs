CL.lab({ id: 'diffusion', area: 'matter', title: 'Diffusion',
  about: WORDS['chemistry.117'],
  safety: WORDS['chemistry.118'], haz: [WORDS['chemistry.119'], WORDS['chemistry.120']],
  leaves: WORDS['chemistry.121'],
  in: [['L', WORDS['chemistry.122'], 100, 10, 500, 10]],
  run: v => { const { f } = CL.u, r = Math.sqrt(36.5 / 17), d = v.L * r / (r + 1);
    return { say: [WORDS['chemistry.123'] + f(+r.toFixed(3)) + WORDS['chemistry.124'], WORDS['chemistry.125'] + f(+d.toFixed(1)) + WORDS['chemistry.126']], svg: { box: [-8, -20, 108, 20], tall: 140, items: [['line', 0, -6, 100, -6, 'l'], ['line', 0, 6, 100, 6, 'l'], ...[2, 98].flatMap(x => [['circle', x, -2.5, 2.2, 's'], ['circle', x + 1, 2, 2.4, 's'], ['circle', x - 1, 1, 2, 's']]), ['line', d / v.L * 100, -6, d / v.L * 100, 6, 'a'], ['text', 0, 10, 'NH₃', 'start'], ['text', 100, 10, 'HCl', 'end'], ['text', d / v.L * 100, -14, 'ring']], alt: WORDS['chemistry.127'] } };
  },
  steps: [WORDS['chemistry.128'], WORDS['chemistry.129'], WORDS['chemistry.130'], WORDS['chemistry.131'], WORDS['chemistry.132']],
  cp: [[WORDS['chemistry.133'], ['hydrogen, M = 2', 'oxygen, M = 32', WORDS['chemistry.134'], 'chlorine, M = 71']], [WORDS['chemistry.135'], ['move', WORDS['chemistry.136'], WORDS['chemistry.137'], WORDS['chemistry.138']]]],
  qs: [WORDS['chemistry.139'],
    WORDS['chemistry.140'],
    WORDS['chemistry.141'],
    WORDS['chemistry.142'],
    WORDS['chemistry.143']] });
