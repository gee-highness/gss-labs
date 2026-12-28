CL.lab({ id: 'materials', area: 'matter', title: 'Materials and what they are for',
  about: 'Pick a job. Pick a material. Test it and see if it fits.',
  safety: 'Be careful with glass and sharp edges.',
  leaves: 'price; how a material is made into a shape',
  in: [['job', 'Job', ['a window', 'a raincoat', 'a cooking pot', 'a bridge', 'an aeroplane body', 'an electric wire']], ['mat', 'Material', ['glass', 'plastic', 'wood', 'steel', 'aluminium', 'copper', 'cotton', 'clay (ceramic)']]],
  run: v => { const { f } = CL.u, M = { glass: { clear: 1, waterproof: 1, hard: 1 }, plastic: { waterproof: 1, bendy: 1, light: 1 }, wood: { strong: 1, light: 1 }, steel: { strong: 1, waterproof: 1, heat: 1, conducts: 1, hard: 1 }, aluminium: { strong: 1, light: 1, waterproof: 1, heat: 1, conducts: 1 }, copper: { waterproof: 1, heat: 1, conducts: 1, bendy: 1 }, cotton: { bendy: 1, light: 1 }, 'clay (ceramic)': { hard: 1, waterproof: 1 } }[v.mat];
    const need = { 'a window': ['clear', 'waterproof'], 'a raincoat': ['waterproof', 'bendy'], 'a cooking pot': ['heat', 'waterproof'], 'a bridge': ['strong'], 'an aeroplane body': ['strong', 'light'], 'an electric wire': ['conducts', 'bendy'] }[v.job];
    const word = { clear: 'see-through', waterproof: 'waterproof', bendy: 'able to bend', light: 'light', strong: 'strong', heat: 'good at passing heat', conducts: 'able to carry electricity', hard: 'hard' }, miss = need.filter(p => !M[p]);
    return { say: [miss.length ? v.mat + ' is not a good choice for ' + v.job + '. It is not ' + miss.map(p => word[p]).join(' or ') + '.' : v.mat + ' can do the job of ' + v.job + '. It is ' + need.map(p => word[p]).join(' and ') + '.', 'Iron is ' + f(+(7.87 / 2.7).toFixed(3)) + ' times as dense as aluminium.'], table: { head: ['Test', 'Result'], rows: Object.entries(word).map(([k, w]) => [w, M[k] ? 'yes' : 'no']) } };
  },
  steps: ['A material is what a thing is made of.', 'Materials have properties. They can be strong, bendy, waterproof or see-through.', 'Some materials pass heat or electricity well. Metals do.', 'We choose a material because its properties fit the job.', 'Raw materials come from nature, such as wood, clay and ore. They are processed to make things like paper, bricks and metal.'],
  cp: [['Which material is see-through?', ['glass', 'wood', 'steel', 'clay']], ['A raincoat must be', ['waterproof', 'see-through', 'heavy', 'hard']]],
  qs: ['materials.property|4 5 7 10|Which property lets a raincoat keep you dry?|waterproof|Water cannot pass through',
    'materials.property|4 5 7 10|Name a material that is see-through.|glass|Light passes through it',
    'materials.property|4 5 7 10|Which is a good carrier of electricity: copper or wood?|copper|Metals carry it well',
    'materials.use|4 5 7|Why is a pot made of metal?|it passes heat well|The food gets hot',
    'materials.use|4 5 7|Name a raw material used to make paper.|wood|Trees are cut and pulped',
    'materials.use|4 5 7|Why are bricks fired in a kiln?|to make them hard|Heat changes the clay'] });
