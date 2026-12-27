// Lab page comforts: short introductions on phones, reset, a first-visit guide and sliders beside small-range numbers.
(function () {
  const { h, $ } = window.GEO, body = $('lab-body'), pane = $('pane-labs');
  const css = h('style', { text: '@media (max-width:600px){#lab-body p.clamp{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:0}}@media (min-width:601px){.more-intro{display:none}}#lab-body label:has(>.slide){flex:1 1 260px;max-width:360px}input.slide{display:inline-block;width:calc(100% - 8rem);max-width:240px;vertical-align:middle;margin-right:10px}.slide+input{width:7rem}.lab-foot #lab-reset{margin-top:8px}.guide ol{margin:8px 0;padding-left:20px}' });
  document.head.append(css);
  function intro() {
    const p = body.querySelector(':scope > p'); if (!p || p.dataset.intro) return; p.dataset.intro = '1'; if (p.textContent.length < 150) return; p.classList.add('clamp');
    const b = h('button', { class: 'more-intro', 'aria-expanded': 'false', text: 'Read it all' }); b.onclick = () => { const open = p.classList.toggle('clamp') === false; b.textContent = open ? 'Show less' : 'Read it all'; b.setAttribute('aria-expanded', String(open)); }; p.after(b);
  }
  function sliders() {
    for (const n of body.querySelectorAll('input[type=number]:not([data-slide])')) {
      n.dataset.slide = '1'; const lo = +n.min, hi = +n.max, span = hi - lo; if (n.min === '' || n.max === '' || !(span > 0 && span <= 1000)) continue;
      const step = n.step && n.step !== 'any' ? +n.step : span <= 2 ? 0.01 : span <= 20 ? 0.1 : 1; if (span / step < 4) continue;
      const lab = n.closest('label'), name = (lab && lab.querySelector('span') ? lab.querySelector('span').textContent : n.getAttribute('aria-label')) || 'Value';
      const r = h('input', { type: 'range', class: 'slide', min: n.min, max: n.max, step, 'aria-label': name + ', slider' }); r.value = n.value; if (!n.getAttribute('aria-label')) n.setAttribute('aria-label', name);
      r.addEventListener('input', () => { n.value = r.value; n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true })); });
      n.addEventListener('input', () => { if (n.value !== '') r.value = n.value; });
      n.before(r);
    }
  }
  let due = 0; new MutationObserver(() => { if (!due) due = requestAnimationFrame(() => { due = 0; intro(); sliders(); }); }).observe(body, { childList: true, subtree: true });
  window.GEO_POLISH = () => {
    const foot = pane.querySelector('.lab-foot');
    if (foot && !$('lab-reset')) foot.prepend(h('button', { id: 'lab-reset', text: 'Reset this lab', onclick: () => { window.openLab($('lab-pick').value); $('lab-reset').focus(); } }));
    const home = $('lab-home'); let seen = false; try { seen = !!localStorage.getItem('geo-guide'); } catch (e) { }
    if (home && home.firstChild && !seen && !$('guide')) {
      const card = h('section', { id: 'guide', class: 'card guide', 'aria-label': 'How to use this app' }, h('h3', { text: 'New here?' }), h('ol', {}, h('li', { text: 'Choose your syllabus and grade.' }), h('li', { text: 'Open a lab and change one thing at a time.' }), h('li', { text: 'At the bottom, check what you learned.' }), h('li', { text: 'Parents: the Family tab shows the work done.' })),
        h('button', { text: 'Got it', onclick: () => { try { localStorage.setItem('geo-guide', '1'); } catch (e) { } card.remove(); } }));
      home.querySelector('.home-top').before(card);
    }
    intro(); sliders();
  };
})();
