// Which age band each lab serves, for building one app per age band later.
// little = Grades R-3, primary = 4-7, high = 8-12 and Forms 1-5, adult = after school.
// Made from the grades on each lab's questions. Run: node scripts/lab_ages.mjs <lab folder> [--write]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
const dir = resolve(process.argv[2] || ''), file = join(dir, 'docs/AGES.json');
const m = await import(pathToFileURL(join(dir, 'scripts/load.mjs')));
const band = g => g === 'U' ? 'adult' : /^\d+$/.test(g) && +g <= 7 ? 'primary' : 'high';
const out = {};
for (const l of (m.CL || m.ML || m.PL).labs) out[l.id] = [...new Set(l.q.flatMap(q => q.grades.map(band)))].sort().reverse();
const sets = join(dir, 'ui/explorers/sets.js');
if (existsSync(sets)) { const win = {}; win.window = win; win.XLAB = id => { out['explorers/' + id] = ['little']; }; vm.runInNewContext(readFileSync(sets, 'utf8'), win); }
const text = JSON.stringify(out, null, 1) + '\n';
if (process.argv.includes('--write')) writeFileSync(file, text);
else if (!existsSync(file) || readFileSync(file, 'utf8') !== text) { console.log('FAIL docs/AGES.json is out of date: run with --write'); process.exit(1); }
console.log(`ages OK: ${Object.keys(out).length} labs`);
