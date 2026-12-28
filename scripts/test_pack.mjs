// node scripts/test_pack.mjs: a built and signed pack has every file, matching hashes, and the app accepts it.
// Keys are made here and thrown away. Needs minisign and cargo.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildPack, number, sign, testKeys } from './build_pack.mjs';

const dir = mkdtempSync(join(tmpdir(), 'pack-'));
const src = join(dir, 'app'), out = join(dir, 'out');
mkdirSync(join(src, 'labs'), { recursive: true });
const files = { 'index.html': '<p>hi</p>', 'labs/a.js': 'a()', 'labs/b.js': 'a()' };
for (const [p, body] of Object.entries(files)) writeFileSync(join(src, p), body);

const m = buildPack({ subject: 'math', channel: 'test', number: 202601020304, src, out, changes: 'Fixed a sum' });
assert.deepEqual(m.files.map(f => f.path), Object.keys(files));
for (const f of m.files) {
  const stored = readFileSync(join(out, 'files', f.sha256));
  assert.equal(createHash('sha256').update(stored).digest('hex'), f.sha256);
  assert.equal(stored.toString(), files[f.path]);
  assert.equal(f.size, stored.length);
}
assert.equal(number(new Date(Date.UTC(2026, 0, 2, 3, 4))), 202601020304);
assert.throws(() => buildPack({ subject: 'art', channel: 'test', number: 1, src, out }), /subject/);
assert.throws(() => buildPack({ subject: 'math', channel: 'beta', number: 1, src, out }), /channel/);

const key = testKeys(dir);
sign(join(out, 'math/test/manifest.json'), key.secret);
const answer = execFileSync('cargo', ['run', '-q', '-p', 'lab-update', '--example', 'check_pack', '--', out, 'math', 'test', key.public], { encoding: 'utf8' });
assert.match(answer, /accepted 202601020304 3 files/);
rmSync(dir, { recursive: true });
console.log('pack: every file is there with its hash, and the app accepts it');
