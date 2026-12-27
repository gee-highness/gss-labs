// Checks the bundled science data without the internet. Run: node scripts/test_data.mjs
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), J = p => JSON.parse(readFileSync(join(root, p), 'utf8'));
let bad = 0; const joined = []; const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const B = 'TCAG', AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const tr = s => { let o = ''; for (let i = 0; i + 2 < s.length; i += 3) o += AA[16 * B.indexOf(s[i]) + 4 * B.indexOf(s[i + 1]) + B.indexOf(s[i + 2])]; return o; };
const genes = J('crates/genome-data/data/genes.json').genes, by = Object.fromEntries(genes.map(g => [g.symbol, g]));
ok(Object.keys(by).length === genes.length, 'a gene appears twice');
ok(new Set(genes.map(g => g.uniprot)).size > genes.length - 5, 'many genes share a UniProt record');
for (const g of genes) {
  ok(tr(g.cds) === g.protein + '*', g.symbol + ': the DNA does not translate to the protein');
  ok(g.diseases.every(d => d.name), g.symbol + ': a disease with no name');
  ok(g.sources.some(s => s.url.includes('/' + g.uniprot + '/')), g.symbol + ': the UniProt link is not its own record');
}
// Genes whose symbol was once a nickname of another gene. Each was linked to the wrong protein before 2026-12-26.
for (const [s, a] of Object.entries({ ARSA: 'P15289', FLG: 'P20930', GCK: 'P35557', HTT: 'P42858', LIG1: 'P18858', PMP22: 'Q01453', HBB: 'P68871' })) ok(by[s]?.uniprot === a, s + ' must be UniProt ' + a);
const O = J('apps/desktop/ui/orthologs.json');
for (const [s, g] of Object.entries(O.genes)) {
  if (by[s]) ok(by[s].protein === g.human, s + ': the comparison uses a different human protein from the library');
  ok(g.orth.length >= 10, s + ': fewer than 10 species');
  for (const r of g.orth) {
    let same = 0, cov = 0; for (let i = 0; i < g.human.length; i++) { same += r.al[i] === g.human[i]; cov += r.al[i] !== '-'; }
    ok(r.al.length === g.human.length, `${s} ${r.sp}: alignment length`); ok(Math.abs(100 * same / g.human.length - r.pid) < 0.06, `${s} ${r.sp}: "same as human" is wrong`);
    ok(cov >= 0.7 * g.human.length, `${s} ${r.sp}: covers too little`); ok(O.species[r.sp], `${s} ${r.sp}: unknown species`);
  }
}
const pid = (s, sp) => O.genes[s].orth.find(r => r.sp === sp)?.pid;
ok(pid('HBB', 'mus_musculus') > 75 && pid('HBB', 'gallus_gallus') > 60, 'HBB is compared with the wrong globin');
for (const f of ['apps/desktop/ui/pack-organisms.json', 'crates/genome-data/data/evidence/pack.json']) for (const s of J(f).sections) ok(createHash('sha256').update(s.text).digest('hex') === s.sha256, f + ': checksum of ' + s.name);
// Small genomes: genes made of several pieces must join into one readable protein.
const comp = { A: 'T', C: 'G', G: 'C', T: 'A' };
for (const g of J('apps/desktop/ui/small_genomes.json').genomes) {
  const bin = Buffer.from(g.seq2bit_b64, 'base64'), at = i => 'ACGT'[(bin[i >> 2] >> ((i & 3) * 2)) & 3];
  const cut = ([a, b]) => { let o = ''; if (a <= b) for (let i = a; i <= b; i++) o += at(i - 1); else for (let i = a; i >= b; i--) o += comp[at(i - 1)]; return o; };
  for (const f of g.features) { ok(f[3] >= 1 && f[4] <= g.length && f[3] <= f[4], g.name + ' ' + f[1] + ': position');
    if (f[6] && f[0] === 'CDS' && !/fragment|interrupted|prophage/.test(f[2])) { const p = tr(f[6].map(cut).join('')); if (p.indexOf('*') !== p.length - 1) joined.push(g.accession + ' ' + f[1] + ' ' + f[2] + ' ' + p.indexOf('*') + '/' + p.length); } }
  if (g.accession === 'NC_045512.2') { const f = g.features.find(x => /ORF1ab/.test(x[2])); ok(f[6].map(cut).join('').length === 7097 * 3, 'ORF1ab must be 7,096 amino acids'); }
}
const T = J('crates/genome-data/data/evidence/src/trials.json');
for (const c of T.conditions) { ok(c.studies.length && c.studies.every(s => /^NCT\d{8}$/.test(s.nct) && s.title), c.label + ': trials'); ok(c.recruiting_south_africa <= c.recruiting_total, c.label + ': counts'); }
if (joined.length) console.log('Joined genes that stop early:', joined);
// A re-fetch once brought a broken chicken cytochrome c prediction; keep the reviewed record.
ok(pid('CYCS', 'gallus_gallus') > 80, 'chicken CYCS must be the reviewed UniProt sequence (P67881)');
// The web app's own copies: hotspot list (same as the Rust table) and the built-in species tree.
const win = { wasmStub: { loadGenome: async () => ({ call: req => ({ ok: req }) }) } }; new Function('window', 'localStorage', 'fetch', readFileSync(join(root, 'apps/desktop/ui/web-shim.js'), 'utf8').replace("await import('./genome-wasm.js')", 'await window.wasmStub'))(win, { getItem: () => null }, async f => ({ json: async () => J('apps/desktop/ui/' + f) }));
const inv = win.__TAURI__.core.invoke;
const hot = await inv('list_hotspots'), rust = [...readFileSync(join(root, 'crates/genome-data/src/hotspots.rs'), 'utf8').matchAll(/gene: "(\w+)", from: '(\w)', position: (\d+), to: '(\w)', note: "([^"]+)"/g)];
ok(rust.length === 6 && hot.length === 6, 'six hotspots in both tables');
for (const [, gene, from, n, to, text] of rust) {
  const h = hot.find(x => x.label === `${gene} ${from}${n}${to}`); ok(h && h.gene === gene && h.note === text, `${gene} ${from}${n}${to}: web and Rust tables differ`);
  if (h) { const cds = by[gene].cds, p = tr(cds.slice(0, h.pos) + h.base + cds.slice(h.pos + 1)); ok(by[gene].protein[n - 1] === from && p[n - 1] === to && Math.floor(h.pos / 3) === n - 1, h.label + ': the DNA change does not make this protein change'); }
}
const tree = s => inv('species_tree', { symbol: s }).then(r => r.tree, e => String(e));
const cycs = await tree('cycs'); ok(cycs.names[0] === 'Human' && cycs.names.length <= 12 && cycs.names.length >= 8, 'CYCS tree has 8 to 12 species');
for (const s of ['', 'NOPE', 'constructor']) ok(/Try CYCS, TP53/.test(await tree(s)), `"${s}" should name genes that work`);
for (const s of Object.keys(O.genes)) { const r = await tree(s); ok(typeof r === 'string' || (r.names.length <= 12 && r.seqs.every(q => !q.includes('-'))), s + ': bad tree request'); }

console.log(bad ? bad + ' problem(s)' : `data OK: ${genes.length} genes, ${Object.keys(O.genes).length} comparisons, ${T.conditions.length} trial topics`); process.exit(bad ? 1 : 0);
