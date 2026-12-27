CL.lab({ id: 'air', area: 'earth', title: 'Air and pollution',
  about: 'Measure how much of the air is oxygen. Then trace where pollution goes.',
  safety: 'Heating copper in a syringe is teacher work.', haz: ['sulfur dioxide', 'nitrogen dioxide', 'carbon monoxide'],
  leaves: 'water vapour, which changes from place to place; how climate is modelled',
  in: [['do', 'What to do', ['find the oxygen', 'greenhouse effect', 'acid rain', 'ozone layer']], ['start', 'Air in the syringe at the start in cm³', 100, 1, 1000, 1], ['end', 'Gas left after heating copper in cm³', 79, 0, 1000, 1]],
  only: { start: ['find the oxygen'], end: ['find the oxygen'] },
  run: v => { const { f, need } = CL.u;
    if (v.do === 'find the oxygen') { need(v.end <= v.start, 'The gas left cannot be more than at the start.'); return { say: ['Oxygen share = (' + f(v.start) + ' − ' + f(v.end) + ') ÷ ' + f(v.start) + ' = ' + f(+((v.start - v.end) / v.start).toFixed(3)) + ', that is ' + f(+((v.start - v.end) / v.start * 100).toFixed(1)) + '% by volume.', 'Hot copper takes the oxygen and turns black.'], table: { head: ['Gas in dry air', 'Share by volume'], rows: [['nitrogen', 'about 78%'], ['oxygen', 'about 21%'], ['argon', 'about 0.9%'], ['carbon dioxide', 'about 0.04%']] } }; }
    return { say: { 'greenhouse effect': ['The ground warms and gives off infrared. Carbon dioxide and methane absorb some and send it back, so the air stays warmer.', 'More of these gases from burning fuels and farming warms the climate.', 'Carbon dioxide averaged about 426 ppm over the world in 2025 (NOAA).'], 'acid rain': ['Sulfur dioxide from burning coal, and nitrogen oxides from engines, dissolve in cloud water to make acids.', 'Acid rain harms lakes, forests and stone. Scrubbing chimneys and catalytic converters cut it.'], 'ozone layer': ['Ozone high up absorbs harmful ultraviolet light. CFC gases broke it down.', 'This is a different problem from climate change. CFCs are now being phased out worldwide.'] }[v.do] };
  },
  steps: ['Dry air is about 78% nitrogen, 21% oxygen, 0.9% argon and 0.04% carbon dioxide.', 'Gases are got from liquid air by fractional distillation.', 'Pollutants: carbon monoxide is poisonous; sulfur dioxide and nitrogen oxides make acid rain; fine soot harms lungs.', 'Carbon dioxide and methane are greenhouse gases.', 'A catalytic converter turns carbon monoxide and nitrogen oxides into carbon dioxide and nitrogen.'],
  cp: [['The most common gas in air is', ['nitrogen', 'oxygen', 'carbon dioxide', 'argon']], ['Acid rain is mainly caused by', ['sulfur dioxide and nitrogen oxides', 'oxygen', 'argon', 'the ozone hole']]],
  qs: ['air.parts|E I|About what percentage of dry air is oxygen?|21%|Nearly a fifth',
    'air.parts|E I|100 cm³ of air leaves 79 cm³ after heating with copper. What percentage was oxygen?|21%|100 − 79 = 21;out of 100',
    'air.parts|E I|How are the gases in air separated in industry?|fractional distillation of liquid air|They boil at different temperatures',
    'air.harm|E I|Name a greenhouse gas.|carbon dioxide|Methane is another',
    'air.harm|E I|Which gas from burning coal causes acid rain?|sulfur dioxide|It comes from sulfur in the coal',
    'air.harm|E I|What does the ozone layer protect us from?|ultraviolet light|It absorbs much of it'] });
