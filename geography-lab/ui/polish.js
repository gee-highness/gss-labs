// Lab page comforts: short introductions on phones and a first-visit guide.
(function () {
  const { h, $ } = window.GEO, body = $('lab-body'), pane = $('pane-labs');
  const css = h('style', { text: '@media (max-width:600px){#lab-body p.clamp{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:0}}@media (min-width:601px){.more-intro{display:none}}.guide ol{margin:8px 0;padding-left:20px}' });
  document.head.append(css);
  function intro() {
    const p = body.querySelector(':scope > p'); if (!p || p.dataset.intro) return; p.dataset.intro = '1'; if (p.textContent.length < 150) return; p.classList.add('clamp');
    const b = h('button', { class: 'more-intro', 'aria-expanded': 'false', text: 'Read it all' }); b.onclick = () => { const open = p.classList.toggle('clamp') === false; b.textContent = open ? 'Show less' : 'Read it all'; b.setAttribute('aria-expanded', String(open)); }; p.after(b);
  }
  let due = 0; new MutationObserver(() => { if (!due) due = requestAnimationFrame(() => { due = 0; intro(); }); }).observe(body, { childList: true, subtree: true });
  window.GEO_POLISH = () => {
    const home = $('lab-home'); let seen = false; try { seen = !!localStorage.getItem('geo-guide'); } catch (e) { }
    if (home && home.firstChild && !seen && !$('guide')) {
      const card = h('section', { id: 'guide', class: 'card guide', 'aria-label': 'How to use this app' }, h('h3', { text: 'New here?' }), h('ol', {}, h('li', { text: 'Tap the button at the top to say your grade.' }), h('li', { text: 'Open a lab and change one thing at a time.' }), h('li', { text: 'At the bottom, check what you learned.' }), h('li', { text: 'Parents: open Me to see the work done.' })),
        h('button', { text: 'Got it', onclick: () => { try { localStorage.setItem('geo-guide', '1'); } catch (e) { } card.remove(); } }));
      home.querySelector('.home-top').before(card);
    }
    intro();
  };
})();
