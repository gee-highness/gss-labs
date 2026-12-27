// Re-works every answer. tests/<lab>.mjs holds its own calculations, written without calling the lab's code:
//   { cases: [[inputs, text the lab must show]], a: [one per question], cp: [one per checkpoint question] }
// A check is a number, a list of numbers, { e: 'x**2+1' } for an algebra answer, { s: 'exact words' }, or null for an answer checked by hand.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, ML } from './load.mjs';
let bad = 0, n = { calc: 0, hand: 0, cases: 0 }; const fail = m => { bad++; console.log('FAIL', m); };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export function numbers(s) {
  let t = String(s).replace(/−/g, '-'), was;
  do { was = t; t = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1'); } while (t !== was);
  t = t.replace(/\s*×\s*10(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, m, d) => 'e' + (m ? '-' : '') + [...d].map(c => SUP.indexOf(c)).join(''));
  t = t.replace(/(-?)(\d+) (\d+)\/(\d+)/g, (_, m, w, a, b) => ' ' + (m ? -1 : 1) * (+w + a / b)).replace(/(-?[\d.]+)\/(\d+)/g, (_, a, b) => ' ' + a / b);
  return (t.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(x => ({ v: +x, dp: ((x.split('e')[0].split('.')[1]) || '').length }));
}
const toJS = s => { let t = s.replace(/^.*?=\s*/, '').replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/⁴/g, '**4').replace(/⁵/g, '**5').replace(/\^/g, '**'), was;
  do { was = t; t = t.replace(/([\dxyab\)])(?=[xyab\(])/g, '$1*'); } while (t !== was);
  return new Function('x', 'y', 'a', 'b', 'return ' + t.replace(/(^|[(+\-*/]\s*)-([\dxyab.]+)\*\*/g, '$1-1*$2**')); };
function check(id, answer, want) {
  if (want === null) { n.hand++; return; }
  n.calc++;
  if (want === undefined) return fail(id + ': no check written');
  if (want.s !== undefined) { n.calc--; n.hand++; if (answer !== want.s) fail(`${id}: "${answer}" should be "${want.s}"`); return; }
  if (want.e !== undefined) { try { const f = toJS(answer), g = new Function('x', 'y', 'a', 'b', 'return ' + want.e); for (const p of [[1.3, 2.7, 0.7, 1.9], [3.1, 4.4, 2.2, 0.6], [5.7, 1.1, 3.3, 2.9]]) if (!(Math.abs(f(...p) - g(...p)) < 1e-7 * (1 + Math.abs(g(...p))))) return fail(`${id}: "${answer}" is not ${want.e}`); } catch (e) { fail(`${id}: cannot read "${answer}": ${e.message}`); } return; }
  const got = numbers(answer), list = [].concat(want);
  if (got.length !== list.length || !got.every((x, i) => Math.abs(x.v - list[i]) <= (x.dp && x.dp < 9 ? 0.5000001 * 10 ** -x.dp : 1e-9 * Math.max(1, Math.abs(list[i]))))) fail(`${id}: answer "${answer}" but the check gives ${list.join(', ')}`);
}
const flat = o => typeof o === 'string' ? o : Object.values(o || {}).map(flat).join(' ');
for (const l of ML.labs) {
  const file = join(root, 'tests', l.id + '.mjs'); if (!existsSync(file)) { fail(l.id + ': no tests file'); continue; }
  const T = (await import(pathToFileURL(file))).default;
  if (T.a.length !== l.q.length) fail(`${l.id}: ${l.q.length} questions but ${T.a.length} checks`);
  l.q.forEach((q, i) => check(q.id, q.a, T.a[i]));
  l.cp.forEach(([q, o], i) => { check(l.id + ' checkpoint ' + (i + 1), o[0], T.cp[i]); if (new Set(o).size !== 4) fail(`${l.id} checkpoint ${i + 1}: needs 4 different options`);
    if (typeof T.cp[i] === 'number') for (const w of o.slice(1)) if (numbers(w).length === 1 && Math.abs(numbers(w)[0].v - T.cp[i]) < 1e-9) fail(`${l.id} checkpoint ${i + 1}: "${w}" is also right`); });
  if (!T.cases?.length) fail(l.id + ': no worked case');
  for (const [inp, want] of T.cases) { n.cases++; try { const got = flat(l.run(ML.values(l, inp))); if (!got.includes(want)) fail(`${l.id} ${JSON.stringify(inp)}: expected "${want}" in "${got.slice(0, 200)}"`); } catch (e) { if (!String(e.message).includes(want)) fail(`${l.id} ${JSON.stringify(inp)}: ${e.message}`); } }
  // every field at its lowest, highest, zero, blank-default and nonsense values: an answer or a clear message, never a broken number
  const tries = def => Array.isArray(def) ? def : typeof def === 'string' ? ['', 'abc', '0', '-1', '1,1,1,1,1,1,1,1,1,1', '999999999, -999999999', def] : null;
  for (const [k, , def, min, max] of l.in) for (const v of tries(def) || [min, max, def, Math.min(max, Math.max(min, 0)), Math.min(max, Math.max(min, 1))]) for (const rest of ['def', 'min', 'max']) {
    const raw = Object.fromEntries(l.in.map(([K, , D, lo, hi]) => [K, typeof D === 'number' ? (rest === 'def' ? D : rest === 'min' ? lo : hi) : undefined]).filter(x => x[1] !== undefined)); raw[k] = v;
    try { const r = l.run(ML.values(l, raw)), s = JSON.stringify(r, (_, x) => typeof x === 'number' && !isFinite(x) && !Number.isNaN(x) ? 'INF' : Number.isNaN(x) ? 'NaNvalue' : x); const words = flat([r.say, r.table]); if (/NaN|Infinity|undefined|\[object/.test(words) || /NaNvalue/.test(s)) fail(`${l.id} ${JSON.stringify(raw)}: broken value: ${words.slice(0, 120)}`); }
    catch (e) { if (/is not|Cannot|undefined|Invalid/.test(e.message)) fail(`${l.id} ${JSON.stringify(raw)}: ${e.message}`); }
  }
}
const PT = (await import(pathToFileURL(join(root, 'tests/papers.mjs')))).default;
if (PT.length !== ML.extra.length) fail(`papers: ${ML.extra.length} long questions but ${PT.length} checks`);
ML.extra.forEach((q, i) => { if (PT[i]?.length !== q.parts.length) fail(`${q.id} ${q.title}: ${q.parts.length} parts but ${PT[i]?.length} checks`); q.parts.forEach((p, j) => check(q.id + '.' + (j + 1), p.g.at(-1).slice(8), PT[i]?.[j])); });
// practice papers: exact marks, topic weights within 3, no question twice, and no repeat between two papers of one tier
(await import('node:vm')).default.runInThisContext((await import('node:fs')).readFileSync(join(root, 'ui/topics.js'), 'utf8'));
let used = {}, seen = 0;

for (const V of [1, 2, 3]) for (const p of window.GL_PAPERS) { const qs = window.GL_COMPOSE(p, V), parts = qs.flatMap(q => q.parts), m = parts.reduce((a, x) => a + x.m, 0); if (m !== p.marks) fail(`${p.id}: ${m} marks, should be ${p.marks}`); if (new Set(parts.map(x => x.src)).size !== parts.length) fail(p.id + ': a part appears twice');
  if (p.tier) { const k = V + p.grade + p.tier; if (used[k]?.some(x => parts.some(y => y.src === x))) fail(p.id + ': repeats the other paper'); used[k] = parts.map(x => x.src); }
}
// typed answers: each model answer must be accepted as typed, and a wrong one must not be
const all = [...ML.labs.flatMap(l => l.q.map(q => [q.id, q.a])), ...ML.extra.flatMap(q => q.parts.map(p => [q.id, p.g.at(-1).slice(8)]))];
for (const [id, a] of all) { if (ML.match(a, a) !== true) fail(`${id}: typed answer "${a}" is not accepted`); if (ML.match('987654', a) === true || ML.match('', a) === true) fail(`${id}: a wrong typed answer is accepted for "${a}"`); }
for (const [t, a, want] of [['4 020', '4 020', true], ['4020', '4 020', true], ['x=10', 'x = 10', true], ['0.5', '1/2', true], ['12', '13', false], ['2,500', '2 500', false], ['5a+7a^2', '7a² + 5a', true], ['5a^2-3a+2a^2+8a', '7a² + 5a', null], ['7a^2+5a', '7a² + 5a', true], ['(x+3)(x+2)', '(x + 2)(x + 3)', true], ['x^2+5x+6', '(x + 2)(x + 3)', null], ['process.exit()', '5x', null], ['3.56 x 10^6', '3.56 × 10⁶', true], ['17 cm', '17 cm', true], ['17', '17 cm', true], ['yes', 'no', false], ['hexagon', 'heptagon', null]]) { const got = ML.match(t, a); if (got !== want) fail(`match("${t}", "${a}") gave ${got}, wanted ${want}`); }
// ruler and compasses: each construction done the textbook way is accepted, and nothing is accepted before it is done
const G = ML.geo, at = (s, x, y) => { const i = s.points.findIndex(p => Math.hypot(p[0] - x, p[1] - y) < 0.02); if (i < 0) fail(`construction: no point at ${x}, ${y}`); return i; };
{ const s = G.start('bisect the line AB at 90°'); G.add(s, 'circle', 0, 1); G.add(s, 'circle', 1, 0); if (G.done(s)) fail('bisector accepted too early'); G.add(s, 'line', at(s, 5, 3 + 1.5 * Math.sqrt(3)), at(s, 5, 3 - 1.5 * Math.sqrt(3))); if (!G.done(s)) fail('perpendicular bisector not accepted'); }
{ const s = G.start('make a 60° angle at A'); G.add(s, 'circle', 0, 1); G.add(s, 'circle', 1, 0); G.add(s, 'line', 0, 1); if (G.done(s)) fail('60 degrees accepted too early'); G.add(s, 'line', 0, at(s, 5, 3 + 1.5 * Math.sqrt(3))); if (!G.done(s)) fail('60 degree angle not accepted'); }
{ const s = G.start('bisect the angle CAB'), R = Math.PI / 180; G.add(s, 'circle', 0, 1); const B = 1, C = 2; G.add(s, 'circle', B, 0); G.add(s, 'circle', C, 0); const m = s.points.findIndex(p => Math.hypot(p[0] - (3.5 + 6 * Math.cos(35 * R) ** 2), p[1] - (3 + 6 * Math.cos(35 * R) * Math.sin(35 * R))) < 0.02); if (m < 0) fail('angle bisector: arcs do not cross'); G.add(s, 'line', 0, m); if (!G.done(s)) fail('angle bisector not accepted'); }
// proofs: each identity at 20 random angles, each geometry claim on 20 random diagrams (the same ones every run)
let seed = 7; const rand = () => (seed = seed * 48271 % 2147483647) / 2147483647;
for (const p of ML.proofs) for (let n = 0; n < 20; n++) for (const [a, b] of p.check(rand)) if (!(Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a)))) { console.log('FAIL', p.id, 'claim', a, 'is not', b); process.exit(1); }
if (ML.proofs.filter(p => p.kind === 'geo').length < 12 || ML.proofs.filter(p => p.kind === 'identity').length < 12) { console.log('FAIL fewer than 12 proofs or 12 identities'); process.exit(1); }
for (const p of ML.proofs) if (new Set(p.lines.map(l => l[0])).size !== p.lines.length) { console.log('FAIL', p.id, 'repeats a statement'); process.exit(1); }
console.log(bad ? bad + ' problem(s)' : `answers OK: ${n.calc} re-worked by a second calculation, ${n.hand} in words, checked by hand, ${n.cases} worked cases, ${ML.labs.length} labs`);
process.exit(bad ? 1 : 0);
