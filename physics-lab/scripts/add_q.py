# Adds questions to built labs. Input lines on stdin:  lab ~ question line ~ check (JavaScript)
import sys,glob
for row in sys.stdin.read().strip().split('\n'):
    lab,q,c=[x.strip() for x in row.split('~')]
    f=glob.glob(f'ui/labs/*-{lab}.js')[0]; s=open(f).read(); i=s.rindex('] });'); s=s[:i]+",\n    '"+q.replace("'","\\'")+"'"+s[i:]; open(f,'w').write(s)
    f=f'tests/{lab}.mjs'; s=open(f).read(); i=s.rindex('], cp:'); s=s[:i]+', '+c+s[i:]; open(f,'w').write(s)
