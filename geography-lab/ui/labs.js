// Lab registry and the Labs tab (kept last so every labs-*.js has registered).
(function () {
  const { h, $ } = window.GEO;
  window.setupLabs = function () {
    const pick = $('lab-pick'), body = $('lab-body'), syl = $('lab-syl'), L = window.GEO_LABS;
    pick.replaceChildren(...L.map(l => new Option(l.title, l.id)));
    const open = id => { const l = L.find(x => x.id === id) || L[0]; const s = l.syl[geoCurriculum()] || ''; body.replaceChildren(); syl.textContent = WORDS['geography.4782'] + (geoCurriculum() === 'caps' ? WORDS['geography.4783'] : WORDS['geography.4784']) + '): ' + s + WORDS['geography.4785']; try { l.build(body); const kw = (window.GEO_KEYWORDS || {})[l.id]; if (kw) body.append(h('h3', { text: WORDS['geography.4786'] }), h('ul', {}, kw.map(t => h('li', { text: t })))); } catch (e) { body.append(h('p', { class: 'err', text: WORDS['geography.4787'] + e.message })); } try { localStorage.setItem('geo-lab', l.id); } catch (e) { } };
    pick.onchange = () => open(pick.value);
    let first = L[0].id; try { first = localStorage.getItem('geo-lab') || first; } catch (e) { }
    pick.value = L.some(l => l.id === first) ? first : L[0].id; if (window.GEO_SCORM) open(pick.value); // otherwise the catalogue comes first
    window.openLab = id => { showTab('labs'); pick.value = id; open(id); };
  };
})();
