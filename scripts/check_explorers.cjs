// Ages 5 to 9, from a first start on a 390 x 844 phone: on every explorers screen the task and every button needed to finish it
// are on screen without scrolling, and nothing covers them. The same for the adults' everyday missions, which must also be
// won by their answer and not before. Build the web apps first. Usage: node scripts/check_explorers.cjs [app ...]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = { genome: 'site/app', math: 'site/math/app', physics: 'site/physics/app', chemistry: 'site/chemistry/app', geography: 'geography-lab/dist' };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm' };
const apps = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ROOT);
const look = () => { const out = [], root = document.getElementById('explore-body'); if (![...root.querySelectorAll('.xnav button')].some(b => b.getClientRects().length)) out.push('nothing shown');
  for (const e of root.querySelectorAll('h3, .xadult, .xsafe, button')) { if (!e.getClientRects().length) continue; const r = e.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    const name = e.textContent.trim().slice(0, 30); if (r.top < -1 || r.bottom > innerHeight + 1) out.push('off screen: ' + name); else if (!hit || !(e === hit || e.contains(hit))) out.push('covered: ' + name); }
  return out; };
(async () => {
  const browser = await chromium.launch(); let bad = 0;
  for (const app of apps) {
    const dir = path.join(__dirname, '..', ROOT[app]);
    const srv = http.createServer((q, r) => { let f = path.join(dir, q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || '' }); r.end(e ? '' : d); }); });
    await new Promise(done => srv.listen(0, done));
    const p = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
    p.on('pageerror', e => { bad++; console.log('FAIL ' + app + ' ' + e.message); });
    await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForTimeout(900);
    await p.click('[data-home-band="young"]'); await p.waitForTimeout(500);
    const start = await p.evaluate(() => ({ tiles: document.querySelectorAll('#pane-home .xgrid button:not(.xmore)').length, shown: document.querySelectorAll('#pane-home .xgrid button:not([hidden]):not(.xmore)').length, topics: window.XEXPLORE ? XEXPLORE.labs.reduce((n, l) => n + l.sets.length, 0) : 0, toast: !!document.querySelector('#who-toast:not([hidden])') }));
    if (start.tiles !== start.topics || start.shown > 8 || start.toast) { bad++; console.log('FAIL ' + app + ' first start: ' + start.tiles + ' tiles for ' + start.topics + ' topics' + (start.toast ? ', a message covers the page' : '')); }
    const tile = p.locator('#pane-home .xgrid button').first();
    if (start.tiles && await tile.isVisible()) await tile.click(); else { bad++; console.log('FAIL ' + app + ' no topic can be tapped on the first page'); await p.evaluate(() => showTab('explore')); }
    await p.waitForTimeout(300);
    let failed = 0, all = 0;
    for (const [id, i, n] of await p.evaluate(() => XEXPLORE.labs.flatMap(l => l.sets.flatMap((set, i) => set[3].map((_, n) => [l.id, i, n]))))) {
      all++; await p.evaluate(([id, i, n]) => { scrollTo(0, 0); XEXPLORE.open(id, i, n); }, [id, i, n]); await p.waitForTimeout(30);
      const found = await p.evaluate(look);
      // touch everything that answers, then look again: the reply must not push a button away
      await p.evaluate(() => document.querySelectorAll('#explore-body .xplate button, #explore-body .xrow button').forEach(b => b.click()));
      await p.evaluate(() => scrollTo(0, 0)); found.push(...await p.evaluate(look));
      if (found.length) { failed++; if (process.env.VERBOSE) console.log('     ' + app + ' ' + id + ' ' + i + '.' + n + ' ' + [...new Set(found)].slice(0, 3).join('; ')); }
    }
    if (failed) bad++; console.log((failed ? 'FAIL ' : 'ok   ') + app + ': ' + failed + ' of ' + all + ' screens do not fit');
    // adults
    await p.evaluate(() => localStorage.clear()); await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForTimeout(900);
    await p.click('[data-home-band="adult"]'); await p.waitForTimeout(500);
    const ids = await p.evaluate(() => [...document.querySelectorAll('#pane-home [data-every]')].map(b => b.dataset.every)), wrong = [];
    if (ids.length !== 4 || !await p.evaluate(() => { const e = document.querySelector('#pane-home .everyday'); return !!e && e.getBoundingClientRect().top < 200; })) wrong.push('Home does not start with four everyday missions');
    for (const id of ids) {
      await p.locator('[data-every="' + id + '"]').click(); await p.waitForTimeout(100);
      const fits = () => p.evaluate(() => [...document.querySelectorAll('.ev button, .ev input, .ev h3, .ev p')].filter(e => e.textContent || e.type === 'range').flatMap(e => { const r = e.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return r.top < -1 || r.bottom > innerHeight + 1 ? ['off screen: ' + e.textContent.slice(0, 30)] : hit && (e === hit || e.contains(hit)) ? [] : ['covered: ' + e.textContent.slice(0, 30)]; }));
      const found = await fits(), said = () => p.evaluate(() => document.querySelector('.ev-end').textContent);
      await p.waitForTimeout(800); if (await said()) found.push('won before anything was done');
      await p.evaluate(id => { const m = EVERYDAY.list().find(x => x.id === id); EVERYDAY.set(m.sort ? { in: m.sort.key, held: null } : Object.assign({}, m.start, m.solve)); }, id); await p.waitForTimeout(900);
      if (!await said()) found.push('the answer does not win'); found.push(...await fits());
      if (found.length) wrong.push(id + ': ' + [...new Set(found)].slice(0, 3).join('; '));
      await p.click('.ev-back'); await p.waitForTimeout(300);
    }
    if (wrong.length) bad++; console.log((wrong.length ? 'FAIL ' : 'ok   ') + app + ': ' + ids.length + ' everyday missions' + (wrong.length ? '\n     ' + wrong.join('\n     ') : ''));
    await p.close(); srv.close();
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
