PL.lab({ id: 'heatflow', area: 'energy', title: 'Conduction, convection and radiation',
  about: 'Insulate a wall. Compare black and shiny tins. Watch a sea breeze.',
  safety: 'Never heat a sealed tin. Keep away from open flames.',
  leaves: 'still air films on each side of a wall, which slow heat flow further',
  in: [['mat', 'Wall material', ['brick', 'wood', 'glass', 'glass wool', 'concrete']], ['A', 'Area in m²', 10, 0.1, 10000, 0.1], ['dT', 'Temperature difference in °C', 15, 0, 500, 1], ['d', 'Thickness in cm', 20, 0.3, 500, 0.1], ['tin', 'Tin surface in the Sun', ['dull black', 'shiny silver']], ['time', 'Time of day at the coast', ['day', 'night']]],
  run: v => { const { f } = PL.u, k = { brick: 0.6, wood: 0.15, glass: 1, 'glass wool': 0.04, concrete: 1.4 }[v.mat], P = k * v.A * v.dT / (v.d / 100);
    return { say: ['Conduction through the wall: rate = kAΔT ÷ d = ' + f(P, 0) + ' W (k = ' + k + ').', 'A thicker wall or a poorer conductor loses less heat.', 'The ' + v.tin + ' tin ' + (v.tin === 'dull black' ? 'absorbs and gives out radiation well, so it warms fastest.' : 'reflects most radiation, so it warms slowly and also cools slowly.'), v.time === 'day' ? 'By day the land is warmer than the sea. Air over land rises and cool sea air blows in: a sea breeze. This is convection.' : 'At night the sea is warmer, so air rises over it and the breeze blows from the land.'] };
  },
  steps: ['Heat moves from hot to cold by conduction, convection and radiation.', 'Conduction: particles pass on vibrations, and in metals free electrons carry energy. Metals conduct well. Still air and wool conduct badly.', 'Convection: warm fluid is less dense and rises. Cooler fluid sinks to take its place.', 'Radiation: infrared waves need no particles. That is how the Sun’s heat reaches us.', 'Dull black surfaces absorb and emit best. Shiny white ones reflect best.', 'Insulation slows all three, which saves energy at home.'],
  cp: [['Which needs no particles?', ['radiation', 'conduction', 'convection', 'all of them']], ['A blanket keeps you warm mainly by', ['trapping still air', 'making heat', 'being red', 'conducting well']]],
  qs: ['heatflow.modes|7 E I|Name the way heat travels through a metal spoon.|conduction|Particles and free electrons pass it on',
    'heatflow.modes|7 E I|Why does warm air rise?|it is less dense than cold air|It expands;Less dense things float up',
    'heatflow.modes|7 E I|Name a good conductor of heat.|copper|Metals conduct well',
    'heatflow.insulate|7 I|Why does a thick coat keep you warm?|it traps air which conducts heat badly|Air is trapped;Air is a poor conductor',
    'heatflow.insulate|7 I|State one way to cut heat loss from a house.|put insulation in the ceiling|Name the place;Name the material',
    'heatflow.insulate|7 I|A wall loses 450 W. Its thickness is doubled. Find the new loss.|225 W|Loss is inversely proportional to thickness;450 ÷ 2',
    'heatflow.radiation|E I|Which surface absorbs infrared best: dull black or shiny white?|dull black|Dark dull surfaces absorb well',
    'heatflow.radiation|E I|How does heat from the Sun reach the Earth?|by radiation|Space has no particles to conduct or convect',
    'heatflow.radiation|E I|Why are solar water heater pipes painted black?|black surfaces absorb radiation well|The water warms faster'] });
