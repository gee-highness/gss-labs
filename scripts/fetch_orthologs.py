#!/usr/bin/env python3
"""Download Ensembl Compara orthologues for the genes in the Conservation lab, looked up by Ensembl gene id.
Usage: python3 scripts/fetch_orthologs.py <out-dir>   then   python3 scripts/make_ortholog_pack.py <out-dir>
Never look genes up by symbol: Ensembl also matches old nicknames (HTT once meant the serotonin transporter)."""
import json, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..'); OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SP = re.findall(r"'([a-z_]+)':\('", open(os.path.join(HERE, 'make_ortholog_pack.py')).read())
LIB = {g['symbol']: g['ensembl_gene'] for g in json.load(open(os.path.join(ROOT, 'crates/genome-data/data/genes.json')))['genes']}
EXTRA = {'CYCS': 'ENSG00000172115', 'MYC': 'ENSG00000136997'}  # in the lab but not in the gene library
# Haemoglobin beta: Ensembl's tree joins it to other globins (alpha, zeta) in many species and has no mouse or cow match,
# so the reviewed UniProt haemoglobin beta records are used instead.
HBB = {'pan_troglodytes': 'P68873', 'gorilla_gorilla': 'P02024', 'macaca_mulatta': 'P02026', 'callithrix_jacchus': 'Q6WN28', 'mus_musculus': 'P02088', 'rattus_norvegicus': 'P02091',
       'oryctolagus_cuniculus': 'P02057', 'canis_lupus_familiaris': 'P60524', 'felis_catus': 'P07412', 'ailuropoda_melanoleuca': 'P18983', 'bos_taurus': 'P02070', 'sus_scrofa': 'P02067',
       'equus_caballus': 'P02062', 'ovis_aries': 'P02075', 'physeter_catodon': 'P09905', 'tursiops_truncatus': 'P18990', 'loxodonta_africana': 'P02085', 'pteropus_vampyrus': 'D0VX08',
       'dasypus_novemcinctus': 'P02087', 'ornithorhynchus_anatinus': 'P02111', 'gallus_gallus': 'P02112', 'struthio_camelus': 'P02123', 'chrysemys_picta_bellii': 'P13274',
       'xenopus_tropicalis': 'P08423', 'danio_rerio': 'Q90486', 'latimeria_chalumnae': 'P23741'}
WANT = sorted(json.load(open(os.path.join(ROOT, 'apps/desktop/ui/orthologs.json')))['genes'])

def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'Accept': 'application/json'}), timeout=120) as r: return json.load(r)
        except Exception as e:
            err = e; time.sleep(2 + 3 * i)
    raise err

def cigars(a, b, gap=-6):
    """Global alignment (Needleman-Wunsch: match 4, mismatch -1). Enough for globins, which differ by a few gaps."""
    n, m = len(a), len(b); S = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): S[i][0] = i * gap
    for j in range(m + 1): S[0][j] = j * gap
    for i in range(1, n + 1):
        for j in range(1, m + 1): S[i][j] = max(S[i-1][j-1] + (4 if a[i-1] == b[j-1] else -1), S[i-1][j] + gap, S[i][j-1] + gap)
    x, y, i, j = [], [], n, m
    while i or j:
        if i and j and S[i][j] == S[i-1][j-1] + (4 if a[i-1] == b[j-1] else -1): x.append('M'); y.append('M'); i -= 1; j -= 1
        elif i and S[i][j] == S[i-1][j] + gap: x.append('M'); y.append('D'); i -= 1
        else: x.append('D'); y.append('M'); j -= 1
    return ''.join(reversed(x)), ''.join(reversed(y))

def hbb(human):
    ids = {v: k for k, v in HBB.items()}; out = []
    r = get('https://rest.uniprot.org/uniprotkb/accessions?format=json&fields=accession,organism_name,protein_name,sequence&accessions=' + ','.join(ids))['results']
    for e in r:
        seq = e['sequence']['value']
        if seq[0] != 'M': seq = 'M' + seq  # older records list the protein after its first methionine is cut off
        a, b = cigars(human, seq)
        out.append({'species': ids[e['primaryAccession']], 'id': e['primaryAccession'], 'type': 'ortholog_reviewed', 'src_cigar': a, 'seq': seq, 'cigar': b})
        print('  HBB', e['organism']['scientificName'], '|', ids[e['primaryAccession']], len(seq))
    return out

def one(sym):
    f = os.path.join(OUT, sym + '.json')
    if os.path.exists(f): return
    gid = EXTRA.get(sym) or LIB[sym]
    q = '&'.join('target_species=' + s for s in SP if s not in ('homo_sapiens', 'struthio_camelus'))  # Ensembl's REST service does not know the ostrich's name
    hs = get(f'https://rest.ensembl.org/homology/id/human/{gid}?type=orthologues;sequence=protein;aligned=0;cigar_line=1;' + q.replace('&', ';'))['data'][0]['homologies']
    src = hs[0]['source']
    if sym == 'HBB': rows = hbb(src['seq'])
    else: rows = [{'species': h['target']['species'], 'id': h['target']['id'], 'type': h['type'], 'src_cigar': h['source']['cigar_line'],
                   'seq': h['target']['seq'], 'cigar': h['target']['cigar_line']} for h in hs]
    json.dump({'symbol': sym, 'human': {'gene': gid, 'protein_id': src['protein_id'], 'seq': src['seq']},
               'orthologs': rows}, open(f, 'w'))
    print(sym, len(src['seq']), len(hs), flush=True)

with ThreadPoolExecutor(6) as ex: list(ex.map(one, WANT))
