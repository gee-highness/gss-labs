// Puts the pictures used by Little Explorers into one file, so they work offline and look the same everywhere.
// Pictures: Twemoji 15 by Twitter and others, CC BY 4.0 (https://github.com/jdecked/twemoji).
// Use: npm pack @twemoji/svg@15.0.0 && tar xzf *.tgz && node scripts/make_explorer_pics.mjs <that>/package
import fs from 'fs';
import { expand } from './words.mjs';
const dir = process.argv[2], here = new URL('../' + (process.argv[3] || 'apps/desktop/ui/explorers') + '/', import.meta.url).pathname, seg = new Intl.Segmenter();
const used = new Set(), pics = {}, missing = [];
for (const f of fs.readdirSync(here).filter(f => !['pics.js', 'own.js'].includes(f) && f.endsWith('.js')))
  for (const g of seg.segment(expand(fs.readFileSync(here + f, 'utf8')))) if (/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u.test(g.segment)) used.add(g.segment.replace(/\uFE0F/g, ''));
for (const e of [...used].sort()) {
  const cp = [...e].map(c => c.codePointAt(0).toString(16)), file = [cp.join('-'), cp.concat('fe0f').join('-')].map(n => `${dir}/${n}.svg`).find(fs.existsSync)
    || (e.includes('\u200D') ? fs.readdirSync(dir).map(n => `${dir}/${n}`).find(n => n.slice(dir.length + 1, -4).split('-').filter(x => x !== 'fe0f').join('-') === cp.join('-')) : null);
  if (file) pics[e] = fs.readFileSync(file, 'utf8').replace(' xmlns="http://www.w3.org/2000/svg"', ''); else missing.push(e);
}
fs.writeFileSync(here + 'pics.js', '// Made by scripts/make_explorer_pics.mjs. Twemoji, CC BY 4.0.\nwindow.XPICS=' + JSON.stringify(pics) + ';\n');
console.log(Object.keys(pics).length, 'pictures; missing:', missing.join(' ') || 'none');
