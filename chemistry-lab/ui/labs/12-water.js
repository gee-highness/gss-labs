CL.lab({ id: 'water', area: 'matter', title: WORDS['chemistry.338'],
  about: WORDS['chemistry.339'],
  safety: WORDS['chemistry.340'], haz: [WORDS['chemistry.341']],
  leaves: WORDS['chemistry.342'],
  in: [['settle', WORDS['chemistry.343'], ['yes', 'no']], ['filter', WORDS['chemistry.344'], ['yes', 'no']], ['kill', WORDS['chemistry.345'], ['nothing', 'boil', WORDS['chemistry.346']]], ['hard', WORDS['chemistry.347'], ['soft', 'hard']]],
  run: v => { const clear = v.filter === 'yes', safe = v.kill !== 'nothing';
    return { say: [v.settle === 'yes' ? WORDS['chemistry.348'] : WORDS['chemistry.349'], clear ? WORDS['chemistry.350'] : WORDS['chemistry.351'], safe ? (v.kill === 'boil' ? WORDS['chemistry.352'] : WORDS['chemistry.353']) + (clear ? '' : WORDS['chemistry.354']) : WORDS['chemistry.355'], WORDS['chemistry.356'], v.hard === 'hard' ? WORDS['chemistry.357'] : WORDS['chemistry.358']] };
  },
  steps: [WORDS['chemistry.359'], WORDS['chemistry.360'], WORDS['chemistry.361'], WORDS['chemistry.362'], WORDS['chemistry.363']],
  cp: [[WORDS['chemistry.364'], [WORDS['chemistry.365'], WORDS['chemistry.366'], WORDS['chemistry.367'], WORDS['chemistry.368']]], [WORDS['chemistry.369'], ['scum', WORDS['chemistry.370'], 'salt', 'sand']]],
  qs: [WORDS['chemistry.371'],
    WORDS['chemistry.372'],
    WORDS['chemistry.373'],
    WORDS['chemistry.374'],
    WORDS['chemistry.375'],
    WORDS['chemistry.376'],
    WORDS['chemistry.377'],
    WORDS['chemistry.378']] });
