CL.lab({ id: 'water', area: 'matter', title: 'Clean water',
  about: 'Take river water. Settle it, filter it, then kill germs. Check for hard water.',
  safety: 'Do not drink water from this lesson. Ask an adult how water is made safe at home.', haz: ['sodium hypochlorite'],
  leaves: 'how much of each germ is left; chemicals such as fluoride or metals',
  in: [['settle', 'Let it stand', ['yes', 'no']], ['filter', 'Filter through sand', ['yes', 'no']], ['kill', 'Kill germs', ['nothing', 'boil', 'add chlorine']], ['hard', 'Water type', ['soft', 'hard']]],
  run: v => { const clear = v.filter === 'yes', safe = v.kill !== 'nothing';
    return { say: [v.settle === 'yes' ? 'Mud and sand sink to the bottom.' : 'Mud stays stirred up.', clear ? 'The sand filter takes out small bits. The water looks clear.' : 'The water looks cloudy.', safe ? (v.kill === 'boil' ? 'A rolling boil kills germs.' : 'The right amount of chlorine kills most germs.') + (clear ? '' : ' Cloudy water should be filtered first.') : 'Germs may still be there. Clear water is not always safe.', 'None of these steps takes out dissolved salt. Distilling does.', v.hard === 'hard' ? 'Hard water holds calcium or magnesium. Soap makes scum and little lather. Kettles get a white crust.' : 'Soft water lathers well with soap.'] };
  },
  steps: ['Water goes round the water cycle: it evaporates, forms clouds, and falls as rain.', 'Dams and rivers hold the water we use. Waste and farm chemicals can pollute it.', 'A water works lets mud settle, filters the water, and adds chlorine.', 'Boiling also kills germs. Filtering alone does not make water safe.', 'Hard water has calcium or magnesium in it. It wastes soap and leaves scale.'],
  cp: [['Chlorine is added to water to', ['kill germs', 'take out mud', 'make it hard', 'add salt']], ['Hard water with soap makes', ['scum', 'lots of lather', 'salt', 'sand']]],
  qs: ['water.clean|6 E I|Why is chlorine added to drinking water?|to kill germs|Germs can cause disease',
    'water.clean|6 E I|Which step takes mud out of river water?|filtering|Settling helps first',
    'water.clean|6 E I|Is clear water always safe to drink?|no|Germs are too small to see',
    'water.hard|6|What makes water hard?|calcium or magnesium|They come from rocks',
    'water.hard|6|What does hard water leave in a kettle?|scale|A white crust',
    'water.cycle|6 10 I|What is the change from liquid water to vapour called?|evaporation|The Sun gives the energy',
    'water.cycle|6 10 I|Name one thing that pollutes rivers.|sewage|Farm chemicals are another',
    'water.cycle|10|What is the name for all the water on the Earth’s surface and in the ground?|hydrosphere|Oceans, rivers, ice and groundwater'] });
