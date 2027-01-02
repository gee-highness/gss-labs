// Writes <app>/ui/cards-list.js, the fact cards, from <app>/docs/CARDS.tsv. A card is made only for a fact marked
// confirmed in the register, or for a sum that the tests work again (math and physics missions with a proof).
// Run: node scripts/make_cards.mjs <lab folder> [--check] [--pics <@twemoji/svg folder>]
//   fails if a confirmed fact has no sentence, or a sentence has nothing behind it, or (--check) a file is out of date.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { itemsOf } from './items_of.mjs';
import { missionsOf, workedKey } from './card_keys.mjs';

const dir = resolve(process.argv[2] || '.'), ui = [join(dir, 'apps/desktop/ui'), join(dir, 'ui')].find(existsSync);
const out = join(ui, 'cards-list.js'), picsFile = join(ui, 'card-pics.js');
const items = await itemsOf(dir), missions = missionsOf(dir);
// Windows checks files out with \r\n line ends
const read = f => readFileSync(f, 'utf8').replace(/\r/g, '');
// a name people know, else the web address
const NAMES = [['noaa.gov', 'NOAA'], ['nasa.gov', 'NASA'], ['who.int', 'World Health Organization'], ['nhs.uk', 'NHS'], ['medlineplus.gov', 'MedlinePlus'], ['genome.gov', 'US Genome Research Institute'], ['ncbi.nlm.nih.gov', 'US National Library of Medicine'], ['cdc.gov', 'US Centers for Disease Control'], ['nist.gov', 'NIST'], ['rsc.org', 'Royal Society of Chemistry'], ['iupac.org', 'IUPAC'], ['usgs.gov', 'US Geological Survey'], ['energy.gov', 'US Department of Energy'], ['un.org', 'United Nations'], ['undrr.org', 'UN Office for Disaster Risk Reduction'], ['cambridgeinternational.org', 'Cambridge International'], ['doh.wa.gov', 'Washington State Department of Health'], ['epa.gov', 'US Environmental Protection Agency'], ['gov.za', 'Government of South Africa'], ['london-fire.gov.uk', 'London Fire Brigade'], ['nih.gov', 'US National Institutes of Health'], ['nrc.gov', 'US Nuclear Regulatory Commission'], ['weather.gov', 'US National Weather Service']];
const source = u => { const h = new URL(u).hostname.replace(/^www\./, ''); return (NAMES.find(([d]) => h === d || h.endsWith('.' + d)) || [0, h])[1]; };
const fails = [], words = new Map(), cards = {};
for (const line of read(join(dir, 'docs/CARDS.tsv')).split('\n')) {
  if (!line || line[0] === '#') continue;
  const [key, sentence, pic] = line.split('\t');
  if (!sentence || !pic || words.has(key)) fails.push('bad or repeated line: ' + key); else words.set(key, [sentence, pic.split(' ')]);
}
const add = (key, lab, s) => { const w = words.get(key); if (!w) return; words.delete(key); cards[lab] = { t: w[0], p: w[1], s }; };
for (const line of read(join(dir, 'docs/CHECKS.tsv')).split('\n')) {
  const [id, status, url] = line.split('\t');
  if (!id.startsWith('fact:') || status !== 'confirmed' || !items.has(id)) continue;
  if (!words.has(id)) fails.push('confirmed fact with no card sentence: ' + id);
  add(id, id.split(':')[1], source(url));
}
// '' = worked out in this lesson; check_missions.cjs fails if a mission's proof does not hold
for (const [lab, m] of Object.entries(missions)) if (!m.fact && m.proof) add(workedKey(lab, m), lab, '');
for (const key of words.keys()) fails.push('sentence with no confirmed fact or worked sum behind it: ' + key);

// the picture of each lesson, on Home
const tiles = {};
for (const line of read(join(dir, 'docs/TILES.tsv')).split('\n')) if (line && line[0] !== '#') { const [id, pic] = line.split('\t'); tiles[id] = pic.split(' '); }
for (const [id, m] of Object.entries(missions)) if (!m.art && !tiles[id]) fails.push('lesson with no Home picture in docs/TILES.tsv: ' + id);
const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u, used = [...new Set(Object.values(cards).flatMap(c => c.p).concat(Object.values(tiles).flat()).filter(t => EMOJI.test(t)).map(t => t.replace(/\uFE0F/g, '')))].sort();
const text = '// Made by scripts/make_cards.mjs from docs/CARDS.tsv. Do not edit.\nwindow.CARD_LIST = {\n' + Object.keys(cards).sort().map(k => JSON.stringify(k) + ': ' + JSON.stringify(cards[k])).join(',\n') + '\n};\nwindow.TILE_LIST = ' + JSON.stringify(tiles) + ';\n';
const at = process.argv.indexOf('--pics');
if (at > 0) {
  const pics = {};
  for (const e of used) {
    const cp = [...e].map(c => c.codePointAt(0).toString(16)), file = [cp.join('-'), cp.concat('fe0f').join('-')].map(n => `${process.argv[at + 1]}/${n}.svg`).find(existsSync);
    if (file) pics[e] = readFileSync(file, 'utf8').replace(' xmlns="http://www.w3.org/2000/svg"', ''); else fails.push('no picture for ' + e);
  }
  writeFileSync(picsFile, '// Made by scripts/make_cards.mjs. Twemoji, CC BY 4.0.\nwindow.CARD_PICS=' + JSON.stringify(pics) + ';\n');
}
const have = existsSync(picsFile) ? read(picsFile) : '';
for (const e of used) if (!have.includes(JSON.stringify(e) + ':')) fails.push('picture not in card-pics.js (run with --pics): ' + e);
if (process.argv.includes('--check')) { if (!existsSync(out) || read(out) !== text) fails.push(out + ' is out of date: run node scripts/make_cards.mjs ' + process.argv[2]); }
else writeFileSync(out, text);
if (fails.length) { for (const f of fails) console.log('FAIL', f); process.exit(1); }
console.log(Object.keys(cards).length + ' cards: ' + out);
