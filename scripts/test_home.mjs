// What Home offers (shared/ui/home.js) and switching between people (shared/ui/people.js).
import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm';
const w = { KIT_APP: { key: 'gl' } }; const ctx = { window: w };
for (const f of ['home', 'people']) vm.runInNewContext(fs.readFileSync(new URL('../shared/ui/' + f + '.js', import.meta.url), 'utf8'), ctx);
const pool = 'abcdefghij'.split(''), pick = (...a) => JSON.parse(JSON.stringify(w.KIT_HOME.pick(...a)));
const one = pick('high', new Set(), '2026-1-1', pool);
assert.deepEqual(one, pick('high', new Set(), '2026-1-1', pool), 'same day and choice, same result');
assert.equal(new Set([one.main, ...one.next, one.puzzle]).size, 5);
assert.equal(pick('high', new Set(), '2026-1-1', pool, ['g']).main, 'g', 'a lab with a mission leads');
assert.notEqual(pick('high', new Set(), '2026-1-1', pool, ['zz']).main, 'zz', 'only if it suits the choice');
assert.ok(!pick('high', new Set(['a', 'b', 'c']), '2026-1-1', pool).next.includes('a'), 'tried labs come last');
assert.equal(pick('high', new Set(), '2026-1-1', []).main, null);

let full = false; const data = new Map();
const store = { get length() { return data.size; }, key: i => [...data.keys()][i], getItem: k => data.get(k) ?? null, removeItem: k => data.delete(k), setItem: (k, v) => { if (full) throw new Error('full'); data.set(k, String(v)); } };
const P = w.PEOPLE.make(store);
store.setItem('gl-checkpoints', '{"dna":1}'); store.setItem('gss-course', '{"s":"caps","g":"10"}'); store.setItem('gl-family-me', '{"name":"A","pin":{"hash":"x"}}');
const b = P.add('Ben'); assert.equal(P.use(b), true);
assert.equal(store.getItem('gl-checkpoints'), null); assert.equal(store.getItem('gss-course'), null); assert.deepEqual(JSON.parse(store.getItem('gl-family-me')), { pin: { hash: 'x' } }, 'the PIN stays with the device');
store.setItem('ml-progress', '{"x":1}');
full = true; assert.equal(P.use('p1'), false); full = false; assert.equal(store.getItem('ml-progress'), '{"x":1}', 'a failed save changes nothing');
assert.equal(P.use('p1'), true); assert.equal(store.getItem('gl-checkpoints'), '{"dna":1}', 'the first person keeps today’s progress'); assert.equal(store.getItem('ml-progress'), null);
console.log('home ok');
