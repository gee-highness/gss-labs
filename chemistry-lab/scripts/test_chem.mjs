// The engine against textbook results worked here by hand. node chemistry-lab/scripts/test_chem.mjs
import assert from 'node:assert/strict';
import { CL } from './load.mjs';
const c = CL.chem, near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${a} is not ${b}`);
// formulas
assert.deepEqual(c.parse('Ca(OH)2').atoms, { Ca: 1, O: 2, H: 2 });
assert.deepEqual(c.parse('CuSO4·5H2O').atoms, { Cu: 1, S: 1, O: 9, H: 10 });
assert.deepEqual(c.parse('SO4^2-'), { atoms: { S: 1, O: 4 }, charge: -2 });
assert.deepEqual(c.parse('Fe³⁺'), { atoms: { Fe: 1 }, charge: 3 });
assert.deepEqual(c.parse('Al2(SO4)3').atoms, { Al: 2, S: 3, O: 12 });
for (const bad of ['', 'h2o', 'Xx', 'Ca(OH', 'H)2', '2']) assert.throws(() => c.parse(bad));
near(c.mass('H2O'), 18); near(c.mass('CaCO3'), 100); near(c.mass('CuSO4·5H2O'), 250); near(c.mass('NaCl', false), 22.990 + 35.45);
// balancing
assert.equal(c.balance('H2 + O2 -> H2O').text, '2 H₂ + O₂ → 2 H₂O');
assert.deepEqual(c.balance('C3H8 + O2 -> CO2 + H2O').coeffs, [1, 5, 3, 4]);
assert.deepEqual(c.balance('Al + HCl -> AlCl3 + H2').coeffs, [2, 6, 2, 3]);
assert.deepEqual(c.balance('MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O').coeffs, [1, 5, 8, 1, 5, 4]);
assert.deepEqual(c.balance('Zn + Cu^2+ -> Zn^2+ + Cu').coeffs, [1, 1, 1, 1]);
assert.throws(() => c.balance('H2 -> O2'), /one side/); assert.throws(() => c.balance('H2 + O2'), /reactants/); assert.throws(() => c.balance('C + O2 -> CO + CO2'), /more than one/);
// pH
near(c.pH({}), 7); near(c.pH({ sa: 0.01 }), 2); near(c.pH({ sb: 0.001 }), 11);
near(c.pH({ ca: 0.1, Ka: 1.8e-5 }), 2.875, 1e-3);
near(c.pH({ cb: 0.1, Kb: 1.8e-5 }), 11.125, 1e-3);
// titration: 25 cm³ of 0.1 acid with 0.125 base is neutral at 20 cm³; a weak acid ends above 7, a weak base below 7
near(c.titration({ kind: 'acid', c: 0.1, V: 25 }, 0.125, 20), 7, 1e-3);
assert.ok(c.titration({ kind: 'acid', c: 0.1, V: 25, K: 1.8e-5 }, 0.1, 25) > 8.5);
assert.ok(c.titration({ kind: 'base', c: 0.1, V: 25, K: 1.8e-5 }, 0.1, 25) < 5.5);
// half way to the end point of a weak acid, pH = pKa
near(c.titration({ kind: 'acid', c: 0.1, V: 25, K: 1.8e-5 }, 0.1, 12.5), -Math.log10(1.8e-5), 2e-3);
// equilibrium H2 + I2 = 2HI with Kc = 4 from 1 and 1: x = 0.5
let e = c.equilibrium([{ c: 1, nu: -1 }, { c: 1, nu: -1 }, { c: 0, nu: 2 }], 4); near(e.c[2], 1); near(e.c[0], 0.5);
assert.throws(() => c.equilibrium([{ c: 0, nu: -1 }, { c: 0, nu: 1 }], 1));
// names, both ways
const name = s => c.organic(s).name;
assert.equal(name({ kind: 'alkane', n: 4, branches: [[3, 1]] }), '2-methylbutane');
assert.equal(name({ kind: 'alkene', n: 4, pos: 3 }), 'but-1-ene');
assert.equal(name({ kind: 'alcohol', n: 3, pos: 2 }), 'propan-2-ol');
assert.equal(name({ kind: 'ketone', n: 3, pos: 2 }), 'propanone');
assert.equal(name({ kind: 'carboxylic acid', n: 2 }), 'ethanoic acid');
assert.equal(name({ kind: 'ester', n: 2, alkyl: 1 }), 'methyl ethanoate');
assert.equal(name({ kind: 'haloalkane', n: 2, halo: 'Br' }), 'bromoethane');
assert.equal(name({ kind: 'alkane', n: 5, branches: [[2, 1], [4, 1]] }), '2,4-dimethylpentane');
assert.equal(name({ kind: 'alkane', n: 6, branches: [[3, 2]] }), '3-ethylhexane');
assert.throws(() => c.organic({ kind: 'alkane', n: 4, branches: [[1, 1]] }), /longer/);
for (const [n, f] of [['2,2-dimethylpropane', 'C₅H₁₂'], ['but-2-ene', 'C₄H₈'], ['ethyne', 'C₂H₂'], ['ethanol', 'C₂H₆O'], ['ethyl ethanoate', 'C₄H₈O₂'], ['pentan-3-one', 'C₅H₁₀O'], ['butanal', 'C₄H₈O'], ['2-chloropropane', 'C₃H₇Cl']]) { const r = c.organic(c.fromName(n)); assert.equal(r.formula, f, n); assert.equal(r.name, n); }
assert.throws(() => c.fromName('banana'), /cannot read/);
// electron arrangement
assert.equal(c.config(20).shells.join(','), '2,8,8,2'); assert.equal(c.config(21).text, '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²'); assert.equal(c.config(29).text, '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹');
// shapes: the arms of a tetrahedron are 109.47° apart
const [a, b] = c.SHAPES['4,0'][2]; near(Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) * 180 / Math.PI, 109.4712, 1e-4);
console.log('engine OK');
