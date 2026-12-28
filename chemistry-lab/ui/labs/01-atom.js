CL.lab({ id: 'atom', area: 'atom', title: WORDS['chemistry.1'],
  about: WORDS['chemistry.2'],
  leaves: WORDS['chemistry.3'],
  in: [['p', 'Protons', 17, 1, 36, 1], ['n', 'Neutrons', 18, 0, 50, 1], ['e', 'Electrons', 17, 0, 36, 1], ['ab', WORDS['chemistry.4'], 75, 0, 100, 1]],
  run: v => { const { f } = CL.u, c = CL.chem, p = Math.round(v.p), n = Math.round(v.n), el = Math.round(v.e);
    CL.u.need(p >= 1 && p <= 36 && n >= 0 && el >= 0 && el <= 36, WORDS['chemistry.5']);
    const E = Object.values(c.EL)[p - 1], q = p - el, shells = [2, 8, 8, 18], fill = []; let left = el; for (const s of shells) { if (left <= 0) break; fill.push(Math.min(s, left)); left -= s; }
    if (el > 18) { fill.length = 0; fill.push(...c.config(el).shells); }
    const sym = E.sym + (q ? CL.u.sup(Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '⁺' : '⁻') : '');
    const items = [['atom', 0, 0, 0.55, E.sym, '#c2255c']];
    fill.forEach((k, i) => { const r = 1.1 + i * 0.6; items.push(['circle', 0, 0, r, 'd']); for (let j = 0; j < k; j++) { const a = 2 * Math.PI * j / k + i; items.push(['atom', r * Math.cos(a), r * Math.sin(a), 0.14, '', '#3b5bdb']); } });
    const R = 1.4 + Math.max(0, fill.length - 1) * 0.6;
    return { say: [WORDS['chemistry.6'] + E.name + ', ' + sym + '. The number of protons names the element.', WORDS['chemistry.7'] + p + '. Mass number A = protons + neutrons = ' + (p + n) + '.', q === 0 ? WORDS['chemistry.8'] : WORDS['chemistry.9'] + (q > 0 ? '+' : '−') + Math.abs(q) + WORDS['chemistry.10'] + (q > 0 ? 'lost ' : 'gained ') + Math.abs(q) + ' electron' + (Math.abs(q) > 1 ? 's.' : '.'), WORDS['chemistry.11'] + f(v.ab, 0) + '% chlorine-35 = ' + f((v.ab * 35 + (100 - v.ab) * 37) / 100, 2) + '.'],
      svg: { box: [-R * 1.7, -R, R * 1.7, R], items, alt: WORDS['chemistry.12'] + E.name + WORDS['chemistry.13'] + fill.length + ' shells: ' + (fill.join(', ') || 'none') },
      table: { head: ['Particle', 'Number', WORDS['chemistry.14'], 'Charge'], rows: [['proton', p, '1', '+1'], ['neutron', n, '1', '0'], ['electron', el, 'about 1/1840', '−1']] } };
  },
  steps: [WORDS['chemistry.15'], WORDS['chemistry.16'], WORDS['chemistry.17'], WORDS['chemistry.18'], WORDS['chemistry.19'], WORDS['chemistry.20']],
  cp: [[WORDS['chemistry.21'], ['23', '11', '12', '1']], [WORDS['chemistry.22'], ['neutrons', 'protons', 'electrons', 'shells']]],
  qs: [WORDS['chemistry.23'],
    WORDS['chemistry.24'],
    WORDS['chemistry.25'],
    WORDS['chemistry.26'],
    WORDS['chemistry.27'],
    WORDS['chemistry.28'],
    WORDS['chemistry.29'],
    WORDS['chemistry.30'],
    WORDS['chemistry.31']] });
