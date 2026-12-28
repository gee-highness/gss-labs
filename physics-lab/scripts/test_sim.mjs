// The engine against textbook results worked here by hand. node physics-lab/scripts/test_sim.mjs
import assert from 'node:assert/strict';
import { PL } from './load.mjs';
const { motion, circuit, trace } = PL.sim, near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${a} is not ${b}`), end = a => a[a.length - 1];
// constant acceleration: s = ut + at²/2, v = u + at
let r = motion({ v: 5, accel: () => 2, T: 4 }); near(end(r.x), 36); near(end(r.v), 13);
// thrown up at 20 m/s: top at u²/2g after u/g seconds
r = motion({ v: 20, accel: () => -9.8, T: 10, stop: (t, x, v) => v <= 0 }); near(end(r.x), 400 / 19.6, 1e-4); near(end(r.t), 20 / 9.8, 1e-4);
// drag proportional to speed squared settles at sqrt(g/k)
r = motion({ accel: (t, x, v) => 9.8 - 0.004 * v * Math.abs(v), T: 60 }); near(end(r.v), Math.sqrt(9.8 / 0.004));
// spring: period 2π√(m/k), so after one period it is back
r = motion({ x: 1, accel: (t, x) => -4 * x, T: Math.PI, dt: 0.001 }); near(end(r.x), 1); near(end(r.v), 0);
assert.throws(() => motion({ accel: () => 0, T: 1e9 }), /too many/);
// 12 V across 4 Ω
let c = circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 12 }, { id: 'R', type: 'R', a: 'p', b: 'n', value: 4 }]); near(c.i.R, 3); near(c.i.V, -3);
// series 2 Ω + 4 Ω, then parallel 6 Ω ∥ 3 Ω = 2 Ω
c = circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 12 }, { id: 'a', type: 'R', a: 'p', b: 'm', value: 2 }, { id: 'b', type: 'R', a: 'm', b: 'n', value: 4 }]); near(c.i.a, 2); near(c.v.m, 8);
c = circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 6 }, { id: 'a', type: 'R', a: 'p', b: 'n', value: 6 }, { id: 'b', type: 'R', a: 'p', b: 'n', value: 3 }]); near(-c.i.V, 3);
// unbalanced bridge, worked by node voltages: 10 V, arms 1,2 (left) and 3,4 (right), 5 Ω across
c = circuit([{ id: 'V', type: 'V', a: 't', b: 'g', value: 10 }, { id: 'r1', type: 'R', a: 't', b: 'l', value: 1 }, { id: 'r2', type: 'R', a: 'l', b: 'g', value: 2 }, { id: 'r3', type: 'R', a: 't', b: 'r', value: 3 }, { id: 'r4', type: 'R', a: 'r', b: 'g', value: 4 }, { id: 'r5', type: 'R', a: 'l', b: 'r', value: 5 }]);
near(c.i.r1, c.i.r2 + c.i.r5); near(c.i.r4, c.i.r3 + c.i.r5); near((c.v.l - c.v.r) / 5, c.i.r5);
// a wire across a cell is a short circuit; a lamp behind an open switch carries nothing
assert.throws(() => circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 6 }, { id: 'w', type: 'wire', a: 'p', b: 'n' }]), /short/);
c = circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 6 }, { id: 'R', type: 'R', a: 'm', b: 'n', value: 6 }, { id: 's', type: 'open', a: 'p', b: 'm' }]); near(c.i.R, 0);
// diode: (5 − 2) / 150 = 20 mA forwards, nothing backwards
c = circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 5 }, { id: 'R', type: 'R', a: 'p', b: 'm', value: 150 }, { id: 'D', type: 'D', a: 'm', b: 'n', value: 2 }]); near(c.i.D, 0.02);
c = circuit([{ id: 'V', type: 'V', a: 'p', b: 'n', value: 5 }, { id: 'R', type: 'R', a: 'p', b: 'm', value: 150 }, { id: 'D', type: 'D', a: 'n', b: 'm' }]); near(c.i.D, 0);
// mirror at 45° turns a ray through 90°
let t = trace([0, 0], [1, 0], [{ type: 'mirror', p: [4, -1], q: [6, 1] }]); near(t.dir[0], 0); near(t.dir[1], 1);
// Snell: air to glass at 30° gives asin(sin30 / 1.5)
const s = Math.sin(Math.PI / 6), face = { type: 'face', p: [-10, 0], q: [10, 0], n1: 1, n2: 1.5 }; // n1 is left of p→q: air above, glass below
t = trace([-s, Math.cos(Math.PI / 6)], [s, -Math.cos(Math.PI / 6)], [face]); near(t.dir[0], s / 1.5); assert.deepEqual(t.events, ['refract']);
// glass to air at 45° is past the critical angle of 41.8°
t = trace([-1, -1], [1, 1], [face]); assert.deepEqual(t.events, ['total']); near(t.dir[1], -Math.SQRT1_2);
// thin lens f = 10: a ray parallel to the axis passes through the focus
t = trace([-5, 2], [1, 0], [{ type: 'lens', p: [0, 5], q: [0, -5], f: 10 }]); near(t.points[1][1] + 10 * t.dir[1] / t.dir[0], 0);
// object 30 cm away: image 15 cm behind, half size upside down
const lens = { type: 'lens', p: [0, 20], q: [0, -20], f: 10 }, ys = [0.1, -0.2].map(m => { const q = trace([-30, 4], [1, m], [lens]); return q.points[1][1] + 15 * q.dir[1] / q.dir[0]; }); near(ys[0], -2); near(ys[1], -2);
console.log('engine OK');
