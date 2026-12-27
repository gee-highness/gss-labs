export default { cases: [[{}, 'pH = 2'], [{ kind: 'strong alkali', c: 0.001 }, 'pH = 11'], [{ n: 8 }, 'very close'], [{ kind: 'salt: sodium ethanoate', c: 0.1 }, 'alkaline'], [{ kind: 'salt: ammonium chloride', c: 0.1 }, 'acidic']],
  a: [7, -Math.log10(0.01), 14 + Math.log10(0.001), { s: 'pH 2' }, { s: 'universal indicator' }, 1e-14, { s: 'basic' }, { s: 'acidic' }], cp: [null, null] };
