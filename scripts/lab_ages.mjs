// Which age band each lab serves, for building one app per age band later.
// little = Grades R-3, primary = 4-7, high = 8-12 and Forms 1-5, adult = after school.
// Made from the grades on each lab's questions. Run: node scripts/lab_ages.mjs <lab folder> [--write]
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
const dir = resolve(process.argv[2] || ''), file = join(dir, 'docs/AGES.json'), ui = join(dir, existsSync(join(dir, 'apps/desktop/ui')) ? 'apps/desktop/ui' : 'ui');
const band = g => g === 'U' ? 'adult' : /^\d+$/.test(g) && +g <= 7 ? 'primary' : 'high';
const out = {};
if (existsSync(join(dir, 'scripts/load.mjs'))) {
  const m = await import(pathToFileURL(join(dir, 'scripts/load.mjs')));
  for (const l of (m.CL || m.ML || m.PL).labs) out[l.id] = [...new Set(l.q.flatMap(q => q.grades.map(band)))].sort().reverse();
} else { // no questions with grades: take the grades of the syllabus topics that use each lab
  const win = {}; win.window = win; vm.runInNewContext(readFileSync(join(ui, 'topics.js'), 'utf8'), win);
  for (const [syl, grades] of Object.entries(win.GSS_TOPICS)) for (const [g, rows] of Object.entries(grades)) for (const [, , labs] of rows) for (const id of labs) out[id] = [...new Set([...(out[id] || []), syl === 'adult' ? 'adult' : band(g)])].sort().reverse();
}
const ex = join(ui, 'explorers');
if (existsSync(ex)) for (const f of readdirSync(ex).sort()) for (const m of readFileSync(join(ex, f), 'utf8').matchAll(/^XLAB\('([a-z0-9]+)'/gm)) out['explorers/' + m[1]] = ['little'];
const text = JSON.stringify(out, null, 1) + '\n';
if (process.argv.includes('--write')) writeFileSync(file, text);
else if (!existsSync(file) || readFileSync(file, 'utf8') !== text) { console.log('FAIL docs/AGES.json is out of date: run with --write'); process.exit(1); }
console.log(`ages OK: ${Object.keys(out).length} labs`);
