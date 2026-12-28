CL.lab({ id: 'rate', area: 'react', title: 'Speed of reactions',
  about: 'Change the heat, the acid strength, the size of the pieces and the catalyst. Watch the gas collect.',
  safety: 'Real experiments with acid need eye protection and a teacher.', haz: ['hydrochloric acid', 'hydrogen'],
  leaves: 'heat given out by the reaction; acid running low; real data (the curve is a teaching shape)',
  in: [['T', 'Temperature in °C', 20, 10, 60, 5], ['c', 'Acid concentration in mol/dm³', 1, 0.5, 2, 0.5], ['size', 'Metal pieces', ['ribbon', 'powder', 'lumps']], ['cat', 'Catalyst', ['no', 'yes']], ['V', 'Final gas volume in cm³', 60, 10, 200, 10], ['t', 'Read the curve at this time in s', 30, 1, 600, 1]],
  run: v => { const { f, range } = CL.u, k = 0.046 * 2 ** ((v.T - 20) / 10) * v.c * { ribbon: 1, powder: 3, lumps: 0.4 }[v.size] * (v.cat === 'yes' ? 2 : 1);
    // the first 30 s of the default run collect the whole volume
    const end = 1.38 / k, vol = t => v.V * (t < end ? 1 - (1 - t / end) ** 2 : 1), xs = range(0, Math.max(end * 1.5, v.t), 60), at = vol(v.t);
    return { say: ['Average rate in the first ' + f(v.t) + ' s = change ÷ time = (' + f(at, 1) + ' − 0) ÷ ' + f(v.t) + ' = ' + f(at / v.t, 2) + ' cm³/s.', 'The reaction stops at about ' + f(end, 0) + ' s with ' + f(v.V) + ' cm³ of gas. The same amounts give the same final volume.'],
      line: { series: [{ name: 'Gas in cm³', xs, ys: xs.map(vol) }], o: { xlabel: 'Time in s', label: 'Gas collected against time', ymin: 0 } } };
  },
  steps: ['Rate of reaction = change in amount ÷ time taken.', 'Particles react when they collide with enough energy, the activation energy, and facing the right way.', 'Higher concentration or pressure gives more collisions each second. Smaller pieces have more surface, so more collisions.', 'Higher temperature gives more collisions and many more with enough energy.', 'A catalyst gives a path with lower activation energy. It is not used up. Enzymes are catalysts.', 'You can measure rate by gas volume, loss of mass, or a colour change. A steeper graph means a faster reaction.'],
  cp: [['A catalyst speeds a reaction by', ['lowering the activation energy', 'raising the temperature', 'adding more reactant', 'making more product']], ['40 cm³ of gas in 20 s is a rate of', ['2 cm³/s', '800 cm³/s', '0.5 cm³/s', '20 cm³/s']]],
  qs: ['rate.factor|12 E I|What happens to the rate when the temperature is raised?|it increases|Particles collide more often;More have the activation energy',
    'rate.factor|12 E I|Why does powder react faster than a lump of the same mass?|larger surface area|More particles are exposed to collisions',
    'rate.factor|12 E I|Name the minimum energy needed for particles to react.|activation energy|Collisions below it do nothing',
    'rate.factor|12 E I|Is a catalyst used up in the reaction?|no|Its mass is the same at the end',
    'rate.measure|E I|60 cm³ of gas is made in 30 s. Find the average rate.|2 cm³/s|change ÷ time;60 ÷ 30',
    'rate.measure|E I|A flask loses 1.2 g in 60 s. Find the average rate in g/s.|0.02 g/s|1.2 ÷ 60',
    'rate.measure|E I|On a graph of gas against time, what does a flat line show?|the reaction has stopped|No more gas is made'] });
