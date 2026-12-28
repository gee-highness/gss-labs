// Marks what needs no source: sums the tests re-work, and safety lines that are only house rules.
// Only touches unconfirmed records. Run: node scripts/sort_checks.mjs <lab folder>
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { itemsOf } from './items_of.mjs';
// Read one by one: each states only what to do, or only says the screen is a model.
const ADVICE = { 'chemistry-lab': 'air energychange galvanic limiting shapes materials metallic rate separate solutions titration', 'physics-lab': 'cells circular conductors energyforms machines motorgen ohm semicon' };
const dir = resolve(process.argv[2] || ''), file = join(dir, 'docs/CHECKS.tsv'), items = await itemsOf(dir), advice = new Set((ADVICE[basename(dir)] || '').split(' '));
const out = readFileSync(file, 'utf8').split('\n').map(line => {
  const [id, status] = line.split('\t');
  if (status !== 'unconfirmed') return line;
  if (items.get(id)?.recalculated) return id + '\trecalculated';
  const [kind, lab] = id.split(':');
  return kind === 'safety' && advice.has(lab) ? id + '\tadvice' : line;
});
writeFileSync(file, out.join('\n'));
