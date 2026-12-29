// The slider ranges put beside number boxes (shared/ui/touch.js).
import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm';
const w = {}; vm.runInNewContext(fs.readFileSync(new URL('../shared/ui/touch.js', import.meta.url), 'utf8'), { window: w });
const range = (...a) => { const r = w.KIT_TOUCH.range(...a); return r && { ...r }; };
assert.deepEqual(range(30, 0, 90, 1), { lo: 0, hi: 90, step: 1 });
assert.deepEqual(range(150, 0, 10000000, 1), { lo: 0, hi: 600, step: 1 });
assert.deepEqual(range(-3, -10000, 10000, 1), { lo: -12, hi: 12, step: 1 });
assert.equal(range(1, 0, 3, 1), null);
assert.equal(range(5, undefined, undefined, 1), null);
assert.equal(range(5, '', 10, 1), null);
assert.deepEqual(range(0, 0, 100000, 1), { lo: 0, hi: 100, step: 1 });
assert.deepEqual(range(2.5, 0, 10, 1), { lo: 0, hi: 10, step: 0.1 });
assert.deepEqual(range(0.5, 0, 1, undefined), { lo: 0, hi: 1, step: 0.01 });
console.log('touch ok');
