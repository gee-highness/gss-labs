// Detailed drawings shared by the labs and the exam papers. Original artwork, drawn in code so it stays sharp and works offline.
// GLART(name, { letters: { part: 'A' } }) returns an <svg>; svg.focus(['part']) lights up parts and fades the rest.
(function () {
  const ART = {}, INK = '#22303c';
  const grads = { red: ['#f59a8c', '#b8322b'], blue: ['#9cc0ee', '#2e5ea6'], flesh: ['#f9d3c2', '#e09a86'], pink: ['#fde4de', '#efa29b'], bone: ['#fffaf0', '#dfc899'], mus: ['#d8695f', '#8a2b2b'], leaf: ['#a9db78', '#3d8a3a'], liver: ['#b96a55', '#6d2c25'], yel: ['#ffedab', '#e3a529'],
    skin: ['#c99470', '#8b583a'], water: ['#ecf8ff', '#a6d6f0'], wood: ['#d6a872', '#8a5a2f'], soil: ['#9a6b43', '#5e3d22'], purp: ['#d9b8ee', '#8650ad'], grey: ['#f1f4f7', '#b6c2cd'], sky: ['#d9efff', '#f6fbff'], fat: ['#fff3c4', '#f1cf74'], brain: ['#fbd3cb', '#d98e88'], green: ['#d9efc4', '#a8d08a'], orange: ['#ffd08a', '#e0801c'], glass: ['#ffffff', '#dfeaf2'] };
  let uid = 0;
  const defs = u => '<defs>' + Object.entries(grads).map(([k, [a, b]]) => `<linearGradient id="${u}${k}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${u}${k}o" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')
    + `<marker id="${u}ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker><marker id="${u}aw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>`;
  // building blocks: f = fill name, tube = a vessel with a dark edge and a highlight
  const P = (d, f, o) => `<path d="${d}" fill="${f ? (f[0] === '#' ? f : `url(#~${f})`) : 'none'}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" ${o || ''}/>`;
  const E = (x, y, rx, ry, f, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f[0] === '#' ? f : `url(#~${f})`}" stroke="${INK}" stroke-width="1.2" ${o || ''}/>`;
  const L = (d, c, w, o) => /marker-end/.test(o) && d.lastIndexOf('M') > 0 ? d.split(/(?=M)/).map(q => L(q, c, w, o)).join('') : `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w || 1.2}" stroke-linecap="round" stroke-linejoin="round" ${o || ''}/>`;
  const tube = (d, w, a, b) => L(d, INK, w + 2.4, 'stroke-linecap="butt"') + L(d, b, w, 'stroke-linecap="butt"') + L(d, a, w * .5, 'stroke-linecap="butt" opacity=".75"') + L(d, '#fff', w * .14, 'stroke-linecap="butt" opacity=".55"');
  const RED = ['#ee7d70', '#c23b33'], BLUE = ['#7ea6e0', '#3565b0'], vr = (d, w) => tube(d, w, ...RED), vb = (d, w) => tube(d, w, ...BLUE);
  const G = (k, ...s) => `<g data-p="${k}">${s.join('')}</g>`, arrow = (d, c, w) => L(d, c || INK, w || 2, `marker-end="url(#~${c === '#fff' ? 'aw' : 'ar'})"`);
  const T = (x, y, t, o) => `<text x="${x}" y="${y}" font-size="12.5" fill="${INK}" ${o || ''}>${t}</text>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // a small repeatable scatter, so a drawing never changes between visits
  const scatter = (n, seed) => { let s = seed || 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, () => [r(), r()]); };
  const H = { P, E, L, tube, vr, vb, G, arrow, T, rep, scatter, INK };

  // tags: 'part|text|x|y|target x|target y'; the text sits beside x and a fine line runs to the target
  function GLART(name, opt) {
    opt = opt || {}; const a = ART[name](opt), u = 'ga' + (++uid) + '-', s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const line = (x, y, tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="1"/><circle cx="${tx}" cy="${ty}" r="1.9" fill="${INK}"/>`;
    const fs = Math.max(12.5, (a.w || 360) / 32), lh = fs + .5; // wide drawings shrink on a phone, so their labels start bigger
    const tags = (a.tags || []).map(t => { const [k, text, x, y, tx, ty] = t.split('|').map((v, i) => i > 1 ? +v : v), mid = Math.abs(x - tx) < 14, end = !mid && x < tx, mark = opt.letters ? opt.letters[k] : text; if (!mark) return '';
      const lines = String(mark).split('/'), w = opt.letters ? 6 : 0, ly = mid ? (y < ty ? y + 4 + lh * (lines.length - 1) : y - 12) : y - 4;
      return `<g data-t="${k}">${isNaN(tx) ? '' : line(mid ? x : end ? x + 3 + w : x - 3 - w, ly, tx, ty)}<text font-size="${opt.letters && mark.length < 2 ? Math.max(17, fs * 1.3) : fs}" ${opt.letters && mark.length < 2 ? 'font-weight="700"' : ''} fill="${INK}" text-anchor="${mid ? 'middle' : end ? 'end' : 'start'}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${lines.map((l, i) => `<tspan x="${x}" y="${y + i * lh}">${l}</tspan>`).join('')}</text></g>`; });
    s.setAttribute('viewBox', `${a.x || 0} 0 ${a.w || 360} ${a.h}`); s.setAttribute('role', 'img'); s.setAttribute('aria-label', (opt.letters ? 'Diagram: ' + (a.plain || a.label) + ', with parts ' + Object.values(opt.letters).filter(t => t.length < 2).join(', ') : a.label));
    s.setAttribute('style', `width:100%;max-width:${Math.round((a.w || 360) * 1.45)}px;display:block;margin:10px 0`);
    s.innerHTML = (defs(u) + a.body + (opt.letters && a.words ? '' : a.words || '') + tags.join('')).replace(/#~/g, '#' + u).replace(/id="~/g, 'id="' + u);
    s.focus = keys => { for (const g of s.querySelectorAll('[data-p]')) g.setAttribute('opacity', !keys || !keys.length || keys.includes(g.dataset.p) ? 1 : .3); for (const g of s.querySelectorAll('[data-t]')) g.setAttribute('font-weight', keys && keys.includes(g.dataset.t) ? 700 : 400); s.fit(); };
    // letters are wider in some fonts and in bold, so each drawing widens itself until every label fits
    const x0 = a.x || 0, x1 = x0 + (a.w || 360);
    s.fit = () => { if (!s.isConnected || !s.getClientRects().length) return; let l = x0, r = x1, b = a.h; for (const t of s.querySelectorAll('text')) { const q = t.getBBox(); if (!q.width) continue; l = Math.min(l, q.x - 3); r = Math.max(r, q.x + q.width + 3); b = Math.max(b, q.y + q.height + 2); }
      const v = [l, 0, r - l, b].map(n => +n.toFixed(1)).join(' '); if (v !== s.getAttribute('viewBox')) s.setAttribute('viewBox', v); };
    if (window.ResizeObserver) new ResizeObserver(s.fit).observe(s); if (document.fonts) document.fonts.ready.then(s.fit);
   
    s.piece = k => s.querySelector(`[data-p="${k}"]`); return s;
  }
  GLART.add = (name, fn) => { ART[name] = opt => fn(H, opt); }; GLART.names = () => Object.keys(ART);
  window.GLART = GLART;
})();
