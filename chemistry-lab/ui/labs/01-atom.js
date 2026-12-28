CL.lab({ id: 'atom', area: 'atom', title: 'Build an atom',
  about: 'Choose how many protons, neutrons and electrons to put in. See which element you made, and its charge.',
  leaves: 'where electrons really are (the rings are a picture, not paths); whether that nucleus exists or is stable',
  in: [['p', 'Protons', 17, 1, 36, 1], ['n', 'Neutrons', 18, 0, 50, 1], ['e', 'Electrons', 17, 0, 36, 1], ['ab', 'Percentage of chlorine-35 (the rest is chlorine-37)', 75, 0, 100, 1]],
  run: v => { const { f } = CL.u, c = CL.chem, p = Math.round(v.p), n = Math.round(v.n), el = Math.round(v.e);
    CL.u.need(p >= 1 && p <= 36 && n >= 0 && el >= 0 && el <= 36, 'Use 1 to 36 protons and 0 to 36 electrons.');
    const E = Object.values(c.EL)[p - 1], q = p - el, shells = [2, 8, 8, 18], fill = []; let left = el; for (const s of shells) { if (left <= 0) break; fill.push(Math.min(s, left)); left -= s; }
    if (el > 18) { fill.length = 0; fill.push(...c.config(el).shells); }
    const sym = E.sym + (q ? CL.u.sup(Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '⁺' : '⁻') : '');
    const items = [['atom', 0, 0, 0.55, E.sym, '#c2255c']];
    fill.forEach((k, i) => { const r = 1.1 + i * 0.6; items.push(['circle', 0, 0, r, 'd']); for (let j = 0; j < k; j++) { const a = 2 * Math.PI * j / k + i; items.push(['atom', r * Math.cos(a), r * Math.sin(a), 0.14, '', '#3b5bdb']); } });
    const R = 1.4 + Math.max(0, fill.length - 1) * 0.6;
    return { say: ['This is ' + E.name + ', ' + sym + '. The number of protons names the element.', 'Proton number (atomic number) Z = ' + p + '. Mass number A = protons + neutrons = ' + (p + n) + '.', q === 0 ? 'Protons and electrons are equal, so it is a neutral atom.' : 'It is an ion with charge ' + (q > 0 ? '+' : '−') + Math.abs(q) + ': it has ' + (q > 0 ? 'lost ' : 'gained ') + Math.abs(q) + ' electron' + (Math.abs(q) > 1 ? 's.' : '.'), 'Average relative atomic mass of chlorine with ' + f(v.ab, 0) + '% chlorine-35 = ' + f((v.ab * 35 + (100 - v.ab) * 37) / 100, 2) + '.'],
      svg: { box: [-R * 1.7, -R, R * 1.7, R], items, alt: 'A nucleus of ' + E.name + ' with electrons in ' + fill.length + ' shells: ' + (fill.join(', ') || 'none') },
      table: { head: ['Particle', 'Number', 'Relative mass', 'Charge'], rows: [['proton', p, '1', '+1'], ['neutron', n, '1', '0'], ['electron', el, 'about 1/1840', '−1']] } };
  },
  steps: ['An atom has a tiny nucleus of protons and neutrons, with electrons around it.', 'The proton number Z is the number of protons. It names the element.', 'The mass number A is protons plus neutrons. Isotopes have the same Z but a different A.', 'A neutral atom has as many electrons as protons. An ion has lost or gained electrons.', 'Relative atomic mass is the average mass of the isotopes, weighted by how common each one is.', 'The picture of the atom changed over time. Dalton saw a solid ball. Thomson found the electron. Rutherford found the nucleus. Bohr put electrons in energy levels. Chadwick found the neutron.'],
  cp: [['An atom has 11 protons and 12 neutrons. Its mass number is', ['23', '11', '12', '1']], ['Two isotopes of an element have different numbers of', ['neutrons', 'protons', 'electrons', 'shells']]],
  qs: ['atom.part|8 10 E I|An atom has 6 protons and 8 neutrons. Give its mass number.|14|A = protons + neutrons;6 + 8',
    'atom.part|8 10 E I|A neutral atom has proton number 13. How many electrons does it have?|13|Neutral means electrons equal protons',
    'atom.part|8 10 E I|Which particle in the atom has no charge?|neutron|Protons are positive and electrons negative',
    'atom.part|10 E I|How many electrons are in an O²⁻ ion? Oxygen has proton number 8.|10|2− means two extra electrons;8 + 2',
    'atom.isotope|10 I|Chlorine is 75% chlorine-35 and 25% chlorine-37. Find its relative atomic mass.|35.5|0.75 × 35 + 0.25 × 37;26.25 + 9.25',
    'atom.isotope|10 I|Why do isotopes of one element react in the same way?|same number of electrons|Reactions depend on the outer electrons',
    'atom.isotope|10 I|Boron is 20% boron-10 and 80% boron-11. Find its relative atomic mass.|10.8|0.2 × 10 + 0.8 × 11;2 + 8.8',
    'atom.history|10|Which scientist’s experiment showed that the atom has a small, heavy nucleus?|Rutherford|A few particles bounced back from gold foil',
    'atom.history|10|Which particle did J.J. Thomson discover?|electron|He studied rays in a vacuum tube'] });
