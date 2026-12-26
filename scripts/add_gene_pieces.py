#!/usr/bin/env python3
"""Add every piece of genes made of more than one piece (introns, frameshifts) to apps/desktop/ui/small_genomes.json.
A feature is [type, gene, product, start, end, strand] plus, for these genes, a list of [from, to] pieces in reading order
(from > to on the reverse strand), taken from the GenBank feature table. Usage: python3 scripts/add_gene_pieces.py"""
import json, os, re, time, urllib.request
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'apps/desktop/ui/small_genomes.json'); D = json.load(open(P))
def table(acc):
    for i in range(6):
        try: return urllib.request.urlopen('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=nuccore&rettype=ft&retmode=text&id=' + acc, timeout=60).read().decode()
        except Exception as e: err = e; time.sleep(3 + 2 * i)
    raise err
for g in D['genomes']:
    F = []
    for l in table(g['accession']).splitlines():
        m = re.match(r'^[<>]?(\d+)\t[<>]?(\d+)(?:\t(\S+))?\s*$', l)
        if m and m[3]: F.append((m[3], [[int(m[1]), int(m[2])]]))
        elif m and F: F[-1][1].append([int(m[1]), int(m[2])])
    n = 0
    for kind, pieces in F:
        if len(pieces) < 2 or kind not in ('CDS', 'tRNA', 'rRNA'): continue
        hit = [f for f in g['features'] if f[0] == kind and any((f[3], f[4]) == (min(p), max(p)) for p in pieces)]
        if not hit: print('no match', g['accession'], kind, pieces); continue
        f = hit[0]; lo, hi = min(map(min, pieces)), max(map(max, pieces))
        if hi - lo < 20000 or hi - lo < 1.5 * sum(abs(a - b) for a, b in pieces): f[3], f[4] = lo, hi  # not for rps12, whose pieces lie far apart
        f[6:] = [pieces]; n += 1
    print(g['accession'], n, 'genes in pieces'); time.sleep(1)
json.dump(D, open(P, 'w'), separators=(',', ':'), ensure_ascii=False)
