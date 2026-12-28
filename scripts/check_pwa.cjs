// Every web app must be installable, save itself and then open with no internet. Build all five first.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..'), site = path.join(root, 'site');
const APPS = { genome: [site, 'app'], math: [site, 'math/app'], physics: [site, 'physics/app'], chemistry: [site, 'chemistry/app'], geography: [path.join(root, 'geography-lab', 'dist'), ''] };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
let failed = 0;
(async () => {
  const browser = await chromium.launch();
  for (const [name, [dir, sub]] of Object.entries(APPS)) {
    const server = http.createServer((q, r) => { let p = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html';
      fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
    await new Promise(ok => server.listen(0, ok));
    const url = `http://localhost:${server.address().port}/${sub ? sub + '/' : ''}`;
    const context = await browser.newContext({ viewport: { width: 360, height: 740 } }), page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    try {
      await page.goto(url);
      await page.evaluate(() => navigator.serviceWorker.ready);
      const cdp = await context.newCDPSession(page);
      const why = (await cdp.send('Page.getInstallabilityErrors')).installabilityErrors.map(e => e.errorId).filter(e => e !== 'in-incognito');
      assert.deepEqual(why, [], 'not installable');
      await context.setOffline(true);
      await page.reload(); await page.click('#install-app');
      await page.waitForFunction(() => /works without internet/.test(document.querySelector('#install-bar [role=status]').textContent));
      await page.goto(url); // the folder address, as a bookmark would
      assert((await page.innerText('body')).length > 200, 'empty page offline');
      // the browser's own install offer is used when there is one
      await page.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.asked = true; }; e.userChoice = Promise.resolve({ outcome: 'accepted' }); dispatchEvent(e); });
      await page.click('#install-app');
      await page.waitForFunction(() => window.asked && document.querySelector('#install-app').hidden);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= 360), 'sideways scroll at 360px');
      assert.deepEqual(errors, []);
      if (process.env.SHOTS) { await page.reload(); await page.screenshot({ path: `${process.env.SHOTS}/pwa-${name}.png` }); }
      console.log('ok', name);
    } catch (e) { failed++; console.log('FAIL', name, e.message.split('\n')[0], errors.slice(0, 2)); }
    await context.close(); server.close();
  }
  await browser.close(); process.exit(failed ? 1 : 0);
})();
