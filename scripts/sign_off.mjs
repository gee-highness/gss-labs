// Record that a teacher has checked one lab:  node scripts/sign_off.mjs <subject> <lab id> <yyyy-mm-dd> ["name"]
// Give a name only if the teacher agreed to be named. Then, or in a build:  node scripts/sign_off.mjs <subject> --write <ui folder>
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIRS = { genome: '.', geography: 'geography-lab', math: 'math-lab', physics: 'physics-lab', chemistry: 'chemistry-lab' };
const labOf = id => id.split(':')[1].split('.')[0];

/** Changes whenever any word of the lab does. */
export function fingerprint(items, lab) {
  const own = [...items].filter(([id]) => labOf(id) === lab).map(([id, i]) => JSON.stringify([id, i.text, i.answer])).sort();
  return own.length ? createHash('sha256').update(own.join('\n')).digest('hex') : null;
}

export function signOff(record, items, lab, date, name) {
  const print = fingerprint(items, lab);
  if (!print) throw new Error('no such lab: ' + lab);
  if (!/^\d{4}-\d\d-\d\d$/.test(date || '')) throw new Error('give the date as yyyy-mm-dd');
  return { ...record, [lab]: { date, ...(name ? { name } : {}), fingerprint: print } };
}

/** The sign-offs that still hold, without the fingerprints. */
export function checked(record, items) {
  return Object.fromEntries(Object.entries(record).filter(([lab, s]) => s.fingerprint === fingerprint(items, lab)).map(([lab, { fingerprint: _, ...s }]) => [lab, s]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [subject, lab, ...rest] = process.argv.slice(2), root = join(fileURLToPath(import.meta.url), '../..');
  if (!Object.hasOwn(DIRS, subject)) throw new Error('unknown subject ' + subject);
  const file = join(root, DIRS[subject], 'docs/SIGNOFF.json');
  const record = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  const { itemsOf } = await import('./items_of.mjs'), items = await itemsOf(join(root, DIRS[subject]));
  if (lab === '--write') {
    const out = JSON.stringify(checked(record, items)).replace(/</g, '\\u003c');
    writeFileSync(join(rest[0], 'checked-data.js'), `window.GSS_CHECKED = ${out};\n`);
  } else {
    writeFileSync(file, JSON.stringify(signOff(record, items, lab, rest[0], rest[1]), null, 2) + '\n');
    console.log(`${subject} ${lab}: recorded`);
  }
}
