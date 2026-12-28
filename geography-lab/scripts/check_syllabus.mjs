// Compares what each syllabus topic must teach (docs/SYLLABUS_POINTS.txt) with the words the app really shows.
// Finding a point proves only that it is mentioned, not that it is taught well. Not finding it proves it is missing.
// Run: node scripts/check_syllabus.mjs [--missing] [--write]   --write sets the ratings in topics.js from the result.
import { expand } from '../../scripts/words.mjs';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), ui = join(root, existsSync(join(root, 'apps/desktop/ui')) ? 'apps/desktop/ui' : 'ui');
const main = process.argv[1] === fileURLToPath(import.meta.url), found = [];
export const missingPoints = () => found;
const GOOD = 0.9, show = process.argv.includes('--missing');
const strip = s => s.replace(/^\s*\/\/.*$/gm, '').replace(/\\u([0-9a-f]{4})/gi, (_, c) => String.fromCharCode(parseInt(c, 16)));
// Questions do not teach: drop quiz, check and exam lists from a file before looking for words.
const noQuestions = s => { const re = /\b(?:qs|quiz|check|exams)\s*:\s*\[/g; let out = '', at = 0, m; while ((m = re.exec(s))) { let i = re.lastIndex, depth = 1, q = ''; for (; i < s.length && depth; i++) { const c = s[i]; if (q) { if (c === '\\') i++; else if (c === q) q = ''; } else if (c === "'" || c === '"' || c === '`') q = c; else if (c === '[') depth++; else if (c === ']') depth--; } out += s.slice(at, m.index); at = re.lastIndex = i; } return out + s.slice(at); };
const text = readdirSync(ui).filter(f => /^(labs.*|learn|lessons-.*|points|activity-.*|inherit|teacher)\.js$/.test(f)).map(f => noQuestions(strip(expand(readFileSync(join(ui, f), 'utf8'))))).join('\n').toLowerCase().replace(/\s+/g, ' ');
const window = {}; new Function('window', readFileSync(join(ui, 'topics.js'), 'utf8'))(window);
const T = window.GSS_TOPICS; let bad = 0, changed = 0; const fail = m => { bad++; console.log('FAIL', m); };
const need = new Map();
for (const line of readFileSync(join(root, 'docs/SYLLABUS_POINTS.txt'), 'utf8').split('\n')) if (line && line[0] !== '#') {
  const at = line.split('|'), key = at.slice(0, 3).join('|');
  if (need.has(key)) fail('listed twice: ' + key);
  need.set(key, at.slice(3).join('|').split(';').map(p => { const [name, find] = p.split('~'); return [name, new RegExp(/^\\b|^\(/.test(find || '') ? find : '\\b(?:' + (find || name).toLowerCase() + ')')]; }));
}
const sum = {};
for (const [syl, grades] of Object.entries(T)) for (const [g, rows] of Object.entries(grades)) for (const row of rows) {
  const key = [syl, g, row[0]].join('|'), pts = need.get(key); need.delete(key);
  if (!pts) { fail('no points listed for ' + key); continue; }
  const miss = pts.filter(([, re]) => !re.test(text)).map(([n]) => n); found.push({ syl, grade: g, topic: row[0], all: pts.map(p => p[0]), missing: miss });
  const got = pts.length - miss.length;
  const rate = !row[2].length ? 'N' : got / pts.length >= GOOD ? 'G' : 'P';
  const s = sum[syl + ' ' + g] ||= [0, 0, 0, 0, 0]; s['GPN'.indexOf(rate)]++; s[3] += got; s[4] += pts.length;
  if (rate !== row[1]) { if (main && process.argv.includes('--write')) { row[1] = rate; changed++; } else fail(`${key} is rated ${row[1]} but ${got} of ${pts.length} points are in the app, so it should be ${rate}`); }
  if (show && miss.length) console.log(`${rate} ${key} (${got}/${pts.length}) missing: ${miss.join(', ')}`);
}
for (const key of need.keys()) fail('points listed for a topic the app does not have: ' + key);
if (main) {
if (changed) { const f = join(ui, 'topics.js'); writeFileSync(f, readFileSync(f, 'utf8').split('\n')[0] + '\nwindow.GSS_TOPICS = ' + JSON.stringify(T) + ';\n'); console.log(changed, 'ratings changed'); }
console.log('syllabus grade: good, partly, not yet | points in the app');
for (const [k, s] of Object.entries(sum)) console.log(`${k}: ${s[0]}, ${s[1]}, ${s[2]} | ${s[3]} of ${s[4]} (${Math.round(100 * s[3] / s[4])}%)`);
console.log(bad ? bad + ' problem(s)' : 'syllabus OK'); process.exit(bad ? 1 : 0);
}
