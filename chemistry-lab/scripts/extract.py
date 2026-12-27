# How docs/SYLLABUS_POINTS.txt was lifted: rot.py turns the rotated PDF pages, extract.py lifts the points, assign.py gives each a topic and skill.
# Run in a folder holding the PDFs named below (see docs/SOURCES.md).
import pdfplumber,re,json
out=[]
def clean(s):
    s=s.replace('\uf0b7','•').replace('\uf0a7','•').replace('\u25cf','•').replace('|','/').replace(';',',')
    return re.sub(r'\s+',' ',s).strip(' .,:-•')
def bullets(cell):
    items=[];cur=''
    for line in cell.split('\n'):
        l=line.strip()
        if re.match(r'^(•|\uf0b7|\uf0a7|–|o\s|-\s|\d+\.\s|\(\w\))',l) or (cur.endswith('.') and l[:1].isupper()):
            if cur: items.append(cur)
            cur=re.sub(r'^(•|\uf0b7|\uf0a7|–|o\s|-\s|\d+\.\s|\(\w\))\s*','',l)
        else: cur+=' '+l
    if cur: items.append(cur)
    return [c for c in map(clean,items) if len(c)>14]
def caps(syl,path,ranges,col,topiccol,minus=lambda t:False):
    with pdfplumber.open(path) as p:
        for grade,pages in ranges:
            topic=''
            for n in pages:
                for t in p.pages[n-1].extract_tables():
                    for r in t:
                        if len(r)<=col or not r[col]: continue
                        a=(r[topiccol] or '')
                        if a and re.search(r'(?i)^(content|topics?\b)',clean(a)) and len(a)<30: continue
                        if re.search(r'(?i)content.{0,5}(&|and|,)?\s*concepts',r[col][:60]): continue
                        if len(clean(a))>3: topic=clean(a)[:70]
                        for b in bullets(r[col]): out.append((syl,grade,topic,b))
caps('caps','caps_r.pdf',[('10',[*range(20,31),*range(37,43),*range(51,58),65]),('11',[*range(72,81),*range(84,89),*range(95,103)]),('12',[*range(109,122),*range(128,134),*range(139,146)])],2,1)
caps('tech','tech_r.pdf',[('10',[24,25]),('11',[41]),('12',list(range(47,62)))],2,1)
caps('ns','ns2_r.pdf',[('7',range(27,31)),('8',range(45,52)),('9',range(68,76))],2,1)
caps('nst','nst1_r.pdf',[('4',range(25,28)),('5',range(40,44)),('6',range(57,62))],2,1)
# EGCSE chemistry section: numbered points under C headings
t=open('eg.txt').read().split('\n')
i=next(k for k,l in enumerate(t) if 'CHEMISTRY SECTION' in l)
topic=None;cur=None
def push():
    global cur
    if cur and len(clean(cur))>8: out.append(('egcse',topic.split()[0],topic.split(' ',1)[1],clean(cur)))
    cur=None
for l in t[i:]:
    s=l.strip()
    if re.match(r'^(PHYSICS SECTION|8\.\s+PRACTICAL|APPENDIX|GLOSSARY|PRACTICAL ASSESSMENT)',s): break
    m=re.match(r'^(C\d+)\s+(\S.*)$',s)
    if m and '.' not in m.group(1): push(); topic=m.group(1)+' '+m.group(2); continue
    if not topic or not s or re.match(r'^(EGCSE Physical|October/November|\d+$|All learners|C\d+\.\d|Extended|Core\b)',s):
        if re.match(r'^(C\d+\.\d|All learners)',s): push()
        continue
    if re.match(r'^\d+\.(\s|$)',s): push(); cur=s.split('.',1)[1]
    elif cur is not None: cur+=' '+s
push()
# IGCSE 0620: Core (left) and Supplement (right) columns
TOP={1:'States of matter',2:'Atoms, elements and compounds',3:'Stoichiometry',4:'Electrochemistry',5:'Chemical energetics',6:'Chemical reactions',7:'Acids, bases and salts',8:'The Periodic Table',9:'Metals',10:'Chemistry of the environment',11:'Organic chemistry',12:'Experimental techniques and analysis'}
with pdfplumber.open('ig.pdf') as p:
    topic=None
    for pg in p.pages:
        txt=pg.extract_text() or ''
        if 'Subject content' not in txt or not re.search(r'(?m)^(Core|Supplement)',txt): 
            if not (topic and re.search(r'Core\s+Supplement',txt)): continue
        mid=pg.width/2
        for col in (pg.crop((0,60,mid,pg.height-55)),pg.crop((mid,60,pg.width,pg.height-55))):
            cur=None
            for l in (col.extract_text(layout=False) or '').split('\n'):
                s=l.strip()
                m=re.match(r'^(1[0-2]|[1-9])\.(\d+)\s+\D',s)
                if m and int(m.group(1)) in TOP: 
                    if cur: out.append(('igcse','ig',topic,clean(cur)));cur=None
                    topic=str(int(m.group(1)))+' '+TOP[int(m.group(1))]; continue
                if not topic or not s or re.match(r'^(Core$|Supplement$|continued|Cambridge IGCSE|Back to|www\.|\d+ )',s) and not re.match(r'^\d+\s+[A-Z]',s): continue
                m=re.match(r'^(\d{1,2})\s+([A-Z(].*)$',s)
                if m:
                    if int(m.group(1)) in TOP and m.group(2).startswith(TOP[int(m.group(1))][:8]): continue
                    if cur: out.append(('igcse','ig',topic,clean(cur)))
                    cur=m.group(2)
                elif cur: cur+=' '+s
            if cur: out.append(('igcse','ig',topic,clean(cur)));cur=None
seen=set();res=[]
for x in out:
    k=(x[0],x[1],x[3].lower())
    if k not in seen: seen.add(k);res.append(x)
json.dump(res,open('raw.json','w'))
from collections import Counter
print(len(res),Counter((a,b) for a,b,c,d in res))
