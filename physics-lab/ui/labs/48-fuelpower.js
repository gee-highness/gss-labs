PL.lab({ id: 'fuelpower', area: 'energy', title: 'Where electricity comes from',
  about: 'Run power stations and match them to the demand through a day.',
  safety: 'Power stations and power lines are dangerous. Stay outside fences.',
  leaves: 'start-up times, costs and faults of real stations; the day’s demand is made up',
  in: [['what', 'Look at', ['a hydro station', 'supply against demand']], ['eff', 'Efficiency of the hydro station in %', 90, 10, 95, 1], ['h', 'Height the water falls in m', 50, 1, 1000, 1], ['Q', 'Water flow in m³/s', 100, 0, 10000, 1], ['coal', 'Coal in MW', 3000, 0, 40000, 50], ['hydro', 'Hydro in MW', 500, 0, 40000, 50], ['sun', 'Solar panels at midday in MW', 800, 0, 40000, 50], ['wind', 'Wind in MW', 400, 0, 40000, 50], ['nuc', 'Nuclear in MW', 500, 0, 40000, 50]],
  only: { eff: ['a hydro station'], h: ['a hydro station'], Q: ['a hydro station'], coal: ['supply against demand'], hydro: ['supply against demand'], sun: ['supply against demand'], wind: ['supply against demand'], nuc: ['supply against demand'] },
  run: v => { const { f } = PL.u, facts = 'South Africa made about 83% of its electricity from coal in 2024. Eswatini imported about 70% of its electricity in 2023/24. Figures change each year.';
    if (v.what === 'a hydro station') { const P = v.eff / 100 * 1000 * 9.8 * v.Q * v.h / 1e6; return { say: ['Power = efficiency × ρgQh = ' + f(P, 2) + ' MW.', 'Falling water turns a turbine, which turns a generator.', facts] }; }
    const hrs = [0, 3, 6, 9, 12, 15, 18, 21, 24], dem = [3200, 3000, 4200, 4800, 4500, 4600, 5800, 4800, 3300], solar = [0, 0, 0.1, 0.7, 1, 0.6, 0.05, 0, 0], sup = hrs.map((_, i) => v.coal + v.hydro + v.wind + v.nuc + v.sun * solar[i]), short = hrs.filter((_, i) => sup[i] < dem[i]);
    return { say: [short.length ? 'Supply is short at ' + short.map(h => h + ':00').join(', ') + '. Some areas must be switched off in turn (load-shedding).' : 'Supply meets demand all day.', facts], line: { series: [{ name: 'Demand in MW', xs: hrs, ys: dem }, { name: 'Supply in MW', xs: hrs, ys: sup }], o: { xlabel: 'Hour of the day', label: 'Supply and demand in megawatts', ymin: 0 } } };
  },
  steps: ['Power stations turn another kind of energy into electricity.', 'Coal, oil, gas and nuclear fuel heat water into steam. The steam turns a turbine and generator. Falling water and wind turn turbines directly. Solar panels turn light into electricity.', 'Coal, oil and gas are fossil fuels and are non-renewable. Sun, wind and water are renewable.', 'Renewable does not mean harmless. Dams and wind farms affect land and wildlife.', 'The grid joins stations to homes with transformers and power lines.', 'Efficiency = useful output ÷ input.'],
  cp: [['Which is non-renewable?', ['coal', 'wind', 'sunlight', 'falling water']], ['Load-shedding happens when', ['demand is more than supply', 'supply is more than demand', 'it rains', 'the grid is new']]],
  qs: ['fuelpower.sources|5 6 7 E I|Name two renewable sources of energy.|wind and solar|One from the air;One from the sky',
    'fuelpower.sources|5 6 7 E I|Name a fossil fuel used in most South African power stations.|coal|It is mined',
    'fuelpower.sources|5 6 7 E I|State one disadvantage of burning coal.|it pollutes the air|It gives off smoke and gases',
    'fuelpower.station|5 9 |What turns the generator in a coal power station?|a steam turbine|Water is boiled;Steam turns the blades',
    'fuelpower.station|5 9|Water falls 50 m at 100 m³/s through a station 90% efficient. Find the power in MW. Use g = 9.8.|44.1 MW|0.9 × 1 000 × 9.8 × 100 × 50;Divide by 10⁶',
    'fuelpower.station|5 9|Name the nuclear power station in South Africa.|Koeberg|It is near Cape Town',
    'fuelpower.grid|7|What is the national grid?|the network of power lines and transformers that carries electricity|Lines;Stations to homes',
    'fuelpower.grid|7|Name the part of the grid that raises the voltage at a power station.|step-up transformer|Voltage goes up',
    'fuelpower.grid|7|Why is power sent at high voltage?|to lose less energy in the cables|Current is smaller;Loss is smaller'] });
