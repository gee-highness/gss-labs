CL.lab({ id: 'states', area: 'matter', title: 'Solids, liquids and gases',
  about: 'Pick a substance and a temperature. See if it is a solid, a liquid or a gas, and how its particles sit.',
  safety: 'Hot water and steam burn. Bromine is very dangerous and is only shown here.',
  haz: ['bromine', 'ethanol'],
  leaves: 'pressure changes; particle sizes are not to scale',
  in: [['s', 'Substance', ['water', 'ethanol', 'bromine', 'oxygen', 'iron', 'mercury']], ['T', 'Temperature in °C', 25, -273, 4000, 1]],
  run: v => { const c = CL.chem, K = { water: [273.15, 373.15], ethanol: [159, 351.5], bromine: [c.EL.Br.mp, c.EL.Br.bp], oxygen: [c.EL.O.mp, c.EL.O.bp], iron: [c.EL.Fe.mp, c.EL.Fe.bp], mercury: [c.EL.Hg.mp, c.EL.Hg.bp] }[v.s], mp = Math.round(K[0] - 273.15), bp = Math.round(K[1] - 273.15);
    const state = v.T < mp ? 'solid' : v.T < bp ? 'liquid' : 'gas';
    const items = [['line', 0, 0, 10, 0, 'x'], ['line', 0, 0, 0, 6, 'x'], ['line', 10, 0, 10, 6, 'x']];
    for (let i = 0; i < 24; i++) { const col = i % 8, row = Math.floor(i / 8); let x = 1.5 + col, y = 0.55 + row * 0.95; if (state === 'liquid') { x = 0.7 + (i * 3.9) % 8.6; y = 0.5 + Math.floor(i / 8) * 0.9 + ((i * 7) % 5) * 0.12; } if (state === 'gas') { x = 0.6 + (i * 3.7) % 8.8; y = 0.5 + (i * 2.3) % 5; } items.push(['atom', x, y, 0.42, '', '#3b5bdb']); }
    return { say: ['At ' + CL.u.f(v.T) + ' °C, ' + v.s + ' is a ' + state + '.', 'Melting point about ' + CL.u.f(mp) + ' °C. Boiling point about ' + CL.u.f(bp) + ' °C.', { solid: 'Particles are close, in a pattern, and only shake in place. It keeps its shape and volume.', liquid: 'Particles are close but slide past each other. It keeps its volume and takes the shape of the container.', gas: 'Particles are far apart and move fast in all directions. It fills the container and can be squashed.' }[state]],
      svg: { box: [-1, -0.5, 11, 6.5], items, alt: 'Particles of a ' + state } };
  },
  steps: ['All matter is made of tiny particles that are always moving.', 'In a solid they vibrate in fixed places. In a liquid they slide past each other. In a gas they are far apart and move freely.', 'Melting, boiling, freezing and condensing are changes of state. Heating makes particles move faster and lets them break away.', 'Evaporation happens at the surface at any temperature. Boiling happens all through the liquid at the boiling point.', 'While a pure substance melts or boils, its temperature stays the same.', 'Gas pressure comes from particles hitting the walls. Heating the gas in a fixed space raises it. Squashing the gas raises it too.', 'Brownian motion is the jerky movement of small specks, hit by particles we cannot see.'],
  cp: [['Which particles are farthest apart?', ['those in a gas', 'those in a solid', 'those in a liquid', 'they are all the same']], ['While ice melts, its temperature', ['stays the same', 'rises quickly', 'falls', 'doubles']]],
  qs: ['states.particle|6 8 10 E I|In which state do particles only vibrate in fixed places?|solid|They cannot move past each other',
    'states.particle|6 8 10 E I|Why can a gas be squashed but a liquid hardly?|gas particles are far apart|There is empty space between them',
    'states.particle|6 8 10 E I|What happens to the particles of a solid when it is heated?|they move more|They gain energy and vibrate faster',
    'states.change|4 8 10 I|Name the change from liquid to solid.|freezing|It is the reverse of melting',
    'states.change|4 8 10 I|A substance melts at −7 °C and boils at 59 °C. Give its state at 25 °C.|liquid|25 is above the melting point;and below the boiling point',
    'states.change|4 8 10 I|Name the change from gas to liquid.|condensation|Cooling takes energy out',
    'states.gas|8 I|What causes the pressure of a gas?|particles hitting the walls|Each hit pushes on the wall',
    'states.gas|8 I|A gas in a closed tin is heated. What happens to the pressure?|it rises|Particles hit faster and more often',
    'states.gas|8 I|What is the jerky movement of smoke specks in air called?|Brownian motion|Air particles hit them unevenly'] });
