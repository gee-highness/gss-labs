// Eight ways to play (spec section 4). Each: WAY.<name>(box, options) -> { state(), set(state), on(fn) }.
// Everything is a real button or slider, so touch, tap and keyboard all work.
(function () {
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  // start: first state; draw(state, change): nodes to show
  function make(box, start, draw) {
    let s = JSON.parse(JSON.stringify(start)), fns = [];
    const paint = () => { const at = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.k : null; box.replaceChildren(...[draw(s, change)].flat().filter(Boolean)); if (at) { const f = box.querySelector('[data-k="' + at + '"]'); if (f) f.focus(); } };
    const change = (patch, quiet) => { s = Object.assign({}, s, patch); if (!quiet) paint(); fns.forEach(f => f(s)); };
    box.classList.add('way'); box.wayState = () => s; paint();
    return { state: () => s, set: n => change(n), on: f => { fns.push(f); } };
  }
  // pictures the learner acts on: svg parts that answer a tap, Enter and Space
  const svg = (t, a, ...kids) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a || {}) if (a[k] != null) e.setAttribute(k, a[k]); e.append(...kids.flat(9).filter(x => x != null && x !== false)); return e; };
  const hit = (node, label, key, fn) => { node.setAttribute('role', 'button'); node.setAttribute('tabindex', '0'); node.setAttribute('aria-label', label); node.setAttribute('data-k', key); node.classList.add('way-hit'); node.addEventListener('click', fn); node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); return node; };
  const plate = (w, h, label, ...kids) => svg('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'way-plate', role: 'group', 'aria-label': label }, kids);
  const word = (x, y, t, a) => { const e = svg('text', Object.assign({ x, y, 'text-anchor': 'middle' }, a)); e.textContent = t; return e; };
  // choices are shown in a mixed order that stays the same for the same question, so the right one is not always first
  const hash = s => [...s].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const order = (seed, texts) => texts.map((t, i) => i).sort((a, b) => hash(seed + '|' + texts[a]) - hash(seed + '|' + texts[b]));
  window.WAY = { el, make, svg, hit, plate, word, order };
})();
