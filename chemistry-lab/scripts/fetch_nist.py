import urllib.request,urllib.parse,re,json,time
names=['methane','ethane','propane','butane','pentane','hexane','heptane','octane','2-methylpropane','2-methylbutane','2,2-dimethylpropane','methanol','ethanol','propan-1-ol','propan-2-ol','butan-1-ol','ethanoic acid','propanoic acid','butanoic acid','methanoic acid','propanal','propanone','butanal','butanone','methyl methanoate','methyl ethanoate','ethyl ethanoate','chloromethane','chloroethane','bromoethane','ethene','propene','water','hydrogen fluoride','hydrogen chloride','hydrogen bromide','hydrogen iodide','hydrogen sulfide','ammonia','phosphine','fluorine','chlorine','bromine','iodine','neon','argon','carbon dioxide','hydrogen','oxygen','nitrogen','sodium chloride','silicon dioxide','magnesium oxide']
alias={'propan-1-ol':'1-propanol','propan-2-ol':'2-propanol','butan-1-ol':'1-butanol','ethanoic acid':'acetic acid','methanoic acid':'formic acid','propanone':'acetone','butanone':'2-butanone','methyl methanoate':'methyl formate','methyl ethanoate':'methyl acetate','ethyl ethanoate':'ethyl acetate','2-methylpropane':'isobutane','2-methylbutane':'isopentane','2,2-dimethylpropane':'neopentane','propanoic acid':'propionic acid','butanoic acid':'butyric acid','propanal':'propionaldehyde','butanal':'butyraldehyde','ethene':'ethylene','propene':'propylene'}
out={}
for n in names:
    u='https://webbook.nist.gov/cgi/cbook.cgi?Name='+urllib.parse.quote(alias.get(n,n))+'&Units=SI&Mask=4'
    try: s=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read().decode('utf8','replace')
    except Exception as e: print(n,e); continue
    r={}
    for tag,k in (('boil','bp'),('fus','mp')):
        m=re.findall(r'<td[^>]*>T<sub>'+tag+r'</sub></td>\s*<td[^>]*>([\d.]+)',s)
        if m: r[k]=float(m[0])
    out[n]=r; print(n,r,flush=True); time.sleep(0.5)
json.dump(out,open('nist.json','w'))
