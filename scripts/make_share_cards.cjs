// node scripts/make_share_cards.cjs: draws the 1200x630 link-preview cards into site/img/share/. All art is made here.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'apps/desktop/ui/fonts', f + '.woff2')).toString('base64');
const f = n => Math.round(n * 10) / 10;
const line = (pts, c, w, o = 1) => `<polyline points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const dot = (x, y, r, c, o = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${o}"/>`;
const run = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

const ART = {
  genome() { // a double helix running up through the card, with coloured base pairs
    let s = ''; const C = ['#6ee7b7', '#fcd34d', '#93c5fd', '#fca5a5'];
    const at = (t, p) => { const y = -40 + t * 720, x = 900 + Math.sin(t * 9 + p) * 170 + (0.5 - t) * 110; return [x, y, Math.cos(t * 9 + p)]; };
    run(30, i => { const t = i / 29, a = at(t, 0), b = at(t, Math.PI), m = [(a[0] + b[0]) / 2, a[1]]; s += line([a, m], C[i % 4], 9, .9) + line([m, b], C[(i + 2) % 4], 9, .9); });
    for (const p of [0, Math.PI]) { s += line(run(200, i => at(i / 199, p)), '#dbeafe', 7, .95); run(30, i => { const a = at(i / 29, p); s += dot(a[0], a[1], 11 + a[2] * 4, '#fff'); }); }
    return s + run(70, i => dot(560 + (i * 137) % 640, (i * 89) % 630, 2 + i % 3, '#93c5fd', .35)).join('');
  },
  geography() { // a contoured island and a globe's lines
    let s = '';
    run(13, k => { const r = 30 + k * 27; s += line(run(121, i => { const a = i / 120 * 2 * Math.PI, w = 1 + .16 * Math.sin(3 * a + k * .35) + .09 * Math.sin(7 * a - k * .6); return [930 + Math.cos(a) * r * w * 1.15, 320 + Math.sin(a) * r * w * .85]; }), k % 4 ? '#86efac' : '#fde68a', k % 4 ? 2.5 : 5, .95 - k * .055); });
    return s + line([[700, 560], [790, 470], [850, 455], [930, 320], [1010, 250], [1120, 130]], '#fb923c', 6) + dot(930, 320, 16, '#fb923c') + dot(930, 320, 6, '#14492a') + dot(700, 560, 10, '#fb923c') + dot(1120, 130, 10, '#fb923c');
  },
  math() { // a golden-angle sunflower and curves on a grid
    let s = run(13, i => line([[560 + i * 52, 0], [560 + i * 52, 630]], '#c4b5fd', 1, .16) + line([[560, i * 52], [1200, i * 52]], '#c4b5fd', 1, .16)).join('');
    const C = ['#f5d0fe', '#c4b5fd', '#fcd34d'];
    s += run(520, i => { const a = i * 2.399963, r = 11.5 * Math.sqrt(i); return dot(920 + Math.cos(a) * r, 310 + Math.sin(a) * r, 2.5 + i / 75, C[i % 3], .95); }).join('');
    return s + line(run(161, i => { const x = i / 160; return [600 + x * 600, 610 - 560 * (2 * x - 1) ** 2]; }), '#fff', 5, .8);
  },
  physics() { // two-source wave interference and a swinging pendulum's arc
    let s = '';
    for (const cy of [190, 450]) run(16, k => { s += `<circle cx="960" cy="${cy}" r="${24 + k * 34}" fill="none" stroke="${cy < 300 ? '#5eead4' : '#7dd3fc'}" stroke-width="3" opacity="${f(.85 - k * .048)}"/>`; });
    s += dot(960, 190, 14, '#fff') + dot(960, 450, 14, '#fff');
    return s + line(run(241, i => { const t = i / 240; return [560 + t * 640, 320 + Math.sin(t * 34) * 62 * Math.sin(t * Math.PI)]; }), '#fde047', 6) ;
  },
  chemistry() { // a honeycomb of rings with glowing atoms, and rising bubbles
    let s = ''; const C = ['#f0abfc', '#67e8f9', '#fcd34d'], R = 62;
    let n = 0; for (let row = 0; row < 6; row++) for (let col = 0; col < 5; col++) {
      const x = 700 + col * R * 1.732 + (row % 2) * R * .866, y = 40 + row * R * 1.5; if ((row * 3 + col * 5) % 7 === 3) continue;
      const P = run(7, i => { const a = Math.PI / 6 + i * Math.PI / 3; return [x + Math.cos(a) * R, y + Math.sin(a) * R]; });
      s += line(P, '#e9d5ff', 4, .55); P.slice(0, 6).forEach(p => { if (n++ % 4 === 0) s += dot(p[0], p[1], 24, C[n % 3], .22) + dot(p[0], p[1], 12, C[n % 3]); });
    }
    return s + run(26, i => `<circle cx="${600 + (i * 71) % 220}" cy="${600 - i * 21}" r="${5 + (i * 7) % 17}" fill="none" stroke="#f5d0fe" stroke-width="3" opacity=".6"/>`).join('');
  },
  home() { // five orbits, one colour for each lab
    let s = ''; const C = ['#60a5fa', '#4ade80', '#c084fc', '#2dd4bf', '#f472b6'];
    C.forEach((c, i) => { const a = i * 36; s += `<g transform="rotate(${a} 930 315)"><ellipse cx="930" cy="315" rx="250" ry="92" fill="none" stroke="${c}" stroke-width="4" opacity=".85"/></g>`;
      const t = 1.2 + i * 2.1, r = a * Math.PI / 180, x = Math.cos(t) * 250, y = Math.sin(t) * 92; s += dot(930 + x * Math.cos(r) - y * Math.sin(r), 315 + x * Math.sin(r) + y * Math.cos(r), 20, c); });
    return s + dot(930, 315, 58, '#fff', .12) + dot(930, 315, 34, '#fde68a') + run(90, i => dot(520 + (i * 173) % 680, (i * 97) % 630, 1.5 + i % 3, '#fff', .3)).join('');
  },
};
const CARDS = {
  home: ['#141a3d', '#2b1f5c', '#fde68a', 'GSS Labs', 'Five free school labs', 'Biology · Geography · Maths · Physics · Chemistry'],
  genome: ['#0b1f36', '#14447a', '#93c5fd', 'Genome Lab', 'From one DNA letter to whole populations', 'Change a gene. See what happens.'],
  geography: ['#082818', '#1b5c36', '#86efac', 'Geography Lab', 'Maps, climate, landforms and people', 'Read the land. Plot the weather.'],
  math: ['#1d0f3a', '#4c2a86', '#d8b4fe', 'Math Lab', 'Change a number, watch the graph move', 'School maths you can see.'],
  physics: ['#04232b', '#0e5c68', '#5eead4', 'Physics Lab', 'Motion, circuits, waves and light', 'Change it. Predict it. Test it.'],
  chemistry: ['#220c36', '#5b2380', '#f0abfc', 'Chemistry Lab', 'Atoms, reactions and curves', 'See what you cannot see.'],
};
const page = (k, [a, b, c, name, what, tag]) => `<style>
@font-face{font-family:B;src:url(${font('bricolage')})}@font-face{font-family:A;src:url(${font('atkinson')})}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:radial-gradient(900px 700px at 78% 50%,${b},${a} 75%);color:#fff;font-family:A}
svg{position:absolute;inset:0}.fade{position:absolute;inset:0;background:linear-gradient(90deg,${a} 34%,${a}d9 46%,transparent 66%)}
.t{position:absolute;left:72px;top:72px;bottom:64px;width:620px;display:flex;flex-direction:column}
.k{font-size:30px;color:${c};font-weight:700}h1{font:800 ${name.length > 11 ? 92 : 112}px/.98 B;margin:auto 0 0;letter-spacing:-1px}
i{display:block;width:120px;height:10px;border-radius:5px;background:${c};margin:30px 0}p{font-size:38px;line-height:1.25;margin:0;max-width:540px}
small{font-size:28px;color:${c};margin-top:auto;padding-top:24px}</style>
<svg width="1200" height="630" viewBox="0 0 1200 630">${ART[k]()}</svg><div class="fade"></div>
<div class="t"><div class="k">${k === 'home' ? 'Free · No account' : 'GSS Labs · Free'}</div><h1>${name}</h1><i></i><p>${what}</p><small>${tag}</small></div>`;

(async () => {
  const browser = await chromium.launch(), p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [k, v] of Object.entries(CARDS)) {
    await p.setContent(page(k, v)); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(root, 'site/img/share', k + '.jpg'), type: 'jpeg', quality: 86 });
  }
  await browser.close();
})();
