# Element data from PubChem's element pages (ionisation energy, empirical atomic radius, state, melting and boiling points).
# Writes pt.csv into the folder given, for make_data.py. Usage: python3 -I fetch_elements.py FOLDER
import json, urllib.request, time, re, sys, csv
def get(u):
    for i in range(5):
        try: return json.loads(urllib.request.urlopen(u, timeout=60).read())
        except Exception: time.sleep(4 * (i + 1))
rows = []
for z in [*range(1, 57), 78, 79, 80, 82, 92]:
    j = get(f'https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/element/{z}/JSON')
    if not j: print('missed', z); continue
    found = {}
    def walk(s):
        for x in s:
            h = x.get('TOCHeading')
            if x.get('Information'): found.setdefault(h, x['Information'])
            walk(x.get('Section', []))
    walk(j['Record']['Section'])
    def first(h, pat, name=None):
        for i in found.get(h, []):
            if name and i.get('Name') != name: continue
            for t in i['Value'].get('StringWithMarkup', []):
                m = re.search(pat, t['String'])
                if m: return m.group(1)
        return ''
    rows.append({'AtomicNumber': z, 'Electronegativity': '', 'IonizationEnergy': first('Ionization Energy', r'^([\d.]+) eV'),
                 'AtomicRadius': first('Atomic Radius', r'^(\d+)', 'Empirical Atomic Radius'), 'StandardState': first('Physical Description', r'^(Solid|Liquid|Gas)$'),
                 'MeltingPoint': first('Melting Point', r'^([\d.]+) K'), 'BoilingPoint': first('Boiling Point', r'^([\d.]+) K')})
    time.sleep(0.3)
w = csv.DictWriter(open(sys.argv[1] + '/pt.csv', 'w'), fieldnames=list(rows[0]))
w.writeheader(); w.writerows(rows)
print(len(rows), 'elements')
