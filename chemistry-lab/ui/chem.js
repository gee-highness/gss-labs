// Chemistry Lab engine: formulas, balancing, pH and titration, equilibrium, names and 3D shapes. Pure functions, no screen code.
(function (root) {
  const CL = root.CL, D = root.CL_DATA, need = (ok, msg) => { if (!ok) throw new Error(msg); };
  const EL = Object.fromEntries(D.el.map(r => [r[1], { z: r[0], sym: r[1], name: r[2], A: r[3], en: r[4], ie: r[5], r: r[6], state: r[7], mp: r[8], bp: r[9] }]));
  // the rounded masses school papers print
  const SCHOOL = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 64, Zn: 65, Br: 80, Ag: 108, Sn: 119, I: 127, Ba: 137, Pt: 195, Au: 197, Hg: 201, Pb: 207 };
  const plain = s => String(s).replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, m => '^' + [...m].map(c => c === '⁺' ? '+' : c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/−/g, '-');
  const sub = s => String(s).replace(/(?<=[A-Za-z)\]])\d+/g, m => [...m].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('')).replace(/\^(\d*)([+-])/g, (_, n, sg) => [...n].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('') + (sg === '+' ? '⁺' : '⁻'));

  // 'Ca(OH)2', 'CuSO4·5H2O', 'SO4^2-', 'Fe^3+', 'e^-'  ->  { atoms: {Ca:1,O:2,H:2}, charge: 0 }
  function parse(text) {
    let s = plain(text).replace(/\s+/g, '').replace(/\((aq|s|l|g)\)$/, ''), charge = 0;
    const c = s.match(/\^(\d*)([+-])$/) || s.match(/()([+-])$/);
    if (c) { charge = (c[2] === '+' ? 1 : -1) * (+c[1] || 1); s = s.slice(0, -c[0].length); }
    if (s === 'e') return { atoms: {}, charge };
    need(s && s.length <= 60, 'Type a formula such as H2O or Ca(OH)2.');
    const atoms = {};
    for (const part of s.split(/[·.*]/)) {
      const m = part.match(/^(\d*)(.*)$/), times = +m[1] || 1, tok = m[2].match(/[A-Z][a-z]?|\d+|[()[\]]|./g);
      need(tok, 'Type a formula such as H2O or Ca(OH)2.');
      const stack = [{}]; let last = null;
      const add = (to, from, k) => { for (const e in from) to[e] = (to[e] || 0) + from[e] * k; };
      for (const t of tok) {
        if (t === '(' || t === '[') { if (last) add(stack.at(-1), last, 1); last = null; stack.push({}); }
        else if (t === ')' || t === ']') { need(stack.length > 1, 'A bracket is closed but was never opened.'); if (last) add(stack.at(-1), last, 1); last = stack.pop(); }
        else if (/^\d+$/.test(t)) { need(last && +t > 0 && +t <= 999, 'A number must follow an element or a bracket.'); add(stack.at(-1), last, +t); last = null; }
        else { need(EL[t], '“' + t + '” is not an element symbol. Symbols start with a capital letter.'); if (last) add(stack.at(-1), last, 1); last = { [t]: 1 }; }
      }
      if (last) add(stack.at(-1), last, 1);
      need(stack.length === 1, 'A bracket is not closed.');
      add(atoms, stack[0], times);
    }
    return { atoms, charge };
  }
  function mass(text, school = true) {
    const { atoms } = parse(text); let m = 0;
    for (const e in atoms) { const a = school && SCHOOL[e] || EL[e].A; need(a, 'No standard atomic mass for ' + EL[e].name + '.'); m += a * atoms[e]; }
    return +m.toFixed(4);
  }

  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  // Balance 'H2 + O2 -> H2O'. Atoms and charge are counted; the smallest whole numbers are returned, reactants first.
  function balance(text) {
    const sides = String(text).split(/->|→|⇌|<=>|=/);
    need(sides.length === 2, 'Write reactants, then ->, then products.');
    const list = s => s.trim().split(/\s+\+\s+/).map(x => x.trim().replace(/^\d+\s*(?=[A-Z(\[e])/, '')).filter(Boolean);
    const L = list(sides[0]), R = list(sides[1]), all = [...L, ...R];
    need(L.length && R.length && all.length <= 8, 'Put 1 to 7 substances on each side, with spaces around each +.');
    const sp = all.map(parse), keys = [...new Set(sp.flatMap(p => Object.keys(p.atoms)))];
    for (const k of keys) need(sp.slice(0, L.length).some(p => p.atoms[k]) && sp.slice(L.length).some(p => p.atoms[k]), k + ' is on one side only, so this cannot balance.');
    const M = [...keys.map(k => sp.map((p, i) => (p.atoms[k] || 0) * (i < L.length ? 1 : -1))), sp.map((p, i) => p.charge * (i < L.length ? 1 : -1))];
    const n = all.length, piv = []; let r = 0;
    for (let c = 0; c < n && r < M.length; c++) {
      const p = M.findIndex((row, i) => i >= r && row[c]); if (p < 0) continue;
      [M[r], M[p]] = [M[p], M[r]];
      for (let i = 0; i < M.length; i++) if (i !== r && M[i][c]) { const a = M[r][c], b = M[i][c]; M[i] = M[i].map((v, j) => v * a - M[r][j] * b); const g = M[i].reduce(gcd, 0); if (g > 1) M[i] = M[i].map(v => v / g); }
      piv.push(c); r++;
    }
    const free = [...Array(n).keys()].filter(c => !piv.includes(c));
    need(free.length === 1, free.length ? 'This has more than one answer. Split it into separate reactions.' : 'This cannot balance. Check the formulas.');
    const f = free[0]; let lcm = 1; piv.forEach((c, i) => { const d = Math.abs(M[i][c]); lcm = lcm / gcd(lcm, d) * d; });
    const x = new Array(n).fill(0); x[f] = lcm; piv.forEach((c, i) => x[c] = -M[i][f] * lcm / M[i][c]);
    const g = x.reduce(gcd, 0), k = x.map(v => v / g * (x[f] / g < 0 ? -1 : 1));
    need(k.every(v => v > 0), 'This cannot balance with these substances on these sides.');
    const show = (names, from) => names.map((s, i) => (k[from + i] === 1 ? '' : k[from + i] + ' ') + sub(s)).join(' + ');
    return { coeffs: k, left: L, right: R, keys, text: show(L, 0) + ' → ' + show(R, L.length), count: side => Object.fromEntries(keys.map(e => [e, sp.reduce((a, p, i) => a + ((i < L.length) === (side === 0) ? k[i] * (p.atoms[e] || 0) : 0), 0)])) };
  }

  const KW = 1e-14;
  // pH of a mixture at 25 °C: strong acid and base (mol/dm³) plus one weak acid (ca, Ka) and one weak base (cb, Kb).
  function pH({ sa = 0, sb = 0, ca = 0, Ka = 0, cb = 0, Kb = 0 }) {
    let lo = -2, hi = 16;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, h = 10 ** -m, f = h + sb + (cb ? cb * h / (h + KW / Kb) : 0) - KW / h - sa - (ca ? ca * Ka / (Ka + h) : 0); f > 0 ? lo = m : hi = m; }
    return (lo + hi) / 2;
  }
  // flask: { kind: 'acid' | 'base', c, V, K (null = strong), n (H+ or OH- per formula) }; the burette holds a strong base or acid of concentration cb.
  function titration(flask, cb, vb) {
    const V = flask.V + vb, mine = flask.c * flask.V / V, other = cb * vb / V, n = flask.n || 1;
    if (flask.kind === 'acid') return pH(flask.K ? { ca: mine, Ka: flask.K, sb: other } : { sa: mine * n, sb: other });
    return pH(flask.K ? { cb: mine, Kb: flask.K, sa: other } : { sb: mine * n, sa: other });
  }

  // Equilibrium: species [{ c (start, mol/dm³), nu (negative for a reactant) }] and Kc. Returns the extent x and the concentrations.
  function equilibrium(sp, Kc) {
    need(Kc > 0 && sp.every(s => s.c >= 0), 'Kc must be more than zero and concentrations cannot be negative.');
    let lo = -Infinity, hi = Infinity;
    for (const s of sp) if (s.nu > 0) lo = Math.max(lo, -s.c / s.nu); else hi = Math.min(hi, -s.c / s.nu);
    need(hi > lo, 'Nothing can react: add more of at least one substance.');
    const lnQ = x => sp.reduce((a, s) => a + s.nu * Math.log(Math.max(1e-300, s.c + s.nu * x)), 0), t = Math.log(Kc);
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; lnQ(m) > t ? hi = m : lo = m; }
    const x = (lo + hi) / 2;
    return { x, c: sp.map(s => Math.max(0, s.c + s.nu * x)) };
  }

  // ---------- names of carbon compounds ----------
  const STEM = ['', 'meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct'], HALO = { F: 'fluoro', Cl: 'chloro', Br: 'bromo', I: 'iodo' };
  const KINDS = ['alkane', 'alkene', 'alkyne', 'alcohol', 'aldehyde', 'ketone', 'carboxylic acid', 'haloalkane', 'ester'];
  // spec: { kind, n (main chain), pos, branches: [[position, carbons]], halo, alkyl (carbons from the alcohol, for an ester) }
  function organic(spec) {
    const { kind, n } = spec; let pos = spec.pos || 1, br = (spec.branches || []).map(b => b.slice()), halo = spec.halo || 'Cl';
    need(KINDS.includes(kind), 'Choose a kind of compound.');
    need(Number.isInteger(n) && n >= 1 && n <= 8, 'Use 1 to 8 carbons in the main chain.');
    need(!(kind === 'alkene' || kind === 'alkyne') || n >= 2, 'A double or triple bond needs at least 2 carbons.');
    need(kind !== 'ketone' || n >= 3, 'A ketone needs at least 3 carbons.');
    const chainBond = kind === 'alkene' || kind === 'alkyne', endGroup = kind === 'aldehyde' || kind === 'carboxylic acid' || kind === 'ester', sited = chainBond || kind === 'alcohol' || kind === 'ketone' || kind === 'haloalkane';
    if (!sited) pos = 1;
    need(pos >= 1 && pos <= (chainBond ? n - 1 : n), 'That position is not on the chain.');
    need(kind !== 'ketone' || (pos > 1 && pos < n), 'The C=O of a ketone cannot be on an end carbon.');
    for (const [p, len] of br) { need(len >= 1 && len <= 2, 'Branches here are methyl or ethyl.'); need(p > len && n - p + 1 > len, 'That branch would make a longer main chain. Count the longest chain first.'); need(!(endGroup && p === 1), 'Carbon 1 is already full.'); }
    // number from the end that gives the group the lowest number, then the branches
    const flipPos = chainBond ? n - pos : n - pos + 1, set = b => b.map(x => x[0]).sort((a, c) => a - c), less = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };
    const flipped = br.map(([p, l]) => [n - p + 1, l]);
    if (!endGroup && ((sited && flipPos < pos) || ((!sited || flipPos === pos) && less(set(flipped), set(br))))) { br = flipped; if (sited) pos = flipPos; }
    const bonds = new Array(n + 1).fill(0), H = new Array(n + 1).fill(0), extra = Array.from({ length: n + 1 }, () => []);
    for (let i = 1; i <= n; i++) bonds[i] = (i > 1) + (i < n);
    for (const [p, l] of br) { bonds[p]++; extra[p].push(l === 1 ? 'CH3' : 'C2H5'); }
    if (chainBond) { const k = kind === 'alkene' ? 1 : 2; bonds[pos] += k; bonds[pos + 1] += k; }
    if (kind === 'alcohol') { bonds[pos]++; extra[pos].push('OH'); }
    if (kind === 'haloalkane') { need(HALO[halo], 'Use F, Cl, Br or I.'); bonds[pos]++; extra[pos].push(halo); }
    if (kind === 'aldehyde') bonds[1] += 2;
    if (kind === 'ketone') bonds[pos] += 2;
    if (endGroup && kind !== 'aldehyde') bonds[1] += 3;
    for (let i = 1; i <= n; i++) { need(bonds[i] <= 4, 'Carbon ' + i + ' would have more than four bonds.'); H[i] = 4 - bonds[i]; }
    const carbon = i => { const h = H[i] ? 'H' + (H[i] > 1 ? H[i] : '') : ''; let t = 'C' + h; if ((kind === 'aldehyde') && i === 1) t = 'CHO'; if (kind === 'ketone' && i === pos) t = 'CO'; if (kind === 'carboxylic acid' && i === 1) t = 'COOH'; if (kind === 'ester' && i === 1) t = 'COO'; return t + extra[i].map(g => '(' + g + ')').join(''); };
    const alkyl = spec.alkyl || 1;
    if (kind === 'ester') need(alkyl >= 1 && alkyl <= 8, 'The alcohol part needs 1 to 8 carbons.');
    let parts = []; for (let i = 1; i <= n; i++) parts.push(carbon(i));
    const link = i => chainBond && i === pos ? (kind === 'alkene' ? '=' : '≡') : '–';
    let condensed = parts.reduce((a, t, i) => a + (i ? link(i) : '') + t, '');
    if (kind === 'ester') { parts.reverse(); condensed = parts.join('–') + '–' + Array.from({ length: alkyl }, (_, i) => i === alkyl - 1 ? 'CH3' : 'CH2').join('–'); }
    // branch prefixes, alphabetical: ethyl before methyl
    const many = ['', '', 'di', 'tri', 'tetra'], pre = [];
    for (const [len, word] of [[2, 'ethyl'], [1, 'methyl']]) { const at = set(br.filter(b => b[1] === len)); if (at.length) pre.push([word, (n > 2 ? at.join(',') + '-' : '') + many[at.length] + word]); }
    if (kind === 'haloalkane') pre.push([HALO[halo], (n > 2 ? pos + '-' : '') + HALO[halo]]);
    pre.sort((a, b) => a[0].localeCompare(b[0]));
    const s = STEM[n], at = (k) => k ? '-' + pos + '-' : '';
    const tail = kind === 'alkane' || kind === 'haloalkane' ? s + 'ane' : kind === 'alkene' ? s + at(n > 3) + (n > 3 ? 'ene' : 'ene') : kind === 'alkyne' ? s + at(n > 3) + 'yne' : kind === 'alcohol' ? (n > 2 ? s + 'an-' + pos + '-ol' : s + 'anol') : kind === 'aldehyde' ? s + 'anal' : kind === 'ketone' ? (n > 4 ? s + 'an-' + pos + '-one' : s + 'anone') : kind === 'carboxylic acid' ? s + 'anoic acid' : STEM[alkyl] + 'yl ' + s + 'anoate';
    const prefix = pre.map(p => p[1]).join('-');
    const name = kind === 'ester' ? STEM[alkyl] + 'yl ' + prefix + s + 'anoate' : prefix + tail;
    const C = n + br.reduce((a, b) => a + b[1], 0) + (kind === 'ester' ? alkyl : 0), hal = kind === 'haloalkane' ? 1 : 0;
    const Hs = 2 * C + 2 - (kind === 'alkene' ? 2 : kind === 'alkyne' ? 4 : 0) - (kind === 'aldehyde' || kind === 'ketone' || kind === 'carboxylic acid' || kind === 'ester' ? 2 : 0) - hal;
    const O = kind === 'alcohol' || kind === 'aldehyde' || kind === 'ketone' ? 1 : kind === 'carboxylic acid' || kind === 'ester' ? 2 : 0;
    const formula = 'C' + (C > 1 ? C : '') + 'H' + (Hs > 1 ? Hs : '') + (hal ? halo : '') + (O ? 'O' + (O > 1 ? O : '') : '');
    return { name, condensed: sub(condensed), formula: sub(formula), raw: formula, mass: mass(formula), pos, branches: br };
  }
  // Read a name such as '2-methylbutane', 'but-2-ene', 'propan-2-ol' or 'ethyl ethanoate' back into a spec.
  function fromName(text) {
    let s = String(text).toLowerCase().trim().replace(/\s+/g, ' '); const bad = 'I cannot read that name. Try 2-methylbutane, but-2-ene, propan-2-ol or ethyl ethanoate.';
    const stem = w => { const i = STEM.indexOf(w); need(i > 0, bad); return i; }, S = '(meth|eth|prop|but|pent|hex|hept|oct)';
    let m = s.match(new RegExp('^' + S + 'yl (.*)' + S + 'anoate$'));
    const spec = { branches: [], pos: 1 };
    if (m) Object.assign(spec, { kind: 'ester', alkyl: stem(m[1]), n: stem(m[3]) }), s = m[2];
    else {
      const ends = [['anoic acid', 'carboxylic acid'], ['anal', 'aldehyde'], ['an-(\\d)-ol', 'alcohol'], ['anol', 'alcohol'], ['an-(\\d)-one', 'ketone'], ['anone', 'ketone'], ['-(\\d)-ene', 'alkene'], ['ene', 'alkene'], ['-(\\d)-yne', 'alkyne'], ['yne', 'alkyne'], ['ane', 'alkane']];
      let found = false;
      for (const [e, kind] of ends) { m = s.match(new RegExp(S + e + '$')); if (!m) continue; spec.kind = kind; spec.n = stem(m[1]); if (m[2]) spec.pos = +m[2]; else if (kind === 'ketone') spec.pos = 2; s = s.slice(0, m.index); found = true; break; }
      need(found, bad);
    }
    s = s.replace(/-$/, '');
    const re = /^-?(?:((?:\d,?)+)-)?(di|tri|tetra)?(methyl|ethyl|fluoro|chloro|bromo|iodo)/;
    while (s) {
      const p = s.match(re); need(p, bad); s = s.slice(p[0].length);
      const at = p[1] ? p[1].split(',').map(Number) : [spec.n <= 2 ? 1 : 0]; need(at.every(x => x > 0), 'Give the number of the carbon the group is on.');
      need(at.length === ({ di: 2, tri: 3, tetra: 4 }[p[2]] || 1), 'The number of positions must match di, tri or tetra.');
      const h = Object.entries(HALO).find(e => e[1] === p[3]);
      if (h) { need(spec.kind === 'alkane' && at.length === 1, 'Here one halogen on an alkane is supported.'); Object.assign(spec, { kind: 'haloalkane', halo: h[0], pos: at[0] }); }
      else at.forEach(x => spec.branches.push([x, p[3] === 'ethyl' ? 2 : 1]));
    }
    return spec;
  }

  // ---------- shapes of small molecules ----------
  const T = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3)));
  const tri = [[0, 1, 0], [0.866, -0.5, 0], [-0.866, -0.5, 0]];
  const oct = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  // 'bonds,lone pairs': [shape, bond angle, bond directions]
  const SHAPES = {
    '2,0': ['linear', '180°', [[-1, 0, 0], [1, 0, 0]]], '3,0': ['trigonal planar', '120°', tri], '4,0': ['tetrahedral', '109.5°', T],
    '2,1': ['bent (angular)', 'a little under 120°', tri.slice(1)], '3,1': ['trigonal pyramidal', 'about 107°', T.slice(1)], '2,2': ['bent (angular)', 'about 104.5°', T.slice(2)],
    '5,0': ['trigonal bipyramidal', '90° and 120°', [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]]], '6,0': ['octahedral', '90°', oct]
  };
  const COL = { H: '#ffffff', C: '#555555', N: '#3b5bdb', O: '#e03131', F: '#74c69d', Cl: '#1e7a38', Br: '#9c4221', I: '#7048a8', S: '#f2c200', P: '#e8890c', B: '#f4a5ae', Be: '#b5e48c', Si: '#c9a227', Na: '#7a58b8', Mg: '#69b34c', X: '#6b6b6b' };
  // turn about the upright axis by a degrees, then tip towards the viewer by b degrees; returns drawing items for CL.svg
  function ballStick(atoms, bonds, a = 25, b = 15, label) {
    const ca = Math.cos(a * Math.PI / 180), sa = Math.sin(a * Math.PI / 180), cb = Math.cos(b * Math.PI / 180), sb = Math.sin(b * Math.PI / 180);
    const P = atoms.map(([sym, x, y, z]) => { const X = x * ca + z * sa, Z = -x * sa + z * ca; return { sym, x: X, y: y * cb - Z * sb, z: y * sb + Z * cb }; });
    const R = Math.max(1.3, ...atoms.map(([, x, y, z]) => Math.hypot(x, y, z) + 0.5));
    const items = [], order = [...P.keys()].sort((i, j) => P[i].z - P[j].z), done = new Set();
    for (const i of order) {
      for (const [p, q, n = 1] of bonds) if ((p === i || q === i) && !done.has(p + ':' + q)) { done.add(p + ':' + q); const A = P[p], B = P[q], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * 0.09, oy = dx / L * 0.09; for (let k = 0; k < n; k++) { const s = k - (n - 1) / 2; items.push(['line', A.x + ox * s * 2, A.y + oy * s * 2, B.x + ox * s * 2, B.y + oy * s * 2, 'x']); } }
      items.push(['atom', P[i].x, P[i].y, (P[i].sym === 'H' ? 0.2 : 0.3) * (1 + 0.08 * P[i].z), P[i].sym, COL[P[i].sym] || COL.X]);
    }
    return { box: [-R * 1.6, -R, R * 1.6, R], items, alt: label };
  }

  // electron arrangement: shells (first 20 elements) and orbitals in filling order
  const ORDER = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6], ['5s', 2], ['4d', 10], ['5p', 6]];
  function config(electrons) {
    need(Number.isInteger(electrons) && electrons >= 0 && electrons <= 54, 'Use 0 to 54 electrons.');
    let left = electrons; const orb = [];
    for (const [name, size] of ORDER) { if (!left) break; const k = Math.min(size, left); orb.push([name, k]); left -= k; }
    // chromium and copper take a half-full or full 3d
    if (electrons === 24 || electrons === 29 || electrons === 42 || electrons === 47) { const d = orb.at(-1), s = orb.find(o => o[0] === (electrons < 30 ? '4s' : '5s')); d[1]++; s[1]--; }
    const shells = []; for (const [name, k] of orb) shells[+name[0] - 1] = (shells[+name[0] - 1] || 0) + k;
    orb.sort((a, b) => a[0][0] - b[0][0]);
    return { orbitals: orb, shells: Array.from(shells, x => x || 0), text: orb.map(([n, k]) => n + CL.u.sup(k)).join(' ') || 'no electrons' };
  }

  CL.chem = { EL, SCHOOL, plain, sub, parse, mass, balance, pH, titration, equilibrium, organic, fromName, KINDS, HALO, SHAPES, ballStick, config, KW };
})(typeof window !== 'undefined' ? window : globalThis);
