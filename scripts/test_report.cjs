// The Send button: sends, keeps the report when it cannot, sends it later. Needs site/app (bash scripts/build_web.sh).
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..', 'site'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm' };
(async () => {
  const server = http.createServer((q, a) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith(path.sep)) f += 'index.html';
    fs.readFile(f, (e, x) => { a.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(f)] || '' }); a.end(e ? '' : x); }); });
  await new Promise(r => server.listen(0, r));
  const browser = await chromium.launch();
  for (const [where, page_] of [['app', '/app/'], ['website', '/']]) {
    const page = await (await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 } })).newPage();
    const got = [], errors = []; let status = 200;
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://gss-lms.vercel.app/api/v1/reports', r => { got.push(JSON.parse(r.request().postData())); r.fulfill({ status, headers: { 'access-control-allow-origin': '*' }, body: '{}' }); });
    await page.goto('http://localhost:' + server.address().port + page_);
    const box = page.locator('details.report:visible').first();
    if (where === 'app') await page.getByText('Grades 4 to 7').locator('visible=true').first().click();
    await box.locator('summary').click();
    const send = async words => { await box.locator('textarea').fill(words); await box.getByRole('button', { name: 'Send' }).click(); await box.getByRole('status').filter({ hasText: /Sent|kept/ }).waitFor(); return box.getByRole('status').innerText(); };
    assert.match(await send('The answer is wrong'), /^Sent/);
    assert.equal(got[0].kind, 'mistake'); assert.equal(got[0].text, 'The answer is wrong'); assert.ok(got[0].app && got[0].page);
    status = 503;
    assert.match(await send('Kept for later'), /kept on this device/);
    status = 200; got.length = 0;
    await page.evaluate(() => dispatchEvent(new Event('online')));
    await page.waitForFunction(() => localStorage.getItem('gss-reports') === '[]');
    assert.equal(got[0].text, 'Kept for later');
    assert.deepEqual(errors, []);
    if (process.env.SHOT) await box.screenshot({ path: process.env.SHOT + '-' + where + '.png' });
    console.log('ok', where);
  }
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
