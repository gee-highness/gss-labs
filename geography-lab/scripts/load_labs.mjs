// Runs the lab files without a screen, so scripts see every lab, checkpoint, lesson and exam question the app has.
import { expand } from '../../scripts/words.mjs';
import { readFileSync } from 'node:fs';
const ui = new URL('../ui/', import.meta.url), read = f => expand(readFileSync(new URL(f, ui), 'utf8'));
export function load() {
  const win = {}, labs = [], noop = () => ({});
  win.window = win; win.GEO = { h: noop, $: noop, note: noop, field: noop, num: noop, out: noop, canvas: noop, button: noop, table: noop, C: {} };
  new Function('window', read('checkpoints.js'))(win);
  win.GEO_LABS = labs; win.geoLab = (id, title, syl, build) => labs.push({ id, title, syl, build });
  const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => /^(models|unit|exam-long|exam-labs|labs-u-.*)\.js$|^labs-(?!u-).*\.js$/.test(f));
  for (const f of scripts) {
    if (/^labs-(?!u-)/.test(f)) { for (const m of read(f).matchAll(/geoLab\('([a-z0-9]+)', '([^']*)', \{ eswatini: '([^']*)', caps: '([^']*)' \}/g)) labs.push({ id: m[1], title: m[2], syl: { eswatini: m[3], caps: m[4] } }); continue; }
    new Function('window', `with (window) { ${read(f)} }`)(win);
  }
  return { win, labs, checkpoints: win.GEO_CHECKPOINTS, exams: win.GEO_UNIT_EXAMS, lessons: win.GEO_UNIT_LESSONS };
}
