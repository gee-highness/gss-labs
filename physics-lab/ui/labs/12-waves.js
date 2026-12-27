PL.lab({ id: 'waves', area: 'waves', title: 'Waves: length, frequency and speed',
  about: 'Make a wave on a rope or along a spring. Freeze it and measure it.',
  leaves: 'the fading of a real wave and reflections from the ends',
  in: [['kind', 'Kind of wave', ['transverse (rope)', 'longitudinal (spring)']], ['f', 'Frequency in Hz', 5, 0.1, 100, 0.1], ['wl', 'Wavelength in m', 0.4, 0.01, 100, 0.01], ['A', 'Amplitude in cm', 5, 0, 20, 0.5]],
  run: v => { const { f, range } = PL.u, speed = v.f * v.wl, long = v.kind.startsWith('long'), xs = range(0, 2 * v.wl, 80), y = x => v.A * Math.sin(2 * Math.PI * x / v.wl);
    const out = { say: ['Speed v = fλ = ' + f(v.f, 2) + ' × ' + f(v.wl, 3) + ' = ' + f(speed, 3) + ' m/s.', 'Period T = 1 ÷ f = ' + f(1 / v.f, 3) + ' s.', long ? 'The coils move to and fro along the wave. Crowded places are compressions. Spread places are rarefactions.' : 'Each bit of rope moves up and down, at right angles to the way the wave goes.'] };
    if (long) out.svg = { box: [0, -2, 10, 2], alt: 'Coils of a spring crowded and spread along two wavelengths', items: Array.from({ length: 41 }, (_, i) => { const p = i / 4 + (v.A / 20) * 0.5 * Math.sin(2 * Math.PI * i / 20); return ['line', p, -1, p, 1, 'l']; }) };
    else out.line = { series: [{ name: 'Displacement in cm', xs, ys: xs.map(y) }], o: { xlabel: 'Distance along the rope in m', label: 'Two wavelengths of the wave, frozen' } };
    return out;
  },
  steps: ['A wave carries energy from place to place. The rope or air only moves about its own place.', 'In a transverse wave the movement is at right angles to the travel. In a longitudinal wave it is along the travel.', 'Amplitude is the greatest distance from rest. Wavelength λ is the distance between two crests, or two compressions.', 'Frequency f is the number of waves each second, in hertz. Period T = 1 ÷ f.', 'Wave speed v = fλ.'],
  cp: [['A wave passes a floating cork. The cork mainly', ['bobs up and down', 'travels with the wave', 'sinks', 'spins along']], ['The frequency doubles and the speed stays. The wavelength is', ['halved', 'doubled', 'the same', 'zero']]],
  qs: ['waves.basic|10 11 E I|Define the wavelength of a wave.|the distance between two neighbouring points in phase|It is a distance;Such as crest to next crest',
    'waves.basic|10 11 E I|Define amplitude.|the greatest distance from the rest position|It is measured from rest;Not from crest to trough',
    'waves.basic|10 11 E I|A wave has a frequency of 4 Hz. Find its period.|0.25 s|T = 1 ÷ f;1 ÷ 4',
    'waves.basic|10 11 E I|In which kind of wave do particles move at right angles to the travel?|transverse|Think of a rope',
    'waves.calc|10|A wave has frequency 5 Hz and wavelength 0.4 m. Find its speed.|2 m/s|v = fλ;5 × 0.4',
    'waves.calc|10|A wave goes at 340 m/s with a frequency of 170 Hz. Find its wavelength.|2 m|λ = v ÷ f;340 ÷ 170',
    'waves.calc|10|Water waves move at 1.5 m/s and are 0.5 m long. Find the frequency.|3 Hz|f = v ÷ λ;1.5 ÷ 0.5',
    'waves.longitudinal|10|Name the crowded parts of a longitudinal wave.|compressions|The coils are close',
    'waves.longitudinal|10|Name the spread-out parts of a longitudinal wave.|rarefactions|The coils are far apart',
    'waves.longitudinal|10|A spring wave has 0.3 m between compressions and 6 Hz. Find its speed.|1.8 m/s|v = fλ;6 × 0.3'] });
