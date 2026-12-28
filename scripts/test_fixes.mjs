// node scripts/test_fixes.mjs: accepted fixes are applied only when the old words still match, and never add markup.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { applyFixes } from './apply_fixes.mjs';

const root = mkdtempSync(join(tmpdir(), 'fixes-'));
mkdirSync(join(root, 'content')); mkdirSync(join(root, 'fixes/inbox'), { recursive: true });
writeFileSync(join(root, 'content/physics.json'), JSON.stringify({ 'physics.1': 'Mass is measured in newtons.', 'physics.2': 'A force is a push.', 'physics.3': 'x < 2' }, null, 2) + '\n');
const fix = (id, key, old, neu, extra = {}) => ({ id, subject: 'physics', key, old, new: neu, reason: 'why', number: 202601010000, ...extra });
writeFileSync(join(root, 'fixes/inbox/accepted.json'), JSON.stringify({ fixes: [
  fix('a1', 'physics.1', 'Mass is measured in newtons.', 'Mass is measured in kilograms.'),
  fix('a2', 'physics.2', 'A force is a shove.', 'A force is a push or a pull.'),
  fix('a3', '__proto__', '', 'x'),
  fix('a4', 'physics.2', 'A force is a push.', '<img src=x onerror=alert(1)>'),
  fix('a5', 'physics.3', 'x < 2', 'x < 3'),
  fix('a6', 'physics.1', 'whatever', 'y', { subject: '../etc' }),
] }));

const result = applyFixes(root);
const text = JSON.parse(readFileSync(join(root, 'content/physics.json'), 'utf8'));
assert.deepEqual(text, { 'physics.1': 'Mass is measured in kilograms.', 'physics.2': 'A force is a push.', 'physics.3': 'x < 3' });
assert.deepEqual(result.applied.map(f => f.id), ['a1', 'a5']);
assert.deepEqual(result.again.map(f => [f.id, f.why]), [['a2', 'the words have changed since'], ['a3', 'no such sentence'], ['a4', 'has markup'], ['a6', 'no such subject']]);
assert.deepEqual(result.subjects, ['physics']);
assert.deepEqual(JSON.parse(readFileSync(join(root, 'fixes/applied/physics.json'), 'utf8')), ['a1', 'a5']);
assert.deepEqual(readdirSync(join(root, 'fixes/inbox')), []);
assert.match(readFileSync(join(root, 'fixes/second-look.json'), 'utf8'), /a2/);
assert.deepEqual(applyFixes(root).applied, []);
rmSync(root, { recursive: true });
console.log('fixes: matching ones applied, the rest set aside for a second look');
