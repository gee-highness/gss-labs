PL.lab({ id: 'statechange', area: 'energy', title: 'Melting, boiling and evaporation',
  about: 'Heat ice until it boils. Watch the temperature stop rising while the state changes.',
  safety: 'Steam burns badly. Never boil a closed container.',
  leaves: 'heat lost to the pot and the air, and water lost before boiling',
  in: [['m', 'Mass of ice in kg', 0.5, 0.01, 100, 0.01], ['P', 'Heater power in W', 1000, 50, 100000, 1]],
  run: v => { const { f } = PL.u, parts = [['Warm ice from −20 °C', v.m * 2100 * 20], ['Melt the ice', v.m * 334000], ['Warm water to 100 °C', v.m * 4200 * 100], ['Boil it all away', v.m * 2260000]], temps = [-20, 0, 0, 100, 100]; let t = 0; const xs = [0]; for (const [, q] of parts) { t += q / v.P; xs.push(t / 60); }
    return { say: ['Melting takes Q = mL = ' + f(v.m, 2) + ' × 334 000 = ' + f(v.m * 334000, 0) + ' J.', 'Boiling takes Q = ' + f(v.m * 2260000, 0) + ' J, much more than melting.', 'The flat parts of the curve are changes of state: the heat breaks bonds, not raising the temperature.', 'Evaporation happens at any temperature, only at the surface, and cools the liquid left behind. Warmth, wind and a wide surface make it faster.'],
      line: { series: [{ name: 'Temperature in °C', xs, ys: temps }], o: { xlabel: 'Time in minutes', label: 'Heating curve from ice to steam' } }, table: { head: ['Stage', 'Heat in J'], rows: parts.map(([a, b]) => [a, f(b, 0)]) } };
  },
  steps: ['Solids, liquids and gases differ in how their particles are arranged and move.', 'Melting and boiling happen at a fixed temperature. The heat goes into the change of state.', 'Latent heat Q = mL. Ice melts at 0 °C and water boils at 100 °C at normal pressure.', 'Condensation and freezing give the heat back.', 'Evaporation is slower than boiling and happens at the surface at any temperature.'],
  cp: [['While ice melts its temperature', ['stays the same', 'rises', 'falls', 'jumps to 100']], ['Sweating cools you because', ['evaporation takes energy from the skin', 'water is cold', 'sweat boils', 'it blocks the sun']]],
  qs: ['statechange.change|E I|How much heat melts 0.5 kg of ice at 0 °C? Use L = 334 000 J/kg.|167000 J|Q = mL;0.5 × 334 000',
    'statechange.change|E I|State one difference between boiling and evaporation.|evaporation happens at any temperature and only at the surface|Name where;Name the temperature',
    'statechange.change|E I|Why does the temperature stay the same while water boils?|the energy is used to break the bonds between particles|Energy goes into the change;Not into faster movement',
    'statechange.change|E I|Name the change from gas to liquid.|condensation|It gives out heat'] });
