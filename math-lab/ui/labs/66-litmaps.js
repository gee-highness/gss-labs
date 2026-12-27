ML.lab({ id: 'litmaps', area: 'space', title: 'Scale, plans and packing',
  about: 'Use a scale to find real sizes. Then see how many boxes fit in a bigger carton.',
  in: [['on', 'Length on the plan in cm', 4, 0, 100000, 'any'], ['scale', 'Scale 1 to', 50000, 1, 100000000], ['L', 'Carton length in cm', 60, 0, 10000, 'any'], ['W', 'Carton width in cm', 40, 0, 10000, 'any'], ['H', 'Carton height in cm', 30, 0, 10000, 'any'], ['l', 'Box length in cm', 20, 0.1, 10000, 'any'], ['w', 'Box width in cm', 10, 0.1, 10000, 'any'], ['h', 'Box height in cm', 15, 0.1, 10000, 'any']],
  run: v => { const { f, need } = ML.u; need(v.on >= 0 && v.scale >= 1, 'Give a length and a scale of at least 1.'); need(v.l > 0 && v.w > 0 && v.h > 0 && v.L >= 0 && v.W >= 0 && v.H >= 0, 'Box sizes must be more than 0.');
    const real = v.on * v.scale, fit = (a, b) => Math.floor(a / b + 1e-9), n = fit(v.L, v.l) * fit(v.W, v.w) * fit(v.H, v.h);
    return { say: [f(v.on) + ' cm on a 1 : ' + f(v.scale) + ' plan is ' + f(real / 100, 2) + ' m, or ' + f(real / 100000, 3) + ' km.', f(n) + ' boxes fit this way up: ' + f(fit(v.L, v.l)) + ' long, ' + f(fit(v.W, v.w)) + ' wide and ' + f(fit(v.H, v.h)) + ' high. Turning the boxes may give a different number.'] };
  },
  steps: ['A scale of 1 : 100 means 1 cm on the plan is 100 cm in real life.', 'A bar scale stays correct when a map is enlarged. A number scale does not.', 'A map shows where places are. Use the key and the north arrow.', 'A floor plan shows a building seen from above. An elevation shows a side.', 'To pack boxes, divide each side of the carton by the matching side of the box, and round down.', 'A flat drawing or a model helps to test a design before making it.'],
  cp: [['On a 1 : 200 plan, 1 cm stands for', ['2 m', '200 m', '20 cm', '2 km']], ['A drawing of the front of a house is', ['an elevation', 'a floor plan', 'a strip map', 'a bar scale']]],
  qs: [
    'litscale|L10 L11 L12|A plan has scale 1 : 100. A wall is 4.5 cm long on the plan. How long is the real wall in metres?|4.5|4.5 × 100 = 450 cm',
    'litscale|L10 L11 L12|A map has scale 1 : 50 000. Two towns are 6 cm apart. How far is that in km?|3|6 × 50 000 = 300 000 cm',
    'litscale|L10 L11 L12|A room is 6 m long. How long is it in cm on a 1 : 50 plan?|12|600 ÷ 50',
    'litmap|L10 L11 L12|A strip map shows 45 km, then 30 km, then 25 km between four towns. What is the whole distance?|100 km|45 + 30 + 25',
    'litmap|L10 L11 L12|You walk north and then turn right. In which direction are you walking?|east|A right turn from north faces east',
    'litmap|L10 L11 L12|A trip of 240 km is driven at an average of 80 km per hour. How many hours does it take?|3|240 ÷ 80',
    'litplan|L10 L11 L12|A plan shows a room 3 m by 4 m. What floor area is that?|12 m²|3 × 4',
    'litplan|L10 L11 L12|Which drawing shows a building from above, with its rooms?|floor plan|An elevation shows a side',
    'litplan|L10 L11 L12|A door is 0.9 m wide. How wide is it in mm on a 1 : 30 plan?|30|900 mm ÷ 30',
    'litmodel|L10 L11 L12|A carton is 60 cm by 40 cm by 30 cm. How many boxes of 20 cm by 10 cm by 15 cm fit, the same way up?|24|3 × 4 × 2',
    'litmodel|L10 L11 L12|A shelf is 100 cm long. How many tins 8 cm wide fit in one row?|12|100 ÷ 8 = 12.5;Round down',
    'litmodel|L10 L11 L12|How many flat faces does a closed box have?|6|Top, bottom and four sides'] });
