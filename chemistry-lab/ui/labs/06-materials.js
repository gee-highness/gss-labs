CL.lab({ id: 'materials', area: 'matter', title: WORDS['chemistry.144'],
  about: WORDS['chemistry.145'],
  safety: WORDS['chemistry.146'],
  leaves: WORDS['chemistry.147'],
  in: [['job', 'Job', ['a window', 'a raincoat', 'a cooking pot', 'a bridge', 'an aeroplane body', 'an electric wire']], ['mat', 'Material', ['glass', 'plastic', 'wood', 'steel', 'aluminium', 'copper', 'cotton', 'clay (ceramic)']]],
  run: v => { const { f } = CL.u, M = { glass: { clear: 1, waterproof: 1, hard: 1 }, plastic: { waterproof: 1, bendy: 1, light: 1 }, wood: { strong: 1, light: 1 }, steel: { strong: 1, waterproof: 1, heat: 1, conducts: 1, hard: 1 }, aluminium: { strong: 1, light: 1, waterproof: 1, heat: 1, conducts: 1 }, copper: { waterproof: 1, heat: 1, conducts: 1, bendy: 1 }, cotton: { bendy: 1, light: 1 }, 'clay (ceramic)': { hard: 1, waterproof: 1 } }[v.mat];
    const need = { 'a window': ['clear', 'waterproof'], 'a raincoat': ['waterproof', 'bendy'], 'a cooking pot': ['heat', 'waterproof'], 'a bridge': ['strong'], 'an aeroplane body': ['strong', 'light'], 'an electric wire': ['conducts', 'bendy'] }[v.job];
    const word = { clear: 'see-through', waterproof: 'waterproof', bendy: WORDS['chemistry.148'], light: 'light', strong: 'strong', heat: WORDS['chemistry.149'], conducts: WORDS['chemistry.150'], hard: 'hard' }, miss = need.filter(p => !M[p]);
    return { say: [miss.length ? v.mat + WORDS['chemistry.151'] + v.job + '. It is not ' + miss.map(p => word[p]).join(' or ') + '.' : v.mat + WORDS['chemistry.152'] + v.job + '. It is ' + need.map(p => word[p]).join(' and ') + '.', WORDS['chemistry.153'] + f(+(7.87 / 2.7).toFixed(3)) + WORDS['chemistry.154']], table: { head: ['Test', 'Result'], rows: Object.entries(word).map(([k, w]) => [w, M[k] ? 'yes' : 'no']) } };
  },
  steps: [WORDS['chemistry.155'], WORDS['chemistry.156'], WORDS['chemistry.157'], WORDS['chemistry.158'], WORDS['chemistry.159']],
  cp: [[WORDS['chemistry.160'], ['glass', 'wood', 'steel', 'clay']], [WORDS['chemistry.161'], ['waterproof', 'see-through', 'heavy', 'hard']]],
  qs: [WORDS['chemistry.162'],
    WORDS['chemistry.163'],
    WORDS['chemistry.164'],
    WORDS['chemistry.165'],
    WORDS['chemistry.166'],
    WORDS['chemistry.167']] });
