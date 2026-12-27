PL.lab({ id: 'spectrum', area: 'waves', title: 'The electromagnetic spectrum',
  about: 'Pick a frequency. See which wave it is, what we use it for and how it can harm.',
  safety: 'Ultraviolet, X-rays and gamma rays can damage cells. Protect your skin and eyes.',
  leaves: 'the overlap between neighbouring bands; the edges are only rough',
  in: [['band', 'Wave', ['your frequency', 'radio', 'microwave', 'infrared', 'visible', 'ultraviolet', 'X-rays', 'gamma rays']], ['m', 'Frequency: number', 1, 0.1, 999, 0.1], ['p', 'times ten to the power', 8, 3, 22, 1], ['colour', 'Shine white light on a surface that looks', ['red', 'green', 'blue', 'white', 'black']]],
  only: { m: ['your frequency'], p: ['your frequency'] },
  run: v => { const { f, sup } = PL.u, mid = { radio: 1e8, microwave: 2.4e9, infrared: 3e13, visible: 5e14, ultraviolet: 1.5e15, 'X-rays': 3e18, 'gamma rays': 3e20 }, nu = v.band === 'your frequency' ? v.m * 10 ** v.p : mid[v.band];
    const name = nu < 1e9 ? 'radio' : nu < 3e11 ? 'microwave' : nu < 4e14 ? 'infrared' : nu < 7.5e14 ? 'visible' : nu < 3e16 ? 'ultraviolet' : nu < 3e19 ? 'X-rays' : 'gamma rays';
    const info = { radio: ['radio and television', 'no known harm at everyday levels'], microwave: ['cell phones, satellites and cooking', 'can heat body tissue when strong'], infrared: ['remote controls and heaters', 'can burn skin'], visible: ['seeing, photography and fibre links', 'very bright light can damage eyes'], ultraviolet: ['killing germs and checking banknotes', 'sunburn, skin cancer and eye damage'], 'X-rays': ['pictures of bones and checking bags', 'damages cells and can cause cancer'], 'gamma rays': ['treating cancer and sterilising tools', 'damages cells and can cause cancer'] }[name];
    const wl = 3e8 / nu, E = 6.63e-34 * nu, sci = x => { const e = Math.floor(Math.log10(x)); return f(x / 10 ** e, 3) + ' × 10' + sup(e); };
    return { say: ['This is ' + name + '.', 'Wavelength = c ÷ f = ' + (wl >= 0.01 && wl < 1e4 ? f(wl, 2) : sci(wl)) + ' m.', 'Energy of one photon = hf = ' + sci(E) + ' J.', 'Use: ' + info[0] + '. Risk: ' + info[1] + '.', name === 'ultraviolet' || name === 'X-rays' || name === 'gamma rays' ? 'High-frequency waves like this can be ionising (far ultraviolet and above).' : 'This is not ionising radiation.', { red: 'A red surface reflects red light and absorbs most other colours.', green: 'A green surface reflects green light and absorbs most other colours.', blue: 'A blue surface reflects blue light and absorbs most other colours.', white: 'A white surface reflects all the colours.', black: 'A black surface absorbs nearly all the light and warms up.' }[v.colour]],
      table: { head: ['Order (low to high frequency)'], rows: ['radio', 'microwave', 'infrared', 'visible: red to violet', 'ultraviolet', 'X-rays', 'gamma rays'].map(x => [x]) } };
  },
  steps: ['Electromagnetic waves are changing electric and magnetic fields. All travel at 3 × 10⁸ m/s in a vacuum.', 'In order of rising frequency: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.', 'c = fλ, so a higher frequency means a shorter wavelength.', 'A photon has energy E = hf. Higher frequency means more energy and more danger.', 'White light is a mix of red, orange, yellow, green, blue, indigo and violet. A surface has the colour it reflects.'],
  cp: [['Which has the highest frequency?', ['gamma rays', 'radio waves', 'microwaves', 'infrared']], ['In a vacuum, radio waves and X-rays have the same', ['speed', 'frequency', 'wavelength', 'photon energy']]],
  qs: ['spectrum.order|10|Put these in order of rising frequency: visible, radio, gamma.|radio, visible, gamma|Radio is lowest;Gamma is highest',
    'spectrum.order|10|Which has the longest wavelength in the spectrum?|radio waves|Low frequency means long wavelength',
    'spectrum.uses|10 12 E I|Name the waves used to look at broken bones.|X-rays|They pass through flesh more than bone',
    'spectrum.uses|10 12 E I|State one danger of ultraviolet radiation.|sunburn and skin cancer|It damages skin cells',
    'spectrum.uses|10 12 E I|Name the waves used by a television remote control.|infrared|We cannot see them',
    'spectrum.uses|10 12 E I|State the speed of all electromagnetic waves in a vacuum.|3 × 10⁸ m/s|The same for every band',
    'spectrum.photon|10 12|Find the wavelength of a 100 MHz radio wave. Use c = 3 × 10⁸ m/s.|3 m|λ = c ÷ f;3 × 10⁸ ÷ 1 × 10⁸',
    'spectrum.photon|10 12|Find the energy of a photon of frequency 5 × 10¹⁴ Hz. Use h = 6.63 × 10⁻³⁴ J·s.|3.315 × 10⁻¹⁹ J|E = hf;6.63 × 5 × 10⁻²⁰',
    'spectrum.photon|10 12|Define a photon.|a packet of light energy|A small bundle;Of electromagnetic energy',
    'spectrum.colour|8|What colour of light does a red shirt reflect most?|red|It absorbs the others',
    'spectrum.colour|8|Why does a black road get hot in the sun?|it absorbs most of the light|Little is reflected;The energy warms it',
    'spectrum.colour|8|Name an object that gives out its own light.|the Sun|It is luminous'] });
