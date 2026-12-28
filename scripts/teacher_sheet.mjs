// One tick sheet for each lab of everything not yet checked: a CSV for Google Sheets and a page to print.
// Run: node scripts/teacher_sheet.mjs   (writes docs/teacher/)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(root, 'docs/teacher');
const LABS = { genome: ['.', 'Genome Lab'], math: ['math-lab', 'Math Lab'], physics: ['physics-lab', 'Physics Lab'], chemistry: ['chemistry-lab', 'Chemistry Lab'], geography: ['geography-lab', 'Geography Lab'] };
// each lab is read in its own process: the labs share global names
if (process.argv[2]) {
  const { itemsOf } = await import('./items_of.mjs'), [dir, name] = LABS[process.argv[2]];
  const items = await itemsOf(join(root, dir));
  const open = new Set(readFileSync(join(root, dir, 'docs/CHECKS.tsv'), 'utf8').split('\n').map(l => l.split('\t')).filter(c => c[1] === 'unconfirmed' || c[1] === 'advice' || c[1] === 'activity').map(c => c[0]));
  const first = k => k === 'safety' ? 0 : 1, rows = [...items].filter(([id]) => open.has(id)).sort(([, a], [, b]) => first(a.kind) - first(b.kind) || String(a.lab || '').localeCompare(String(b.lab || '')));
  const clean = v => String(v).replace(/\s+/g, ' ').trim();
  // a cell starting with = + - @ would run as a formula in a spreadsheet
  const csv = v => { let s = clean(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const html = v => clean(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  writeFileSync(join(out, process.argv[2] + '.csv'), '﻿' + [['Lab', 'Type', 'Text', 'Answer', 'Right', 'Wrong', 'What is wrong', 'ID'], ...rows.map(([id, i]) => [i.lab || '', i.kind, i.text, i.answer, '', '', '', id])].map(r => r.map(csv).join(',')).join('\r\n') + '\r\n');
  writeFileSync(join(out, process.argv[2] + '.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${name}: check sheet</title>
<style>body{font:11pt/1.35 system-ui,sans-serif;margin:12mm;color:#111;background:#fff}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:4px 6px;text-align:left;vertical-align:top}thead{display:table-header-group}tr{break-inside:avoid}.box{width:3em}.note{width:22%}@page{size:A4 landscape;margin:10mm}</style>
<h1>${name}: check sheet</h1><p>${rows.length} items not yet checked. Safety lines come first. Tick Right or Wrong. Sums that the tests work again are left out.</p><p>Checked by: ______________ Date: __________</p>
<table><thead><tr><th>Lab and type</th><th>Text</th><th>Answer</th><th class="box">Right</th><th class="box">Wrong</th><th class="note">What is wrong</th></tr></thead><tbody>
${rows.map(([, i]) => `<tr><td>${html(i.lab || '')}<br><small>${html(i.kind)}</small></td><td>${html(i.text)}</td><td>${html(i.answer)}</td><td></td><td></td><td></td></tr>`).join('\n')}
</tbody></table></html>\n`);
  console.log(`${name}: ${rows.length} rows`);
} else {
  mkdirSync(out, { recursive: true });
  for (const k in LABS) process.stdout.write(execFileSync('node', [fileURLToPath(import.meta.url), k]));
}
