PL.lab({ id: 'gaslaws', area: 'energy', title: 'Particles and gas laws',
  about: 'Squeeze a gas and heat it. See the particles hit the walls.',
  safety: 'Never heat a sealed bottle or can.',
  leaves: 'forces between particles and their size (an ideal gas)',
  in: [['p1', 'Pressure at the start in kPa', 100, 1, 10000, 1], ['V1', 'Volume at the start in litres', 3, 0.1, 100, 0.1], ['V2', 'New volume in litres', 1.5, 0.1, 100, 0.1], ['t1', 'Temperature at the start in °C', 27, -270, 1000, 1], ['t2', 'New temperature in °C', 27, -270, 1000, 1]],
  run: v => { const { f, need } = PL.u, T1 = v.t1 + 273, T2 = v.t2 + 273; need(T1 > 0 && T2 > 0, 'The temperature cannot be at or below absolute zero.'); const p2 = v.p1 * v.V1 * T2 / (T1 * v.V2);
    let seed = 3; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647, w = Math.min(9, Math.max(1, v.V2 * 3)), items = [['line', 0, 0, 10, 0, 'l'], ['line', 0, 4, 10, 4, 'l'], ['line', 0, 0, 0, 4, 'l'], ['rect', w, 0.05, 0.35, 3.9, 's'], ['line', w + 0.35, 2, 10, 2, 'a'], ['line', 10, 1.3, 10, 2.7, 'a']]; for (let i = 0; i < 30; i++) { const x = 0.3 + rnd() * (w - 0.6), y = 0.3 + rnd() * 3.4, a = rnd() * 6.283, s = 0.2 * Math.sqrt(T2 / 300); items.push(['dot', x, y], ['line', x, y, x + s * Math.cos(a), y + s * Math.sin(a), 'd']); }
    return { say: ['p₁V₁ ÷ T₁ = p₂V₂ ÷ T₂, with T in kelvin.', 'New pressure = ' + f(p2, 1) + ' kPa.', 'A smaller volume means particles hit the walls more often. A higher temperature makes them faster and hit harder. They do not grow.'], svg: { box: [0, -0.5, 10, 4.5], items, alt: 'Particles in a cylinder, with the piston set to the new volume' } };
  },
  steps: ['A gas is many tiny particles moving at random. Pressure comes from their hits on the walls.', 'Brownian motion (smoke jiggling) shows the particles move.', 'At constant temperature, pV is constant (Boyle).', 'At constant volume, pressure is proportional to the kelvin temperature.', 'Kelvin T = t + 273. Higher temperature means more kinetic energy per particle.'],
  cp: [['Halve the volume of a gas at the same temperature. The pressure', ['doubles', 'halves', 'stays', 'is zero']], ['Gas pressure is caused by', ['particles hitting the walls', 'particles growing', 'gravity only', 'particles stopping']]],
  qs: ['gaslaws.laws|I|A gas at 100 kPa and 3 litres is squeezed to 1.5 litres at the same temperature. Find the pressure.|200 kPa|p₁V₁ = p₂V₂;300 ÷ 1.5',
    'gaslaws.laws|I|Convert 100 °C to kelvin.|373 K|T = t + 273',
    'gaslaws.laws|I|A sealed tin at 27 °C and 100 kPa is heated to 327 °C. Find the pressure.|200 kPa|300 K to 600 K;Double the temperature, double the pressure',
    'gaslaws.particles|I|What makes smoke particles jiggle in air?|air molecules hit them unevenly|Brownian motion;Small fast molecules collide with them',
    'gaslaws.particles|I|What happens to the speed of gas particles when heated?|they move faster|Temperature measures their energy',
    'gaslaws.particles|I|In which state are particles far apart and moving freely?|gas|Weak forces between them'] });
