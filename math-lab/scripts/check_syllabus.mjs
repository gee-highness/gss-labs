// A point counts only when a learner can answer a question on it: a question with that skill, marked for that grade, with a marking guide,
// in a lab that also has a lesson and two checkpoint questions. --write sets ui/topics.js from the result; --missing lists what is left.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { root, ML, points, code } from './load.mjs';
const has = new Map(); for (const l of ML.labs) if (l.steps.length >= 3 && l.cp.length === 2) for (const q of l.q) if (q.a && q.steps.length) for (const g of q.grades) { const k = q.skill + ' ' + g; has.set(k, [...(has.get(k) || []), l.id]); }
const T = {}, sum = {}; let bad = 0; const short = [];
for (const t of points) {
  const g = code(t.syl, t.grade), miss = t.list.filter(p => !has.has(p.skill + ' ' + g)), got = t.list.length - miss.length, rate = got / t.list.length >= 0.9 ? 'G' : got ? 'P' : 'N';
  const labs = [...new Set(t.list.flatMap(p => has.get(p.skill + ' ' + g) || []))];
  ((T[t.syl] ||= {})[t.grade] ||= []).push([t.topic, rate, labs]);
  const s = sum[t.syl + ' ' + t.grade] ||= [0, 0, 0, 0, 0]; s['GPN'.indexOf(rate)]++; s[3] += got; s[4] += t.list.length;
  if (miss.length) short.push(`${t.syl} ${t.grade} ${t.topic}: ${miss.map(p => p.skill).join(' ')}`);
  const n = ML.labs.flatMap(l => l.q).filter(q => q.grades.includes(g) && t.list.some(p => p.skill === q.skill)).length;
  if (rate === 'G' && n < 3) { bad++; console.log(`FAIL ${t.syl} ${t.grade} ${t.topic}: only ${n} question(s), 3 needed`); }
}
const out = '// Made by scripts/check_syllabus.mjs --write. Never edit by hand.\nif (window.GSS_COURSE) window.GSS_COURSE.SYL.lit = [\'CAPS Maths Literacy\', [\'10\', \'11\', \'12\']];\nif (window.GSS_COURSE) window.GSS_COURSE.SYL.tm = [\'CAPS Technical Maths\', [\'10\', \'11\', \'12\']];\nif (window.GSS_COURSE) window.GSS_COURSE.SYL.add = [\'IGCSE Additional Maths\', [\'ig\']];\nif (window.GSS_COURSE) window.GSS_COURSE.SYL.adult = [\'Adults\', [\'adult\']];\nwindow.GSS_TOPICS = ' + JSON.stringify(T) + ';\nif (window.ML) window.ML.topicSkills = ' + JSON.stringify(Object.fromEntries(points.filter(t => t.syl === 'caps' && +t.grade >= 10).map(t => [t.grade + '|' + t.topic, [...new Set(t.list.map(p => p.skill))]]))) + ';\n', file = join(root, 'ui/topics.js');
if (process.argv.includes('--write')) writeFileSync(file, out); else if (!existsSync(file) || readFileSync(file, 'utf8') !== out) { bad++; console.log('FAIL ui/topics.js is out of date: run with --write'); }
if (process.argv.includes('--missing')) console.log(short.join('\n'));
for (const [k, s] of Object.entries(sum)) console.log(`${k}: good ${s[0]}, partly ${s[1]}, not yet ${s[2]} | ${s[3]} of ${s[4]} points`);
const left = Object.values(sum).reduce((a, s) => a + s[4] - s[3], 0);
console.log(bad ? bad + ' problem(s)' : `syllabus OK, ${left} points left`);
process.exit(bad || (process.argv.includes('--done') && left) ? 1 : 0);
