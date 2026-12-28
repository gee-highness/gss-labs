// Every lesson, safety line and question needs a source record in <lab>/docs/CHECKS.tsv:
//   id <tab> confirmed|unconfirmed <tab> url <tab> quote <tab> url <tab> quote [more pairs]
// confirmed = two pages from different sites, one of them primary, each holding the quoted words.
// Run: node scripts/check_sources.mjs <lab folder> [--add] [--online]
//   --add     lists new items as unconfirmed   --online  opens every page and looks for the quote
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = resolve(process.argv[2] || ''), file = join(dir, 'docs/CHECKS.tsv');
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
let items;
if (existsSync(join(dir, 'scripts/items.mjs'))) items = (await import(pathToFileURL(join(dir, 'scripts/items.mjs')))).items(hash);
else {
  const { CL, ML, PL } = await import(pathToFileURL(join(dir, 'scripts/load.mjs')));
  items = new Set();
  for (const l of (CL || ML || PL).labs) {
    items.add('lesson:' + l.id);
    if (l.safety) items.add(`safety:${l.id}:${hash(l.safety)}`);
    for (const q of l.q) items.add(`q:${l.id}:${hash(q.q + '|' + q.a)}`);
    for (const c of l.cp) items.add(`cp:${l.id}:${hash(JSON.stringify(c))}`);
  }
  // screens of the youngest level (explorers)
  if (existsSync(join(dir, 'ui/explorers/sets.js'))) { const win = {}; win.window = win; win.XLAB = (id, t, pic, sets) => { for (const [k, , , screens] of sets) for (const s of screens) items.add(`x:${id}.${k}:${hash(JSON.stringify(s))}`); }; vm.runInNewContext(readFileSync(join(dir, 'ui/explorers/sets.js'), 'utf8'), win); }
  // parts of the long practice-paper questions
  for (const x of (CL || ML || PL).extra || []) for (const p of x.parts) items.add(`paper:${x.id}:${hash(p.q + '|' + p.g.join(';'))}`);
}
const head = '# id\tstatus\turl\tquote\turl\tquote\n';
const rows = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('\t')) : [];
if (process.argv.includes('--add')) {
  const have = new Set(rows.map(r => r[0]));
  const all = rows.filter(r => items.has(r[0])).concat([...items].filter(i => !have.has(i)).map(i => [i, 'unconfirmed']));
  writeFileSync(file, head + all.sort((a, b) => a[0] < b[0] ? -1 : 1).map(r => r.join('\t')).join('\n') + '\n');
  rows.splice(0, rows.length, ...all);
}
// Official bodies and laws.
const PRIMARY = /(^|\.)(gov|gov\.uk|gov\.za|europa\.eu|who\.int|nist\.gov|rsc\.org|iupac\.org|nhs\.uk|cambridgeinternational\.org|examscouncil\.org\.sz)$|^pubchem\.ncbi\.nlm\.nih\.gov$/;
const site = u => new URL(u).hostname.replace(/^www\./, '').split('.').slice(-3).join('.');
let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
const plain = s => s.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').toLowerCase();
const pages = new Map();
const get = u => { try {
  const raw = execFileSync('curl', ['-sfL', ...(u.includes('publications.europa.eu') ? ['-H', 'Accept: application/xhtml+xml', '-H', 'Accept-Language: eng'] : []), '--retry', '3', '--retry-delay', '5', '-m', '90', '--compressed', '-A', 'Mozilla/5.0 (school content check)', u], { maxBuffer: 1 << 26 });
  return plain((raw.subarray(0, 5).toString() === '%PDF-' ? execFileSync('pdftotext', ['-', '-'], { input: raw, maxBuffer: 1 << 26 }) : raw).toString()); } catch { return ''; } };
const page = u => { if (!pages.has(u)) pages.set(u, get(u)); return pages.get(u); };
const seen = new Set(); let ok = 0;
for (const [id, status, ...rest] of rows) {
  const pairs = []; for (let i = 0; i < rest.length; i += 2) pairs.push([rest[i], rest[i + 1]]);
  if (seen.has(id)) fail('listed twice: ' + id);
  seen.add(id);
  if (!items.has(id)) fail('record for something that no longer exists: ' + id);
  if (status === 'unconfirmed') continue;
  if (status !== 'confirmed') { fail(id + ': unknown status ' + status); continue; }
  if (pairs.length < 2 || pairs.some(([u, q]) => !u || !q)) { fail(id + ': needs two pages and their quotes'); continue; }
  if (new Set(pairs.map(([u]) => site(u))).size < 2) fail(id + ': all pages are from one site');
  if (!pairs.some(([u]) => PRIMARY.test(new URL(u).hostname))) fail(id + ': no primary source');
  if (process.argv.includes('--online')) for (const [u, q] of pairs) if (!page(u).includes(plain(q))) fail(`${id}: "${q}" not found at ${u}`);
  ok++;
}
for (const i of items) if (!seen.has(i)) fail('no source record: ' + i);
console.log(`${items.size} items: ${ok} confirmed, ${items.size - ok} unconfirmed or missing`);
process.exit(bad ? 1 : 0);
