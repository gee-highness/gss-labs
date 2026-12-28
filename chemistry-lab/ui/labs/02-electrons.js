CL.lab({ id: 'electrons', area: 'atom', title: WORDS['chemistry.32'],
  about: WORDS['chemistry.33'],
  leaves: WORDS['chemistry.34'],
  in: [['z', WORDS['chemistry.35'], 19, 1, 36, 1], ['charge', WORDS['chemistry.36'], 0, -3, 3, 1]],
  run: v => { const c = CL.chem, z = Math.round(v.z), q = Math.round(v.charge); CL.u.need(z >= 1 && z <= 36, WORDS['chemistry.37']); CL.u.need(z - q >= 0, WORDS['chemistry.38']);
    const E = Object.values(c.EL)[z - 1]; let cf = c.config(z - q);
    // a transition metal ion loses 4s before 3d
    if (q > 0 && z > 20 && z <= 30) { const a = c.config(z).orbitals.map(o => o.slice()); let take = q; for (const n of ['4p', '4s', '3d']) { const o = a.find(x => x[0] === n); if (!o) continue; const k = Math.min(o[1], take); o[1] -= k; take -= k; } const orb = a.filter(o => o[1]); const sh = []; for (const [n, k] of orb) sh[+n[0] - 1] = (sh[+n[0] - 1] || 0) + k; cf = { orbitals: orb, shells: Array.from(sh, x => x || 0), text: orb.map(([n, k]) => n + CL.u.sup(k)).join(' ') }; }
    const boxes = cf.orbitals.map(([n, k]) => { const size = { s: 1, p: 3, d: 5 }[n[1]], b = Array(size).fill(0); for (let i = 0; i < k; i++) b[i % size]++; return [n, k, b.map(x => ['☐', '↑', '↑↓'][x]).join(' ')]; });
    return { say: [E.name + (q ? WORDS['chemistry.39'] + (q > 0 ? '+' : '−') + Math.abs(q) : ' atom') + ': ' + (z - q) + ' electrons.', 'Shells: ' + (cf.shells.join(', ') || 'none') + '.', 'Orbitals: ' + cf.text + '.'],
      table: { head: ['Sublevel', 'Electrons', WORDS['chemistry.40']], rows: boxes } };
  },
  steps: [WORDS['chemistry.41'], WORDS['chemistry.42'], WORDS['chemistry.43'], WORDS['chemistry.44'], WORDS['chemistry.45'], WORDS['chemistry.46']],
  cp: [[WORDS['chemistry.47'], ['2,8,1', '2,9', '8,2,1', '2,8,2']], [WORDS['chemistry.48'], ['2', '1', '6', '8']]],
  qs: [WORDS['chemistry.49'],
    WORDS['chemistry.50'],
    WORDS['chemistry.51'],
    WORDS['chemistry.52'],
    WORDS['chemistry.53'],
    WORDS['chemistry.54']] });
