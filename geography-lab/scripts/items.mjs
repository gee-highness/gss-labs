// Everything in Geography Lab that needs checking (see scripts/check_sources.mjs at the top of the repository).
import { load } from './load_labs.mjs';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { expand } from '../../scripts/words.mjs';
export function items(hash) {
  const { labs, checkpoints, exams, lessons } = load(), out = new Map();
  const add = (id, lab, kind, text, answer = '') => out.set(id, { lab, kind, text, answer, recalculated: false });
  for (const l of labs) add('lab:' + l.id, l.title, 'whole lab', 'Open the lab and check its words, figures and drawings.');
  for (const [lab, qs] of Object.entries(checkpoints)) for (const q of qs) add(`cp:${lab}:${hash(JSON.stringify(q))}`, lab, 'checkpoint', `${q[0]} (other choices: ${q[1].slice(1).join(' / ')})`, q[1][0]);
  for (const l of lessons) add(`lesson:${l.id}:${hash(JSON.stringify(l))}`, l.title, 'lesson', [...(l.notes || []), ...(l.quiz || []).map(q => `Quiz: ${q[0]} Answer: ${q[1]}`), l.short ? `${l.short.q} Model answer: ${l.short.model}` : ''].join(' '));
  for (const q of exams) add(`q:${q.id}:${hash(JSON.stringify(q))}`, q.lab, 'exam question', q.q, (q.ms || []).join('; '));
  // Little Explorers: one record for each screen.
  const ex = {}; ex.XLAB = (id, title, pic, sets) => { for (const [k, name, , screens] of sets) for (const s of screens) add(`x:${id}.${k}:${hash(JSON.stringify(s))}`, `${title}: ${name}`, 'ages 5 to 9', `${s[1]} Grown-up: ${s[2]} Choices: ${(s[4] || []).join(', ')}`, s[5] || ''); };
  vm.createContext(ex); vm.runInContext(expand(readFileSync(new URL('../ui/explorers/sets.js', import.meta.url), 'utf8')), ex);
  return out;
}
