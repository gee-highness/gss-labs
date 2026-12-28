import pdfplumber,sys,pypdf
src,out=sys.argv[1:3]
want={}
with pdfplumber.open(src) as p:
    for i,pg in enumerate(p.pages):
        r=[c['matrix'] for c in pg.chars if not c['upright']]
        if len(r)>len(pg.chars)/2:
            b=r[len(r)//2][1]; want[i]=90 if b>0 else 270
rd=pypdf.PdfReader(src); w=pypdf.PdfWriter()
for i,pg in enumerate(rd.pages):
    q=w.add_page(pg)
    if i in want: q.rotate(want[i]); q.transfer_rotation_to_content()
w.write(out); print(len(want),set(want.values()))
