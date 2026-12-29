// Writes <app>/ui/cards-list.js: one fact card for each fact marked confirmed in that app's register, and nothing else.
// Run: node scripts/make_cards.mjs <lab folder> [--check]   (--check fails if the file is not what the register gives)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { itemsOf } from './items_of.mjs';

const dir = resolve(process.argv[2] || '.'), ui = [join(dir, 'apps/desktop/ui'), join(dir, 'ui')].find(existsSync), out = join(ui, 'cards-list.js');
const items = await itemsOf(dir);
// a name people know, else the web address
const NAMES = [['noaa.gov', 'NOAA'], ['nasa.gov', 'NASA'], ['who.int', 'World Health Organization'], ['nhs.uk', 'NHS'], ['medlineplus.gov', 'MedlinePlus'], ['genome.gov', 'US Genome Research Institute'], ['ncbi.nlm.nih.gov', 'US National Library of Medicine'], ['cdc.gov', 'US Centers for Disease Control'], ['nist.gov', 'NIST'], ['rsc.org', 'Royal Society of Chemistry'], ['iupac.org', 'IUPAC'], ['usgs.gov', 'US Geological Survey'], ['energy.gov', 'US Department of Energy'], ['un.org', 'United Nations'], ['undrr.org', 'UN Office for Disaster Risk Reduction'], ['cambridgeinternational.org', 'Cambridge International'], ['doh.wa.gov', 'Washington State Department of Health'], ['epa.gov', 'US Environmental Protection Agency'], ['gov.za', 'Government of South Africa'], ['london-fire.gov.uk', 'London Fire Brigade'], ['nih.gov', 'US National Institutes of Health'], ['nrc.gov', 'US Nuclear Regulatory Commission'], ['weather.gov', 'US National Weather Service']];
const source = u => { const h = new URL(u).hostname.replace(/^www\./, ''); return (NAMES.find(([d]) => h === d || h.endsWith('.' + d)) || [0, h])[1]; };
const cards = {};
for (const line of readFileSync(join(dir, 'docs/CHECKS.tsv'), 'utf8').split('\n')) {
  const [id, status, url] = line.split('\t'), it = items.get(id);
  if (!id.startsWith('fact:') || status !== 'confirmed' || !it) continue;
  const lab = id.split(':')[1], every = lab.startsWith('everyday-');
  cards[lab] = { q: every ? '' : it.text, a: it.answer, s: source(url) };
}
const text = '// Made by scripts/make_cards.mjs from docs/CHECKS.tsv. Do not edit.\nwindow.CARD_LIST = {\n' + Object.keys(cards).sort().map(k => JSON.stringify(k) + ': ' + JSON.stringify(cards[k])).join(',\n') + '\n};\n';
if (process.argv.includes('--check')) {
  if (!existsSync(out) || readFileSync(out, 'utf8') !== text) { console.log('FAIL', out, 'does not match the register. Run: node scripts/make_cards.mjs', process.argv[2]); process.exit(1); }
} else writeFileSync(out, text);
console.log(Object.keys(cards).length + ' cards: ' + out);
