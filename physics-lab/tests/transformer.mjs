export default { cases: [[{}, '11.5 V'], [{}, '413 W'], [{ supply: 'steady (DC)' }, 'no voltage'], [{ Ns: 2000 }, 'step-up']],
  a: [230 * 50 / 1000, { s: 'step-up' }, 2 * 230 / 46, Math.round((100e3 / 11e3) ** 2 * 5), { s: 'to make the voltage safe to use' }, { s: 'soft iron' }], cp: [null, null] };
