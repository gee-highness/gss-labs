function showTab(name) {
  for (const p of document.querySelectorAll('[data-pane]')) p.hidden = p.dataset.pane !== name;
  for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
}
(function () {
  for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.onclick = () => showTab(b.dataset.tab);
  setupLabs(); setupLearn(); setupTeacher(); setupDisplay(); setupExplorers();
  const AREAS = [['matter', 'Matter'], ['atom', 'Atoms and bonding'], ['amount', 'Amounts and equations'], ['react', 'How reactions go'], ['acid', 'Acids and salts'], ['metal', 'Metals and electricity'], ['carbon', 'Carbon compounds'], ['earth', 'Air, soil and industry']];
  window.KIT_CFG = { key: 'cl', strip: 'scale', nav: ['labs', 'explore', 'learn', 'family', 'data'], find: 'Try “mole” or “acid”', start: 'Each lab you try fills one more step of the bar.', needs: {},
    topics: AREAS.map(([k, n]) => [k, n, CL.labs.filter(l => l.area === k).map(l => l.id)]).filter(t => t[2].length) };
  KIT.nav(); KIT.catalogue(); showTab('labs');
})();
