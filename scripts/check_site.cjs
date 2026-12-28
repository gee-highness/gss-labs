// The download site says what the code holds. Build the five web apps first, then: node scripts/check_site.cjs [folder for screenshots]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const site = path.join(__dirname, '..', 'site'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const APPS = { genome: 'app/', geography: 'geography/app/', math: 'math/app/', physics: 'physics/app/', chemistry: 'chemistry/app/' };
const srv = http.createServer((q, r) => { let p = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
(async () => {
  await new Promise(r => srv.listen(0, r)); const url = 'http://localhost:' + srv.address().port + '/', b = await chromium.launch();
  const want = {}, young = k => { const d = path.join(__dirname, '..', k === 'genome' ? 'apps/desktop/ui/explorers' : k + '-lab/ui/explorers'); return fs.readdirSync(d).reduce((a, f) => a + (fs.readFileSync(path.join(d, f), 'utf8').match(/^XLAB\('/gm) || []).length, 0); };
  for (const [k, at] of Object.entries(APPS)) { const p = await b.newPage({ serviceWorkers: 'block' }); await p.goto(url + at + 'index.html'); await p.waitForFunction(() => document.querySelector('#lab-pick option[value]:not([value=""])'));
    want[k] = await p.evaluate(() => [...document.querySelectorAll('#lab-pick option')].filter(o => o.value).length); await p.close(); }
  let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
  const page = fs.readFileSync(site + '/index.html', 'utf8'), say = (re, is, what) => { const m = page.match(re); if (!m || +m[1] !== is) fail(what + ': page says ' + (m ? m[1] : 'nothing') + ', code has ' + is); };
  say(/data-n="all">(\d+)/, Object.values(want).reduce((a, x) => a + x), 'all labs');
  for (const k of Object.keys(APPS)) { say(new RegExp(`data-n="${k}">(\\d+)`), want[k], k + ' labs'); say(new RegExp(`data-y="${k}">(\\d+)`), young(k), k + ' picture labs');
    const ages = JSON.parse(fs.readFileSync(path.join(__dirname, '..', k === 'genome' ? 'docs/AGES.json' : k + '-lab/docs/AGES.json'), 'utf8'));
    for (const band of ['little', 'primary', 'high', 'adult']) say(new RegExp(`data-a="${k} ${band}">(\\d+)`), Object.values(ages).filter(v => v.includes(band)).length, k + ' ' + band); }
  // layout and access, at the narrowest and a wide screen, light and dark
  const shots = process.argv[2], axe = (() => { try { return require.resolve('axe-core'); } catch (e) { console.log('note: axe-core not installed, access scan skipped'); } })();
  for (const at of ['', 'math/', 'physics/', 'chemistry/', 'geography/app/about.html']) for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
    const p = await b.newPage({ viewport: { width, height: 800 }, colorScheme, serviceWorkers: 'block' }), where = (at || 'home') + ' ' + width + ' ' + colorScheme;
    p.on('pageerror', e => fail(where + ': ' + e.message)); await p.goto(url + at); await p.waitForTimeout(400);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 0) fail(where + ': scrolls sideways by ' + over + 'px');
    const gone = await p.evaluate(async () => { const out = []; for (const a of document.querySelectorAll('a[href]')) { const u = new URL(a.href); if (u.origin !== location.origin) continue; if (u.pathname === location.pathname && u.hash) { if (!document.getElementById(u.hash.slice(1))) out.push(u.hash); } else if (!(await fetch(u)).ok) out.push(u.pathname); } return out; }); if (gone.length) fail(where + ': dead links ' + gone.join(', '));
    if (axe) { await p.addScriptTag({ path: axe }); const v = await p.evaluate(async () => (await axe.run()).violations.map(v => v.id + ' x' + v.nodes.length + ' ' + v.nodes[0].target)); if (v.length) fail(where + ': ' + v.join('; ')); }
    if (shots) await p.screenshot({ path: `${shots}/${(at || 'home').replace(/\W/g, '')}-${width}-${colorScheme}.png`, fullPage: true });
    await p.close(); }
  await b.close(); srv.close(); console.log(bad ? bad + ' problem(s)' : 'site OK: ' + JSON.stringify(want)); process.exit(bad ? 1 : 0);
})();
