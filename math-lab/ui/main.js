function showTab(name) {
  for (const p of document.querySelectorAll('[data-pane]')) p.hidden = p.dataset.pane !== name;
  for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === name));
}
(function () {
  for (const b of document.querySelectorAll('[role=tab][data-tab]')) b.onclick = () => showTab(b.dataset.tab);
  setupLabs(); setupLearn(); setupTeacher(); setupDisplay(); setupExplorers();
  const AREAS = [['num', 'Numbers'], ['alg', 'Algebra, patterns and graphs'], ['geo', 'Shape and space'], ['meas', 'Measurement'], ['trig', 'Trigonometry'], ['data', 'Data and chance']];
  window.KIT_CFG = { key: 'ml', strip: 'scale', nav: ['labs', 'explore', 'learn', 'family', 'data'], find: 'Try “fraction” or “circle”', start: 'Each lab you try fills one more step of the bar.', needs: {},
    topics: AREAS.map(([k, n]) => [k, n, ML.labs.filter(l => l.area === k).map(l => l.id)]).filter(t => t[2].length) };
  KIT.nav(); KIT.catalogue(); showTab('labs');
})();
