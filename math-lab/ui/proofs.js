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
    G('g-chord', '11', 'circles', 'Perpendicular from the centre to a chord', 'O is the centre. OM is perpendicular to chord AB, with M on AB.', 'AM = MB',
      [['Join OA and OB', 'Construction'], ['OA = OB', 'Radii'], ['OM = OM', 'Common side'], ['Angle OMA = angle OMB = 90°', 'Given'], ['Triangle OMA is congruent to triangle OMB', 'Right angle, hypotenuse, side'], ['AM = MB', 'Congruent triangles']],
      r => { const c = arc(r), M = [0, c.A[1]]; return [[dist(c.A, M), dist(M, c.B)], [ang(O, M, c.A), 90]]; }),
    G('g-mid', '11', 'circles', 'Line from the centre to the midpoint of a chord', 'O is the centre and M is the midpoint of chord AB.', 'OM is perpendicular to AB',
      [['Join OA and OB', 'Construction'], ['OA = OB', 'Radii'], ['AM = MB', 'Given'], ['Triangle OMA is congruent to triangle OMB', 'Side, side, side'], ['Angle OMA = angle OMB', 'Congruent triangles'], ['Angle OMA = 90°', 'Angles on a straight line']],
      r => { const c = arc(r), M = mid(c.A, c.B); return [[ang(O, M, c.A), 90]]; }),
    G('g-centre', '11', 'circles', 'Angle at the centre', 'O is the centre. Arc AB subtends angle AOB at the centre and angle APB at P on the circle, on the same side as O.', 'Angle AOB = 2 × angle APB',
      [['Draw PO and extend it to C', 'Construction'], ['OA = OP, so angle OAP = angle OPA', 'Angles opposite equal sides'], ['Angle AOC = angle OAP + angle OPA', 'Exterior angle of a triangle'], ['So angle AOC = 2 × angle OPA', 'Substitution'], ['In the same way, angle BOC = 2 × angle OPB', 'The same steps'], ['Angle AOB = 2 × angle APB', 'Add the two parts']],
      r => { const c = arc(r); return [[ang(c.A, O, c.B), 2 * ang(c.A, c.P, c.B)]]; }),
    G('g-cyclic', '11', 'circles', 'Opposite angles of a cyclic quadrilateral', 'ABCD is a quadrilateral with all corners on a circle with centre O.', 'Angle A + angle C = 180°',
      [['Join OB and OD', 'Construction'], ['The angle at O on arc BCD = 2 × angle A', 'Angle at centre = 2 × angle at circle'], ['The other angle at O, on arc BAD, = 2 × angle C', 'Angle at centre = 2 × angle at circle'], ['The two angles at O add to 360°', 'Angles round a point'], ['So 2 × angle A + 2 × angle C = 360°', 'Substitution'], ['Angle A + angle C = 180°', 'Divide by 2']],
      r => { const t = [10 + 60 * r(), 100 + 60 * r(), 190 + 60 * r(), 280 + 60 * r()].map(on); return [[ang(t[3], t[0], t[1]) + ang(t[1], t[2], t[3]), 180]]; }),
    G('g-tanchord', '11', 'circles', 'Angle between a tangent and a chord', 'TAS is a tangent at A. AB is a chord and C is on the circle in the other segment from angle BAS.', 'Angle BAS = angle ACB',
      [['Draw diameter AD and join DB', 'Construction'], ['Angle DAS = 90°', 'Tangent is perpendicular to radius'], ['Angle ABD = 90°', 'Angle in a semicircle'], ['So angle BAD + angle ADB = 90°', 'Angles of a triangle'], ['Angle BAS + angle BAD = 90°, so angle BAS = angle ADB', 'Both are 90° minus angle BAD'], ['Angle ADB = angle ACB', 'Angles in the same segment'], ['So angle BAS = angle ACB', 'Both equal angle ADB']],
      r => { const A = on(270), b = 270 + 40 + 100 * r(), B = on(b), C = on(b + (630 - b) * (0.2 + 0.6 * r())); return [[ang([5, -5], A, B), ang(A, C, B)]]; }),
    G('g-semi', '11', 'circles', 'Rider: angle in a semicircle', 'AB is a diameter of a circle with centre O, and C is on the circle.', 'Angle ACB = 90°',
      [['AOB is a straight line, so angle AOB = 180°', 'AB is a diameter'], ['Angle AOB = 2 × angle ACB', 'Angle at centre = 2 × angle at circle'], ['So 2 × angle ACB = 180°', 'Substitution'], ['Angle ACB = 90°', 'Divide by 2']],
      r => [[ang(on(0), on(20 + 140 * r()), on(180)), 90]]),
    G('g-same', '11', 'circles', 'Rider: angles in the same segment', 'P and Q are on the same arc of a circle with centre O, on the same side of chord AB.', 'Angle APB = angle AQB',
      [['Join OA and OB', 'Construction'], ['Angle AOB = 2 × angle APB', 'Angle at centre = 2 × angle at circle'], ['Angle AOB = 2 × angle AQB', 'Angle at centre = 2 × angle at circle'], ['So angle APB = angle AQB', 'Both are half of angle AOB']],
      r => { const c = arc(r); return [[ang(c.A, c.P, c.B), ang(c.A, c.Q, c.B)]]; }),
    G('g-tangents', '11', 'circles', 'Rider: two tangents from one point', 'PA and PB touch a circle with centre O at A and B.', 'PA = PB',
      [['Join OA, OB and OP', 'Construction'], ['Angle OAP = angle OBP = 90°', 'Tangent is perpendicular to radius'], ['OA = OB', 'Radii'], ['OP = OP', 'Common side'], ['Triangle OAP is congruent to triangle OBP', 'Right angle, hypotenuse, side'], ['PA = PB', 'Congruent triangles']],
      r => { const h = 20 + 60 * r(), P = [5 / Math.cos(h * D), 0]; return [[dist(P, on(h)), dist(P, on(-h))], [ang(O, on(h), P), 90]]; }),
    G('g-exterior', '11', 'circles', 'Rider: exterior angle of a cyclic quadrilateral', 'ABCD is a cyclic quadrilateral and BC is extended to E.', 'Angle DCE = angle A',
      [['Angle DCE + angle BCD = 180°', 'Angles on a straight line'], ['Angle A + angle BCD = 180°', 'Opposite angles of a cyclic quadrilateral'], ['So angle DCE + angle BCD = angle A + angle BCD', 'Both equal 180°'], ['Angle DCE = angle A', 'Take angle BCD from both sides']],
      r => { const [A, B, C, E] = [10 + 60 * r(), 100 + 60 * r(), 190 + 60 * r(), 280 + 60 * r()].map(on); return [[ang(E, C, [2 * C[0] - B[0], 2 * C[1] - B[1]]), ang(E, A, B)]]; }),
    G('g-equalchords', '11', 'circles', 'Rider: equal chords', 'AB and CD are equal chords of a circle with centre O.', 'Angle AOB = angle COD',
      [['Join OA, OB, OC and OD', 'Construction'], ['OA = OC and OB = OD', 'Radii'], ['AB = CD', 'Given'], ['Triangle AOB is congruent to triangle COD', 'Side, side, side'], ['Angle AOB = angle COD', 'Congruent triangles']],
      r => { const w = 30 + 100 * r(), a = 100 * r(), c = 200 + 100 * r(); return [[dist(on(a), on(a + w)), dist(on(c), on(c + w))], [ang(on(a), O, on(a + w)), ang(on(c), O, on(c + w))]]; }),
    G('g-prop', '12', 'similarity', 'A line parallel to one side of a triangle', 'In triangle ABC, D is on AB, E is on AC and DE is parallel to BC.', 'AD ÷ DB = AE ÷ EC',
      [['Join BE and CD', 'Construction'], ['Area ADE ÷ area BDE = AD ÷ DB', 'Same height from E'], ['Area ADE ÷ area CED = AE ÷ EC', 'Same height from D'], ['Area BDE = area CED', 'Same base DE, between parallel lines'], ['So area ADE ÷ area BDE = area ADE ÷ area CED', 'Equal areas'], ['AD ÷ DB = AE ÷ EC', 'Substitution']],
      r => { const A = [3 * r(), 5 + 3 * r()], B = [-4 * r() - 1, 0], C = [4 * r() + 4, 0], k = 0.2 + 0.6 * r(), at = P => [A[0] + k * (P[0] - A[0]), A[1] + k * (P[1] - A[1])], Dp = at(B), E = at(C); return [[dist(A, Dp) / dist(Dp, B), dist(A, E) / dist(E, C)]]; }),
    G('g-similar', '12', 'similarity', 'Equiangular triangles are similar', 'In triangles ABC and DEF, angle A = angle D, angle B = angle E and angle C = angle F. AB is longer than DE.', 'AB ÷ DE = AC ÷ DF = BC ÷ EF',
      [['On AB mark G with AG = DE, and on AC mark H with AH = DF', 'Construction'], ['Triangle AGH is congruent to triangle DEF', 'Side, angle, side'], ['So angle AGH = angle E = angle B', 'Congruent triangles'], ['GH is parallel to BC', 'Corresponding angles are equal'], ['AB ÷ AG = AC ÷ AH', 'Proportion theorem'], ['So AB ÷ DE = AC ÷ DF', 'AG = DE and AH = DF'], ['In the same way, AB ÷ DE = BC ÷ EF', 'The same steps']],
      r => { const A = [2 * r(), 4 + r()], B = [-3 - r(), 0], C = [3 + 2 * r(), 0], k = 0.3 + 0.5 * r(), t = 90 * r() * D, map = P => [k * (P[0] * Math.cos(t) - P[1] * Math.sin(t)) + 7, k * (P[0] * Math.sin(t) + P[1] * Math.cos(t))], [E1, E2, E3] = [A, B, C].map(map); return [[dist(A, B) / dist(E1, E2), dist(A, C) / dist(E1, E3)], [dist(A, B) / dist(E1, E2), dist(B, C) / dist(E2, E3)], [ang(B, A, C), ang(E2, E1, E3)]]; })
  ];
  const S = x => Math.sin(x), C = x => Math.cos(x), T = x => Math.tan(x);
  const I = (id, grade, title, prove, lines, l, r) => ({ id, grade, lab: 'trigidentities', kind: 'identity', title, given: 'x is any angle where both sides exist.', prove, lines, check: rand => { const x = rand() * 2 * Math.PI; return [[l(x), r(x)]]; } });
  const ids = [
    I('i-1', '11', 'Identity 1', 'sin²x ÷ (1 − cos x) = 1 + cos x', [['LHS = (1 − cos²x) ÷ (1 − cos x)', 'sin²x = 1 − cos²x'], ['= (1 − cos x)(1 + cos x) ÷ (1 − cos x)', 'Difference of two squares'], ['= 1 + cos x', 'Cancel the common factor'], ['= RHS', 'Both sides are equal']], x => S(x) ** 2 / (1 - C(x)), x => 1 + C(x)),
    I('i-2', '11', 'Identity 2', 'tan x + 1 ÷ tan x = 1 ÷ (sin x cos x)', [['LHS = sin x ÷ cos x + cos x ÷ sin x', 'tan x = sin x ÷ cos x'], ['= (sin²x + cos²x) ÷ (sin x cos x)', 'Common denominator'], ['= 1 ÷ (sin x cos x)', 'sin²x + cos²x = 1'], ['= RHS', 'Both sides are equal']], x => T(x) + 1 / T(x), x => 1 / (S(x) * C(x))),
    I('i-3', '11', 'Identity 3', '(1 − sin²x) ÷ cos x = cos x', [['LHS = cos²x ÷ cos x', '1 − sin²x = cos²x'], ['= cos x', 'Cancel the common factor'], ['= RHS', 'Both sides are equal']], x => (1 - S(x) ** 2) / C(x), C),
    I('i-4', '11', 'Identity 4', 'cos x ÷ (1 − sin x) = (1 + sin x) ÷ cos x', [['LHS = cos x (1 + sin x) ÷ ((1 − sin x)(1 + sin x))', 'Multiply top and bottom by 1 + sin x'], ['= cos x (1 + sin x) ÷ (1 − sin²x)', 'Difference of two squares'], ['= cos x (1 + sin x) ÷ cos²x', '1 − sin²x = cos²x'], ['= (1 + sin x) ÷ cos x', 'Cancel the common factor'], ['= RHS', 'Both sides are equal']], x => C(x) / (1 - S(x)), x => (1 + S(x)) / C(x)),
    I('i-5', '11', 'Identity 5', '(sin x + cos x)² = 1 + 2 sin x cos x', [['LHS = sin²x + 2 sin x cos x + cos²x', 'Square the bracket'], ['= 1 + 2 sin x cos x', 'sin²x + cos²x = 1'], ['= RHS', 'Both sides are equal']], x => (S(x) + C(x)) ** 2, x => 1 + 2 * S(x) * C(x)),
    I('i-6', '11', 'Identity 6', '1 + tan²x = 1 ÷ cos²x', [['LHS = 1 + sin²x ÷ cos²x', 'tan x = sin x ÷ cos x'], ['= (cos²x + sin²x) ÷ cos²x', 'Common denominator'], ['= 1 ÷ cos²x', 'sin²x + cos²x = 1'], ['= RHS', 'Both sides are equal']], x => 1 + T(x) ** 2, x => 1 / C(x) ** 2),
    I('i-7', '11', 'Identity 7', 'sin⁴x − cos⁴x = sin²x − cos²x', [['LHS = (sin²x − cos²x)(sin²x + cos²x)', 'Difference of two squares'], ['= (sin²x − cos²x)(1)', 'sin²x + cos²x = 1'], ['= sin²x − cos²x', 'Multiply by 1'], ['= RHS', 'Both sides are equal']], x => S(x) ** 4 - C(x) ** 4, x => S(x) ** 2 - C(x) ** 2),
    I('i-8', '12', 'Identity 8', 'sin 2x ÷ (1 + cos 2x) = tan x', [['LHS = 2 sin x cos x ÷ (1 + cos 2x)', 'sin 2x = 2 sin x cos x'], ['= 2 sin x cos x ÷ (2 cos²x)', 'cos 2x = 2 cos²x − 1'], ['= sin x ÷ cos x', 'Cancel 2 cos x'], ['= tan x', 'tan x = sin x ÷ cos x'], ['= RHS', 'Both sides are equal']], x => S(2 * x) / (1 + C(2 * x)), T),
    I('i-9', '12', 'Identity 9', '(1 − cos 2x) ÷ sin 2x = tan x', [['LHS = 2 sin²x ÷ sin 2x', 'cos 2x = 1 − 2 sin²x'], ['= 2 sin²x ÷ (2 sin x cos x)', 'sin 2x = 2 sin x cos x'], ['= sin x ÷ cos x', 'Cancel 2 sin x'], ['= tan x', 'tan x = sin x ÷ cos x'], ['= RHS', 'Both sides are equal']], x => (1 - C(2 * x)) / S(2 * x), T),
    I('i-10', '12', 'Identity 10', 'cos 2x ÷ (cos x + sin x) = cos x − sin x', [['LHS = (cos²x − sin²x) ÷ (cos x + sin x)', 'cos 2x = cos²x − sin²x'], ['= (cos x − sin x)(cos x + sin x) ÷ (cos x + sin x)', 'Difference of two squares'], ['= cos x − sin x', 'Cancel the common factor'], ['= RHS', 'Both sides are equal']], x => C(2 * x) / (C(x) + S(x)), x => C(x) - S(x)),
    I('i-11', '12', 'Identity 11', 'sin(x + 45°) = (√2 ÷ 2)(sin x + cos x)', [['LHS = sin x cos 45° + cos x sin 45°', 'Compound angle formula'], ['= sin x (√2 ÷ 2) + cos x (√2 ÷ 2)', 'Special angle 45°'], ['= (√2 ÷ 2)(sin x + cos x)', 'Take out the common factor'], ['= RHS', 'Both sides are equal']], x => S(x + 45 * D), x => Math.SQRT2 / 2 * (S(x) + C(x))),
    I('i-12', '12', 'Identity 12', 'sin 2x ÷ (2 tan x) = cos²x', [['LHS = 2 sin x cos x ÷ (2 tan x)', 'sin 2x = 2 sin x cos x'], ['= sin x cos x ÷ (sin x ÷ cos x)', 'tan x = sin x ÷ cos x'], ['= cos²x', 'Divide by the fraction'], ['= RHS', 'Both sides are equal']], x => S(2 * x) / (2 * T(x)), x => C(x) ** 2)
  ];
  ML.proofs = geo.concat(ids);

  if (!window.document) return;
  const { h } = window.GLH;
  const shuffle = (a, seed) => a.map((v, i) => [((i + 1) * 7919 + seed * 104729) % 101, v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  // one proof on screen: tap statements in order, choose a reason for each, check, or read the model
  ML.proofView = p => {
    const reasons = [...new Set(p.lines.map(l => l[1]))].sort(), chosen = [], list = h('ol'), pool = h('div'), fb = h('div', { class: 'hint', role: 'status' }), model = h('div');
    const draw = () => {
      list.replaceChildren(...chosen.map((c, i) => { const s = h('select', { 'aria-label': 'Reason for step ' + (i + 1), onchange: e => { c.why = e.target.value; } }, h('option', { value: '', text: 'Choose a reason' }), ...reasons.map(r => h('option', { value: r, text: r }))); s.value = c.why; return h('li', {}, h('p', { text: c.line[0] }), s, ' ', h('button', { type: 'button', text: 'Remove', onclick: () => { chosen.splice(i, 1); draw(); } })); }));
      pool.replaceChildren(...shuffle(p.lines, p.id.length + p.lines.length).filter(l => !chosen.some(c => c.line === l)).map(l => h('button', { type: 'button', class: 'opt', text: l[0], onclick: () => { chosen.push({ line: l, why: '' }); draw(); } })));
    };
    draw();
    return h('div', {}, h('p', { text: 'Given: ' + p.given }), h('p', {}, h('b', { text: 'Prove: ' + p.prove })), h('p', { class: 'hint', text: 'Tap the statements in order. Then choose a reason for each.' }), list, pool,
      h('button', { type: 'button', class: 'primary', text: 'Check my proof', onclick: () => { const order = chosen.filter((c, i) => c.line === p.lines[i]).length, why = chosen.filter(c => c.why === c.line[1]).length, n = p.lines.length; fb.textContent = order === n && why === n ? 'All steps and reasons match the model.' : `${order} of ${n} steps are in the model’s place. ${why} of ${n} reasons match. Another correct order can also earn marks.`; } }), ' ',
      h('button', { type: 'button', text: 'Show the model proof', onclick: () => model.replaceChildren(h('ol', {}, ...p.lines.map(([s, r]) => h('li', { text: s + ' (' + r + ')' })))) }), fb, model);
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
