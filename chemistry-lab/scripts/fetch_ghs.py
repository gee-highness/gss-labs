import json,urllib.request,time,re,sys,urllib.parse
ids={'hydrochloric acid':313,'sulfuric acid':1118,'nitric acid':944,'sodium hydroxide':14798,'ammonia':222,'ethanol':702,'methanol':887,'ethanoic acid':176,'chlorine':24526,'bromine':24408,'iodine':807,'sodium':5360545,'potassium':5462222,'lithium':3028194,'hydrogen':783,'copper sulfate':24462,'silver nitrate':24470,'barium chloride':25204,'calcium oxide':14778,'calcium hydroxide':6093208,'carbon monoxide':281,'sulfur dioxide':1119,'ammonium nitrate':22985,'hexane':8058,'ethyl acetate':8857,'magnesium':5462224,'potassium permanganate':516875,'hydrogen peroxide':784,'oxygen':977,'nitrogen dioxide':3032552,'sodium hypochlorite':23665760}
out={}
def get(u):
    for i in range(6):
        try: return urllib.request.urlopen(u,timeout=60).read().decode()
        except Exception as e: time.sleep(5*(i+1))
for n,c in ids.items():
    t=get(f'https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/{c}/JSON?heading=GHS+Classification')
    if not t: out[n]=None; continue
    j=json.loads(t); title=j['Record']['RecordTitle']
    # first reference block only
    first={}
    def walk(x):
        if isinstance(x,dict):
            if x.get('Name') in ('Pictogram(s)','Signal','GHS Hazard Statements') and x['Name'] not in first: first[x['Name']]=x
            for v in x.values(): walk(v)
        elif isinstance(x,list):
            for v in x: walk(v)
    walk(j)
    pic=re.findall(r'"Extra": *"([^"]+)"',json.dumps(first.get('Pictogram(s)',{})))
    hs=sorted(set(re.findall(r'H\d{3}',json.dumps(first.get('GHS Hazard Statements',{})))))
    out[n]=[title,pic,hs]; print(n,'|',title,pic,hs[:6],flush=True); time.sleep(1)
json.dump(out,open('ghs.json','w'))
