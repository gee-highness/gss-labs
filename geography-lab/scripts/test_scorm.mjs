// Builds the SCORM package for both curricula and checks it: manifest lists every lab, each SCO reports a score through a mock SCORM 1.2 API.
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const L = (await import('./load_labs.mjs')).load(), ids = L.labs.map(l => l.id).filter(id => !['packs', 'teacher'].includes(id));
for (const curr of ['eswatini', 'caps']) {
  const out = `/tmp/geo-scorm-test-${curr}.zip`; execFileSync('node', ['scripts/make_scorm.mjs', '--curriculum', curr, '--out', out], { stdio: 'pipe' });
  const list = execFileSync('python3', ['-c', 'import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);print("\\n".join(z.namelist()))', out]).toString().split('\n');
  assert.ok(list.includes('imsmanifest.xml') && list.includes('app/index.html'), 'manifest and app present');
  for (const id of ids) assert.ok(list.includes(`sco-${id}.html`), 'SCO for ' + id);
  const man = execFileSync('python3', ['-c', 'import sys,zipfile;print(zipfile.ZipFile(sys.argv[1]).read("imsmanifest.xml").decode())', out]).toString();
  assert.ok(list.includes('outcomes.json') && ids.every(id => man.includes('identifier="geo.' + id + '"')), 'outcome ids in manifest');
  assert.ok(man.includes('<schemaversion>1.2</schemaversion>') && man.includes(curr === 'caps' ? 'CAPS' : 'EGCSE'));
  assert.equal((man.match(/adlcp:scormtype="sco"/g) || []).length, ids.length);
  // run one SCO page against a mock LMS API: a posted checkpoint score becomes cmi.core.score.raw
  const html = execFileSync('python3', ['-c', 'import sys,zipfile;print(zipfile.ZipFile(sys.argv[1]).read("sco-" + sys.argv[2] + ".html").decode())', out, ids[0]]).toString(), script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const vals = {}, calls = [], api = { LMSInitialize: () => (calls.push('init'), 'true'), LMSSetValue: (k, v) => (vals[k] = v, 'true'), LMSCommit: () => 'true', LMSFinish: () => (calls.push('finish'), 'true') }, listeners = {};
  const win = { API: api, parent: null, addEventListener: (t, f) => (listeners[t] = f) }; win.parent = win; vm.runInNewContext(script, { window: win, setTimeout });
  listeners.message({ data: { type: 'geo-score', best: 2, of: 2 } }); listeners.unload();
  assert.deepEqual([vals['cmi.core.score.raw'], vals['cmi.core.score.max'], vals['cmi.core.lesson_status']], ['2', '2', 'passed']); assert.deepEqual(calls, ['init', 'finish']);
  listeners.message({ data: { type: 'geo-score', best: 1, of: 2 } }); assert.equal(vals['cmi.core.lesson_status'], 'completed');
  rmSync(out);
}
console.log('SCORM packages OK (' + ids.length + ' SCOs each for eswatini and caps)');
