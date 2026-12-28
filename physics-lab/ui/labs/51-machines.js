PL.lab({ id: 'machines', area: 'mech', title: 'Simple machines',
  about: 'Lift a load with a lever, a pulley, a ramp or gears.',
  safety: 'Keep fingers out of gears and do not stand under a load.',
  leaves: 'the weight of the machine’s own parts; friction is all in the efficiency',
  in: [['m', 'Machine', ['lever', 'pulley system', 'ramp', 'gears']], ['L', 'Load in N', 400, 1, 100000, 1], ['a', 'Effort arm (m), ropes, ramp length (m) or driven teeth', 4, 1, 200, 1], ['b', 'Load arm (m), ramp height (m) or driving teeth', 1, 1, 200, 1], ['eff', 'Efficiency in %', 100, 10, 100, 1]],
  run: v => { const { f, need } = PL.u, ma = v.m === 'pulley system' ? v.a : v.a / v.b; need(v.m !== 'ramp' || v.b < v.a, 'The ramp height must be less than its length.'); const E = v.L / (ma * v.eff / 100);
    return { say: ['Perfect mechanical advantage = ' + f(ma, 2) + '.', 'Effort needed = ' + f(E, 1) + ' N, so mechanical advantage (load ÷ effort) = ' + f(v.L / E, 2) + '.', 'The effort moves ' + f(ma, 2) + ' times as far as the load.' + (v.m === 'gears' ? ' The driven gear turns ' + f(1 / ma, 2) + ' times for each turn of the driver.' : ''), 'A machine never gives more energy than you put in: less force means more distance.'] };
  },
  steps: ['A simple machine changes the size or direction of a force.', 'Mechanical advantage MA = load ÷ effort.', 'Efficiency = useful work out ÷ work put in.', 'Lever, first class: fulcrum in the middle, like a seesaw.', 'Second class: load in the middle, like a wheelbarrow.', 'Third class: effort in the middle, like tongs.', 'A wheel and axle, pulley, ramp and gears are also simple machines. They make moving easier.'],
  cp: [['In a wheelbarrow, the load is', ['between the pivot and the effort', 'beyond the effort', 'at the pivot', 'under the pivot']], ['A machine that lets you use less force makes you', ['move further', 'move less', 'do less work', 'gain energy']]],
  qs: ['machines.levers|5 10|A lever lifts 400 N with 100 N. Find the mechanical advantage.|4|load ÷ effort;400 ÷ 100',
    'machines.levers|5 10|Name the turning point of a lever.|fulcrum|It is also called the pivot',
    'machines.levers|5 10|Name a lever in which the load is in the middle.|wheelbarrow|A second class lever',
    'machines.levers|5 10|What do wheels and axles help us do?|move things more easily|Less friction;Less force needed'] });
