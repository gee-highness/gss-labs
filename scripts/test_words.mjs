// node scripts/test_words.mjs: what moves into content/*.json, and what stays in the code.
// Needs acorn and acorn-walk (npm i --no-save acorn acorn-walk).
import assert from 'node:assert/strict';
import { moveWords } from './move_words.mjs';

const words = {};
const moved = moveWords(`const a = { title: 'Rounding numbers', id: 'round off', class: 'row primary', 'a key here': \`Type a number.\` };
if (x === 'keep this one') q.querySelector('div > p span');
f('Type a number.', 'Draw', 'M 0 0 L 4 4', '12px sans serif', 'color: red; margin: 0;', \`\${n} stays here\`);`, 'math', words);
assert.deepEqual(words, { 'math.1': 'Rounding numbers', 'math.2': 'Type a number.' });
assert.match(moved, /title: WORDS\['math\.1'\], id: 'round off', class: 'row primary', 'a key here': WORDS\['math\.2'\]/);
assert.match(moved, /f\(WORDS\['math\.2'\], 'Draw', 'M 0 0 L 4 4'/);
assert.match(moved, /x === 'keep this one'/);
assert.equal(moveWords(moved, 'math', words), moved, 'running again changes nothing');
moveWords(`g('A new sentence.')`, 'math', words);
assert.equal(words['math.3'], 'A new sentence.', 'old keys stay, new ones go on');
const again = moveWords(`o = ['add them up', 'take them away']; if (v === 'add them up') f(); t = { 'take them away': 1 };`, 'math', words);
assert.match(again, /o = \['add them up', 'take them away'\]/, 'a text the program compares with stays in the code, everywhere');
console.log('words: sentences move, code stays');
