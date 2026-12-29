// The missions of one app, and the key of a card for a sum that the tests work again.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { hash } from './items_of.mjs';
export function missionsOf(dir) {
  const file = [join(dir, 'ui/missions.js'), join(dir, 'apps/desktop/ui/missions.js')].find(existsSync), all = {}, stub = new Proxy({}, { get: () => () => ({}) });
  vm.runInNewContext(readFileSync(file, 'utf8'), { window: { WAY: stub }, WAY: stub, WORDS: {}, MISSION: { add: (id, m) => { all[id] = m; }, list: () => all } });
  return all;
}
export const workedKey = (lab, m) => `worked:${lab}:${hash(m.ask + '|' + m.options[m.answer])}`;
