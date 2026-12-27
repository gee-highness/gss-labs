// Loads the engine and every lab into Node (no screen), and reads the syllabus points.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const run = f => vm.runInThisContext(readFileSync(f, 'utf8'), { filename: f });
run(join(root, 'ui/engine.js'));
run(join(root, 'ui/tech.js'));
run(join(root, 'ui/geo.js'));
export const labFiles = readdirSync(join(root, 'ui/labs')).filter(f => f.endsWith('.js')).sort();
for (const f of labFiles) run(join(root, 'ui/labs', f));
if (existsSync(join(root, 'ui/papers.js'))) run(join(root, 'ui/papers.js'));
run(join(root, 'ui/proofs.js'));
export const ML = globalThis.ML;
export const points = readFileSync(join(root, 'docs/SYLLABUS_POINTS.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => { const [syl, grade, topic, list] = l.split('|'); return { syl, grade, topic, list: list.split(';').map(p => { const m = p.match(/^(.+) >(\w+)$/); if (!m) throw new Error('bad point: ' + p); return { text: m[1], skill: m[2] }; }) }; });
export const code = (syl, g) => syl === 'adult' ? 'U' : syl === 'egcse' ? 'E' : syl === 'igcse' ? 'I' : syl === 'add' ? 'A' : syl === 'lit' ? 'L' + g : syl === 'tm' ? 'T' + g : g;
export const plan = () => { const labs = []; for (const line of readFileSync(join(root, 'docs/BUILD_PLAN.md'), 'utf8').split('\n')) { const h = line.match(/^\*\*`([a-z0-9]+)` (.+)\*\*$/), m = line.match(/^- (Teaches|Model|Case|Traps): (.+)$/); if (h) labs.push({ id: h[1], title: h[2] }); if (m && labs.length) labs.at(-1)[m[1]] = m[2]; } return labs; };
