#!/usr/bin/env python3
"""Check every gene in the library against UniProt and repair wrong links.
A link is right only if the reviewed human entry's PRIMARY gene name is the gene's symbol. UniProt's gene search also matches
old nicknames (HTT found the serotonin transporter, GCK found MAP4K2), so never take the first search hit.
Also drops empty disease entries and marks text that was cut short. Usage: python3 scripts/fix_uniprot_links.py"""
import json, os, urllib.request
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'crates/genome-data/data/genes.json')
D = json.load(open(P)); F = 'accession,gene_names,protein_name,cc_function,cc_disease,xref_pdb,sequence'
# Entries UniProt files under another primary name, checked by hand.
SAME = {}
def get(u): return json.load(urllib.request.urlopen(u, timeout=60))
def entries(accs):
    out = {}
    for i in range(0, len(accs), 100):
        for r in get(f'https://rest.uniprot.org/uniprotkb/accessions?format=json&size=500&fields={F}&accessions=' + ','.join(accs[i:i+100]))['results']: out[r['primaryAccession']] = r
    return out
prim = lambda r: [g.get('geneName', {}).get('value') for g in r.get('genes', [])]
def cut(t, n):
    if len(t) <= n: return t
    t = t[:n]; k = t.rfind('. '); return t[:k + 1] if k > n * 0.4 else t[:t.rfind(' ')] + '…'
def mend(t, n):  # text stored by the first import was cut at n letters, often in the middle of a word
    return t if len(t) < n or t.endswith('.') else cut(t + ' ', len(t))
E = entries([g['uniprot'] for g in D['genes']]); bad = []
for g in D['genes']:
    r = E.get(g['uniprot'])
    if (not r or g['symbol'] not in prim(r)) and SAME.get(g['symbol']) != g['uniprot']:
        hits = get(f"https://rest.uniprot.org/uniprotkb/search?format=json&size=5&fields={F}&query=(gene_exact:{g['symbol']})+AND+(organism_id:9606)+AND+(reviewed:true)")['results']
        hits = [h for h in hits if g['symbol'] in prim(h)]
        if len(hits) != 1: print('LOOK', g['symbol'], g['uniprot'], prim(r) if r else None, [(h['primaryAccession'], prim(h)) for h in hits]); continue
        r = hits[0]; old = g['uniprot']; g['uniprot'] = acc = r['primaryAccession']
        g['protein_name'] = r['proteinDescription']['recommendedName']['fullName']['value']
        cc = r.get('comments', []); g['function'] = cut(' '.join(t['value'] for c in cc if c['commentType'] == 'FUNCTION' for t in c['texts']), 500)
        g['diseases'] = [{'name': c['disease']['diseaseId'], 'omim': c['disease'].get('diseaseCrossReference', {}).get('id'), 'note': cut(c['disease']['description'], 300)} for c in cc if c['commentType'] == 'DISEASE' and 'disease' in c]
        g['pdb'] = [x['id'] for x in r.get('uniProtKBCrossReferences', [])][:5]
        g['protein_source'] = 'uniprot' if r['sequence']['value'] == g['protein'] else 'ensembl'
        for s in g['sources']:
            if s['title'].startswith('UniProt'): s.update(title='UniProt ' + acc, url=f'https://www.uniprot.org/uniprotkb/{acc}/entry')
        print('fixed', g['symbol'], old, '->', acc, g['protein_name'], '|', [d['name'] for d in g['diseases']], g['pdb'], len(g['protein']), r['sequence']['length'])
    n = len(g['diseases']); g['diseases'] = [d for d in g['diseases'] if d.get('name')]
    bad.append(n - len(g['diseases']))
    g['function'] = mend(g['function'], 495)
    for d in g['diseases']: d['note'] = mend(d['note'], 295)
json.dump(D, open(P, 'w'), separators=(',', ':'))
print('empty disease entries removed', sum(bad))
