PL.lab({ id: 'spectra', area: 'waves', title: 'Emission and absorption spectra',
  about: 'Pick a jump between energy levels in hydrogen. See the colour of the line.',
  leaves: 'fine splitting of the lines and all elements except hydrogen',
  in: [['kind', 'Spectrum', ['emission', 'absorption']], ['hi', 'Upper level', ['3', '2', '4', '5', '6']], ['lo', 'Lower level', ['2', '1', '3']]],
  run: v => { const { f, need } = PL.u, a = +v.hi, b = +v.lo; need(a > b, 'The upper level must be above the lower level.'); const E = n => -13.6 / (n * n), gap = E(a) - E(b), J = gap * 1.6e-19, nu = J / 6.63e-34, nm = 3e8 / nu * 1e9;
    const col = nm < 400 ? 'ultraviolet' : nm < 450 ? 'violet' : nm < 495 ? 'blue' : nm < 570 ? 'green' : nm < 590 ? 'yellow' : nm < 620 ? 'orange' : nm <= 750 ? 'red' : 'infrared';
    return { say: ['Level energies: ' + f(E(a), 2) + ' eV and ' + f(E(b), 2) + ' eV. Gap = ' + f(gap, 2) + ' eV.', 'Frequency = gap ÷ h = ' + f(nu / 1e14, 2) + ' × 10¹⁴ Hz. Wavelength = ' + f(nm, 0) + ' nm (' + col + ').', v.kind === 'emission' ? 'An electron falls and gives out a photon. You see a bright line on a dark background.' : 'An electron takes in a photon and jumps up. You see a dark line in a bright spectrum, at the same colour.'],
      table: { head: ['Level', 'Energy in eV'], rows: [1, 2, 3, 4, 5, 6].map(n => [n, f(E(n), 2)]) } };
  },
  steps: ['Electrons in an atom have only certain energy levels.', 'When one falls to a lower level it gives out one photon: hf = the gap between levels.', 'A hot thin gas gives bright lines: an emission spectrum.', 'Cool gas in front of a hot source takes out the same colours: an absorption spectrum.', 'Each element has its own lines. This is how we know what stars are made of.'],
  cp: [['Dark lines in the spectrum of a star show', ['which gases absorb light', 'holes in the star', 'how far it is', 'that it is cold inside']], ['A bigger energy gap gives light of', ['higher frequency', 'lower frequency', 'longer wavelength', 'no colour']]],
  qs: ['spectra.lines|12|An electron falls from −1.51 eV to −3.4 eV. Find the photon energy in eV.|1.89 eV|Subtract the levels;3.4 − 1.51',
    'spectra.lines|12|Find the frequency of that photon. Use 1 eV = 1.6 × 10⁻¹⁹ J and h = 6.63 × 10⁻³⁴ J·s. Give it in units of 10¹⁴ Hz, to 2 decimals.|4.56|E = 3.024 × 10⁻¹⁹ J;f = E ÷ h',
    'spectra.lines|12|Why does each element have its own line spectrum?|each has its own set of energy levels|The gaps differ;So the frequencies differ',
    'spectra.lines|12|Are absorption lines bright or dark?|dark|Those colours are taken out'] });
