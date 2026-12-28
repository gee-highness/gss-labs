PL.lab({ id: 'temperature', area: 'energy', title: 'Temperature and expansion',
  about: 'Mark a thermometer from ice and steam. Heat a bar and watch a bridge gap close.',
  safety: 'Steam and boiling water burn badly.',
  leaves: 'the small change of expansion with temperature',
  in: [['l0', 'Liquid length in ice in cm', 2, 0, 50, 0.1], ['l100', 'Liquid length in steam in cm', 22, 1, 100, 0.1], ['l', 'Length now in cm', 7.4, 0, 120, 0.1], ['mat', 'Heat a 30 m bar of', ['steel', 'aluminium', 'concrete', 'glass']], ['rise', 'Temperature rise for the bar in °C', 30, 0, 200, 1]],
  run: v => { const { f, need } = PL.u; need(v.l100 > v.l0, 'The length in steam must be longer than in ice.'); const t = (v.l - v.l0) / (v.l100 - v.l0) * 100, a = { steel: 12e-6, aluminium: 23e-6, concrete: 12e-6, glass: 9e-6 }[v.mat], dL = a * 30 * v.rise;
    return { say: ['Temperature = (length − ice length) ÷ (steam length − ice length) × 100 = ' + f(t, 1) + ' °C.', 'In kelvin: T = t + 273 = ' + f(t + 273, 1) + ' K.', 'The ' + v.mat + ' bar grows ' + f(dL * 1000, 2) + ' mm. A bridge needs a gap at least that wide.', 'Sensitivity here: ' + f((v.l100 - v.l0) / 100, 3) + ' cm for each degree.'] };
  },
  steps: ['Temperature tells how hot something is. Heat is energy that moves from hot to cold.', 'A thermometer uses a property that changes: liquid length, resistance or voltage.', 'Fixed points: melting ice (0 °C) and steam above boiling water (100 °C) at normal air pressure.', 'Kelvin: T = t + 273. 0 K is absolute zero.', 'Most things expand when heated: gases most, solids least. Bridges and rails have gaps. A bimetallic strip bends.', 'A thermocouple measures high and quickly changing temperatures.'],
  cp: [['0 K is', ['absolute zero', 'melting ice', 'boiling water', 'room temperature']], ['Gaps are left in bridges because', ['solids expand when heated', 'steel shrinks when hot', 'cars are heavy', 'water freezes']]],
  qs: ['temperature.scales|10 E I|Change 27 °C to kelvin.|300 K|T = t + 273',
    'temperature.scales|10 E I|A thermometer column is 2 cm in ice and 22 cm in steam. What temperature is 7 cm?|25 °C|(7 − 2) ÷ 20 × 100',
    'temperature.scales|10 E I|Name the two fixed points of the Celsius scale.|melting ice and boiling water|The lower point;The upper point',
    'temperature.scales|10 E I|Define heat.|energy that flows from a hotter body to a colder one|It is energy;It moves because of a temperature difference',
    'temperature.expansion|E I|Which expands most for the same heating: a solid, a liquid or a gas?|gas|Its particles are free',
    'temperature.expansion|E I|Why does a bimetallic strip bend when heated?|the two metals expand by different amounts|One grows more;The strip curves',
    'temperature.expansion|E I|Why are rails laid with small gaps?|to give room to expand on hot days|The metal grows;Without a gap it buckles'] });
