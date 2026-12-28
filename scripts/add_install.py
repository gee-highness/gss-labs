# Puts the "Install app" button into a built web app. Run before its service worker file list is made.
import os, shutil, sys
out = sys.argv[1]
shutil.copy(os.path.join(os.path.dirname(__file__), '..', 'shared', 'ui', 'install.js'), out)
mb = max(1, round(sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(out) for f in fs) / 1e6))
p = os.path.join(out, 'index.html')
s = open(p, encoding='utf-8').read() + '\n<script src="install.js" data-mb="%d"></script>\n' % mb
open(p, 'w', encoding='utf-8').write(s)
