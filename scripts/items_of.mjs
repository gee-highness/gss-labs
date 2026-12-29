// Every item of a lab that needs checking: id -> { lab, kind, text, answer, recalculated }.
// recalculated = the answer is a sum that scripts/test_answers.mjs works again on its own.
import { expand } from './words.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

export const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
const worked = want => want !== null && want !== undefined && want.s === undefined;

// a mission's follow-up answer that is a fact, not a sum, needs a source like any other claim
function withFacts(dir, out) {
  const missions = [join(dir, 'ui/missions.js'), join(dir, 'apps/desktop/ui/missions.js')].find(existsSync) || '';
  if (existsSync(missions)) {
    const all = {}, stub = new Proxy({}, { get: () => () => ({}) });
    vm.runInNewContext(readFileSync(missions, 'utf8'), { window: { WAY: stub }, WAY: stub, WORDS: {}, MISSION: { add: (id, m) => { all[id] = m; }, list: () => all } });
    for (const [id, m] of Object.entries(all)) if (m.fact) out.set(`fact:${id}:${hash(m.ask + '|' + m.options[m.answer])}`, { lab: id, kind: 'mission follow-up', text: m.ask, answer: m.options[m.answer], recalculated: false });
  }
  // facts said by the everyday missions
  const list = [join(dir, 'ui/everyday-list.js'), join(dir, 'apps/desktop/ui/everyday-list.js')].find(existsSync);
  if (list) vm.runInNewContext(readFileSync(list, 'utf8'), { EVERYDAY: { add: m => { if (m.fact) out.set(`fact:everyday-${m.id}:${hash(m.fact)}`, { lab: 'everyday ' + m.id, kind: 'everyday mission', text: m.goal, answer: m.fact, recalculated: false }); } } });
  return out;
}
export async function itemsOf(dir) {
  if (existsSync(join(dir, 'scripts/items.mjs'))) return withFacts(dir, await (await import(pathToFileURL(join(dir, 'scripts/items.mjs')))).items(hash));
  const { CL, ML, PL } = await import(pathToFileURL(join(dir, 'scripts/load.mjs')));
  const K = CL || ML || PL, out = new Map();
  const add = (id, lab, kind, text, answer = '', recalculated = false) => out.set(id, { lab, kind, text, answer, recalculated });
  const tests = async name => { const f = join(dir, 'tests', name + '.mjs'); return existsSync(f) ? (await import(pathToFileURL(f))).default : null; };
  for (const l of K.labs) {
    const t = await tests(l.id);
    add('lesson:' + l.id, l.title, 'lesson', l.steps.join(' '));
    if (l.safety) add(`safety:${l.id}:${hash(l.safety)}`, l.title, 'safety', l.safety);
    l.q.forEach((q, i) => add(`q:${l.id}:${hash(q.q + '|' + q.a)}`, l.title, 'question', q.q, q.a, worked(t?.a?.[i])));
    l.cp.forEach((c, i) => add(`cp:${l.id}:${hash(JSON.stringify(c))}`, l.title, 'checkpoint', `${c[0]} (other choices: ${c[1].slice(1).join(' / ')})`, c[1][0], worked(t?.cp?.[i])));
  }
  // parts of the long practice-paper questions
  const papers = await tests('papers');
  (K.extra || []).forEach((x, i) => x.parts.forEach((p, j) => add(`paper:${x.id}:${hash(p.q + '|' + p.g.join(';'))}`, x.title, 'long question', `${x.intro} ${p.q}`, p.g.at(-1).replace(/^Answer: /, ''), worked(papers?.[i]?.[j]))));
  // screens of the youngest level (explorers)
  const sets = join(dir, 'ui/explorers/sets.js');
  if (existsSync(sets)) { const win = {}; win.window = win; win.XLAB = (id, title, pic, list) => { for (const [k, name, , screens] of list) for (const s of screens) add(`x:${id}.${k}:${hash(JSON.stringify(s))}`, `${title}: ${name}`, 'ages 5 to 9', `${s[1]} Grown-up: ${s[2]} Choices: ${(s[4] || []).join(', ')}`, s[5] || ''); }; vm.runInNewContext(expand(readFileSync(sets, 'utf8')), win); }
  withFacts(dir, out);
  return out;
}
