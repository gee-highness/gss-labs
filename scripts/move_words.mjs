// Moves the words of the lessons and questions out of the code into content/<subject>.json, one key per text,
// so that a teacher's fix changes words and never code. Code keeps the drawings and the sums.
// Run after adding content: npm i --no-save acorn acorn-walk && node scripts/move_words.mjs && node scripts/words.mjs all
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT, root } from './words.mjs';

/** Is this text something a person reads, rather than a name, a style or a drawing instruction? */
export function isWords(v) {
  const t = v.trim();
  if ((t.match(/\p{L}{2,}/gu) || []).length < 2 || !/\s/.test(t)) return false;
  if (/^(<|[.#\[]|https?:|data:|[MmLl]\s?-?\d)/.test(t)) return false;
  if (/^\d+(\.\d+)?(px|rem|em|%)\s/.test(t) || /(^|;)\s*[a-z-]+\s*:\s*[^ ;][^;]*;/.test(t)) return false;
  return true;
}

// values of these properties name things for the program
const TECHNICAL = new Set(['class', 'className', 'style', 'cssText', 'type', 'id', 'd', 'font', 'fill', 'stroke', 'viewBox', 'transform', 'points', 'href', 'src', 'rel', 'name', 'for', 'key']);
const LOGIC = new Set(['querySelector', 'querySelectorAll', 'closest', 'matches', 'getElementById', 'createElement', 'addEventListener', 'includes', 'indexOf', 'startsWith', 'endsWith', 'split', 'replace', 'replaceAll', 'test', 'match', 'getItem', 'setItem']);
const nameOf = n => n?.name ?? n?.value;

function places(source) {
  const require = createRequire(import.meta.url), acorn = require('acorn'), walk = require('acorn-walk');
  const found = [], used = new Set(); // texts the program compares with or looks up by must stay as they are
  walk.fullAncestor(acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'script' }), (node, _, ancestors) => {
    if (node.type === 'Property' && typeof node.key.value === 'string') used.add(node.key.value); // the walk does not visit plain keys
    const text = node.type === 'Literal' && typeof node.value === 'string' ? node.value : node.type === 'TemplateLiteral' && !node.expressions.length ? node.quasis[0].value.cooked : null;
    if (text === null || !isWords(text)) return;
    const up = ancestors.at(-2);
    const logic = (up.type === 'Property' && up.key === node) || (up.type === 'BinaryExpression' && ['===', '!==', '==', '!=', 'in'].includes(up.operator)) || up.type === 'SwitchCase'
      || (up.type === 'MemberExpression' && up.property === node) || (up.type === 'CallExpression' && up.arguments.includes(node) && LOGIC.has(up.callee.property?.name ?? up.callee.name));
    if (logic) return used.add(text);
    if ((up.type === 'Property' && TECHNICAL.has(nameOf(up.key))) || up.type === 'ExpressionStatement' || up.type === 'TaggedTemplateExpression') return;
    found.push({ start: node.start, end: node.end, text });
  });
  return found.filter(f => !used.has(f.text)).sort((a, b) => a.start - b.start);
}

/** Replaces each text with WORDS['subject.n']; `words` (key -> text) is added to. */
export function moveWords(source, subject, words) {
  const keys = new Map(Object.entries(words).map(([k, v]) => [v, k]));
  let next = Math.max(0, ...Object.keys(words).map(k => Number(k.split('.')[1]))) + 1;
  let out = '', at = 0;
  for (const p of places(source)) {
    let k = keys.get(p.text);
    if (!k) { k = `${subject}.${next++}`; keys.set(p.text, k); words[k] = p.text; }
    out += source.slice(at, p.start) + `WORDS['${k}']`;
    at = p.end;
  }
  return out + source.slice(at);
}

export function contentFiles(subject) {
  const { dir, files } = CONTENT[subject], ui = join(root, dir);
  return files.flatMap(f => {
    const [folder, pattern] = f.includes('/') ? f.split('/') : ['', f];
    const match = new RegExp('^' + pattern.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$');
    return existsSync(join(ui, folder)) ? readdirSync(join(ui, folder)).filter(n => match.test(n) && !['engine.js', 'pics.js', 'own.js'].includes(n)).sort().map(n => join(ui, folder, n)) : [];
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const subject of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(CONTENT)) {
    const file = join(root, 'content', subject + '.json');
    const words = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
    const before = Object.keys(words).length;
    for (const f of contentFiles(subject)) {
      const source = readFileSync(f, 'utf8'), moved = moveWords(source, subject, words);
      if (moved !== source) writeFileSync(f, moved);
    }
    writeFileSync(file, JSON.stringify(words, null, 1) + '\n');
    console.log(`${subject}: ${Object.keys(words).length - before} texts moved, ${Object.keys(words).length} in all`);
  }
}
