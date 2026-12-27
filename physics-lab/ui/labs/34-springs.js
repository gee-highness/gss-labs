PL.lab({ id: 'springs', area: 'mech', title: 'Springs, stretching and stiffness',
  about: 'Hang weights on a spring and pass its limit. Then stretch a wire.',
  leaves: 'the weight of the spring; past the limit the curve is only a sketch',
  in: [['what', 'Stretch', ['a spring', 'a wire']], ['F', 'Load in N', 10, 0, 100000, 0.5], ['k', 'Spring constant in N/m', 200, 1, 100000, 1], ['lim', 'Load at the limit of proportionality in N', 20, 1, 100000, 1], ['A', 'Cross-section of the wire in mm²', 1, 0.01, 1000, 0.01], ['L', 'Length of the wire in m', 2, 0.1, 100, 0.1], ['E', 'Young’s modulus in GPa', 200, 1, 1000, 1]],
  only: { k: ['a spring'], lim: ['a spring'], A: ['a wire'], L: ['a wire'], E: ['a wire'] },
  run: v => { const { f, range } = PL.u;
    if (v.what === 'a wire') { const stress = v.F / (v.A * 1e-6), strain = stress / (v.E * 1e9); return { say: ['Stress = F ÷ A = ' + f(stress / 1e6, 2) + ' MPa.', 'Strain = stress ÷ E = ' + f(strain * 100, 4) + '%.', 'Extension ΔL = strain × L = ' + f(strain * v.L * 1000, 3) + ' mm.', stress > 250e6 ? 'This is near or past the elastic limit of ordinary steel. The wire may not go back.' : 'The wire goes back to its length when you unload it.'] }; }
    const x = F => F <= v.lim ? F / v.k : v.lim / v.k + (F - v.lim) / v.k * (1 + (F - v.lim) / v.lim * 2), top = Math.max(v.F, v.lim) * 1.3, xs = range(0, top, 40);
    return { say: ['Extension = ' + f(x(v.F) * 100, 2) + ' cm.', v.F <= v.lim ? 'F = kx holds: ' + f(v.F, 1) + ' = ' + f(v.k, 0) + ' × ' + f(x(v.F), 4) + '.' : 'Past the limit of proportionality: the extension grows faster and the spring may stay longer.'], line: { series: [{ name: 'Extension in cm', xs, ys: xs.map(F => x(F) * 100) }], o: { xlabel: 'Load in N', label: 'Extension against load', ymin: 0 } } };
  },
  steps: ['A force can stretch, squash or bend a body. An elastic body returns to its shape. A plastic one stays changed.', 'Extension x = new length − first length.', 'Hooke’s law: F = kx, up to the limit of proportionality. k is the spring constant in N/m.', 'For a wire: stress = F ÷ A, strain = ΔL ÷ L. Young’s modulus E = stress ÷ strain.', 'Past the elastic limit the body does not return.'],
  cp: [['In F = kx, x is the', ['extension', 'total length', 'first length', 'mass']], ['A stiffer spring has', ['a larger k', 'a smaller k', 'no k', 'a longer length']]],
  qs: ['springs.hooke|5 E I|A 10 N load stretches a spring 0.05 m. Find the spring constant.|200 N/m|k = F ÷ x;10 ÷ 0.05',
    'springs.hooke|5 E I|A spring with k = 50 N/m holds 4 N. Find the extension in metres.|0.08 m|x = F ÷ k;4 ÷ 50',
    'springs.hooke|5 E I|What happens to the energy you use to stretch a spring?|it is stored in the spring|It can be got back;It drives a toy or a catapult',
    'springs.hooke|5 E I|Name the point where the load-extension graph stops being straight.|limit of proportionality|Hooke’s law ends there',
    'springs.elastic|12|A force of 200 N acts on a wire of area 2 × 10⁻⁶ m². Find the stress.|1 × 10⁸ Pa|F ÷ A;200 ÷ 2 × 10⁻⁶',
    'springs.elastic|12|A 2 m wire stretches by 1 mm. Find the strain.|0.0005|ΔL ÷ L;0.001 ÷ 2',
    'springs.elastic|12|Name a material that is plastic, not elastic.|putty|It keeps its new shape'] });
