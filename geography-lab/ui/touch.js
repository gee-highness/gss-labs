// Sliders beside number boxes. One source for every app (shared/ui), checked by scripts/check_kit.sh.
(function () {
  const WIDE = 1000;
  // the slider for a box that starts at def and allows min..max; null when a slider would not help
  function range(def, min, max, step) {
    if (min === undefined || max === undefined || min === '' || max === '') return null;
    let lo = +min, hi = +max; const d = +def || 0;
    if (!(hi > lo)) return null;
    if (hi - lo > WIDE) { const reach = Math.abs(d) * 4 || 100; hi = Math.min(hi, reach); lo = lo < 0 ? Math.max(lo, -reach) : lo; if (!(hi > lo)) return null; }
    const span = hi - lo; let s = +step > 0 ? +step : span <= 2 ? 0.01 : span <= 20 ? 0.1 : 1;
    // a start value between two steps (2.5 with step 1) needs finer steps
    if (Math.abs((d - lo) / s - Math.round((d - lo) / s)) > 1e-6) s = span <= 2 ? 0.01 : span <= 100 ? 0.1 : s;
    return span / s < 4 ? null : { lo, hi, step: s };
  }
  // puts a slider before each number box inside root, once
  function attach(root) {
    for (const n of root.querySelectorAll('input[type=number]:not([data-slide])')) {
      n.dataset.slide = '1'; if (/seed$/.test(n.id)) continue;
      const g = range(n.value, n.getAttribute('min') ?? undefined, n.getAttribute('max') ?? undefined, n.getAttribute('step')); if (!g) continue;
      const lab = n.closest('label'), span = lab && lab.querySelector('span'), name = (span ? span.textContent : n.getAttribute('aria-label')) || 'Value';
      const r = document.createElement('input'); r.type = 'range'; r.className = 'slide'; r.min = g.lo; r.max = g.hi; r.step = g.step; r.value = n.value; r.setAttribute('aria-label', name + ', slider');
      if (!n.getAttribute('aria-label')) n.setAttribute('aria-label', name);
      r.addEventListener('input', () => { n.value = r.value; n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true })); });
      // a typed value beyond the slider is kept; the slider rests at its end
      n.addEventListener('input', () => { if (n.value !== '') r.value = n.value; });
      n.before(r);
    }
  }
  window.KIT_TOUCH = { range, attach };
})();
