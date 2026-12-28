# Puts the "Install app" button into a built web app. Run before its service worker file list is made.
import os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from share_tags import add
out = sys.argv[1]
shutil.copy(os.path.join(os.path.dirname(__file__), '..', 'shared', 'ui', 'install.js'), out)
mb = max(1, round(sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(out) for f in fs) / 1e6))
p = os.path.join(out, 'index.html')
s = open(p, encoding='utf-8').read() + '\n<script src="install.js" data-mb="%d"></script>\n' % mb
open(p, 'w', encoding='utf-8').write(s)

full = os.path.abspath(out).replace(os.sep, '/')
add(p, next((c for c in ('math', 'physics', 'chemistry', 'geography') if '/%s/' % c in full or '/%s-lab/' % c in full), 'genome'))
