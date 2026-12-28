// Loads the engine and every lab into Node (no screen), and reads the syllabus points and the plan.
import { expand } from '../../scripts/words.mjs';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const run = f => vm.runInThisContext(expand(readFileSync(f, 'utf8')), { filename: f });
run(join(root, 'ui/engine.js'));
run(join(root, 'ui/adult.js'));
run(join(root, 'ui/data.js'));
run(join(root, 'ui/chem.js'));
export const labFiles = readdirSync(join(root, 'ui/labs')).filter(f => f.endsWith('.js')).sort();
for (const f of labFiles) run(join(root, 'ui/labs', f));
if (existsSync(join(root, 'ui/papers.js'))) run(join(root, 'ui/papers.js'));
export const CL = globalThis.CL;
export const points = readFileSync(join(root, 'docs/SYLLABUS_POINTS.txt'), 'utf8').split(/\r?\n/).filter(l => l && l[0] !== '#').map(l => { const [syl, grade, topic, ...rest] = l.split('|'); return { syl, grade, topic, list: rest.join('|').split(';').map(p => { const m = p.match(/^(.+) >([a-z]+\.[a-z]+)$/); if (!m) throw new Error('bad point: ' + p); return { text: m[1], skill: m[2] }; }) }; });
export const code = (syl, g) => syl === 'adult' ? 'U' : syl === 'egcse' ? 'E' : syl === 'igcse' ? 'I' : g;
export const plan = () => { const labs = []; for (const line of readFileSync(join(root, 'docs/BUILD_PLAN.md'), 'utf8').split('\n')) { const h = line.match(/^\*\*`([a-z0-9]+)` (.+)\*\*$/), m = line.match(/^- (Teaches|Model|Check|Confirm|Traps): (.+)$/); if (h) labs.push({ id: h[1], title: h[2] }); if (m && labs.length) labs.at(-1)[m[1]] = m[2]; if (/^## Order/.test(line)) break; } return labs; };
// the worked sums on a "Check:" line: `expression` = number, joined by "and"
export const sums = line => [...line.matchAll(/`([^`]+)` = (-?[\d.]+(e-?\d+)?)/g)].map(m => ({ expr: m[1], want: m[2] }));
