#!/usr/bin/env python3
"""Build apps/desktop/ui/orthologs.json from Ensembl Compara orthologue downloads (one JSON per gene).
First run scripts/fetch_orthologs.py <dir>. Usage: python3 scripts/make_ortholog_pack.py <dir-with-gene-json>
Kept: one protein per species, the one with most positions the same as human, if it covers at least 70% of the human
protein (many animal gene models are incomplete) and Ensembl does not call the match many-to-many (no clear counterpart).
'pid' is the share of the human protein's positions that are the same. Great apes and macaques below 85% are dropped
too, except for GYPA, which really changes fast: that low means a faulty gene model, not evolution. Genes left with fewer than 10 species are dropped.
Each species protein is written as a string with the same length as the human protein ('-' = gap),
using Ensembl's cigar lines (M = residue present, D = gap in that sequence)."""
import json, glob, os, re, sys
SP={'homo_sapiens':('Human','Primates'),'pan_troglodytes':('Chimpanzee','Primates'),'gorilla_gorilla':('Gorilla','Primates'),'pongo_abelii':('Sumatran orangutan','Primates'),'macaca_mulatta':('Rhesus macaque','Primates'),'callithrix_jacchus':('Common marmoset','Primates'),
'mus_musculus':('House mouse','Rodents'),'rattus_norvegicus':('Brown rat','Rodents'),'oryctolagus_cuniculus':('Rabbit','Rabbits'),'canis_lupus_familiaris':('Dog','Carnivores'),'felis_catus':('Cat','Carnivores'),'ailuropoda_melanoleuca':('Giant panda','Carnivores'),
'bos_taurus':('Cow','Hoofed mammals'),'sus_scrofa':('Pig','Hoofed mammals'),'equus_caballus':('Horse','Hoofed mammals'),'ovis_aries':('Sheep','Hoofed mammals'),'physeter_catodon':('Sperm whale','Whales'),'tursiops_truncatus':('Bottlenose dolphin','Whales'),
'loxodonta_africana':('African elephant','Elephants'),'myotis_lucifugus':('Little brown bat','Bats'),'pteropus_vampyrus':('Large flying fox','Bats'),'dasypus_novemcinctus':('Nine-banded armadillo','Armadillos'),
'monodelphis_domestica':('Grey short-tailed opossum','Marsupials'),'sarcophilus_harrisii':('Tasmanian devil','Marsupials'),'ornithorhynchus_anatinus':('Platypus','Egg-laying mammals'),
'gallus_gallus':('Chicken','Birds'),'taeniopygia_guttata':('Zebra finch','Birds'),'struthio_camelus':('Ostrich','Birds'),'anolis_carolinensis':('Green anole lizard','Reptiles'),'chrysemys_picta_bellii':('Painted turtle','Reptiles'),'crocodylus_porosus':('Saltwater crocodile','Reptiles'),
'xenopus_tropicalis':('Western clawed frog','Amphibians'),'danio_rerio':('Zebrafish','Fish'),'takifugu_rubripes':('Fugu (pufferfish)','Fish'),'oryzias_latipes':('Japanese medaka','Fish'),'latimeria_chalumnae':('Coelacanth','Fish'),'petromyzon_marinus':('Sea lamprey','Jawless fish'),
'ciona_intestinalis':('Sea squirt','Invertebrates'),'drosophila_melanogaster':('Fruit fly','Invertebrates'),'caenorhabditis_elegans':('Roundworm (C. elegans)','Invertebrates'),'saccharomyces_cerevisiae':("Baker's yeast",'Fungi')}
APES={'pan_troglodytes','gorilla_gorilla','pongo_abelii','macaca_mulatta'}
def expand(cig):
    out=[]
    for n,c in re.findall(r'(\d*)([MDI])',cig): out+= [c]*(int(n) if n else 1)
    return out
def align(src_seq,src_cig,tgt_seq,tgt_cig):
    a,b=expand(src_cig),expand(tgt_cig); si=ti=0; out=[]
    for x,y in zip(a,b):
        sres= x=='M'; tres= y=='M'
        t=None
        if tres: t=tgt_seq[ti]; ti+=1
        if sres: si+=1; out.append(t if t else '-')
    return ''.join(out)
# Predictions seen to be broken: left out. (Crocodile cytochrome c matches human 54%; other reptiles and birds about 90%.)
DROP={('CYCS','crocodylus_porosus'),('PAX6','equus_caballus'),('SOX9','bos_taurus')}
def mark(pack):
    """Flag matches far below both the gene's usual match and its animal group's: they may be faulty predictions."""
    import statistics
    inv={k for k,v in pack['species'].items() if v['group']=='Invertebrates'}
    for sym,g in pack['genes'].items():
        g['orth']=[r for r in g['orth'] if (sym,r['sp']) not in DROP]
        vert=[r for r in g['orth'] if r['sp'] not in inv]
        for r in vert:
            m=statistics.median_high([o['pid'] for o in vert])
            kin=[o['pid'] for o in vert if o is not r and pack['species'][o['sp']]['group']==pack['species'][r['sp']]['group']]
            r.pop('u',None)
            if r['pid']<m-25 and r['pid']<(statistics.median_high(kin) if kin else m)-15: r['u']=1
genes={}; used=set()
for f in sorted(glob.glob(os.path.join(sys.argv[1],'*.json'))):
    d=json.load(open(f)); hs=d['human']['seq']
    if not hs or not d['orthologs']: continue
    orth=[]
    for r in d['orthologs']:
        if r['species'] not in SP or r['species']=='homo_sapiens': continue
        al=align(hs,r['src_cigar'],r['seq'],r['cigar'])
        if len(al)!=len(hs): continue
        typ=r['type'].replace('ortholog_',''); same=sum(a==b for a,b in zip(al,hs))
        if typ=='many2many' or sum(a!='-' for a in al)<0.7*len(hs): continue
        if r['species'] in APES and same<0.85*len(hs) and d['symbol']!='GYPA': continue
        orth.append({'sp':r['species'],'id':r['id'],'pid':round(100*same/len(hs),1),'type':typ,'al':al})
    # one best (highest identity) per species
    best={}
    for r in orth:
        if r['sp'] not in best or r['pid']>best[r['sp']]['pid']: best[r['sp']]=r
    if len(best)<10: print('dropped',d['symbol'],len(best),'species'); continue
    used.update(best); genes[d['symbol']]={'human':hs,'human_id':d['human']['protein_id'],'orth':list(best.values())}
pack={'format':1,'source':'Ensembl Compara orthologues (rest.ensembl.org), protein alignments to the human sequence; haemoglobin beta (HBB) from reviewed UniProt records','licence':'Ensembl: open, free to use with attribution; UniProt: CC BY 4.0','species':{k:{'common':SP[k][0],'group':SP[k][1]} for k in sorted(used)},'genes':genes}
mark(pack)
out=os.path.join(os.path.dirname(__file__),'..','apps/desktop/ui/orthologs.json'); json.dump(pack,open(out,'w'),separators=(',',':'))
print(len(genes),'genes',len(used),'species',os.path.getsize(out),'bytes')
