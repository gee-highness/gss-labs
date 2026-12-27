// Everything in Genome Lab that needs a source record (see check_sources.mjs).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
export function items(hash) {
  const ui = new URL('../apps/desktop/ui/', import.meta.url);
  const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : stub, apply: () => stub });
  const win = { GLH: stub, console }; win.window = win; vm.createContext(win);
  for (const f of ['checkpoints', 'lessons-data', 'nsc-bank', 'exam-bio', 'exam-topics', 'points']) vm.runInContext(readFileSync(new URL(f + '.js', ui), 'utf8'), win);
  const out = new Set(), add = (kind, id, x) => out.add(`${kind}:${id}${x === undefined ? '' : ':' + hash(JSON.stringify(x))}`);
  for (const [lab, qs] of Object.entries(win.GL_CHECKPOINTS)) for (const q of qs) add('cp', lab, q);
  for (const l of win.GL_LESSONS) add('lesson', l.id, l);
  for (const q of win.GL_NSC) add('q', q.id, q.parts);
  for (const [lab, k] of Object.entries(win.GL_KEYWORDS)) add('key', lab, k);
  return out;
}
