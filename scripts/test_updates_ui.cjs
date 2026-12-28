// The "Updates and sharing" page, "Suggest a fix" and the owner's review page, driven with a pretend app underneath.
// node scripts/test_updates_ui.cjs [name]. Needs playwright; with axe-core it also scans for accessibility. SHOTS=folder saves pictures.
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path'), assert = require('assert/strict');
const root = path.join(__dirname, '..'), only = process.argv[2];
let axe = null; try { axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); } catch (e) { }
const theme = fs.readFileSync(path.join(root, 'math-lab/ui/index.html'), 'utf8').match(/:root\{--bg[\s\S]*?\n@media \(prefers-color-scheme:dark\)[^\n]*/)[0];
const PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Physics Lab</title>
<link rel="stylesheet" href="math-lab/ui/kit.css"><style>${theme}</style><body><main><section data-pane="labs"><h1>Physics Lab</h1><div id="lab-home">
<p>Mass is measured in newtons.</p><p>A force is a push or a pull.</p><ul><li>Count on in 50s from 2 350.</li></ul><p>You pushed with 20 N.</p></div></section></main>
<select id="lab-pick" hidden><option value="forces">Forces</option><option value="waves">Waves</option></select><h2 id="lab-title"></h2>
<script>window.GSS_CHECKED = { waves: { date: "2026-01-05" } };</script><script src="shared/ui/checked.js"></script><script>window.WORDS = { 'physics.1': 'Mass is measured in newtons.', 'physics.2': 'A force is a push or a pull.', 'physics.3': 'count|4|Count on in 50s from 2 350.|2 400|Add 50' };</script><script src="shared/ui/updates.js"></script><script src="shared/ui/fix.js"></script></body></html>`;
const srv = http.createServer((q, r) => {
  const url = decodeURIComponent(q.url.split('?')[0]);
  if (url === '/') return r.writeHead(200, { 'content-type': 'text/html' }).end(PAGE);
  const type = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.woff2': 'font/woff2' }[path.extname(url)];
  fs.readFile(path.join(root, path.normalize(url)), (e, d) => r.writeHead(e ? 404 : 200, { 'content-type': type || 'text/plain' }).end(e ? '' : d));
});

// The pretend app. `opts` change its answers; every call is recorded in window.calls.
function fake(opts) {
  window.calls = [];
  if (opts.broken) window.GSS_ERRORS = 1;
  const state = JSON.parse(sessionStorage.fake || 'null') || { number: 1 };
  const one = { subject: 'physics', number: 202601030000, date: '2026-01-03', shareable: true, size: 2200000, changes: 'Fixes in forces.', fixes: [] };
  const status = opts.status || [one];
  const listeners = {};
  let release;
  const answers = {
    lab_info: () => ({ mobile: !!opts.mobile }),
    update_status: () => status,
    update_check: () => { if (opts.offline && !state.retried) { state.retried = 1; throw 'Could not reach the update site. Check the internet and try again.'; }
      return opts.found || [{ subject: 'physics', number: 202601040000, size: 38000, changes: 'New question on waves.', needs_app: false }]; },
    app_check: () => opts.app || null, app_download: () => null,
    free_space_ok: () => !opts.full,
    update_apply: async a => { listeners['lab-update-progress']?.({ payload: { subject: a.subject, done: 19000, total: 38000 } }); if (opts.slow) await new Promise((ok, no) => { release = no; }); if (opts.refuse) throw opts.refuse; },
    update_cancel: () => release?.('Stopped. You still have the lessons you had.'),
    update_reload: () => { sessionStorage.fake = JSON.stringify(state); location.reload(); },
    update_undo: () => true, update_confirm: () => null, update_opened: () => new ArrayBuffer(0),
    update_export: () => 'lessons-2026-01-04.labupdate',
    update_preview: () => opts.preview || [{ subject: 'physics', outcome: 'will_load', number: 2, changes: 'Better', message: '' }, { subject: 'chemistry', outcome: 'not_in_app', number: 0, changes: '', message: '' }, { subject: 'math', outcome: 'already_have', number: 0, changes: '', message: '' }],
    update_import: () => [{ subject: 'physics', outcome: 'will_load', number: 2, changes: 'Better', message: '' }],
    class_start: () => ({ address: '192.168.1.20:4100', code: 'K7M2Q' }), class_stop: () => null, class_count: () => 3,
    class_fetch: a => { if (a.code !== 'K7M2Q') throw 'Could not reach your teacher. Check the address, the code and that you are on the same network.'; return [{ subject: 'physics', outcome: 'will_load', changes: 'Better', number: 2, message: '' }]; },
    file_send: () => true,
  };
  window.__TAURI__ = {
    core: { invoke: async (cmd, args) => { window.calls.push([cmd, args instanceof Uint8Array ? { bytes: args.length } : args]); if (!answers[cmd]) throw 'no command ' + cmd; return answers[cmd](args || {}); } },
    event: { listen: async (name, fn) => { listeners[name] = fn; return () => delete listeners[name]; } },
  };
}

const T = [], test = (name, fn, opt = {}) => { if (!only || name.includes(only)) T.push([name, fn, opt]); };
const called = (p, name) => p.evaluate(n => window.calls.filter(c => c[0] === n).map(c => c[1] ?? null), name);
const open = async p => { await p.click('button:has-text("Updates and sharing")'); await p.waitForSelector('dialog#upd[open] h2'); assert.doesNotMatch(await p.innerText('dialog#upd'), /\b(null|false|undefined|NaN)\b/); };
const text = p => p.innerText('dialog[open]');
const check = async p => { await p.click('#upd button:has-text("Check for updates")'); await p.waitForSelector('#upd button:has-text("Update 38 KB"), #upd .upd-msg:not(:empty)'); };
const files = async p => { await p.click('#upd summary:has-text("No internet? Use a file")'); };
const teachers = async p => { await p.click('#upd summary:has-text("For teachers")'); };
const load = async p => { await files(p); await p.setInputFiles('#upd input[type=file]', { name: 'x.labupdate', mimeType: 'application/octet-stream', buffer: Buffer.from('zip') }); await p.waitForSelector('#upd .upd-preview'); };
const narrow = async p => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'scrolls sideways');
const two = [{ subject: 'math', number: 2, date: '2026-01-02', shareable: true, size: 100000, changes: '', fixes: [] }, { subject: 'physics', number: 1, date: null, shareable: false, size: 0, changes: '', fixes: [] }];

const show = (p, id) => p.evaluate(id => { document.getElementById('lab-pick').value = id; document.getElementById('lab-title').textContent = id; }, id);
test('unsigned lab says Not yet checked by a teacher, on the web too', async p => { await show(p, 'forces'); await p.waitForSelector('text=Not yet checked by a teacher'); assert.equal(await p.locator('.checked-mark').count(), 1); }, { web: true });
test('signed lab shows the date', async p => { await show(p, 'forces'); await show(p, 'waves'); await p.waitForSelector('text=Checked by a teacher, 5 January 2026'); assert.equal(await p.locator('.checked-mark').count(), 1); });
test('hidden on the web', async p => { assert.equal(await p.locator('button:has-text("Updates and sharing")').count(), 0); assert.equal(await p.locator('dialog').count(), 0); }, { web: true });
test('hidden where the web shim pretends to be the app', async p => { assert.equal(await p.locator('button:has-text("Updates and sharing")').count(), 0); }, { web: true, shim: true });
test('a page with a script error is not confirmed, so it rolls back', async p => { await p.waitForTimeout(400); assert.equal((await called(p, 'update_confirm')).length, 0); }, { opts: { broken: true } });
test('a newer app is offered even when the lessons check fails', async p => { await open(p); await p.click('#upd button:has-text("Check for updates")'); await p.waitForSelector('#upd button:text-is("Get it")'); assert.match(await text(p), /Check the internet/); },
  { opts: { offline: true, app: { version: '2', size: 18000000, url: 'https://x' } } });
test('the first screen is confirmed', async p => { await p.waitForFunction(() => window.calls.some(c => c[0] === 'update_confirm')); });
test('online update is shown first and file tools are closed', async p => {
  await open(p); const t = await text(p); assert.match(t, /Best: update here yourself, over the internet\./); assert.ok(t.indexOf('Check for updates') < t.indexOf('No internet?'));
  assert.equal(await p.locator('#upd button:has-text("Load a file")').isVisible(), false); assert.equal((await called(p, 'update_check')).length, 0, 'nothing checks by itself');
});
test('one subject shows one row and no tick boxes', async p => { await open(p); assert.equal(await p.locator('#upd .upd-row').count(), 1); await files(p); assert.equal(await p.locator('#upd input[type=checkbox][name=share]').count(), 0); });
test('two subjects can be ticked', async p => {
  await open(p); await files(p); assert.equal(await p.locator('#upd input[name=share]').count(), 2); assert.equal(await p.locator('#upd input[name=share]:checked').count(), 1);
  assert.equal(await p.locator('#upd input[name=share]:disabled').count(), 1); assert.match(await text(p), /nothing to share yet\. update first/i);
  await p.click('#upd button:has-text("Share lessons")'); await p.waitForSelector('#upd .upd-msg:not(:empty)'); assert.deepEqual(await called(p, 'update_export'), [{ subjects: ['math'] }]); assert.match(await text(p), /Saved lessons-/);
}, { opts: { status: two } });
test('nothing to share explains why', async p => { await open(p); await files(p); assert.equal(await p.locator('#upd button:has-text("Share lessons")').isDisabled(), true); assert.match(await text(p), /nothing to share yet\. update first/i); },
  { opts: { status: [{ subject: 'physics', number: 1, date: null, shareable: false, size: 0, changes: '', fixes: [] }] } });
test('size shown before download and every download button shows its size', async p => {
  await open(p); await check(p); assert.equal(await p.locator('#upd button:text-is("Update 38 KB")').count(), 1); assert.match(await text(p), /New question on waves/); assert.equal((await called(p, 'update_apply')).length, 0);
});
test('two updates offer Update all with the total', async p => { await open(p); await p.click('#upd button:has-text("Check for updates")'); await p.waitForSelector('#upd button:has-text("Update all 9.1 MB")'); assert.equal(await p.locator('#upd button:text-is("Update 4 MB")').count(), 1); },
  { opts: { status: two, found: [{ subject: 'math', number: 9, size: 4000000, changes: 'a', needs_app: false }, { subject: 'physics', number: 9, size: 5100000, changes: 'b', needs_app: false }] } });
test('update installs, reloads, says what changed and offers Undo', async p => {
  await open(p); await check(p); await p.click('#upd button:has-text("Update 38 KB")'); await p.waitForSelector('#upd .upd-done'); assert.match(await text(p), /Updated\. New question on waves\./);
  assert.deepEqual(await called(p, 'update_reload'), [], 'the page was reloaded'); await p.click('#upd button:has-text("Undo")'); await p.waitForFunction(() => window.calls.some(c => c[0] === 'update_confirm'));
});
test('progress counts up and can be cancelled', async p => {
  await open(p); await check(p); await p.click('#upd button:has-text("Update 38 KB")'); await p.waitForSelector('#upd progress'); assert.match(await text(p), /19 of 38 KB/); await p.click('#upd button:text-is("Cancel")');
  await p.waitForSelector('#upd button:has-text("Update 38 KB")'); assert.match(await text(p), /Stopped\. You still have/);
}, { opts: { slow: true } });
test('refusal message is shown', async p => { await open(p); await check(p); await p.click('#upd button:has-text("Update 38 KB")'); await p.waitForSelector('#upd .upd-msg:not(:empty)'); assert.match(await text(p), /Install the newest app first\./); }, { opts: { refuse: 'Install the newest app first.' } });
test('no space is said before download', async p => { await open(p); await check(p); await p.click('#upd button:has-text("Update 38 KB")'); await p.waitForSelector('#upd .upd-msg:not(:empty)'); assert.match(await text(p), /not enough space.*Free some space/i); assert.equal((await called(p, 'update_apply')).length, 0); }, { opts: { full: true } });
test('lost connection offers Try again', async p => { await open(p); await check(p); assert.match(await text(p), /Check the internet/); await p.click('#upd button:text-is("Try again")'); await p.waitForSelector('#upd button:has-text("Update 38 KB")'); }, { opts: { offline: true } });
test('new app version shows Get it and opens the link', async p => {
  await open(p); await p.click('#upd button:has-text("Check for updates")'); await p.click('#upd button:text-is("Get it")'); assert.match(await text(p), /A new version of the app is out \(18 MB\)/); assert.equal((await called(p, 'app_download')).length, 1);
}, { opts: { app: { version: '0.2.0', size: 18000000, url: 'https://x' } } });
test('lessons that need the newer app say so', async p => { await open(p); await p.click('#upd button:has-text("Check for updates")'); await p.waitForSelector('#upd button:text-is("Get it")'); assert.match(await text(p), /need the newer app/); },
  { opts: { app: { version: '0.2.0', size: 18000000, url: 'https://x' }, found: [{ subject: 'physics', number: 0, size: 0, changes: '', needs_app: true }] } });
test('last checked is shown offline', async p => {
  await p.evaluate(() => localStorage.setItem('upd-checked', String(Date.now() - 12 * 864e5))); await open(p); assert.match(await text(p), /Last checked 12 days ago/); assert.equal((await called(p, 'update_check')).length, 0);
});
test('preview shows will load and skipped', async p => { await open(p); await load(p); const t = await text(p); assert.match(t, /newer than yours: will load/); assert.match(t, /not part of this app: skipped/); assert.match(t, /you already have this: skipped/); assert.equal((await called(p, 'update_import')).length, 0); assert.equal(await p.locator('#upd button:text-is("Load Physics")').count(), 1); });
test('cancel changes nothing', async p => { await open(p); await load(p); await p.click('#upd .upd-preview button:text-is("Cancel")'); assert.equal(await p.locator('#upd .upd-preview').count(), 0); assert.equal((await called(p, 'update_import')).length, 0); });
test('undo offered after load', async p => { await open(p); await load(p); await p.click('#upd button:text-is("Load Physics")'); await p.waitForSelector('#upd .upd-done button:has-text("Undo")'); assert.match(await text(p), /Better/); });
test('share with a class shows address and code, and stops when the page closes', async p => {
  await open(p); await teachers(p); await p.click('#upd button:has-text("Share with my class")'); await p.waitForSelector('#upd .upd-code'); assert.match(await text(p), /192\.168\.1\.20:4100[\s\S]*K7M2Q/); assert.match(await text(p), /3 devices/);
  await p.click('#upd button:text-is("Close")'); await p.waitForFunction(() => window.calls.some(c => c[0] === 'class_stop'));
});
test('phones can get from a teacher but not serve', async p => { await open(p); await teachers(p); assert.equal(await p.locator('#upd button:has-text("Share with my class")').count(), 0); assert.equal(await p.locator('#upd button:has-text("Get from a teacher nearby")').count(), 1); }, { opts: { mobile: true } });
test('get from a teacher nearby: a wrong code says what to check, the right one loads', async p => {
  await open(p); await teachers(p); await p.fill('#upd input[name=address]', '192.168.1.20:4100'); await p.fill('#upd input[name=code]', 'WRONG'); await p.click('#upd button:has-text("Get from a teacher nearby")');
  await p.waitForSelector('#upd .upd-msg:not(:empty)'); assert.match(await text(p), /Check the address, the code/); await p.fill('#upd input[name=code]', 'K7M2Q'); await p.click('#upd button:has-text("Get from a teacher nearby")'); await p.waitForSelector('#upd .upd-done');
});
test('test copies are a teacher setting', async p => { await open(p); await teachers(p); await p.check('#upd input[name=testing]'); await check(p); assert.deepEqual(await called(p, 'update_check'), [{ channel: 'test' }]); });
test('tap shows the old text and makes a labfix file with the key', async p => {
  await open(p); await teachers(p); await p.click('#upd button:has-text("Suggest a fix")'); assert.equal(await p.locator('dialog[open]').count(), 0); assert.match(await p.innerText('body'), /Tap the sentence that is wrong/);
  await p.click('text=Mass is measured in newtons.'); await p.waitForSelector('dialog#fix[open]'); assert.equal(await p.inputValue('#fix textarea'), 'Mass is measured in newtons.');
  await p.click('#fix button:has-text("Send fix")'); assert.match(await text(p), /Change the words first/);
  await p.fill('#fix textarea', 'Mass is measured in kilograms.'); await p.fill('#fix input[name=why]', 'Mixed up'); await p.click('#fix button:has-text("Send fix")'); await p.waitForFunction(() => window.calls.some(c => c[0] === 'file_send'));
  const [sent] = await called(p, 'file_send'), fix = JSON.parse(sent.text); assert.match(sent.name, /^fix-[a-z0-9]+\.labfix$/);
  assert.deepEqual({ ...fix, id: 0 }, { id: 0, subject: 'physics', key: 'physics.1', old: 'Mass is measured in newtons.', new: 'Mass is measured in kilograms.', reason: 'Mixed up', number: 202601030000 });
  assert.match(await text(p), /Your fix is in/);
});
const fixOf = async (p, on, to) => { await open(p); await teachers(p); await p.click('#upd button:has-text("Suggest a fix")'); await p.click(on); await p.waitForSelector('dialog#fix[open]'); await p.fill('#fix textarea', to); await p.click('#fix button:has-text("Send fix")'); await p.waitForFunction(() => window.calls.some(c => c[0] === 'file_send')); return JSON.parse((await called(p, 'file_send'))[0].text); };
test('a sentence inside a question keeps the question key', async p => { const f = await fixOf(p, 'li', 'Count on in fifties from 2 350.'); assert.deepEqual([f.key, f.old], ['physics.3', 'Count on in 50s from 2 350.']); });
test('words the lab worked out go without a key, for a second look', async p => { const f = await fixOf(p, 'text=You pushed with 20 N.', 'You pushed with 20 newtons.'); assert.deepEqual([f.key, f.old, f.subject], ['', 'You pushed with 20 N.', 'physics']); });
test('buttons and links still work while fixing', async p => { await open(p); await teachers(p); await p.click('#upd button:has-text("Suggest a fix")'); await p.click('button:has-text("Updates and sharing")'); await p.waitForSelector('#upd[open]'); });
test('keyboard can suggest a fix and stop', async p => {
  await open(p); await teachers(p); await p.click('#upd button:has-text("Suggest a fix")'); await p.focus('p:text-is("A force is a push or a pull.")'); await p.keyboard.press('Enter'); await p.waitForSelector('dialog#fix[open]'); await p.keyboard.press('Escape');
  await p.click('button:has-text("Stop fixing")'); assert.equal(await p.locator('#lab-home [tabindex]').count(), 0); await p.click('text=A force is a push or a pull.'); assert.equal(await p.locator('dialog[open]').count(), 0);
});
test('sent fix shows Your fix is in after the update', async p => {
  await p.evaluate(() => localStorage.setItem('fix-sent', JSON.stringify([{ id: 'abc', words: 'Mass is measured in newtons.' }, { id: 'zzz', words: 'other' }]))); await open(p);
  assert.match(await text(p), /Your fix is in\.[\s\S]*Mass is measured in newtons\.[\s\S]*Thank you/); assert.doesNotMatch(await text(p), /other/);
}, { opts: { status: [{ subject: 'physics', number: 5, date: '2026-01-05', shareable: true, size: 1, changes: '', fixes: ['abc'] }] } });
test('fix text is shown as text, never as HTML', async p => {
  await p.goto(p.base + 'tools/review/index.html'); const bad = '<img src=x onerror="window.pwned=1">';
  await p.setInputFiles('input[type=file]', { name: 'a.labfix', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ id: 'a', subject: 'physics', key: bad, old: bad, new: bad, reason: bad, number: 1 })) });
  await p.waitForSelector('.fix-card'); assert.equal(await p.locator('.fix-card img').count(), 0); assert.ok((await p.innerText('.fix-card')).includes(bad)); assert.equal(await p.evaluate(() => window.pwned), undefined);
});
test('review accepts, edits and rejects, and saves accepted.json', async p => {
  await p.goto(p.base + 'tools/review/index.html');
  const fix = id => ({ name: id + '.labfix', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ id, subject: 'physics', key: 'physics.' + id, old: 'old ' + id, new: 'new ' + id, reason: 'why ' + id, number: 1 })) });
  await p.setInputFiles('input[type=file]', [fix('1'), fix('2'), fix('3'), { name: 'junk.labfix', mimeType: 'application/json', buffer: Buffer.from('{') }]);
  await p.waitForSelector('.fix-card'); assert.equal(await p.locator('.fix-card').count(), 3); assert.match(await p.innerText('body'), /junk\.labfix could not be read/); assert.equal(await p.locator('button:has-text("Save accepted.json")').isDisabled(), true);
  const card = n => p.locator('.fix-card').nth(n);
  await card(0).locator('button:text-is("Accept")').click(); await card(1).locator('button:text-is("Edit")').click(); await card(1).locator('textarea').fill('better 2'); await card(1).locator('button:text-is("Accept")').click(); await card(2).locator('button:text-is("Reject")').click();
  const [d] = await Promise.all([p.waitForEvent('download'), p.click('button:has-text("Save accepted.json")')]); assert.equal(d.suggestedFilename(), 'accepted.json');
  assert.deepEqual(JSON.parse(fs.readFileSync(await d.path(), 'utf8')).fixes.map(f => [f.id, f.new]), [['1', 'new 1'], ['2', 'better 2']]);
  await narrow(p);
}, { width: 320 });
test('works by keyboard at 320px with no sideways scroll', async p => {
  await p.focus('button:has-text("Updates and sharing")'); await p.keyboard.press('Enter'); await p.waitForSelector('#upd[open]'); await narrow(p);
  for (const s of ['No internet? Use a file', 'For teachers']) { await p.focus(`#upd summary:has-text("${s}")`); await p.keyboard.press('Enter'); }
  await p.focus('#upd button:has-text("Check for updates")'); await p.keyboard.press('Enter'); await p.waitForSelector('#upd button:has-text("Update 38 KB")'); await narrow(p);
  for (const b of await p.locator('#upd button:visible').all()) assert.ok((await b.boundingBox()).height >= 44);
  await p.keyboard.press('Escape'); assert.equal(await p.locator('#upd[open]').count(), 0);
}, { width: 320, height: 640, opts: { status: two, app: { version: '2', size: 18000000, url: 'https://x' } } });

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/`, browser = await chromium.launch(); let failed = 0;
  for (const [name, fn, opt] of T) {
    const ctx = await browser.newContext({ viewport: { width: opt.width || 900, height: opt.height || 800 }, acceptDownloads: true }), page = await ctx.newPage(), errors = [];
    page.base = base; page.on('pageerror', e => errors.push(e.message)); page.setDefaultTimeout(5000);
    if (!opt.web) await page.addInitScript(fake, opt.opts || {});
    if (opt.shim) await page.addInitScript(() => { window.__TAURI__ = { web: true, core: { invoke: async () => { throw 'unknown command'; } } }; });
    try {
      await page.goto(base); await fn(page); assert.deepEqual(errors, []);
      if (axe) { await page.addScriptTag({ content: axe }); const bad = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }).then(r => r.violations.map(v => v.id + ' ' + v.nodes.map(n => n.target).join()))); assert.deepEqual(bad, []); }
      console.log('ok   ' + name);
    } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message.split('\n').slice(0, 6).join('\n     ')); }
    await ctx.close();
  }
  if (process.env.SHOTS) for (const [w, dark] of [[320, false], [1280, false], [320, true], [1280, true]]) {
    for (const view of ['page', 'preview', 'error', 'teachers']) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: dark ? 'dark' : 'light', deviceScaleFactor: 1 }), p = await ctx.newPage();
      await p.addInitScript(fake, { status: two, offline: view === 'error', app: { version: '0.2.0', size: 18000000 } }); await p.goto(base); await open(p);
      if (view === 'page') await check(p).catch(() => { });
      if (view === 'error') await check(p);
      if (view === 'preview') await load(p);
      if (view === 'teachers') { await teachers(p); await p.click('#upd button:has-text("Share with my class")'); await p.waitForSelector('.upd-code'); }
      await p.screenshot({ path: path.join(process.env.SHOTS, `${view}-${w}-${dark ? 'dark' : 'light'}.png`), fullPage: true }); await ctx.close();
    }
  }
  await browser.close(); srv.close(); console.log(`${T.length - failed} of ${T.length} passed${axe ? '' : ' (no axe-core: accessibility not scanned)'}`); process.exit(failed ? 1 : 0);
})();
