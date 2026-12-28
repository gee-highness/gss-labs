PL.lab({ id: 'heatcap', area: 'energy', title: 'Specific heat',
  about: 'Heat equal masses of water, oil and copper. Then mix hot and cold water.',
  safety: 'Hot water and hot metal burn. Use a mitt and ask an adult.',
  leaves: 'heat lost to the air and the pot',
  in: [['what', 'Try', ['heat one thing', 'mix hot and cold water']], ['m', 'Mass in kg', 2, 0.01, 1000, 0.01], ['mat', 'Material', ['water', 'cooking oil', 'aluminium', 'copper']], ['dT', 'Temperature rise in °C', 30, 0, 1000, 1], ['mh', 'Mass of hot water in kg', 1, 0.01, 100, 0.01], ['th', 'Hot temperature in °C', 80, 1, 100, 1], ['mc', 'Mass of cold water in kg', 3, 0.01, 100, 0.01], ['tc', 'Cold temperature in °C', 20, 0, 99, 1]],
  only: { m: ['heat one thing'], mat: ['heat one thing'], dT: ['heat one thing'], mh: ['mix hot and cold water'], th: ['mix hot and cold water'], mc: ['mix hot and cold water'], tc: ['mix hot and cold water'] },
  run: v => { const { f, need } = PL.u, C = { water: 4200, 'cooking oil': 2000, aluminium: 900, copper: 390 };
    if (v.what !== 'heat one thing') { need(v.th > v.tc, 'The hot water must be hotter than the cold water.'); const T = (v.mh * v.th + v.mc * v.tc) / (v.mh + v.mc), Q = v.mh * C.water * (v.th - T);
      return { say: ['Heat lost by hot water = heat gained by cold water.', 'Final temperature = ' + f(T, 1) + ' °C.', 'Heat passed = ' + f(Q, 0) + ' J.'] }; }
    const c = C[v.mat], Q = v.m * c * v.dT;
    return { say: ['Q = mcΔT = ' + f(v.m, 2) + ' × ' + c + ' × ' + f(v.dT, 0) + ' = ' + f(Q, 0) + ' J.', 'Water needs much more heat than oil or metal for the same rise. That is why it cools slowly.'], bars: { label: 'Heat in joules needed for your mass and rise, for each material', cats: Object.keys(C), series: [{ name: 'J', values: Object.values(C).map(x => v.m * x * v.dT) }] } };
  },
  steps: ['Specific heat capacity c is the heat needed to raise 1 kg by 1 °C (or 1 K).', 'Q = mcΔT, in joules.', 'Water has a large c, about 4 200 J/(kg·K). Copper has about 390.', 'Heat capacity C = mc is for the whole object.', 'When hot and cold mix with no loss, heat lost = heat gained. Real results differ because some heat escapes.'],
  cp: [['The same mass of which heats up fastest with the same heat?', ['copper', 'water', 'cooking oil', 'they are equal']], ['In a perfect mix, the heat lost by hot water', ['equals the heat gained by cold water', 'is twice as much', 'vanishes', 'is zero']]],
  qs: ['heatcap.calc|11 I|Find the heat to warm 2 kg of water by 30 °C. Use c = 4 200 J/(kg·K).|252000 J|Q = mcΔT;2 × 4 200 × 30',
    'heatcap.calc|11 I|1 kg of water at 80 °C mixes with 3 kg at 20 °C. Find the final temperature.|35 °C|80 + 3 × 20 = 140;140 ÷ 4',
    'heatcap.calc|11 I|900 J warms 0.5 kg of a metal by 4 °C. Find c.|450 J/(kg·K)|c = Q ÷ (mΔT);900 ÷ 2',
    'heatcap.calc|11 I|Define specific heat capacity.|the heat needed to raise the temperature of 1 kg by 1 °C|Heat for one kilogram;For one degree',
    'heatcap.calc|11 I|Why do coastal towns have milder weather than inland ones?|water has a high specific heat capacity|The sea warms and cools slowly'] });
