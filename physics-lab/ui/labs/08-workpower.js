PL.lab({ id: 'workpower', area: 'energy', title: 'Work, energy and power',
  about: 'Push a crate along a floor. See the work you do, the net work and your power.',
  leaves: 'changes in how hard you push; friction is one steady force',
  in: [['F', 'Your force in N', 100, 0, 5000], ['th', 'Angle of your force above the floor in degrees', 0, 0, 90], ['d', 'Distance moved in m', 10, 0, 1000, 0.5], ['fr', 'Friction in N', 40, 0, 5000], ['t', 'Time taken in s', 5, 0.1, 3600, 0.1]],
  run: v => { const { f, need } = PL.u, along = v.F * Math.cos(v.th * Math.PI / 180), W = Math.abs(along) < 1e-9 ? 0 : along * v.d, Wf = -v.fr * v.d, net = W + Wf;
    need(along >= v.fr - 1e-9 || v.d === 0, 'Your force along the floor is less than friction, so a resting crate does not move.');
    return { say: ['Work you do: W = FΔx cos θ = ' + f(W, 1) + ' J.', 'Work by friction: ' + f(Wf, 1) + ' J. It is negative because friction points against the movement.', 'Net work = ' + f(net, 1) + ' J. This is the gain in kinetic energy.', 'Your power = W ÷ t = ' + f(W / v.t, 1) + ' W.', W > 0 ? 'Efficiency: useful work ÷ your work = ' + f(net / W * 100, 1) + '%, if the useful part is the crate’s movement.' : 'No work is done on the crate.'],
      bars: { label: 'Work in joules: yours, friction and net', cats: ['You', 'Friction (size)', 'Net'], series: [{ name: 'J', values: [W, -Wf, net] }] } };
  },
  steps: ['Work is done when a force moves something: W = FΔx cos θ, in joules.', 'A force at right angles to the movement does no work. A force against the movement does negative work.', 'Net work = change in kinetic energy.', 'Power is the rate of doing work: P = W ÷ t, in watts. At a steady speed, P = Fv.', 'Efficiency = useful energy out ÷ total energy in. It is always less than 100% in real machines.'],
  cp: [['A waiter carries a tray level across a room at steady speed. The work done on the tray by the upward force is', ['zero', 'positive', 'negative', 'equal to its weight']], ['1 watt is', ['1 joule each second', '1 newton each metre', '1 joule each metre', '1 newton each second']]],
  qs: ['workpower.work|12 E I|A 50 N force pushes a box 4 m the same way. Find the work done.|200 J|W = F × d;50 × 4',
    'workpower.work|12 E I|A rope pulls with 80 N at 60° to the floor for 10 m. Find the work done.|400 J|W = FΔx cos θ;80 × 10 × 0.5',
    'workpower.work|12 E I|Net work of 90 J is done on a resting 5 kg trolley. Find its speed.|6 m/s|90 = ½ × 5 × v²;v² = 36',
    'workpower.work|12 E I|Name the unit of work.|joule|It is written J',
    'workpower.power|12 E I|A 60 kg learner climbs 3 m in 6 s. Use g = 9.8 m/s². Find the power.|294 W|W = mgh = 1 764 J;1 764 ÷ 6',
    'workpower.power|12 E I|A motor does 3 000 J of work in 20 s. Find its power.|150 W|P = W ÷ t;3 000 ÷ 20',
    'workpower.power|12 E I|A car moves at a steady 20 m/s against 500 N of drag. Find the useful power.|10000 W|P = Fv;500 × 20',
    'workpower.efficiency|E I|A lamp takes in 60 J and gives 9 J of light. Find its efficiency.|15%|useful ÷ total;9 ÷ 60 × 100',
    'workpower.efficiency|E I|A motor is 80% efficient and takes in 500 J. Find the useful output.|400 J|0.8 × 500',
    'workpower.efficiency|E I|Why is no real machine 100% efficient?|some energy is always spread out as heat|Friction or resistance acts;That energy warms the surroundings'] });
