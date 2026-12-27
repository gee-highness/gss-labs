PL.lab({ id: 'photo', area: 'waves', title: 'The photoelectric effect',
  about: 'Shine light on a metal. See when electrons leave it.',
  safety: 'Never look into a laser or a strong ultraviolet lamp.',
  leaves: 'electrons that lose energy on the way out of the metal',
  in: [['metal', 'Metal (work function)', ['sodium', 'zinc', 'calcium', 'copper', 'your own']], ['W', 'Your work function in units of 10⁻¹⁹ J', 6.9, 0.5, 20, 0.1], ['f', 'Frequency in units of 10¹⁴ Hz', 12, 1, 100, 0.1], ['bright', 'Brightness', ['dim', 'bright']]],
  only: { W: ['your own'] },
  run: v => { const { f } = PL.u, h = 6.63e-34, W = (v.metal === 'your own' ? v.W : { sodium: 3.8, zinc: 6.9, calcium: 4.6, copper: 7.5 }[v.metal]) * 1e-19, E = h * v.f * 1e14, K = E - W, f0 = W / h, xs = PL.u.range(0, Math.max(v.f, f0 / 1e14) * 1.3, 40);
    return { say: ['Each photon has energy E = hf = ' + f(E / 1e-19, 3) + ' × 10⁻¹⁹ J.', 'Threshold frequency f₀ = W₀ ÷ h = ' + f(f0 / 1e14, 2) + ' × 10¹⁴ Hz.', K > 0 ? 'Electrons leave. Greatest kinetic energy = hf − W₀ = ' + f(K / 1e-19, 3) + ' × 10⁻¹⁹ J.' : 'No electrons leave, however bright the light is.', K > 0 ? (v.bright === 'bright' ? 'Brighter light means more photons, so more electrons each second. They are not faster.' : 'Dim light: few electrons each second, with the same greatest energy.') : 'One photon gives its energy to one electron, and one is not enough.'],
      line: { series: [{ name: 'Greatest kinetic energy in 10⁻¹⁹ J', xs, ys: xs.map(x => Math.max(0, (h * x * 1e14 - W) / 1e-19)) }], o: { xlabel: 'Frequency in 10¹⁴ Hz', label: 'Greatest kinetic energy against frequency', ymin: 0 } } };
  },
  steps: ['Light comes in packets called photons. Each has energy E = hf. h is 6.63 × 10⁻³⁴ J·s.', 'The work function W₀ is the least energy needed to free an electron from a metal.', 'Electrons leave only if hf is at least W₀. The lowest such frequency is the threshold f₀.', 'hf = W₀ + greatest kinetic energy.', 'Brighter light frees more electrons, not faster ones. This shows light behaves as particles.'],
  cp: [['Light below the threshold frequency is made brighter. Then', ['no electrons leave', 'more electrons leave', 'faster electrons leave', 'the metal melts at once']], ['The energy of one photon depends on the light’s', ['frequency', 'brightness', 'beam width', 'direction']]],
  qs: ['photo.effect|12|Define the work function of a metal.|the least energy needed to remove an electron from the surface|It is an energy;It frees an electron from the metal',
    'photo.effect|12|Light of frequency 1.2 × 10¹⁵ Hz falls on zinc with W₀ = 6.9 × 10⁻¹⁹ J. Find the photon energy. Use h = 6.63 × 10⁻³⁴ J·s.|7.956 × 10⁻¹⁹ J|E = hf;6.63 × 1.2 × 10⁻¹⁹',
    'photo.effect|12|For that light and metal, find the greatest kinetic energy of the electrons.|1.056 × 10⁻¹⁹ J|hf − W₀;(7.956 − 6.9) × 10⁻¹⁹',
    'photo.effect|12|The light is made brighter. What happens to the number of electrons each second?|it increases|More photons arrive',
    'photo.effect|12|What does the photoelectric effect show about light?|it has a particle nature|Energy arrives in packets'] });
