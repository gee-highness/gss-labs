// How easy each app is, measured on a phone-sized screen (spec section 7). Fails if a number gets worse than docs/ease.json.
// Build the web app first. Usage: node scripts/check_ease.cjs <genome|math|physics|chemistry|geography> [--write]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const app = process.argv[2], repo = path.join(__dirname, '..'), ROOT = { genome: 'site/app', math: 'site/math/app', physics: 'site/physics/app', chemistry: 'site/chemistry/app', geography: 'geography-lab/dist' }[app];
if (!ROOT) { console.log('Which app? genome, math, physics, chemistry or geography'); process.exit(2); }
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let p = path.join(repo, ROOT, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); });
// [key, words, true when a higher number is better, slack]
const ROWS = [['gradeTaps', 'Taps to change grade, from any page', false, 0], ['places', 'Main places in the menu', false, 0], ['openScreens', 'Opening page, in phone screens', false, 0.3], ['pictureFirst', 'Labs with their picture on the first screen', true, 2], ['touch', 'Labs you control by touch, not only typing', true, 0], ['missions', 'Labs with three missions', true, 0], ['long', 'Labs longer than three screens', false, 2]];
srv.listen(0, async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForTimeout(900);
  const now = await p.evaluate(() => ({ gradeTaps: document.getElementById('who') ? 2 : 99, places: [...document.querySelectorAll('.bar [role=tab], .bar #more > summary')].filter(e => e.offsetParent).length, openScreens: +(document.documentElement.scrollHeight / innerHeight).toFixed(1) }));
  const ids = await p.$$eval('#lab-pick option', o => o.map(x => x.value)); Object.assign(now, { labs: ids.length, pictureFirst: 0, touch: 0, missions: 0, long: 0 });
  for (const id of ids) {
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(800); // sooner gives false results: labs draw, settle and tuck long parts after opening
    const m = await p.evaluate(() => {
      scrollTo(0, 0); const body = document.getElementById('lab-body'), seen = e => e.offsetParent !== null || e.getClientRects().length > 0;
      return {
        pictureFirst: [...body.parentElement.querySelectorAll('#mission svg, #lab-body svg, #lab-body canvas, #lab-body img')].some(e => { const r = e.getBoundingClientRect(); return seen(e) && r.width > 100 && r.height > 60 && r.top < innerHeight; }),
        // the mission's way to play counts too: a lab that folds below it is still played by touch
        touch: [...body.querySelectorAll('input[type=range], input[type=checkbox], input[type=radio], select, button:not(.savepng):not([type=submit]), [data-drag]'), ...body.parentElement.querySelectorAll('#mission .way [role=button], #mission .way button, #mission .way input[type=range]')].some(e => seen(e) && !e.closest('#cp-box')),
        missions: body.parentElement.querySelectorAll('.mission-mark').length >= 3,
        long: document.documentElement.scrollHeight > 3 * innerHeight,
      };
    });
    for (const k in m) if (m[k]) now[k]++;
  }
  await b.close(); srv.close();
  const file = path.join(repo, 'docs/ease.json'), all = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}, was = all[app];
  const worse = [];
  console.log(app + ' (' + now.labs + ' labs)');
  for (const [k, words, up, slack] of ROWS) { const bad = was && (up ? now[k] < was[k] - slack : now[k] > was[k] + slack); if (bad) worse.push(words); console.log('  ' + words.padEnd(46) + String(now[k]).padStart(5) + (was ? '   recorded ' + was[k] : '') + (bad ? '   WORSE' : '')); }
  if (process.argv.includes('--write')) { all[app] = now; fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n'); }
  else if (!was || worse.length) { console.log('FAIL ' + (was ? 'worse than docs/ease.json: ' + worse.join(', ') : 'no record: run with --write')); process.exit(1); }
});
