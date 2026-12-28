CL.lab({ id: 'separate', area: 'matter', title: WORDS['chemistry.239'],
  about: WORDS['chemistry.240'],
  safety: WORDS['chemistry.241'], haz: ['ethanol'],
  leaves: WORDS['chemistry.242'],
  in: [['mix', 'Mixture', ['sand and water', 'salt water', 'iron filings and sand', 'oil and water', 'ethanol and water', 'peas and rice', 'ink dyes']], ['how', 'Method', ['filtering', 'evaporating', WORDS['chemistry.243'], WORDS['chemistry.244'], 'distilling', 'sieving', 'chromatography']]],
  run: v => { const best = { 'sand and water': ['filtering', WORDS['chemistry.245']], 'salt water': ['evaporating', WORDS['chemistry.246']], 'iron filings and sand': [WORDS['chemistry.243'], WORDS['chemistry.247']], 'oil and water': [WORDS['chemistry.244'], WORDS['chemistry.248']], 'ethanol and water': ['distilling', WORDS['chemistry.249']], 'peas and rice': ['sieving', WORDS['chemistry.250']], 'ink dyes': ['chromatography', WORDS['chemistry.251']] }[v.mix];
    const also = v.mix === 'salt water' && v.how === 'distilling';
    return { say: [v.how === best[0] ? WORDS['chemistry.252'] + best[1] : also ? WORDS['chemistry.253'] : v.mix === 'salt water' && v.how === 'filtering' ? WORDS['chemistry.254'] : WORDS['chemistry.255'] + v.mix + '. Think about how the two parts differ.'] };
  },
  steps: [WORDS['chemistry.256'], WORDS['chemistry.257'], WORDS['chemistry.258'], WORDS['chemistry.259'], WORDS['chemistry.260']],
  cp: [[WORDS['chemistry.261'], [WORDS['chemistry.262'], WORDS['chemistry.263'], WORDS['chemistry.264'], WORDS['chemistry.265']]], [WORDS['chemistry.266'], [WORDS['chemistry.267'], 'sand', 'salt', 'oil']]],
  qs: [WORDS['chemistry.268'],
    WORDS['chemistry.269'],
    WORDS['chemistry.270'],
    WORDS['chemistry.271'],
    WORDS['chemistry.272'],
    WORDS['chemistry.273']] });
