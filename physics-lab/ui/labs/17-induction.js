PL.lab({ id: 'induction', area: 'elec', title: 'Making a voltage with a magnet',
  about: 'Push a magnet into a coil. Change the speed, the turns and the angle.',
  leaves: 'the changing shape of a real magnet’s field; here the field goes from zero to full at an even rate',
  in: [['N', 'Turns on the coil', 100, 1, 10000, 1], ['B', 'Field through the coil when the magnet is in, in T', 0.2, 0, 3, 0.01], ['A', 'Area of the coil in m²', 0.1, 0.0001, 2, 0.0001], ['th', 'Angle between the field and the normal to the coil, degrees', 0, 0, 90], ['t', 'Time to push the magnet in, in s', 0.1, 0.01, 10, 0.01], ['way', 'The magnet moves', ['in', 'out', 'not at all']]],
  run: v => { const { f } = PL.u, flux = v.B * v.A * (Math.abs(v.th - 90) < 1e-9 ? 0 : Math.cos(v.th * Math.PI / 180)), d = v.way === 'in' ? flux : v.way === 'out' ? -flux : 0, emf = d ? -v.N * d / v.t : 0;
    return { say: ['Flux through each turn when the magnet is in: Φ = BA cos θ = ' + f(flux, 5) + ' Wb.', 'emf = −NΔΦ ÷ Δt, so its size is ' + f(Math.abs(emf), 2) + ' V.', !d ? 'No change in flux, so no voltage, even with a strong magnet inside.' : 'The current flows so that its own field opposes the change. ' + (v.way === 'in' ? 'The coil pushes the magnet back.' : 'The coil pulls the magnet back.')] };
  },
  steps: ['A changing magnetic field through a coil induces an emf. No change, no emf.', 'Magnetic flux Φ = BA cos θ, in webers. θ is measured from the normal to the coil.', 'Faraday’s law: emf = −NΔΦ ÷ Δt.', 'More turns, a stronger magnet or faster movement give a larger emf.', 'Lenz’s law: the induced current opposes the change that causes it. Turning the magnet round or moving it out reverses the current.'],
  cp: [['A magnet rests inside a coil. The induced emf is', ['zero', 'large', 'growing', 'negative']], ['To get a larger emf you can', ['move the magnet faster', 'move the magnet slower', 'use fewer turns', 'stop the magnet']]],
  qs: ['induction.faraday|11 12 E I|A coil of 100 turns has its flux change by 0.02 Wb in 0.1 s. Find the size of the emf.|20 V|NΔΦ ÷ Δt;100 × 0.02 ÷ 0.1',
    'induction.faraday|11 12 E I|State one way to get a larger induced emf.|use more turns|Anything that changes the flux linkage faster',
    'induction.faraday|11 12 E I|State Faraday’s law.|the induced emf is proportional to the rate of change of flux linkage|It depends on how fast;The flux linked with the coil changes',
    'induction.faraday|11 12 E I|State Lenz’s law.|the induced current opposes the change that causes it|There is a direction rule;It works against the change',
    'induction.faraday|11 12 E I|A magnet is pulled out instead of pushed in. What happens to the current?|it reverses|The change in flux has the other sign',
    'induction.faraday|11 12 E I|A field of 0.5 T passes straight through a coil of area 0.04 m². Find the flux.|0.02 Wb|Φ = BA;0.5 × 0.04'] });
