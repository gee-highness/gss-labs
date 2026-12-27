# Writes ui/data.js from three downloads. Usage: python3 -I make_data.py FOLDER (holding ciaaw.html, pt.csv, wen.html)
#   ciaaw.html  https://ciaaw.org/abridged-atomic-weights.htm
#   pt.csv      https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV
#   wen.html    https://en.wikipedia.org/wiki/Electronegativities_of_the_elements_(data_page)  (Pauling, CRC Handbook values)
import re, html, sys, csv, json, os
d = sys.argv[1]; strip = lambda x: html.unescape(re.sub(r'<[^>]+>', '', x)).replace('\xa0', ' ').strip()
mass = {}
for tr in re.findall(r'<tr.*?</tr>', open(d + '/ciaaw.html').read(), re.S):
    c = [strip(x) for x in re.findall(r'<td.*?</td>', tr, re.S)]
    if len(c) >= 4 and c[0].isdigit():
        m = re.match(r'\d+(\.\d+)?', c[3].strip('[ ')); mass[int(c[0])] = (c[1], c[2], float(m.group()) if m else None)
wen = {}
table = re.findall(r'<table.*?</table>', open(d + '/wen.html').read(), re.S)[0]
for cell in re.findall(r'<td.*?</td>', table, re.S):
    m = re.match(r'^([A-Z][a-z]?)\s*(\d\.\d+)', strip(cell))
    if m: wen[m.group(1)] = float(m.group(2))
pc = {}
if os.path.exists(d + '/pt.csv') and open(d + '/pt.csv').read(6) == 'Atomic':
    for r in csv.DictReader(open(d + '/pt.csv')): pc[int(r['AtomicNumber'])] = r
num = lambda r, k: float(r[k]) if r.get(k) else None
rows, diff = [], []
for z in sorted(mass):
    sym, name, A = mass[z]; r = pc.get(z, {}); en = wen.get(sym)
    if r and num(r, 'Electronegativity') is not None and en is not None and abs(num(r, 'Electronegativity') - en) > 0.05: diff.append((sym, en, num(r, 'Electronegativity')))
    rows.append([z, sym, name, A, en, num(r, 'IonizationEnergy'), num(r, 'AtomicRadius'), r.get('StandardState') or None, num(r, 'MeltingPoint'), num(r, 'BoilingPoint')])
CODE = {'Explosive': 1, 'Flammable': 2, 'Oxidizer': 3, 'Compressed Gas': 4, 'Corrosive': 5, 'Acute Toxic': 6, 'Irritant': 7, 'Health Hazard': 8, 'Environmental Hazard': 9}
haz = {n: sorted(CODE[x] for x in v[1]) for n, v in json.load(open(d + '/ghs.json')).items() if v}
haz['hydrogen chloride gas'] = haz.pop('hydrochloric acid'); haz['hydrochloric acid'] = [5, 7]  # solution: H314, H335 (see docs/CHECKS.tsv)
haz['copper sulfate'] = [5, 7, 9]  # pentahydrate: H318 added by Regulation (EU) 2021/849
haz['ammonia gas'] = haz.pop('ammonia')
for row in rows:
    if row[0] in (2, 10, 18, 36, 54): row[6] = None  # no empirical radius for noble gases
pts = {n: [v.get('bp'), v.get('mp')] for n, v in json.load(open(d + '/nist.json')).items() if v}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ui', 'data.js')
open(out, 'w').write('// Made by scripts/make_data.py; sources are listed there and in docs/SOURCES.md (read 27 December 2026). Never edit by hand.\n'
  '// [Z, symbol, name, abridged standard atomic weight, Pauling electronegativity, ionisation energy eV, radius pm, state, melting K, boiling K]\n'
  '(function (root) { root.CL_DATA = { el: ' + json.dumps(rows, separators=(',', ':')) + ', haz: ' + json.dumps(haz, separators=(',', ':')) + ', pts: ' + json.dumps(pts, separators=(',', ':')) + ' }; })(typeof window !== "undefined" ? window : globalThis);\n')
print(len(rows), 'elements,', len(wen), 'electronegativities, PubChem', len(pc), 'disagreements', diff)
