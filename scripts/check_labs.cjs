// The completeness gate: every lab must have everything a lab needs. A new lab that misses one fails the build.
// Run after building: node scripts/check_labs.cjs [lab id]   (needs playwright)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const here = path.join(__dirname, '..'), root = here + '/site/app', only = process.argv[2];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.png': 'image/png', '.svg': 'image/svg+xml' };
const TOOL = /^(packs|challenges|yourdna|planner|browser|region|genetree)$/; // games and tools: the study rules do not apply, the screen rules do
const srv = http.createServer((q, r) => { let p = path.join(root, q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); });
srv.listen(0, async () => {
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), p = await (await b.newContext({ viewport: { width: 320, height: 700 }, serviceWorkers: 'block', reducedMotion: 'reduce' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:' + srv.address().port + '/'); await p.waitForSelector('#lab-pick option', { state: 'attached' }); await p.waitForTimeout(600);
  const ids = (await p.$$eval('#lab-pick option', o => o.map(x => x.value))).filter(i => !only || i === only), bad = {};
  for (const id of ids) {
    errs.length = 0; const miss = bad[id] = [];
    await p.evaluate(id => openLab(id), id); await p.waitForTimeout(300);
    miss.push(...await p.evaluate(({ id, study }) => {
      const out = [], B = document.getElementById('lab-body'), need = (ok, what) => { if (!ok) out.push(what); };
      if (study) {
        need(B.querySelector('canvas, svg'), 'no drawing or chart');
        const cp = (window.GL_CHECKPOINTS || {})[id]; need(cp && cp.length === 2, 'no two checkpoint questions');
        need((window.GL_LESSONS || []).some(l => l.lab === id), 'no lesson');
        need(B.querySelector('.note') || /source|data:|model|illustrat/i.test(B.textContent), 'no source or model note');
        need(Object.values(window.GSS_TOPICS).some(g => Object.values(g).some(rows => rows.some(r => r[2].includes(id)))) || /Beyond the syllabus/.test(B.textContent), 'no syllabus topic and no "Beyond the syllabus" label');
      }
      need(KIT_CFG.topics.some(t => t[2].includes(id)), 'not in the catalogue topics');
      for (const c of B.querySelectorAll('canvas, svg[role=img]')) need(c.getAttribute('aria-label'), 'drawing without a text label');
      for (const c of B.querySelectorAll('input, select, textarea')) need(c.getAttribute('aria-label') || c.closest('label'), 'control without a name: ' + (c.id || c.type));
      const dup = [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i); need(!dup.length, 'id used twice: ' + dup.join());
      const m = B.textContent.match(/\bNaN\b|\bundefined\b|Infinity|\[object/); need(!m, 'broken text on screen: ' + (m && m[0]));
      need(document.documentElement.scrollWidth <= innerWidth, 'scrolls sideways at 320px');
      return out;
    }, { id, study: !TOOL.test(id) }));
    if (errs.length) miss.push('error: ' + errs[0].slice(0, 120));
  }
  // the same labs again: dark and light, finger-sized controls, readable drawings, nothing fetched from elsewhere, and all of it with the network off
  const base = 'http://localhost:' + srv.address().port;
  for (const scheme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, colorScheme: scheme, reducedMotion: 'reduce' }), q = await ctx.newPage(), outside = [], fails = [];
    q.on('request', r => { if (!r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) outside.push(r.url()); }); q.on('pageerror', e => fails.push(e.message));
    await q.goto(base + '/'); await q.evaluate(() => navigator.serviceWorker.ready); await q.reload(); await q.waitForSelector('#lab-pick option', { state: 'attached' }); await q.waitForTimeout(800);
    await ctx.setOffline(true);
    for (const id of ids) {
      outside.length = 0; fails.length = 0; const t0 = Date.now();
      await q.evaluate(id => openLab(id), id); await q.waitForFunction(() => document.querySelector('#lab-body').childElementCount > 0); const ms = Date.now() - t0; await q.waitForTimeout(250);
      bad[id].push(...(await q.evaluate(scheme => {
        const out = [], B = document.getElementById('lab-body'); B.querySelectorAll('details').forEach(d => { d.open = true; });
        for (const e of B.querySelectorAll('button, select, summary, input:not([type=checkbox]):not([type=radio]):not([type=file])')) { const r = e.getBoundingClientRect(); if (r.width && r.height < 43.5) out.push('too small to tap: ' + (e.textContent || e.getAttribute('aria-label') || e.id).trim().slice(0, 30)); if (e.tabIndex < 0) out.push('not reachable by keyboard: ' + (e.id || e.textContent.slice(0, 30))); }
        const rgb = c => (c.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 4).map(Number), lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
        const page = () => { for (let e = B; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0) return c; } return [255, 255, 255]; };
        const pick = B.querySelector('#part-pick'), check = () => { for (const s of B.querySelectorAll('.parts svg, .flow svg')) { const shapes = [...s.querySelectorAll('rect, circle')]; for (const t of s.querySelectorAll('text')) { const r = t.getBBox(), x = r.x + r.width / 2, y = r.y + r.height / 2; let under = page(); for (const sh of shapes) { if (!(sh.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)) continue; const q = sh.getBBox(), f = getComputedStyle(sh).fill; if (f !== 'none' && x >= q.x && x <= q.x + q.width && y >= q.y && y <= q.y + q.height) under = rgb(f); } const a = lum(rgb(getComputedStyle(t).fill).slice(0, 3)), b = lum(under.slice(0, 3)), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); if (ratio < 4.5) out.push('hard to read in ' + scheme + ': "' + t.textContent + '" ' + ratio.toFixed(1) + ':1'); } } };
        check(); if (pick) for (const o of [...pick.options]) { pick.value = o.value; pick.onchange(); check(); }
        return out;
      }, scheme)));
      if (ms > 1500) bad[id].push('slow to open: ' + ms + ' ms');
      if (outside.length) bad[id].push('fetches from outside the app: ' + outside[0].slice(0, 80));
      if (fails.length) bad[id].push('fails with no network (' + scheme + '): ' + fails[0].slice(0, 100));
    }
    await ctx.close();
  }
  await b.close(); srv.close();
  const failed = Object.entries(bad).filter(([, m]) => m.length);
  for (const [id, m] of failed) console.log(id + ': ' + [...new Set(m)].join('; '));
  console.log(failed.length ? failed.length + ' of ' + ids.length + ' labs are incomplete' : 'labs complete: ' + ids.length + ' checked'); process.exit(failed.length ? 1 : 0);
});
