# add a lab to topic rows: python3 scripts/topic_labs.py <lab> "EG Relief" "C9 Topographic and orthophoto maps" ... ; prefix - removes
import json,sys
p='ui/topics.js';a,b=open(p,encoding='utf-8').read().split('\n',1);T=json.loads(b[b.index('{'):b.rindex('}')+1])
lab=sys.argv[1];rm=lab.startswith('-');lab=lab.lstrip('-')
want=set(sys.argv[2:]);S={'igcse':'IG','egcse':'EG'}
for s,g in T.items():
  for k,rows in g.items():
    for r in rows:
      key=(S.get(s) or 'C'+k)+' '+r[0]
      if key in want:
        want.remove(key)
        if rm and lab in r[2]: r[2].remove(lab)
        elif not rm and lab not in r[2]: r[2].append(lab)
assert not want,want
open(p,'w',encoding='utf-8').write(a+'\nwindow.GSS_TOPICS = '+json.dumps(T,separators=(',',':'),ensure_ascii=False)+';\n')
