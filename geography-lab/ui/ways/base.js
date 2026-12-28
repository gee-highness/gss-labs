// Eight ways to play (spec section 4). Each: WAY.<name>(box, options) -> { state(), set(state), on(fn) }.
// Everything is a real button or slider, so touch, tap and keyboard all work.
(function () {
  const el = (t, a, ...kids) => { const e = document.createElement(t); for (const k in a || {}) if (a[k] != null) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
  // start: first state; draw(state, change): nodes to show
  function make(box, start, draw) {
    let s = JSON.parse(JSON.stringify(start)), fns = [];
    const paint = () => { const at = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.k : null; box.replaceChildren(...[draw(s, change)].flat().filter(Boolean)); if (at) { const f = box.querySelector('[data-k="' + at + '"]'); if (f) f.focus(); } };
    const change = (patch, quiet) => { s = Object.assign({}, s, patch); if (!quiet) paint(); fns.forEach(f => f(s)); };
    box.classList.add('way'); paint();
    return { state: () => s, set: n => change(n), on: f => { fns.push(f); } };
  }
  window.WAY = { el, make };
})();
