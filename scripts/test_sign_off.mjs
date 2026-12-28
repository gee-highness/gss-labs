// node scripts/test_sign_off.mjs: a teacher's sign-off lasts only while the lab's words stay the same.
import assert from 'node:assert/strict';
import { fingerprint, checked, signOff } from './sign_off.mjs';

const items = new Map([['lesson:forces', { text: 'A force is a push.', answer: '' }], ['q:forces:ab', { text: 'Unit?', answer: 'newton' }], ['x:forces.1.a:cd', { text: 'Push', answer: '' }], ['lesson:forces-2', { text: 'Other lab', answer: '' }]]);
const signed = signOff({}, items, 'forces', '2026-01-05');
assert.deepEqual(checked(signed, items), { forces: { date: '2026-01-05' } });
assert.deepEqual(checked(signOff({}, items, 'forces', '2026-01-05', 'Ms D'), items), { forces: { date: '2026-01-05', name: 'Ms D' } });
for (const [id, change] of [['q:forces:ab', { answer: 'joule' }], ['x:forces.1.a:cd', { text: 'Pull' }]]) {
  const edited = new Map(items); edited.set(id, { ...items.get(id), ...change });
  assert.deepEqual(checked(signed, edited), {}, id);
}
const elsewhere = new Map(items); elsewhere.set('lesson:forces-2', { text: 'Changed', answer: '' });
assert.equal(Object.keys(checked(signed, elsewhere)).length, 1, 'another lab does not remove it');
assert.equal(fingerprint(new Map([...items].reverse()), 'forces'), fingerprint(items, 'forces'));
assert.throws(() => signOff({}, items, 'nothing', '2026-01-05'), /no such lab/);
assert.throws(() => signOff({}, items, 'forces', '5 Jan'), /date/);
console.log('sign-off: kept while the words are the same, gone when they change');
