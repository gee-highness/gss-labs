// Proves the build plan is complete: every official learning point the app lacks belongs to exactly one lab in docs/BUILD_PLAN.md,
// and every worked case in scripts/plan_cases.mjs is right. The same file works in Genome Lab and Geography Lab.
// Run: node scripts/check_plan.mjs            check
//      node scripts/check_plan.mjs --lab farming   what that lab still has to teach
//      node scripts/check_plan.mjs --write    rewrite docs/PLAN_POINTS.md
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { missingPoints } from './check_syllabus.mjs';
import { cases } from './plan_cases.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), arg = process.argv;
let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
const SHORT = { igcse: 'IG', egcse: 'EG' }, topics = new Map();
for (const t of missingPoints()) topics.set(`${SHORT[t.syl] || 'C' + t.grade} ${t.topic}`, t);
// Plan entries: "**`id` Title**" then "- Serves: C10 Topic; EG Topic [these / points only]".
const labs = [], text = readFileSync(join(root, 'docs/BUILD_PLAN.md'), 'utf8');
for (const line of text.split('\n')) {
  const h = line.match(/^\*\*`([a-z0-9]+)` (.+)\*\*$/), s = line.match(/^- Serves: (.+)$/);
  if (h) { if (labs.some(l => l.id === h[1])) fail(`${h[1]} is in the plan twice`); labs.push({ id: h[1], title: h[2], takes: new Map(), parts: 0 }); }
  if (s) {
    const lab = labs.at(-1); lab.parts++;
    for (const item of s[1].replace(/\.$/, '').split(';').map(x => x.trim())) {
      const m = item.match(/^(.*?)(?: \[(.+)\])?$/), t = topics.get(m[1]);
      if (!t) { fail(`${lab.id} serves a topic that does not exist: "${m[1]}"`); continue; }
      if (!m[2]) { if (t.owner) fail(`"${m[1]}" is given whole to both ${t.owner.id} and ${lab.id}`); t.owner = lab; continue; }
      for (const want of m[2].split(' / ')) {
        const hits = t.all.filter(p => p.toLowerCase().includes(want.trim().toLowerCase()));
        if (!hits.length) fail(`${lab.id}: "${m[1]}" has no point like "${want}"`);
        for (const p of hits) { (t.given ||= new Map()); if (t.given.has(p) && t.given.get(p) !== lab) fail(`"${p}" (${m[1]}) is given to both ${t.given.get(p).id} and ${lab.id}`); t.given.set(p, lab); }
      }
    }
  }
}
for (const l of labs) if (!l.parts) fail(`${l.id} has no "- Serves:" line`);
let points = 0;
for (const [name, t] of topics) for (const p of t.missing) {
  const lab = t.given?.get(p) || t.owner; points++;
  if (!lab) { fail(`nobody teaches "${p}" (${name})`); continue; }
  if (!lab.takes.has(name)) lab.takes.set(name, []); lab.takes.get(name).push(p);
}
for (const [what, got, want, tol = 1e-9] of cases) if (!(Math.abs(got - want) <= tol)) fail(`worked case ${what}: ${got}, the plan says ${want}`);
const block = l => [...l.takes].map(([t, ps]) => `- ${t}: ${ps.join('; ')}`).join('\n') || '- Nothing left: every point is in the app.';
const at = arg.indexOf('--lab');
if (at > 0) { const l = labs.find(l => l.id === arg[at + 1]); console.log(l ? `${l.id}: ${l.title}\n${block(l)}` : 'No such lab. Labs: ' + labs.map(l => l.id).join(', ')); process.exit(l ? 0 : 1); }
const out = '# What each planned lab must teach\n\nMade by `node scripts/check_plan.mjs --write` from `SYLLABUS_POINTS.txt`, `BUILD_PLAN.md` and the words now in the app. Do not edit by hand.\nIG = Cambridge IGCSE, EG = Eswatini EGCSE, C4 to C12 = CAPS and IEB grade. Points already in the app are left out.\n\n' + labs.map(l => `## \`${l.id}\` ${l.title}\n\n${block(l)}\n`).join('\n');
const file = join(root, 'docs/PLAN_POINTS.md');
if (arg.includes('--write')) writeFileSync(file, out);
else if (!existsSync(file) || readFileSync(file, 'utf8') !== out) fail('docs/PLAN_POINTS.md is out of date: run with --write');
console.log(bad ? bad + ' problem(s)' : `plan OK: ${points} missing points, each given to one of ${labs.length} labs; ${cases.length} worked cases right`); process.exit(bad ? 1 : 0);
