// Everything in Geography Lab that needs a source record (see check_sources.mjs).
import { load } from './load_labs.mjs';
export function items(hash) {
  const { labs, checkpoints, exams, lessons } = load(), out = new Set();
  for (const l of labs) out.add('lab:' + l.id);
  for (const [lab, qs] of Object.entries(checkpoints)) for (const q of qs) out.add(`cp:${lab}:${hash(JSON.stringify(q))}`);
  for (const l of lessons) out.add(`lesson:${l.id}:${hash(JSON.stringify(l))}`);
  for (const q of exams) out.add(`q:${q.id}:${hash(JSON.stringify(q))}`);
  return out;
}
