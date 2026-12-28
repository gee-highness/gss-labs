function showTab(name) {
  for (const p of document.querySelectorAll('[data-pane]')) p.hidden = p.dataset.pane !== name;
  for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
}
(function () {
  for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.onclick = () => showTab(b.dataset.tab);
  setupLabs(); setupLearn(); setupTeacher(); setupDisplay(); setupExplorers();
  const AREAS = [['mech', 'Movement and forces'], ['energy', 'Energy and heat'], ['waves', 'Waves, sound and light'], ['elec', 'Electricity and magnets'], ['atom', 'The atom']];
  window.KIT_CFG = { key: 'pl', strip: 'scale', nav: ['labs', 'explore', 'learn', 'family', 'data'], find: 'Try “force” or “circuit”', start: 'Each lab you try fills one more step of the bar.', needs: {},
    topics: AREAS.map(([k, n]) => [k, n, PL.labs.filter(l => l.area === k).map(l => l.id)]).filter(t => t[2].length) };
  KIT.nav(); KIT.catalogue(); showTab('labs');
})();
