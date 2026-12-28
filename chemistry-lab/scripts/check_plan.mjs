// Every skill in the syllabus points belongs to exactly one lab in docs/BUILD_PLAN.md, every planned lab has its model, worked check and traps,
// and every built lab teaches only its own skills and all of them. Worked sums are run by test_answers.mjs.
import { CL, points, plan } from './load.mjs';
let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
const owner = new Map(), labs = plan();
for (const l of labs) { for (const k of ['Teaches', 'Model', 'Traps']) if (!l[k]) fail(`${l.id} has no "${k}" line`); if (!l.Check && !l.Confirm) fail(l.id + ' has no "Check" or "Confirm" line'); for (const s of (l.Teaches || '').split(' ')) { if (owner.has(s)) fail(`skill ${s} is in both ${owner.get(s)} and ${l.id}`); owner.set(s, l.id); } }
const used = new Set(points.flatMap(t => t.list.map(p => p.skill)));
for (const s of used) if (!owner.has(s)) fail('no lab teaches ' + s);
for (const s of owner.keys()) if (!used.has(s)) fail('the plan teaches ' + s + ', which no syllabus point needs');
for (const b of CL.labs) { const l = labs.find(x => x.id === b.id); if (!l) { fail(b.id + ' is built but not planned'); continue; }
  for (const q of b.q) if (owner.get(q.skill) !== b.id) fail(`${q.id} asks about ${q.skill}, which belongs to ${owner.get(q.skill)}`);
  for (const s of l.Teaches.split(' ')) if (!b.q.some(q => q.skill === s)) fail(`${b.id} has no question on ${s}`); }
const todo = labs.filter(l => !CL.labs.some(b => b.id === l.id)).map(l => l.id);
console.log(bad ? bad + ' problem(s)' : `plan OK: ${points.reduce((a, t) => a + t.list.length, 0)} points, ${used.size} skills, each in one of ${labs.length} labs; built ${CL.labs.length}${todo.length ? ', to do: ' + todo.join(' ') : ''}`);
process.exit(bad || (process.argv.includes('--done') && todo.length) ? 1 : 0);
