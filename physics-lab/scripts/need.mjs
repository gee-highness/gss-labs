// What each planned lab must cover: its skills and the grades that need them. node scripts/need.mjs [lab ...]
import { points, plan, code } from './load.mjs';
const G = {}; for (const t of points) for (const p of t.list) (G[p.skill] ||= new Set()).add(code(t.syl, t.grade));
for (const l of plan()) if (process.argv.length < 3 || process.argv.includes(l.id)) console.log(l.id + ': ' + l.Teaches.split(' ').map(s => s + '[' + [...G[s]].join(',') + ']').join(' '));
