#!/usr/bin/env bash
# Builds the installable offline web app into site/chemistry/app, and a zip of it that opens from a folder with no server.
set -euo pipefail
cd "$(dirname "$0")/../.."; OUT=site/chemistry/app
rm -rf "$OUT"; mkdir -p "$OUT"; cp -r chemistry-lab/ui/. "$OUT/"
node scripts/words.mjs chemistry "$OUT"       # the words, from content/chemistry.json
node scripts/sign_off.mjs chemistry --write "$OUT"   # only sign-offs whose words are unchanged
node scripts/make_cards.mjs chemistry-lab --check
python3 scripts/add_install.py "$OUT"
python3 - "$OUT" <<'P'
import sys,glob,os,json,hashlib
out=sys.argv[1]; p=out+'/index.html'; s=open(p,encoding='utf-8').read()
labs=''.join('<script src="labs/%s"></script>\n'%os.path.basename(f) for f in sorted(glob.glob(out+'/labs/*.js')))
if os.path.exists(out+'/papers.js'): labs+='<script src="papers.js"></script>\n'
s=s.replace('<!--LABS-->\n',labs)
s=s.replace('<link rel="stylesheet"','<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#3a1854">\n<link rel="icon" href="icon.svg">\n<link rel="stylesheet"',1)
s+='<script>if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});</script>\n'
open(p,'w',encoding='utf-8').write(s)
json.dump({"name":"Chemistry Lab","short_name":"Chemistry Lab","start_url":"./index.html","scope":"./","display":"standalone","background_color":"#f8f5fb","theme_color":"#3a1854","description":"Offline school chemistry practice. No accounts, no tracking.","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]},open(out+'/manifest.webmanifest','w'))
files=sorted(os.path.relpath(f,out) for f in glob.glob(out+'/**',recursive=True) if os.path.isfile(f))
h=hashlib.sha1()
for f in files: h.update(open(out+'/'+f,'rb').read())
open(out+'/sw.js','w').write('''// Made by chemistry-lab/scripts/build_web.sh. Cache first, so the app works with no internet after the first visit.
const V="cl-%s",FILES=%s;
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith("cl-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?c.match("index.html"):0)||fetch(e.request))))});
'''%(h.hexdigest()[:12],json.dumps(['./']+files)))
print('built',out,len(files),'files')
P
