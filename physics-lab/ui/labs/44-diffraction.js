PL.lab({ id: 'diffraction', area: 'waves', title: 'Diffraction',
  about: 'Narrow a gap and watch the wave spread out.',
  safety: 'Never look into a laser beam, directly or in a mirror.',
  leaves: 'two-dimensional openings; this is a single long slit',
  in: [['wl', 'Wavelength in nm', 650, 100, 100000, 1], ['w', 'Gap width in nm', 2000, 100, 1000000, 1]],
  run: v => { const { f, range } = PL.u, s = v.wl / v.w, th = s >= 1 ? null : Math.asin(s) * 180 / Math.PI, xs = range(-60, 60, 120), I = d => { const b = Math.PI * v.w * Math.sin(d * Math.PI / 180) / v.wl; return b === 0 ? 1 : (Math.sin(b) / b) ** 2; };
    return { say: [th === null ? 'The gap is not wider than the wavelength. The wave spreads into the whole half-space, with no dark band.' : 'First dark band at sin θ = λ ÷ w, so θ = ' + f(th, 1) + '°.', 'A narrower gap or a longer wavelength spreads more. Wavelength and speed do not change.', 'Each point of a wavefront acts as a source of new wavelets (Huygens). They add up or cancel.'],
      line: { series: [{ name: 'Brightness', xs, ys: xs.map(I) }], o: { xlabel: 'Angle in degrees', label: 'Brightness behind a single slit', ymin: 0 } } };
  },
  steps: ['Diffraction is the spreading of a wave after it passes a gap or an edge.', 'A wavefront joins points that are in step.', 'Huygens: each point on a wavefront is a source of small waves.', 'Spread grows with wavelength ÷ gap width. It is large when the gap is about the wavelength.', 'Diffraction of light shows that light behaves as a wave.'],
  cp: [['A narrower gap makes the wave', ['spread more', 'spread less', 'go faster', 'change wavelength']], ['Diffraction of light is evidence that light', ['behaves as a wave', 'is a solid', 'has no speed', 'is sound']]],
  qs: ['diffraction.gap|11 I|Light of 650 nm passes a slit 2 000 nm wide. Find the angle of the first dark band, to the nearest degree.|19°|sin θ = 650 ÷ 2 000;sin⁻¹(0.325)',
    'diffraction.gap|11 I|What happens to the spread when the gap is made narrower?|it spreads more|λ ÷ w grows',
    'diffraction.gap|11 I|Why can you hear round a corner but not see round it?|sound has a much longer wavelength than light|Spread depends on wavelength against the gap;Door gaps are like sound waves',
    'diffraction.gap|11 I|Define diffraction.|the spreading of waves through a gap or round an edge|Spreading;At a gap or edge'] });
