PL.lab({ id: 'projectile', area: 'mech', title: 'Up and down: vertical projectiles',
  about: 'Throw a ball straight up from a cliff. Read its height, time and speed.',
  leaves: 'air resistance unless you turn it on; spin and sideways movement',
  in: [['u', 'Speed thrown upwards in m/s', 20, 0, 100, 0.5], ['h', 'Height of the cliff in m', 0, 0, 1000, 0.5], ['air', 'Air resistance', ['off', 'on']]],
  run: v => { const { f, need } = PL.u, g = 9.8; need(v.u > 0 || v.h > 0, 'Throw the ball up, or start above the ground.');
    const k = v.air === 'on' ? g / (40 * 40) : 0, r = PL.sim.motion({ x: v.h, v: v.u, accel: (t, x, s) => -g - k * s * Math.abs(s), T: 300, dt: 0.01, stop: (t, x) => x <= 0 }), n = r.t.length - 1, top = Math.max(...r.x), up = r.t[r.x.indexOf(top)], m = PL.sim.thin(r, 60);
    const exact = k ? top : v.h + v.u * v.u / (2 * g), tu = k ? up : v.u / g, total = k ? r.t[n] : (v.u + Math.sqrt(v.u * v.u + 2 * g * v.h)) / g, land = k ? Math.abs(r.v[n]) : Math.sqrt(v.u * v.u + 2 * g * v.h);
    return { say: ['Highest point: ' + f(exact, 1) + ' m above the ground, after ' + f(tu, 2) + ' s.', 'It lands after ' + f(total, 2) + ' s at ' + f(land, 1) + ' m/s.', k ? 'With air resistance it goes less high and lands slower than it was thrown.' : 'At the top the velocity is zero, but the acceleration is still 9.8 m/s² downwards.'],
      lines: [{ series: [{ name: 'Height in m', xs: m.t, ys: m.x }], o: { xlabel: 'Time in seconds', label: 'Height against time', ymin: 0 } }, { series: [{ name: 'Velocity in m/s, up is positive', xs: m.t, ys: m.v }], o: { xlabel: 'Time in seconds', label: 'Velocity against time' } }] };
  },
  steps: ['A projectile moves under gravity only. Its acceleration is g downwards all the time, going up, at the top and coming down.', 'Choose up as positive. Then a = −9.8 m/s².', 'Use v = u + at, s = ut + ½at² and v² = u² + 2as.', 'With no air, the time up equals the time down to the same height, and the speed is the same at the same height.', 'The velocity-time graph is a straight line with gradient −9.8.'],
  cp: [['At the highest point of a throw the acceleration is', ['9.8 m/s² down', 'zero', '9.8 m/s² up', 'growing']], ['With no air, a ball comes back to your hand with', ['the speed you threw it', 'half the speed', 'twice the speed', 'zero speed']]],
  qs: ['projectile.motion|12|A ball is thrown up at 20 m/s. Find its greatest height, to 1 decimal.|20.4 m|v² = u² − 2gs;s = 400 ÷ 19.6',
    'projectile.motion|12|A ball is thrown up at 14.7 m/s. Find the time to the top.|1.5 s|v = u − gt;t = 14.7 ÷ 9.8',
    'projectile.motion|12|A stone is dropped and falls for 2 s. Find how far it falls.|19.6 m|s = ½gt²;½ × 9.8 × 4',
    'projectile.motion|12|A stone is thrown down at 5 m/s. Find its speed 2 s later.|24.6 m/s|v = u + gt;5 + 19.6',
    'projectile.motion|12|What is the gradient of the velocity-time graph of a ball in free fall, taking up as positive?|−9.8 m/s²|The gradient is the acceleration;It points down'] });
