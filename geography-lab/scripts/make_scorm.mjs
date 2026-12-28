// Builds a SCORM 1.2 package for GSS-LMS (Learning tools) or any SCORM LMS: one SCO per lab, opens the lab, reports the checkpoint score.
// Usage: node scripts/make_scorm.mjs [--curriculum eswatini|caps] [--out geography-lab-scorm.zip]   (needs: python3 zipfile, run ./scripts/build_web.sh first)
// The lab app is copied into the package; each SCO page loads it with ?lab=<id>&scorm=1. The app reports through the SCORM API found in a parent or opener window.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const curr = arg('--curriculum', 'eswatini'), out = arg('--out', 'geography-lab-scorm-' + curr + '.zip');
if (!['eswatini', 'caps'].includes(curr)) { console.error('curriculum must be eswatini or caps'); process.exit(1); }
const dist = 'dist', stage = '.scorm-stage', L = (await import('./load_labs.mjs')).load(), CP = L.checkpoints;
rmSync(stage, { recursive: true, force: true }); mkdirSync(stage); cpSync(dist, join(stage, 'app'), { recursive: true });
const labs = L.labs.map(l => l.id).filter(id => CP[id] && !['packs', 'teacher'].includes(id)), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const titles = Object.fromEntries(L.labs.map(l => [l.id, l.title]));
for (const id of labs) writeFileSync(join(stage, `sco-${id}.html`), `<!doctype html><meta charset="utf-8"><title>${esc(titles[id] || id)}</title><body style="margin:0"><iframe id="f" src="app/index.html?lab=${id}&scorm=1&curr=${curr}" style="border:0;width:100%;height:100vh" title="${esc(titles[id] || id)}"></iframe>
<script>(function(){function find(w){for(var i=0;i<8&&w;i++){if(w.API)return w.API;w=w.parent===w?null:w.parent}return null}var api=find(window)||(window.opener&&find(window.opener));
if(api)api.LMSInitialize("");
window.addEventListener("message",function(e){var d=e.data;if(!d||d.type!=="geo-score"||!api)return;api.LMSSetValue("cmi.core.score.min","0");api.LMSSetValue("cmi.core.score.max",String(d.of));api.LMSSetValue("cmi.core.score.raw",String(d.best));api.LMSSetValue("cmi.core.lesson_status",d.best===d.of?"passed":"completed");api.LMSCommit("")});
window.addEventListener("unload",function(){if(api)api.LMSFinish("")})})();</script>`);
const manifest = `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="geography-lab-${curr}" version="1" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
<organizations default="org"><organization identifier="org"><title>Geography Lab (${curr === 'caps' ? 'South Africa CAPS' : 'Eswatini EGCSE/IGCSE'})</title>
${labs.map(id => `<item identifier="geo.${id}" identifierref="r-${id}"><title>${esc(titles[id] || id)}</title></item>`).join('\n')}
</organization></organizations>
<resources>
${labs.map(id => `<resource identifier="r-${id}" type="webcontent" adlcp:scormtype="sco" href="sco-${id}.html"><file href="sco-${id}.html"/></resource>`).join('\n')}
<resource identifier="r-app" type="webcontent" adlcp:scormtype="asset" href="app/index.html">${readdirSync(join(stage, 'app')).map(f => `<file href="app/${f}"/>`).join('')}</resource>
</resources></manifest>`;
writeFileSync(join(stage, 'imsmanifest.xml'), manifest);
writeFileSync(join(stage, 'outcomes.json'), readFileSync('data/outcomes.json'));
rmSync(out, { force: true });
execFileSync('python3', ['-c', 'import sys,os,zipfile\nz=zipfile.ZipFile(sys.argv[2],"w",zipfile.ZIP_DEFLATED)\nfor r,_,fs in os.walk(sys.argv[1]):\n  for f in fs:\n    p=os.path.join(r,f); z.write(p,os.path.relpath(p,sys.argv[1]))\nz.close()', stage, out]);
rmSync(stage, { recursive: true, force: true });
console.log(`Wrote ${out}: ${labs.length} lab(s), curriculum ${curr}`);
