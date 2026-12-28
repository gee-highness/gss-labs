// Proof questions: put the statements in order, pick a reason for each, then compare with the model proof.
// Theorem list: DBE Mathematics Grade 12 Examination Guidelines (2021), section 3.3. Riders and identities are original.
// check(rand) returns pairs that must be equal; test_answers.mjs runs it on 20 random diagrams or angles.
(function () {
  const ML = window.ML, D = Math.PI / 180;
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]], len = v => Math.hypot(v[0], v[1]), dist = (p, q) => len(sub(p, q));
  const ang = (a, v, b) => { const x = sub(a, v), y = sub(b, v); return Math.acos(Math.max(-1, Math.min(1, (x[0] * y[0] + x[1] * y[1]) / (len(x) * len(y))))) / D; };
  const on = d => [5 * Math.cos(d * D), 5 * Math.sin(d * D)], O = [0, 0], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const G = (id, grade, lab, title, given, prove, lines, check) => ({ id, grade, lab, kind: 'geo', title, given, prove, lines, check });
  // chord ends a, b and points on the major arc p, q: all from two random numbers each
  const arc = r => { const half = 25 + 50 * r(); return { half, A: on(90 - half), B: on(90 + half), P: on(180 + 60 * r()), Q: on(290 + 40 * r()) }; };
  const geo = [
    G('g-chord', '11', 'circles', WORDS['math.2368'], WORDS['math.2369'], WORDS['math.2370'],
      [[WORDS['math.2371'], 'Construction'], [WORDS['math.2372'], 'Radii'], [WORDS['math.2373'], WORDS['math.2374']], [WORDS['math.2375'], 'Given'], [WORDS['math.2376'], WORDS['math.2377']], [WORDS['math.2370'], WORDS['math.2378']]],
      r => { const c = arc(r), M = [0, c.A[1]]; return [[dist(c.A, M), dist(M, c.B)], [ang(O, M, c.A), 90]]; }),
    G('g-mid', '11', 'circles', WORDS['math.2379'], WORDS['math.2380'], WORDS['math.2381'],
      [[WORDS['math.2371'], 'Construction'], [WORDS['math.2372'], 'Radii'], [WORDS['math.2370'], 'Given'], [WORDS['math.2376'], WORDS['math.2382']], [WORDS['math.2383'], WORDS['math.2378']], [WORDS['math.2384'], WORDS['math.2385']]],
      r => { const c = arc(r), M = mid(c.A, c.B); return [[ang(O, M, c.A), 90]]; }),
    G('g-centre', '11', 'circles', WORDS['math.2386'], WORDS['math.2387'], WORDS['math.2388'],
      [[WORDS['math.2389'], 'Construction'], [WORDS['math.2390'], WORDS['math.2391']], [WORDS['math.2392'], WORDS['math.2393']], [WORDS['math.2394'], 'Substitution'], [WORDS['math.2395'], WORDS['math.2396']], [WORDS['math.2388'], WORDS['math.2397']]],
      r => { const c = arc(r); return [[ang(c.A, O, c.B), 2 * ang(c.A, c.P, c.B)]]; }),
    G('g-cyclic', '11', 'circles', WORDS['math.2398'], WORDS['math.2399'], WORDS['math.2400'],
      [[WORDS['math.2401'], 'Construction'], [WORDS['math.2402'], WORDS['math.2403']], [WORDS['math.2404'], WORDS['math.2403']], [WORDS['math.2405'], WORDS['math.2406']], [WORDS['math.2407'], 'Substitution'], [WORDS['math.2400'], WORDS['math.2408']]],
      r => { const t = [10 + 60 * r(), 100 + 60 * r(), 190 + 60 * r(), 280 + 60 * r()].map(on); return [[ang(t[3], t[0], t[1]) + ang(t[1], t[2], t[3]), 180]]; }),
    G('g-tanchord', '11', 'circles', WORDS['math.2409'], WORDS['math.2410'], WORDS['math.2411'],
      [[WORDS['math.2412'], 'Construction'], [WORDS['math.2413'], WORDS['math.2414']], [WORDS['math.2415'], WORDS['math.2416']], [WORDS['math.2417'], WORDS['math.2418']], [WORDS['math.2419'], WORDS['math.2420']], [WORDS['math.2421'], WORDS['math.2422']], [WORDS['math.2423'], WORDS['math.2424']]],
      r => { const A = on(270), b = 270 + 40 + 100 * r(), B = on(b), C = on(b + (630 - b) * (0.2 + 0.6 * r())); return [[ang([5, -5], A, B), ang(A, C, B)]]; }),
    G('g-semi', '11', 'circles', WORDS['math.2425'], WORDS['math.2426'], WORDS['math.2427'],
      [[WORDS['math.2428'], WORDS['math.2429']], [WORDS['math.2430'], WORDS['math.2403']], [WORDS['math.2431'], 'Substitution'], [WORDS['math.2427'], WORDS['math.2408']]],
      r => [[ang(on(0), on(20 + 140 * r()), on(180)), 90]]),
    G('g-same', '11', 'circles', WORDS['math.2432'], WORDS['math.2433'], WORDS['math.2434'],
      [[WORDS['math.2371'], 'Construction'], [WORDS['math.2388'], WORDS['math.2403']], [WORDS['math.2435'], WORDS['math.2403']], [WORDS['math.2436'], WORDS['math.2437']]],
      r => { const c = arc(r); return [[ang(c.A, c.P, c.B), ang(c.A, c.Q, c.B)]]; }),
    G('g-tangents', '11', 'circles', WORDS['math.2438'], WORDS['math.2439'], WORDS['math.2440'],
      [[WORDS['math.2441'], 'Construction'], [WORDS['math.2442'], WORDS['math.2414']], [WORDS['math.2372'], 'Radii'], [WORDS['math.2443'], WORDS['math.2374']], [WORDS['math.2444'], WORDS['math.2377']], [WORDS['math.2440'], WORDS['math.2378']]],
      r => { const h = 20 + 60 * r(), P = [5 / Math.cos(h * D), 0]; return [[dist(P, on(h)), dist(P, on(-h))], [ang(O, on(h), P), 90]]; }),
    G('g-exterior', '11', 'circles', WORDS['math.2445'], WORDS['math.2446'], WORDS['math.2447'],
      [[WORDS['math.2448'], WORDS['math.2385']], [WORDS['math.2449'], WORDS['math.2398']], [WORDS['math.2450'], WORDS['math.2451']], [WORDS['math.2447'], WORDS['math.2452']]],
      r => { const [A, B, C, E] = [10 + 60 * r(), 100 + 60 * r(), 190 + 60 * r(), 280 + 60 * r()].map(on); return [[ang(E, C, [2 * C[0] - B[0], 2 * C[1] - B[1]]), ang(E, A, B)]]; }),
    G('g-equalchords', '11', 'circles', WORDS['math.2453'], WORDS['math.2454'], WORDS['math.2455'],
      [[WORDS['math.2456'], 'Construction'], [WORDS['math.2457'], 'Radii'], [WORDS['math.2458'], 'Given'], [WORDS['math.2459'], WORDS['math.2382']], [WORDS['math.2455'], WORDS['math.2378']]],
      r => { const w = 30 + 100 * r(), a = 100 * r(), c = 200 + 100 * r(); return [[dist(on(a), on(a + w)), dist(on(c), on(c + w))], [ang(on(a), O, on(a + w)), ang(on(c), O, on(c + w))]]; }),
    G('g-prop', '12', 'similarity', WORDS['math.2460'], WORDS['math.2461'], WORDS['math.2462'],
      [[WORDS['math.2463'], 'Construction'], [WORDS['math.2464'], WORDS['math.2465']], [WORDS['math.2466'], WORDS['math.2467']], [WORDS['math.2468'], WORDS['math.2469']], [WORDS['math.2470'], WORDS['math.2471']], [WORDS['math.2462'], 'Substitution']],
      r => { const A = [3 * r(), 5 + 3 * r()], B = [-4 * r() - 1, 0], C = [4 * r() + 4, 0], k = 0.2 + 0.6 * r(), at = P => [A[0] + k * (P[0] - A[0]), A[1] + k * (P[1] - A[1])], Dp = at(B), E = at(C); return [[dist(A, Dp) / dist(Dp, B), dist(A, E) / dist(E, C)]]; }),
    G('g-similar', '12', 'similarity', WORDS['math.2472'], WORDS['math.2473'], WORDS['math.2474'],
      [[WORDS['math.2475'], 'Construction'], [WORDS['math.2476'], WORDS['math.2477']], [WORDS['math.2478'], WORDS['math.2378']], [WORDS['math.2479'], WORDS['math.2480']], [WORDS['math.2481'], WORDS['math.2482']], [WORDS['math.2483'], WORDS['math.2484']], [WORDS['math.2485'], WORDS['math.2396']]],
      r => { const A = [2 * r(), 4 + r()], B = [-3 - r(), 0], C = [3 + 2 * r(), 0], k = 0.3 + 0.5 * r(), t = 90 * r() * D, map = P => [k * (P[0] * Math.cos(t) - P[1] * Math.sin(t)) + 7, k * (P[0] * Math.sin(t) + P[1] * Math.cos(t))], [E1, E2, E3] = [A, B, C].map(map); return [[dist(A, B) / dist(E1, E2), dist(A, C) / dist(E1, E3)], [dist(A, B) / dist(E1, E2), dist(B, C) / dist(E2, E3)], [ang(B, A, C), ang(E2, E1, E3)]]; })
  ];
  const S = x => Math.sin(x), C = x => Math.cos(x), T = x => Math.tan(x);
  const I = (id, grade, title, prove, lines, l, r) => ({ id, grade, lab: 'trigidentities', kind: 'identity', title, given: WORDS['math.2486'], prove, lines, check: rand => { const x = rand() * 2 * Math.PI; return [[l(x), r(x)]]; } });
  const ids = [
    I('i-1', '11', 'Identity 1', WORDS['math.2487'], [[WORDS['math.2488'], WORDS['math.2489']], [WORDS['math.2490'], WORDS['math.2491']], ['= 1 + cos x', WORDS['math.2492']], ['= RHS', WORDS['math.2493']]], x => S(x) ** 2 / (1 - C(x)), x => 1 + C(x)),
    I('i-2', '11', 'Identity 2', WORDS['math.2494'], [[WORDS['math.2495'], WORDS['math.2496']], [WORDS['math.2497'], WORDS['math.2498']], [WORDS['math.2499'], WORDS['math.2500']], ['= RHS', WORDS['math.2493']]], x => T(x) + 1 / T(x), x => 1 / (S(x) * C(x))),
    I('i-3', '11', 'Identity 3', WORDS['math.2501'], [[WORDS['math.2502'], WORDS['math.2503']], ['= cos x', WORDS['math.2492']], ['= RHS', WORDS['math.2493']]], x => (1 - S(x) ** 2) / C(x), C),
    I('i-4', '11', 'Identity 4', WORDS['math.2504'], [[WORDS['math.2505'], WORDS['math.2506']], [WORDS['math.2507'], WORDS['math.2491']], [WORDS['math.2508'], WORDS['math.2503']], [WORDS['math.2509'], WORDS['math.2492']], ['= RHS', WORDS['math.2493']]], x => C(x) / (1 - S(x)), x => (1 + S(x)) / C(x)),
    I('i-5', '11', 'Identity 5', WORDS['math.2510'], [[WORDS['math.2511'], WORDS['math.2512']], [WORDS['math.2513'], WORDS['math.2500']], ['= RHS', WORDS['math.2493']]], x => (S(x) + C(x)) ** 2, x => 1 + 2 * S(x) * C(x)),
    I('i-6', '11', 'Identity 6', WORDS['math.2514'], [[WORDS['math.2515'], WORDS['math.2496']], [WORDS['math.2516'], WORDS['math.2498']], ['= 1 ÷ cos²x', WORDS['math.2500']], ['= RHS', WORDS['math.2493']]], x => 1 + T(x) ** 2, x => 1 / C(x) ** 2),
    I('i-7', '11', 'Identity 7', WORDS['math.2517'], [[WORDS['math.2518'], WORDS['math.2491']], [WORDS['math.2519'], WORDS['math.2500']], [WORDS['math.2520'], WORDS['math.2521']], ['= RHS', WORDS['math.2493']]], x => S(x) ** 4 - C(x) ** 4, x => S(x) ** 2 - C(x) ** 2),
    I('i-8', '12', 'Identity 8', WORDS['math.2522'], [[WORDS['math.2523'], WORDS['math.2524']], [WORDS['math.2525'], WORDS['math.2526']], [WORDS['math.2527'], WORDS['math.2528']], ['= tan x', WORDS['math.2496']], ['= RHS', WORDS['math.2493']]], x => S(2 * x) / (1 + C(2 * x)), T),
    I('i-9', '12', 'Identity 9', WORDS['math.2529'], [[WORDS['math.2530'], WORDS['math.2531']], [WORDS['math.2532'], WORDS['math.2524']], [WORDS['math.2527'], WORDS['math.2533']], ['= tan x', WORDS['math.2496']], ['= RHS', WORDS['math.2493']]], x => (1 - C(2 * x)) / S(2 * x), T),
    I('i-10', '12', 'Identity 10', WORDS['math.2534'], [[WORDS['math.2535'], WORDS['math.2536']], [WORDS['math.2537'], WORDS['math.2491']], [WORDS['math.2538'], WORDS['math.2492']], ['= RHS', WORDS['math.2493']]], x => C(2 * x) / (C(x) + S(x)), x => C(x) - S(x)),
    I('i-11', '12', 'Identity 11', WORDS['math.2539'], [[WORDS['math.2540'], WORDS['math.2541']], [WORDS['math.2542'], WORDS['math.2543']], [WORDS['math.2544'], WORDS['math.2545']], ['= RHS', WORDS['math.2493']]], x => S(x + 45 * D), x => Math.SQRT2 / 2 * (S(x) + C(x))),
    I('i-12', '12', 'Identity 12', WORDS['math.2546'], [[WORDS['math.2547'], WORDS['math.2524']], [WORDS['math.2548'], WORDS['math.2496']], ['= cos²x', WORDS['math.2549']], ['= RHS', WORDS['math.2493']]], x => S(2 * x) / (2 * T(x)), x => C(x) ** 2)
  ];
  ML.proofs = geo.concat(ids);

  if (!window.document) return;
  const { h } = window.GLH;
  const shuffle = (a, seed) => a.map((v, i) => [((i + 1) * 7919 + seed * 104729) % 101, v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  // one proof on screen: tap statements in order, choose a reason for each, check, or read the model
  ML.proofView = p => {
    const reasons = [...new Set(p.lines.map(l => l[1]))].sort(), chosen = [], list = h('ol'), pool = h('div'), fb = h('div', { class: 'hint', role: 'status' }), model = h('div');
    const draw = () => {
      list.replaceChildren(...chosen.map((c, i) => { const s = h('select', { 'aria-label': WORDS['math.2550'] + (i + 1), onchange: e => { c.why = e.target.value; } }, h('option', { value: '', text: WORDS['math.2551'] }), ...reasons.map(r => h('option', { value: r, text: r }))); s.value = c.why; return h('li', {}, h('p', { text: c.line[0] }), s, ' ', h('button', { type: 'button', text: 'Remove', onclick: () => { chosen.splice(i, 1); draw(); } })); }));
      pool.replaceChildren(...shuffle(p.lines, p.id.length + p.lines.length).filter(l => !chosen.some(c => c.line === l)).map(l => h('button', { type: 'button', class: 'opt', text: l[0], onclick: () => { chosen.push({ line: l, why: '' }); draw(); } })));
    };
    draw();
    return h('div', {}, h('p', { text: 'Given: ' + p.given }), h('p', {}, h('b', { text: 'Prove: ' + p.prove })), h('p', { class: 'hint', text: WORDS['math.2552'] }), list, pool,
      h('button', { type: 'button', class: 'primary', text: WORDS['math.2553'], onclick: () => { const order = chosen.filter((c, i) => c.line === p.lines[i]).length, why = chosen.filter(c => c.why === c.line[1]).length, n = p.lines.length; fb.textContent = order === n && why === n ? WORDS['math.2554'] : `${order} of ${n} steps are in the model’s place. ${why} of ${n} reasons match. Another correct order can also earn marks.`; } }), ' ',
      h('button', { type: 'button', text: WORDS['math.2555'], onclick: () => model.replaceChildren(h('ol', {}, ...p.lines.map(([s, r]) => h('li', { text: s + ' (' + r + ')' })))) }), fb, model);
  };
  ML.proofBox = (list, title) => {
    const at = h('div'), pick = h('select', { id: 'proof-pick', 'aria-label': 'Proof', onchange: () => at.replaceChildren(ML.proofView(list[+pick.value])) }, ...list.map((p, i) => h('option', { value: i, text: 'Grade ' + p.grade + ': ' + p.title })));
    at.append(ML.proofView(list[0]));
    return h('div', { class: 'card', id: 'proof-box' }, h('h3', { text: title || 'Proofs' }), pick, at);
  };
  const add = () => { const pick = document.getElementById('lab-pick'), body = document.getElementById('lab-body'); if (!pick || !body) return false; const list = ML.proofs.filter(p => p.lab === pick.value), old = document.getElementById('proof-box');
    if (list.length && !(old && body.contains(old)) && body.childElementCount) body.append(ML.proofBox(list)); return true; };
  const start = () => { const body = document.getElementById('lab-body'); if (!body) return setTimeout(start, 100); new MutationObserver(add).observe(body, { childList: true }); add(); };
  start();
})();
