# Data manifest

Every dataset used or planned, with version, licence and the credit to show. Update this file in the same pull request that adds or changes data. Scripts that fetch data must record version and date.

## In use now
| Dataset | What we use it for | Version / date | Licence | Credit text | Where |
|---|---|---|---|---|---|
| AlphaFold Protein Structure Database (EMBL-EBI and Google DeepMind) | Predicted 3D structures and per-residue confidence (pLDDT), fetched live | model v6 (HBB entry, checked 2026-12-04) | CC BY 4.0 | "AlphaFold Protein Structure Database (EMBL-EBI and Google DeepMind), CC BY 4.0" | `crates/genome-data/src/alphafold.rs` |
| Ensembl REST (GRCh38) | Coding sequences (CDS) of canonical transcripts for the bundled genes (HBB, INS, TP53, HBA1, KRAS, CFTR, BRCA1, MB, GCG, PTEN, TYR, F8, OPN1LW) | fetched 2026-12-04, see `genes.json` `fetched` | Ensembl data is freely available; see https://www.ensembl.org/info/about/legal/ | "Ensembl (GRCh38)" | `crates/genome-data/data/genes.json`, `scripts/fetch_genes.py` |
| UniProt | Protein sequences used to verify every bundled CDS translates exactly; accession numbers | fetched 2026-12-04 | CC BY 4.0 | "UniProt" | same |
| Mol* viewer (software) | 3D protein viewer | 5.13.1 | MIT | "Mol* (MIT)" | `apps/desktop/ui/vendor/molstar` |

| cBioPortal (TCGA PanCancer Atlas studies) | Tumour mutation counts per position | bundled snapshot 2026-12 and live | ODbL-style open terms; see cBioPortal terms (public studies only) | "cBioPortal for Cancer Genomics" | `crates/genome-data/src/cbioportal.rs` |
| ChEMBL | Known drugs and mechanisms per target (information only) | v34 via snapshot 2026-12 | CC BY-SA 3.0 | "ChEMBL, EMBL-EBI" | `crates/genome-data/src/chembl.rs` |
| ClinVar (NCBI) | Clinical significance label for a variant | snapshot 2026-12 and live | Public domain (NCBI) | "ClinVar, NCBI" | `crates/genome-data/src/clinvar.rs` |
| ClinicalTrials.gov (NIH/NLM) | Trials explorer: recruiting totals, South Africa/Eswatini counts, 12 recent studies per condition | Evidence pack 2026.12.5, fetched 2026-12 | Public domain (US government) | "ClinicalTrials.gov, U.S. National Library of Medicine" | `crates/genome-data/data/evidence/src/trials.json` |
| PubMed (NCBI) | 49 lesson references (titles, authors, DOIs only, no abstracts) | Evidence pack 2026.12.5, fetched 2026-12 | Citation data public; each article keeps its own licence | "Based on articles retrieved from PubMed" | `crates/genome-data/data/evidence/src/refs.json` |
| Ensembl REST (GRCh38.p14) loci | Chromosome lengths and the 13 bundled genes' positions for the Genome map lab | fetched 2026-12-09 (`scripts/fetch_loci.py`) | Ensembl terms | "Ensembl" | `apps/desktop/ui/loci.js` |
| Species trees (Ensembl orthologues) | CYCS, TP53, INS, MB, HBB across species | snapshot 2026-12 | Ensembl terms | "Ensembl" | `examples/bundle.rs` |
| Organism reference sizes (Organism packs lab) | Genome size, chromosome number and approximate gene count for 26 crops, livestock, microbes, viruses and parasites | pack `organisms` 2026.12.2; rounded values compiled from NCBI Genome and Ensembl records, to be re-checked against each linked record | Facts are not copyrightable; links go to NCBI (public domain) | "NCBI, Ensembl" | `content/src/organisms.json`, `apps/desktop/ui/pack-organisms.json` |

## Evidence pack
One JSON file (`format 1`) of named sections with SHA-256 checks. The app uses an installed pack only if it is newer than the bundled one. Build: `node scripts/make_evidence_pack.mjs <version>`. Never put abstracts or full texts in it.

## Planned (not yet used)
| Dataset | Planned use | Licence note (check before use) |
|---|---|---|
| NCBI RefSeq / T2T-CHM13 | reference genomes | public domain / open |
| gnomAD, 1000 Genomes, ClinVar | variant frequencies and clinical significance | open; follow each terms page |
| GTEx, Human Protein Atlas, Human Cell Atlas | tissue and cell data | open; HPA is CC BY-SA 3.0 (share-alike) |
| AlphaMissense, AlphaGenome | variant and regulatory effect scores | check terms; some are non-commercial |
| TCGA / GDC, PCAWG, DepMap, GENIE | cancer genomes and dependencies | some tiers are controlled access: apply officially, never redistribute |
| COSMIC, OncoKB, KEGG, DrugBank, OMIM | mutational signatures, annotations, pathways, drugs | licensed for commercial use: keep as optional add-ons |

## Rules
1. Open or properly licensed data only. Controlled-access data is never committed or redistributed.
2. No data from a real, named person.
3. Show the credit text wherever the data appears in the app.
4. Teaching-model rates (factor cards) are labelled `RoughEstimate`: they are chosen by the user and are not measurements.

## Live sources (fetched only when the user asks)
| Source | What | Licence / terms | Code |
|---|---|---|---|
| Ensembl REST (live) | Any protein-coding gene in any Ensembl species: canonical CDS, protein translated locally, Swiss-Prot accession from Ensembl cross-references | Ensembl data is freely available | `crates/genome-data/src/ensembl.rs` |
| ESMFold (Meta AI, ESM Metagenomic Atlas API) | Predicted shape of a changed protein (up to 400 amino acids); only the amino-acid sequence is sent | Public API; predictions are approximate | `crates/genome-data/src/alphafold.rs` (`fold_sequence`) |


## Added with the gene library (2026-12)
| Data | Use | Source and licence | Credit | Where |
|---|---|---|---|---|
| Human gene library (376 genes, 18 groups) | Gene picker, notes, positions, exons | Ensembl REST GRCh38; UniProt (CC BY 4.0) | "Ensembl", "UniProt" | `crates/genome-data/data/genes.json`, built by `scripts/merge_gene_library.py` |
| Small complete genomes (7) | Small genomes lab | NCBI RefSeq (public domain): NC_000913.3, NC_001133.9, NC_045512.2, NC_001416.1, NC_012920.1, NC_001802.1, NC_000932.1 | "NCBI RefSeq" | `apps/desktop/ui/small_genomes.json` (2 bits per base) |
| Orthologue alignments (75 genes, 10 to 36 species each) | Conservation lab | Ensembl Compara via REST (open, attribution), looked up by gene id; haemoglobin beta from reviewed UniProt records (CC BY 4.0) | "Ensembl Compara", "UniProt" | `apps/desktop/ui/orthologs.json`, built by `scripts/fetch_orthologs.py` then `scripts/make_ortholog_pack.py` |

## Accuracy audit, 2026-12-26

Checked against the live source: all 376 genes (DNA, protein, position: Ensembl; record link: UniProt), 7 small genomes and every gene position in them (NCBI), 49 references (PubMed), 153 trials (ClinicalTrials.gov), and in the offline snapshot 6 ClinVar records, 17 ChEMBL drugs and a sample of 12 of 32 cBioPortal sample counts. The BLOSUM62 and Kyte-Doolittle tables match Biopython.

Wrong and now fixed: six genes linked to another gene's UniProt record (ARSA, FLG, GCK, HTT, LIG1, PMP22); four comparisons built on the wrong human gene (ASIP, HBG1, HTT, RHO); haemoglobin beta compared with other globins; "Same as human" measured against the animal's protein; 87 empty disease entries; trial lists that included other conditions; genes in several pieces cut to their first piece (52); four organism facts.

Not checked: AlphaFold files and the cancer mutation lists line by line, and nothing here replaces a teacher's review. Run `node scripts/test_data.mjs` after any data change. Repair tools: `scripts/fix_uniprot_links.py`, `scripts/add_gene_pieces.py`.

## Sources for the deeper biology labs
Textbook-level facts, rounded. A subject teacher has not checked them.

| Lab | Figures | Source |
|---|---|---|
| The journey of a meal | Best pH: pepsin about 2, amylase and maltase about 7, trypsin and lipase about 8 | Worthington Biochemical, "Effects of pH"; NCBI Bookshelf NBK544242; values differ a little between sources |
| Human impact and conservation | Electricity about 1 kg CO2 per kWh; petrol about 2.3 kg CO2 per litre | DFFE (South Africa) Grid Emission Factors Report 2023; petrol from IPCC 2006 default factor |
| Biomes and conditions for life | Biome names; savanna is the largest biome in South Africa | South African National Biodiversity Institute vegetation map (Mucina and Rutherford) |
| Human reproduction in full | Male circumcision lowers female-to-male HIV risk by about 60% | World Health Organization fact sheet |
| Body labs | Heart rate, breathed air, kidney filtrate, eye depth, energy and food figures | OpenStax, Anatomy and Physiology 2e; standard school values, rounded |

## Practice paper formats (read 2026-12-27)
| Exam | Source | What we took |
|---|---|---|
| CAPS Life Sciences Grades 10 to 12 | DBE Curriculum and Assessment Policy Statement, section 4.5 | two papers of 150 marks and 2½ hours a grade; topics and marks in each paper |
| Cambridge IGCSE Biology 0610 | Syllabus for 2026, 2027 and 2028 | Paper 2: 45 min, 40 marks; Paper 4: 1 h 15, 80 marks; Paper 6: 1 h, 40 marks |
| EGCSE Biology 6884 | ECESWA syllabus, 2024 to 2026 | Paper 1: 1 h, 40 marks; Paper 2: 1 h 15, 80 marks; Paper 4: 1 h, 40 marks |
