PL.lab({ id: 'motion', area: 'mech', title: 'Speed, velocity and acceleration',
  about: 'A taxi drives along a straight road. See its position, velocity and acceleration graphs.',
  leaves: 'friction and air resistance, except in the falling-body choice',
  in: [['what', 'Watch', ['taxi', 'falling ball']], ['u', 'Starting velocity in m/s', 5, -50, 50, 0.5], ['a', 'Acceleration in m/s²', 2, -10, 10, 0.1], ['t', 'Time in seconds', 4, 0.1, 60, 0.1], ['vt', 'Terminal velocity of the ball in m/s', 30, 1, 100]],
  only: { u: ['taxi'], a: ['taxi'], vt: ['falling ball'] },
  run: v => { const { f } = PL.u, ball = v.what === 'falling ball', g = 9.8;
    const r = PL.sim.motion(ball ? { accel: (t, x, s) => g * (1 - (s / v.vt) ** 2), T: v.t, dt: v.t / 600 } : { v: v.u, accel: () => v.a, T: v.t, dt: v.t / 600 }), m = PL.sim.thin(r, 60), end = r.x[r.x.length - 1], ve = r.v[r.v.length - 1];
    const line = (name, ys, label) => ({ series: [{ name, xs: m.t, ys }], o: { xlabel: 'Time in seconds', label } });
    if (ball) return { say: ['After ' + f(v.t, 1) + ' s the ball has fallen ' + f(end, 1) + ' m and moves at ' + f(ve, 1) + ' m/s.', 'With no air it would move at ' + f(g * v.t, 1) + ' m/s. Air resistance grows with speed, so the ball nears ' + f(v.vt, 1) + ' m/s and stops speeding up.'], line: line('Velocity in m/s, downwards', m.v, 'Velocity of a falling ball against time') };
    const s = v.u * v.t + v.a * v.t * v.t / 2, vf = v.u + v.a * v.t, back = v.a && v.u * vf < 0;
    return { say: ['Final velocity v = u + at = ' + f(vf, 2) + ' m/s.', 'Displacement s = ut + ½at² = ' + f(s, 2) + ' m.', back ? 'The taxi stops and goes back, so the distance driven is more than the size of the displacement.' : 'Average velocity = s ÷ t = ' + f(s / v.t, 2) + ' m/s.', !v.a ? 'The velocity stays the same.' : v.u * v.a < 0 ? 'At the start the taxi is slowing down.' : 'The taxi is speeding up.'],
      lines: [line('Position in m', m.x, 'Position against time'), line('Velocity in m/s', m.v, 'Velocity against time'), line('Acceleration in m/s²', m.t.map(() => v.a), 'Acceleration against time')], table: { head: ['Time in s', 'Position in m', 'Velocity in m/s', 'Acceleration in m/s²'], rows: [0, 1, 2, 3, 4].map(i => { const t = v.t * i / 4; return [f(t, 2), f(v.u * t + v.a * t * t / 2, 2), f(v.u + v.a * t, 2), f(v.a, 2)]; }) } };
  },
  steps: ['Distance is how far you travel. Displacement is how far you are from the start, with a direction.', 'Speed = distance ÷ time. Velocity = displacement ÷ time. Acceleration = change in velocity ÷ time.', 'For steady acceleration: v = u + at, s = ut + ½at² and v² = u² + 2as.', 'The gradient of a position-time graph is velocity. The gradient of a velocity-time graph is acceleration. The area under it is displacement.', 'A falling body speeds up until air resistance equals its weight. Then it moves at its terminal velocity.', 'Slowing down means the acceleration points against the motion. It is not always negative.'],
  cp: [['The area under a velocity-time graph gives', ['displacement', 'acceleration', 'speed', 'time']], ['At terminal velocity the acceleration is', ['zero', '9.8 m/s²', 'growing', 'negative and large']]],
  qs: ['motion.define|10|Define displacement.|change in position|It goes from the start point to the end point;It has a direction',
    'motion.define|10|A runner goes once round a 400 m track and stops where she began. What is her displacement?|0 m|Start and end are the same point',
    'motion.define|10|Is distance a vector or a scalar?|scalar|It has no direction',
    'motion.calc|10 E I|A taxi starts at 5 m/s and speeds up at 2 m/s² for 4 s. Find how far it goes.|36 m|s = ut + ½at²;20 + 16',
    'motion.calc|10 E I|A car goes 150 km in 2 hours. Find its average speed in km/h.|75 km/h|150 ÷ 2',
    'motion.calc|10 E I|A bus speeds up from 4 m/s to 16 m/s in 6 s. Find the acceleration.|2 m/s²|Change in velocity is 12 m/s;12 ÷ 6',
    'motion.calc|10 E I|A car at 20 m/s brakes to rest in 5 s. Find the acceleration.|−4 m/s²|(0 − 20) ÷ 5;The minus sign shows it opposes the motion',
    'motion.graphs|10 E I|A speed-time graph rises in a straight line from 0 to 12 m/s in 8 s. Find the distance travelled.|48 m|Area of a triangle;½ × 8 × 12',
    'motion.graphs|10 E I|What does a flat line on a speed-time graph show?|constant speed|The speed does not change',
    'motion.graphs|10 E I|A position-time graph goes from 10 m at 2 s to 34 m at 8 s in a straight line. Find the velocity.|4 m/s|Gradient is 24 ÷ 6',
    'motion.fall|E I|What happens to the acceleration of a skydiver as speed grows?|it gets smaller|Air resistance grows with speed;The net force gets smaller',
    'motion.fall|E I|State the two forces on a raindrop at terminal velocity.|weight and air resistance|Weight acts down;Air resistance acts up and is equal to it',
    'motion.fall|E I|With no air, a ball falls from rest for 3 s. Use g = 10 m/s². Find its speed.|30 m/s|v = gt;10 × 3'] });
