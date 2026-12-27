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
const used = {};
for (const p of window.GL_PAPERS) { const qs = window.GL_COMPOSE(p), parts = qs.flatMap(q => q.parts), m = parts.reduce((a, x) => a + x.m, 0); if (m !== p.marks) fail(`${p.id}: ${m} marks, should be ${p.marks}`); if (new Set(parts.map(x => x.src)).size !== parts.length) fail(p.id + ': a part appears twice');
  if (p.tier) { const k = p.grade + p.tier; if (used[k]?.some(x => parts.some(y => y.src === x))) fail(p.id + ': repeats the other paper'); used[k] = parts.map(x => x.src); }
}
console.log(bad ? bad + ' problem(s)' : `answers OK: ${n.calc} re-worked by a second calculation, ${n.hand} in words, checked by hand, ${n.cases} worked cases, ${ML.labs.length} labs`);
process.exit(bad ? 1 : 0);
