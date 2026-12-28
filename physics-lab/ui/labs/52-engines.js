PL.lab({ id: 'engines', area: 'energy', title: 'Heat engines and fridges',
  about: 'Run an engine between hot and cold. Read the work and the waste heat.',
  safety: 'Engine fumes can kill. Never run an engine in a closed room.',
  leaves: 'how the gas moves in a real cylinder',
  in: [['what', 'Machine', ['engine', 'fridge']], ['Qin', 'Heat taken in from the hot side in J', 1000, 1, 100000, 1], ['W', 'Work in J', 300, 0, 100000, 1], ['Th', 'Hot temperature in °C', 600, -50, 2000, 1], ['Tc', 'Cold temperature in °C', 30, -50, 1000, 1]],
  only: { Qin: ['engine'] },
  run: v => { const { f, need } = PL.u, H = v.Th + 273, C = v.Tc + 273; need(H > C, 'The hot side must be hotter than the cold side.');
    if (v.what === 'fridge') { const limit = C / (H - C) * v.W; return { say: ['A fridge uses work to move heat from a cold inside to a warmer room.', 'With ' + f(v.W, 0) + ' J of work it can take at most ' + f(limit, 0) + ' J from inside at these temperatures.', 'Heat into the room = heat taken + work. So a fridge warms the kitchen.'] }; }
    const eff = v.W / v.Qin, best = 1 - C / H; need(v.W <= v.Qin, 'The work cannot be more than the heat taken in.'); need(eff <= best + 1e-9, 'No engine can do that: the limit here is ' + f(best * 100, 1) + '% (some heat must go to the cold side).');
    return { say: ['First law: ΔU = Q − W. Over a cycle ΔU = 0, so Q in − Q out = W.', 'Waste heat = ' + f(v.Qin - v.W, 0) + ' J to the cold side.', 'Efficiency = W ÷ Q in = ' + f(eff * 100, 1) + '%. The limit at these temperatures is ' + f(best * 100, 1) + '%.'], bars: { label: 'Energy in joules', cats: ['Heat in', 'Work', 'Waste heat'], series: [{ name: 'J', values: [v.Qin, v.W, v.Qin - v.W] }] } };
  },
  steps: ['A thermodynamic system is the part we study. The rest is the surroundings. Open systems swap matter and energy, closed ones only energy, isolated ones neither.', 'Internal energy U is the kinetic and potential energy of all the molecules.', 'First law: ΔU = Q − W.', 'A heat engine turns heat into work using a working substance, such as the gas in a petrol engine.', 'Efficiency = W ÷ Q in. Some heat must always go to the cold side.'],
  cp: [['An engine takes 1 000 J and does 300 J of work. Waste heat is', ['700 J', '1 300 J', '300 J', '0 J']], ['A closed system can exchange', ['energy but not matter', 'matter but not energy', 'neither', 'both']]],
  qs: ['engines.thermo|11|An engine takes 1 000 J and does 300 J of work. Find its efficiency.|30%|W ÷ Q;300 ÷ 1 000',
    'engines.thermo|11|A gas gets 500 J of heat and does 200 J of work. Find the change in internal energy.|300 J|ΔU = Q − W;500 − 200',
    'engines.thermo|11|Define a heat engine.|a device which changes heat energy into mechanical work|Takes in heat;Gives out work',
    'engines.thermo|11|Define an isolated system.|a system that does not exchange matter or energy with the surroundings|No matter;No energy'] });
