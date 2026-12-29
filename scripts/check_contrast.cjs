// Every word inside a drawing can be read, light and dark: 4.5 to 1 against what is painted under it,
// whole (1px inside the drawing) and not on top of another word.
// Checks each mission (at the start and solved) and each lab's lesson drawings. Build the web apps first.
// Usage: node scripts/check_contrast.cjs [genome|math|physics|chemistry|geography ...]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROOT = { genome: 'site/app', math: 'site/math/app', physics: 'site/physics/app', chemistry: 'site/chemistry/app', geography: 'geography-lab/dist' };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm' };
const look = where => {
  const view = document.getElementById('lab-view'), cv = document.createElement('canvas'); cv.width = cv.height = 1; const x = cv.getContext('2d', { willReadFrequently: true });
  // any CSS colour, painted over what is already there
  const paint = (colour, alpha) => { x.globalAlpha = alpha; x.fillStyle = colour; x.fillRect(0, 0, 1, 1); };
  const read = () => [...x.getImageData(0, 0, 1, 1).data].slice(0, 3);
  const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const alphaOf = e => { let a = 1; for (; e && e !== document.documentElement; e = e.parentElement) a *= +getComputedStyle(e).opacity; return a; };
  const behind = e => { const stack = []; for (; e; e = e.parentElement) stack.push(getComputedStyle(e).backgroundColor); x.clearRect(0, 0, 1, 1); paint('#fff', 1); for (const c of stack.reverse()) paint(c, 1); };
  const out = [];
  for (const svg of view.querySelectorAll('svg')) {
    if (!svg.getClientRects().length) continue;
    const shapes = [...svg.querySelectorAll('rect, circle, ellipse, path, polygon')];
    const frame = svg.getBoundingClientRect(), placed = [];
    for (const t of svg.querySelectorAll('text')) {
      const box = t.getBoundingClientRect(), said = t.textContent.trim();
      if (said && box.width && getComputedStyle(t).visibility !== 'hidden') {
        // the box of a line of text has room above and below its letters
        const top = box.top + box.height * 0.14, bottom = box.bottom - box.height * 0.14;
        if (box.left < frame.left + 1 || box.right > frame.right - 1 || top < frame.top || bottom > frame.bottom) out.push(where + ' "' + said.slice(0, 30) + '" cut off or at the edge [' + [box.left - frame.left, frame.right - box.right, top - frame.top, frame.bottom - bottom].map(Math.round).join() + ']');
        for (const [other, o, a, b] of placed) if (Math.min(box.right, o.right) - Math.max(box.left, o.left) > 1 && Math.min(box.bottom, o.bottom) - Math.max(box.top, o.top) > box.height * 0.2) out.push(where + ' "' + said.slice(0, 20) + '" on "' + other.slice(0, 20) + '"');
        placed.push([said, box, top, bottom]);
      }
      const words = t.textContent.trim(), r = t.getBoundingClientRect(); if (!words || !r.width || getComputedStyle(t).visibility === 'hidden') continue;
      const mx = r.x + r.width / 2, my = r.y + r.height / 2;
      behind(svg);
      for (const s of shapes) {
        if (!(s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        const st = getComputedStyle(s); if (st.fill === 'none' || st.visibility === 'hidden') continue;
        const m = s.getScreenCTM(); if (!m || !s.isPointInFill(new DOMPoint(mx, my).matrixTransform(m.inverse()))) continue;
        const id = (st.fill.match(/url\("?#([^")]+)/) || [])[1], stops = id ? [...document.getElementById(id).querySelectorAll('stop')] : [];
        if (!id) paint(st.fill, +st.fillOpacity * alphaOf(s)); else if (stops.length) { paint(getComputedStyle(stops[0]).stopColor, alphaOf(s)); paint(getComputedStyle(stops[stops.length - 1]).stopColor, alphaOf(s) / 2); }
      }
      const under = read(), ts = getComputedStyle(t); paint(ts.fill, +ts.fillOpacity * alphaOf(t));
      const a = lum(read()), b = lum(under), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      if (ratio < 4.5) out.push(where + ' "' + words.slice(0, 30) + '" ' + ratio.toFixed(1) + ':1 (' + ts.fill + ' on rgb ' + under.join() + ')');
    }
  }
  return out;
};
(async () => {
  const browser = await chromium.launch(); let bad = 0;
  for (const app of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ROOT)) {
    const srv = http.createServer((q, r) => { let f = path.join(__dirname, '..', ROOT[app], q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || '' }); r.end(e ? '' : d); }); });
    await new Promise(done => srv.listen(0, done));
    for (const scheme of ['light', 'dark']) {
      const p = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: scheme, serviceWorkers: 'block', reducedMotion: 'reduce' });
      await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForTimeout(900);
      const ids = await p.evaluate(() => [...document.querySelectorAll('#lab-pick option')].map(o => o.value)), found = new Set();
      for (const id of ids) {
        await p.evaluate(id => { localStorage.clear(); openLab(id); }, id); await p.waitForTimeout(700);
        (await p.evaluate(look, id + ' mission:')).forEach(f => found.add(f));
        await p.evaluate(() => { const b = document.querySelector('#lab-view .apart-open'); if (b) b.click(); document.querySelectorAll('#lab-body details').forEach(d => { d.open = true; }); });
        (await p.evaluate(look, id + ':')).forEach(f => found.add(f));
        const solved = await p.evaluate(id => { const c = document.getElementById('mission'), m = window.MISSION && MISSION.list()[id]; if (!c || !c.game || !m || !m.way || !m.way.solve) return false; c.game.set(m.way.solve); return true; }, id);
        if (solved) { await p.waitForTimeout(820); (await p.evaluate(look, id + ' solved:')).forEach(f => found.add(f)); }
      }
      if (found.size) bad++; console.log((found.size ? 'FAIL ' : 'ok   ') + app + ' ' + scheme + ': ' + (found.size ? found.size + ' faint, cut or overlapping words' : ids.length + ' labs'));
      for (const f of [...found].slice(0, process.env.ALL ? 1e9 : 12)) console.log('     ' + f);
      await p.close();
    }
    srv.close();
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
