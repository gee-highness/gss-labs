PL.lab({ id: 'refract', area: 'waves', title: 'Refraction and total internal reflection',
  about: 'Send a ray into glass or water, and out again. Find the critical angle.',
  safety: 'Never point a laser at anyone’s eyes, or at a mirror near a face.',
  leaves: 'the weak reflected ray at each surface, and the small change of n with colour',
  in: [['m', 'Material', ['glass', 'water', 'diamond', 'perspex']], ['way', 'The ray goes', ['from air into the material', 'from the material into air']], ['i', 'Angle of incidence in degrees', 30, 0, 89, 0.5]],
  run: v => { const { f } = PL.u, n = { glass: 1.5, water: 1.33, diamond: 2.42, perspex: 1.49 }[v.m], out = v.way.startsWith('from the'), n1 = out ? n : 1, n2 = out ? 1 : n, R = Math.PI / 180, s = n1 * Math.sin(v.i * R) / n2, c = Math.asin(1 / n) / R, total = s > 1, r = total ? v.i : Math.asin(s) / R;
    const t = PL.sim.trace([-5 * Math.sin(v.i * R), 5 * Math.cos(v.i * R)], [Math.sin(v.i * R), -Math.cos(v.i * R)], [{ type: 'face', p: [-12, 0], q: [12, 0], n1, n2 }], { reach: 6 }), end = t.points[t.points.length - 1];
    return { say: [total ? 'Total internal reflection: the angle is more than the critical angle of ' + f(c, 1) + '°. All the light goes back at ' + f(v.i, 1) + '°.' : 'Angle of refraction: ' + f(r, 1) + '°.', 'n₁ sin θ₁ = n₂ sin θ₂, with n₁ = ' + n1 + ' and n₂ = ' + n2 + '.', 'Critical angle for ' + v.m + ': sin c = 1 ÷ ' + n + ', so c = ' + f(c, 1) + '°.', 'Speed of light inside ' + v.m + ' = c ÷ n = ' + f(3e8 / n / 1e8, 2) + ' × 10⁸ m/s.'],
      svg: { box: [-6, -5, 6, 5], alt: 'Ray at a flat surface, with the normal dashed', items: [['rect', -6, -5, 12, 5], ['line', 0, -4.5, 0, 4.5, 'd'], ['line', t.points[0][0], t.points[0][1], 0, 0, 'a'], ['line', 0, 0, end[0], end[1], 'a'], ['text', 3.5, 4, out ? v.m + ' above' : 'air'], ['text', 3.5, -4.3, out ? 'air' : v.m]].map(x => x) } };
  },
  steps: ['Light slows down in glass or water. If it meets the surface at an angle, it changes direction. This is refraction.', 'Angles are measured from the normal, a line at right angles to the surface.', 'Snell’s law: n₁ sin θ₁ = n₂ sin θ₂. The refractive index n = c ÷ v.', 'Going into a slower material, the ray bends towards the normal. Coming out, it bends away.', 'From slow to fast, beyond the critical angle c (sin c = n₂ ÷ n₁), all light reflects. Optic fibres use this.', 'A prism splits white light into colours, because n is slightly different for each colour.'],
  cp: [['A ray goes from air into glass at an angle. It bends', ['towards the normal', 'away from the normal', 'not at all', 'back into the air']], ['Total internal reflection can happen only when light goes', ['from glass towards air', 'from air towards glass', 'along the normal', 'in a vacuum']]],
  qs: ['refract.snell|8 11 12 E I|A ray hits glass (n = 1.5) at 30°. Find the angle of refraction, to 1 decimal.|19.5°|sin r = sin 30 ÷ 1.5;r = sin⁻¹(0.333)',
    'refract.snell|8 11 12 E I|Why does light bend as it goes into water?|its speed changes|It slows down;One side of the wave slows first',
    'refract.snell|8 11 12 E I|Light moves at 2 × 10⁸ m/s in a block. Find n. Use c = 3 × 10⁸ m/s.|1.5|n = c ÷ v;3 ÷ 2',
    'refract.tir|11 12 I|Find the critical angle for glass with n = 1.5, to 1 decimal.|41.8°|sin c = 1 ÷ 1.5',
    'refract.tir|11 12 I|Name one use of total internal reflection.|optical fibres|Light stays inside a thin glass thread',
    'refract.tir|11 12 I|State the two conditions for total internal reflection.|light goes from a denser to a less dense medium at more than the critical angle|From slow to fast;Angle above the critical angle',
    'refract.dispersion|8 12 I|White light passes through a prism. What do you see?|a spectrum of colours|The colours bend by different amounts',
    'refract.dispersion|8 12 I|Which visible colour bends most in a glass prism?|violet|It has the largest refractive index',
    'refract.dispersion|8 12 I|Name the splitting of white light into colours.|dispersion|The colours spread apart'] });
