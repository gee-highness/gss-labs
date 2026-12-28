// node scripts/test_shell.mjs: the update shell in a real app window (Linux: needs xvfb-run, minisign and the Tauri build libraries).
// Builds the test-only app in shared/lab-shell/examples/two-subjects, as two subjects and as one, and serves a signed
// update from this computer. Keys are made here and thrown away.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join, normalize } from 'node:path';
import { buildPack, sign, testKeys } from './build_pack.mjs';

const app = 'shared/lab-shell/examples/two-subjects';
const dir = mkdtempSync(join(tmpdir(), 'shell-'));
const site = join(dir, 'site');
const key = testKeys(dir);

const server = createServer((req, res) => {
  const file = join(site, normalize(req.url.split('?')[0]));
  if (!file.startsWith(site) || !existsSync(file)) { res.writeHead(404).end(); return; }
  res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));

const env = { ...process.env, LAB_UPDATE_URL: `http://127.0.0.1:${server.address().port}`, LAB_UPDATE_KEYS: key.public, LAB_BUILD_NUMBER: '1' };
const build = (features, to) => {
  execFileSync('cargo', ['build', '-q', ...features], { cwd: app, env, stdio: 'inherit' });
  copyFileSync(join(app, 'target/debug/lab-shell-example'), to);
};
const two = join(dir, 'two'), one = join(dir, 'one');
build([], two);
build(['--features', 'single'], one);

function publish(subject, n, mark) {
  const src = join(dir, `src-${subject}-${n}`);
  mkdirSync(src, { recursive: true });
  writeFileSync(join(src, 'index.html'), `<!doctype html><meta charset="utf-8"><p id="mark">${mark}</p><script>window.inline = 'ran'</script>`);
  buildPack({ subject, channel: 'live', number: n, src, out: site, changes: mark });
  sign(join(site, subject, 'live/manifest.json'), key.secret);
}

let runs = 0;
async function run(binary, home, body, args = [], extra = {}) {
  const steps = join(dir, `steps-${++runs}.js`);
  writeFileSync(steps, `
    const I = window.__TAURI__.core.invoke, say = line => I('say', { line: String(line) });
    console.log('step', sessionStorage.step, location.pathname);
    const mark = () => document.getElementById('mark')?.textContent;
    const step = sessionStorage.step || 'start';
    const go = (next, to) => { sessionStorage.step = next; if (to) location.href = to; else I('update_reload'); };
    (async () => { ${body} })().catch(e => say('error ' + e).then(() => say('done')));`);
  const child = spawn('xvfb-run', ['-a', binary, ...args], { env: { ...env, GTK_USE_PORTAL: '0', NO_AT_BRIDGE: '1', ...extra, HOME: join(dir, home), XDG_DATA_HOME: '', LAB_STEPS: steps }, detached: true });
  let out = '';
  child.stdout.on('data', d => { out += d; });
  child.stderr.on('data', d => { out += d; });
  const timer = setTimeout(() => process.kill(-child.pid), 180000);
  await new Promise(r => child.on('close', r));
  clearTimeout(timer);
  if (process.env.SHELL_LOG) console.log(out);
  const said = out.split('\n').filter(l => l.startsWith('SAY ')).map(l => l.slice(4));
  assert.equal(said.at(-1), 'done', 'the app did not finish:\n' + out);
  console.log('     ' + said.slice(0, -1).join(' | '));
  return said.slice(0, -1);
}

publish('math', 2, 'math updated');
publish('physics', 2, 'physics updated');
const file = join(dir, 'shared.labupdate');

console.log('download, install, reload, share');
assert.deepEqual(await run(two, 'a', `
  if (step === 'start') {
    localStorage.progress = 'kept';
    const found = await I('update_check', { channel: 'live' });
    say(found.map(f => f.subject + ' ' + f.number).join());
    for (const f of found) await I('update_apply', { subject: f.subject, channel: 'live' });
    go('open');
  } else if (step === 'open') go('look', '/physics/index.html');
  else {
    await I('update_confirm', { subject: null });
    say(mark() + ', script ' + window.inline + ', progress ' + localStorage.progress);
    say(await I('update_export', { subjects: ['math', 'physics'] }) ? 'saved' : 'not saved');
    say('done');
  }`, [], { LAB_EXPORT_TO: file }),
['math 2,physics 2', 'physics updated, script ran, progress kept', 'saved']);

console.log('still there after a restart');
assert.deepEqual(await run(two, 'a', `
  if (step === 'start') go('look', '/physics/index.html');
  else { say(mark() + ', progress ' + localStorage.progress); say((await I('update_status')).map(s => s.subject + ' ' + s.number + ' ' + s.shareable).join()); say('done'); }`),
['physics updated, progress kept', 'math 2 true,physics 2 true']);

const load = `
  if (step === 'start') {
    const bytes = new Uint8Array(await I('update_opened'));
    const show = list => list.map(i => i.subject + ' ' + i.outcome).join();
    say(show(await I('update_preview', bytes)));
    say((await I('update_status')).map(s => s.number).join());
    say(show(await I('update_import', bytes)));
    go('open');
  } else if (step === 'open') go('look', '/physics/index.html');
  else { await I('update_confirm', { subject: null }); say(mark()); say('done'); }`;

console.log('a one-subject app takes physics from a two-subject file');
assert.deepEqual(await run(one, 'b', load, [file]), ['math not_in_app,physics will_load', '1', 'math not_in_app,physics will_load', 'physics updated']);

console.log('and passes it on to a two-subject app');
const onward = join(dir, 'onward.labupdate');
await run(one, 'b', `await I('update_export', { subjects: ['physics'] }); say('done');`, [], { LAB_EXPORT_TO: onward });
assert.deepEqual(await run(two, 'c', load, [onward]), ['physics will_load', '1,1', 'physics will_load', 'physics updated']);

console.log('screens that never report in are rolled back');
publish('physics', 3, 'physics broken');
assert.deepEqual(await run(two, 'a', `
  if (step === 'start') { await I('update_apply', { subject: 'physics', channel: 'live' }); go('open'); }
  else if (step === 'open') go('broken', '/physics/index.html');
  else if (step === 'broken') { say(mark()); sessionStorage.step = 'after'; }
  else { say(mark() + ', progress ' + localStorage.progress); say('done'); }`, [], { LAB_START_SECONDS: '40' }),
['physics broken', 'physics updated, progress kept']);

server.close();
console.log('the update shell works in a real app window');
process.exit(0);
