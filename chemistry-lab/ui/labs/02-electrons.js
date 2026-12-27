CL.lab({ id: 'electrons', area: 'atom', title: 'Electron arrangement',
  about: 'Pick an element. Watch its electrons fill shells, then orbitals.',
  leaves: 'that shells are regions, not rings; excited atoms',
  in: [['z', 'Proton number', 19, 1, 36, 1], ['charge', 'Charge on the ion (0 for an atom)', 0, -3, 3, 1]],
  run: v => { const c = CL.chem, z = Math.round(v.z), q = Math.round(v.charge); CL.u.need(z >= 1 && z <= 36, 'Use a proton number from 1 to 36.'); CL.u.need(z - q >= 0, 'An ion cannot have fewer than 0 electrons.');
    const E = Object.values(c.EL)[z - 1]; let cf = c.config(z - q);
    // a transition metal ion loses 4s before 3d
    if (q > 0 && z > 20 && z <= 30) { const a = c.config(z).orbitals.map(o => o.slice()); let take = q; for (const n of ['4p', '4s', '3d']) { const o = a.find(x => x[0] === n); if (!o) continue; const k = Math.min(o[1], take); o[1] -= k; take -= k; } const orb = a.filter(o => o[1]); const sh = []; for (const [n, k] of orb) sh[+n[0] - 1] = (sh[+n[0] - 1] || 0) + k; cf = { orbitals: orb, shells: Array.from(sh, x => x || 0), text: orb.map(([n, k]) => n + CL.u.sup(k)).join(' ') }; }
    const boxes = cf.orbitals.map(([n, k]) => { const size = { s: 1, p: 3, d: 5 }[n[1]], b = Array(size).fill(0); for (let i = 0; i < k; i++) b[i % size]++; return [n, k, b.map(x => ['☐', '↑', '↑↓'][x]).join(' ')]; });
    return { say: [E.name + (q ? ' ion, charge ' + (q > 0 ? '+' : '−') + Math.abs(q) : ' atom') + ': ' + (z - q) + ' electrons.', 'Shells: ' + (cf.shells.join(', ') || 'none') + '.', 'Orbitals: ' + cf.text + '.'],
      table: { head: ['Sublevel', 'Electrons', 'Boxes (each arrow is an electron)'], rows: boxes } };
  },
  steps: ['Electrons sit in energy levels, called shells. The lowest fills first.', 'For the first 20 elements the shells hold 2, 8, 8, then 2.', 'From Grade 10, shells split into s, p and d sublevels. An orbital holds two electrons with opposite spins.', 'The 4s sublevel fills before 3d. In one sublevel each orbital gets one electron before any pairs up.', 'Outer electrons are valence electrons. They decide how an element reacts.', 'Noble gases have full outer levels, so they react very little. Ionisation energy is the energy needed to remove an electron.'],
  cp: [['The arrangement of sodium (proton number 11) is', ['2,8,1', '2,9', '8,2,1', '2,8,2']], ['How many electrons fit in one orbital?', ['2', '1', '6', '8']]],
  qs: ['electrons.orbital|10 E|Give the shell arrangement of chlorine, proton number 17.|2, 8, 7|2 fill the first shell;8 the second;7 are left',
    'electrons.orbital|10 E|Write the orbital arrangement of carbon, proton number 6.|1s² 2s² 2p²|Fill 1s, then 2s, then 2p',
    'electrons.orbital|10 E|How many unpaired electrons does a nitrogen atom (proton number 7) have?|3|2p holds three electrons;One goes in each orbital first',
    'electrons.orbital|10 E|Which fills first, 3d or 4s?|4s|It is lower in energy when filling',
    'electrons.orbital|10 E|How many valence electrons does magnesium (proton number 12) have?|2|Arrangement 2, 8, 2;Count the outer shell',
    'electrons.orbital|10 E|An atom has the arrangement 2, 8, 8. What kind of element is it?|noble gas|Its outer shell is full'] });
