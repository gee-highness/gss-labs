CL.lab({ id: 'idealgas', area: 'atom', title: 'Gases that behave',
  about: 'Change the amount, temperature and volume of a gas. Read the pressure.',
  safety: 'Never heat a sealed can or bottle.',
  leaves: 'real gases turning to liquid; the size of molecules and the pull between them',
  in: [['n', 'Amount of gas in mol', 1, 0.01, 100, 0.1], ['T', 'Temperature in K', 273, 1, 3000, 1], ['V', 'Volume in dm³', 22.4, 0.1, 10000, 0.1]],
  run: v => { const { f, range } = CL.u, R = 8.31, P = V => v.n * R * v.T / (V / 1000) / 1000, p = P(v.V), vol = v.n * R * v.T / 101300 * 1000, xs = range(v.V * 0.5, v.V * 3, 40);
    return { say: ['pV = nRT, so p = ' + f(+p.toPrecision(4)) + ' kPa.', 'At 101.3 kPa this gas would fill ' + f(+vol.toPrecision(3)) + ' dm³.', p > 1000 || v.T < 150 ? 'Here a real gas would stray from this: high pressure or low temperature.' : 'Here most gases behave close to ideal.'],
      line: { series: [{ name: 'Pressure in kPa', xs, ys: xs.map(P) }], o: { xlabel: 'Volume in dm³', label: 'Pressure against volume at a fixed temperature', ymin: 0 } } };
  },
  steps: ['An ideal gas has tiny particles with no pull between them, moving at random.', 'Boyle’s law: at fixed temperature, pressure × volume stays the same.', 'Charles’s law: at fixed pressure, volume grows in step with temperature in kelvin.', 'Together: pV = nRT, with R = 8.31 J/(K·mol). Use Pa, m³ and K. T in K = °C + 273.', 'Real gases stray at high pressure and low temperature, where particles are crowded and attract each other.'],
  cp: [['At fixed temperature, halving the volume of a gas', ['doubles the pressure', 'halves the pressure', 'does not change it', 'makes it zero']], ['0 °C in kelvin is', ['273 K', '0 K', '100 K', '−273 K']]],
  qs: ['idealgas.law|11|A gas at 100 kPa fills 2 dm³. It is squashed to 1 dm³ at the same temperature. Find the pressure.|200 kPa|p₁V₁ = p₂V₂;100 × 2 ÷ 1',
    'idealgas.law|11|Change 27 °C to kelvin.|300 K|27 + 273',
    'idealgas.law|11|A gas fills 3 dm³ at 300 K. It is heated to 600 K at the same pressure. Find the volume.|6 dm³|V ÷ T stays the same',
    'idealgas.law|11|Find the volume in dm³ of 1 mol at 273 K and 101 300 Pa, to 1 decimal. R = 8.31.|22.4 dm³|V = nRT ÷ p = 0.0224 m³',
    'idealgas.law|11|Under which conditions do real gases stray most from ideal?|high pressure and low temperature|Particles are crowded and slow',
    'idealgas.law|11|What is R in pV = nRT, to 3 figures?|8.31|Unit J/(K·mol)'] });
