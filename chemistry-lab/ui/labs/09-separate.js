CL.lab({ id: 'separate', area: 'matter', title: 'Separating mixtures',
  about: 'Pick a mixture. Pick a method. See what each one leaves behind.',
  safety: 'Heating and distilling need an adult.', haz: ['ethanol'],
  leaves: 'bits lost on the way',
  in: [['mix', 'Mixture', ['sand and water', 'salt water', 'iron filings and sand', 'oil and water', 'ethanol and water', 'peas and rice', 'ink dyes']], ['how', 'Method', ['filtering', 'evaporating', 'using a magnet', 'separating funnel', 'distilling', 'sieving', 'chromatography']]],
  run: v => { const best = { 'sand and water': ['filtering', 'The sand stays in the filter. The water goes through.'], 'salt water': ['evaporating', 'The water goes into the air. The salt stays.'], 'iron filings and sand': ['using a magnet', 'The magnet lifts the iron. The sand stays.'], 'oil and water': ['separating funnel', 'The water sinks and is run off first. The oil floats.'], 'ethanol and water': ['distilling', 'Ethanol boils first (78 °C, water 100 °C, a gap of 22 °C) and is cooled to a liquid.'], 'peas and rice': ['sieving', 'The rice falls through the holes. The peas stay.'], 'ink dyes': ['chromatography', 'The dyes move up the paper at different speeds.'] }[v.mix];
    const also = v.mix === 'salt water' && v.how === 'distilling';
    return { say: [v.how === best[0] ? 'This works. ' + best[1] : also ? 'This works too. Distilling keeps both the water and the salt.' : v.mix === 'salt water' && v.how === 'filtering' ? 'This does not work. Salt is dissolved, so it goes through the filter.' : 'This is not the way to separate ' + v.mix + '. Think about how the two parts differ.'] };
  },
  steps: ['A mixture can be separated because its parts are different.', 'Sieving uses size. Filtering takes an insoluble solid out of a liquid.', 'Evaporating gets a dissolved solid back. Distilling gets the liquid back too.', 'A magnet takes out iron. A separating funnel splits liquids that do not mix. Chromatography splits dyes.', 'Sorting waste lets us recycle glass, metal, paper and plastic.'],
  cp: [['To get salt from salt water you', ['evaporate the water', 'filter it', 'use a magnet', 'sieve it']], ['A magnet can pull out', ['iron filings', 'sand', 'salt', 'oil']]],
  qs: ['separate.method|6 7 E I|How can you separate sand from water?|filtering|The sand cannot pass through the paper',
    'separate.method|6 7 E I|Which method splits oil from water?|separating funnel|They do not mix',
    'separate.method|6 7 E I|Ethanol boils at 78 °C and water at 100 °C. Which comes over first in distilling?|ethanol|It boils at the lower temperature',
    'separate.method|6 7 E I|How do you get iron filings out of sand?|use a magnet|Only iron is pulled',
    'separate.use|7|Name one material that can be recycled.|glass|Metal and paper are others',
    'separate.use|7|Why do we sort waste?|so it can be recycled|Each kind is treated its own way'] });
