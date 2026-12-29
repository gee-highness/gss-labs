#!/usr/bin/env bash
# Builds the installable offline web app into dist/ (run from geography-lab/). Service worker precaches every file.
set -euo pipefail
cd "$(dirname "$0")/.."
GF=$(mktemp)
OUT=dist; rm -rf "$OUT"; mkdir -p "$OUT"; cp -r ui/. "$OUT/"
node ../scripts/words.mjs geography "$OUT"       # the words, from content/geography.json
node ../scripts/sign_off.mjs geography --write "$OUT"   # only sign-offs whose words are unchanged
node ../scripts/make_cards.mjs . --check
python3 - "$OUT/index.html" <<'P'
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
s=s.replace('<title>','<link rel="icon" href="img/icon.png">\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#14492a">\n<title>',1)
s=s.replace('</body>','<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});</script>\n</body>',1)
open(p,'w',encoding='utf-8').write(s)
P
python3 - "$OUT" <<'P'
import sys,json,glob,os
out=sys.argv[1]; packs=[]
for f in sorted(glob.glob(out+'/pack-*.json')):
    d=json.load(open(f,encoding='utf-8'))
    if d.get('format')==1: packs.append({'name':d.get('name'),'version':d.get('version'),'file':os.path.basename(f),'bytes':os.path.getsize(f)})
json.dump({'format':1,'packs':packs},open(out+'/pack-index.json','w'),indent=1)
P
cat > "$OUT/manifest.webmanifest" <<'M'
{"name":"Geography Lab","short_name":"Geography Lab","start_url":"./index.html","scope":"./","display":"standalone","background_color":"#f4f7f2","theme_color":"#14492a","description":"Offline-first geography labs for learners, teachers and parents.","icons":[{"src":"icon-128.png","sizes":"128x128","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"}]}
M
cp src-tauri/icons/128x128.png "$OUT/icon-128.png"
cp src-tauri/icons/512x512.png "$OUT/icon-512.png"
python3 ../scripts/add_install.py "$OUT"
(cd "$OUT" && find . -type f ! -name sw.js ! -name pack-index.json | sed 's|^\./||' | sort) > "$GF"
VER=$(cd "$OUT" && find . -type f ! -name sw.js ! -name pack-index.json -exec sha1sum {} + | sort | sha1sum | cut -c1-12)
python3 - "$OUT/sw.js" "$VER" "$GF" <<'P'
import sys,json
files=['./']+[l.strip() for l in open(sys.argv[3]) if l.strip()]
open(sys.argv[1],'w').write('''const V="geo-%s",F=%s;
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith("geo-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||/pack-index[.]json/.test(e.request.url))return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):0)||fetch(e.request)))});
''' % (sys.argv[2], json.dumps(files)))
P
echo "web app built: $OUT ($(du -sh $OUT | cut -f1), $(wc -l < "$GF") files)"
