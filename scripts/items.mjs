// Everything in Genome Lab that needs a source record (see check_sources.mjs).
import { expand } from './words.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
export function items(hash) {
  const ui = new URL('../apps/desktop/ui/', import.meta.url);
  const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : stub, apply: () => stub });
  const win = { GLH: stub, console }; win.window = win; vm.createContext(win);
  for (const f of ['checkpoints', 'lessons-data', 'nsc-bank', 'exam-bio', 'exam-topics', 'points']) vm.runInContext(expand(readFileSync(new URL(f + '.js', ui), 'utf8')), win);
  const out = new Map(), add = (kind, id, x, lab, text, answer = '') => out.set(`${kind}:${id}${x === undefined ? '' : ':' + hash(JSON.stringify(x))}`, { lab, kind, text, answer, recalculated: false });
  for (const [lab, qs] of Object.entries(win.GL_CHECKPOINTS)) for (const q of qs) add('cp', lab, q, lab, `${q[0]} (other choices: ${q[1].slice(1).join(' / ')})`, q[1][0]);
  for (const l of win.GL_LESSONS) add('lesson', l.id, l, l.title, [...(l.steps || []), ...(l.qs || []).map(q => `Quiz: ${q.q} Answer: ${q.o ? q.o[q.a] : q.model || q.a}`)].join(' '));
  for (const q of win.GL_NSC) add('q', q.id, q.parts, `${q.grade} ${q.topic}`, `${q.title}. ${q.intro || ''}`, q.parts.map(p => `${p.n || ''} ${p.q} [${(p.g || [p.o?.[p.a] ?? p.a]).join('; ')}]`).join(' '));
  for (const [lab, k] of Object.entries(win.GL_KEYWORDS)) add('key', lab, k, lab, k.join(' '));
  // Little Explorers: one record for each screen.
  const ex = { XM: { waterings: (a, b) => a / b, total: a => a.reduce((x, y) => x + y, 0), steps: (a, b) => a / b, drops: (a, b) => a * b, years: (a, b) => a - b } };
  ex.XLAB = (id, title, pic, sets) => { for (const [k, name, , screens] of sets) for (const s of screens) out.set(`x:${id}.${k}:${hash(JSON.stringify(s))}`, { lab: `${title}: ${name}`, kind: 'ages 5 to 9', text: `${s[1]} Grown-up: ${s[2]} Choices: ${(s[4] || []).join(', ')}`, answer: s[5] || '', recalculated: false }); };
  vm.createContext(ex);
  for (const f of readdirSync(new URL('explorers/', ui)).filter(f => !['engine.js', 'pics.js', 'own.js'].includes(f))) vm.runInContext(expand(readFileSync(new URL('explorers/' + f, ui), 'utf8')), ex);
  return out;
}
