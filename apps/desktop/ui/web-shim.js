// Web/PWA shim: lets the desktop UI run in a browser. Offline teaching models run in WebAssembly
// (crates/genome-wasm); genes and the Evidence pack are plain files cached by the service worker.
// Online-only data (structures, cancer, drugs, ClinVar, live species) needs the desktop app.
(function () {
  if (window.__TAURI__) return;
  let wasm = null, genes = null, pack = null, offline = false;
  try { offline = localStorage.getItem('gl-offline') === '1'; } catch (e) {}
  const ready = (async () => {
    const m = await import('./genome-wasm.js');
    wasm = await m.loadGenome('genome.wasm');
  })();
  const api = async req => {
    await ready;
    const r = wasm.call(req);
    if (r.error !== undefined) throw r.error;
    return r.ok;
  };
  const getGenes = async () => genes || (genes = (await (await fetch('genes.json')).json()).genes);
  const getPack = async () => pack || (pack = await (await fetch('evidence-pack.json')).json());
  const info = () => ({ offline, files: 0, bytes: 0, bundled: 0 });
  // Same six entries as crates/genome-data/src/hotspots.rs; positions (from 0) are what its dna_change returns. test_data.mjs checks both.
  const HOTSPOTS = [
    ['KRAS', 'G12D', 34, 'A', "KRAS G12D: a very commonly reported change in several cancers; keeps the switch protein 'on'."],
    ['KRAS', 'G12V', 34, 'T', 'KRAS G12V: another common hotspot at the same position.'],
    ['KRAS', 'G13D', 37, 'A', 'KRAS G13D: a hotspot next to G12.'],
    ['TP53', 'R175H', 523, 'A', "TP53 R175H: a classic 'structural' hotspot in the tumour-suppressor protein."],
    ['TP53', 'R248Q', 742, 'A', 'TP53 R248Q: a hotspot in the DNA-binding region.'],
    ['TP53', 'R273H', 817, 'A', 'TP53 R273H: a hotspot that disturbs DNA contact.']
  ].map(([gene, change, pos, base, note]) => ({ gene, label: gene + ' ' + change, pos, base, note }));
  // Evolutionary Trees without the internet: the bundled orthologs, aligned to the human protein.
  const TREE_SPECIES = ['pan_troglodytes', 'mus_musculus', 'rattus_norvegicus', 'canis_lupus_familiaris', 'felis_catus', 'bos_taurus', 'gallus_gallus', 'danio_rerio', 'xenopus_tropicalis', 'drosophila_melanogaster', 'caenorhabditis_elegans'];
  let orth = null;
  const species_tree = async a => {
    const O = orth || (orth = await (await fetch('orthologs.json')).json());
    const sym = String(a.symbol || '').trim().toUpperCase(), g = Object.prototype.hasOwnProperty.call(O.genes, sym) && O.genes[sym];
    if (!g) throw (sym ? sym + ' is not one of the built-in genes. ' : 'Type a gene symbol. ') + 'Try CYCS, TP53, INS, MB or HBB.';
    const names = ['Human'], seqs = [g.human], missing = [];
    for (const sp of TREE_SPECIES) {
      const r = g.orth.find(x => x.sp === sp);
      if (r) { names.push(O.species[sp].common); seqs.push(r.al.replace(/-/g, '')); } else missing.push(O.species[sp].common);
    }
    if (names.length < 3) throw 'Too few species have ' + sym + ' here. Try CYCS, TP53, INS, MB or HBB.';
    return { tree: await api({ op: 'tree', names, seqs }), missing };
  };
  const desk = () => Promise.reject('This data comes from the desktop app (it has an offline snapshot). The web app runs the teaching models, lessons and the evidence pack offline.');
  const H = {
    list_factors: () => api({ op: 'factors' }),
    mutate_one: a => api({ op: 'mutate_one', cds: a.cds, pos: a.pos, base: a.base }),
    run_factor: a => api({ op: 'run_factor', cds: a.cds, factor: a.factor, rate: a.rate, seed: a.seed }),
    evolve: a => api(Object.assign({ op: 'evolve' }, a.req)),
    population: a => api(Object.assign({ op: 'population' }, a.p)),
    experiment: a => api(Object.assign({ op: 'experiment' }, a.req)),
    traits: () => api({ op: 'traits' }),
    cross: a => api({ op: 'cross', trait_id: a.traitId, mother: a.mother, father: a.father, offspring: a.offspring, seed: a.seed }),
    api: async a => JSON.stringify(await (await ready, wasm.call(JSON.parse(a.request)))),
    list_genes: getGenes,
    list_hotspots: () => Promise.resolve(HOTSPOTS),
    species_tree,
    compare_structures: () => Promise.resolve(null),
    list_species: () => Promise.resolve([['homo_sapiens', 'Human']]),
    offline_status: async () => info(),
    offline_info: async () => info(),
    set_offline: async a => { offline = !!a.offline; return info(); },
    clear_cache: async () => info(),
    evidence_status: async () => { const p = await getPack(); return { version: p.version, date: p.date, sections: p.sections.map(s => s.name), bytes: JSON.stringify(p).length, origin: 'bundled' }; },
    evidence_section: async a => { const s = (await getPack()).sections.find(x => x.name === a.name); return s ? s.text : null; },
    evidence_import: () => Promise.reject('Importing a pack needs the desktop app; the web app updates when the site updates.'),
    gl_log: async () => null,
    fetch_gene: desk, structure: desk, fold: desk, cancer_studies: desk, gene_mutations: desk, known_drugs: desk, clinvar: desk,
  };
  window.__TAURI__ = { web: true, core: { invoke: (c, a) => H[c] ? Promise.resolve().then(() => H[c](a || {})) : Promise.reject('unknown command ' + c) } };
  window.GL_WEB = true;
})();
