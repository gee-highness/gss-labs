// Shell: tabs, lab registry, curriculum setting, data credits. Labs register through window.GEO_LABS (a lab: {id, title, syl:{eswatini, caps}, build(body)}).
(function () {
  const { h, $ } = window.GEO, LABS = window.GEO_LABS = window.GEO_LABS || [];
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  window.showTab = name => { for (const p of document.querySelectorAll('[data-pane]')) p.hidden = p.dataset.pane !== name; for (const b of document.querySelectorAll('#tabs button')) b.setAttribute('aria-selected', String(b.dataset.tab === name)); };
  window.geoLab = (id, title, syl, build) => LABS.push({ id, title, syl, build });
  const Q = new URLSearchParams(location.search); window.GEO_SCORM = Q.get('scorm') === '1';
  window.geoCurriculum = () => (['eswatini', 'caps'].includes(Q.get('curr')) ? Q.get('curr') : get('geo-curr', 'eswatini'));
  // data files: fetched once, cached by the service worker
  window.GEO.placeSrc = p => p.src || p.name + ': NASA computer model on a grid of about 50 km, 2001-2025.';
  const cache = {}; window.geoData = name => cache[name] || (cache[name] = fetch(name + '.json').then(r => { if (!r.ok) throw new Error(name + '.json missing'); return r.json(); }));
  window.GEO_SHELL = {
    init() {
      for (const b of document.querySelectorAll('#tabs button')) b.onclick = () => showTab(b.dataset.tab);
      const c = $('curr'); c.value = geoCurriculum(); c.onchange = () => { try { localStorage.setItem('geo-curr', c.value); } catch (e) { } const pick = $('lab-pick'); if (window.openLab) window.openLab(pick.value); };
      Promise.all(['world', 'climate', 'climateregions', 'worldbank', 'quakes'].map(n => geoData(n).catch(() => null))).then(ds => { const ul = $('credits'); ds.filter(Boolean).forEach(d => ul.append(h('li', {}, d.source + ' (fetched ' + d.fetched + ')'))); });
      if (window.GSS_COURSE) GSS_COURSE.on(x => { if (!x) return; c.value = x.s === 'egcse' || x.s === 'igcse' ? 'eswatini' : 'caps'; if (document.body.dataset.view === 'lab') c.onchange(); else try { localStorage.setItem('geo-curr', c.value); } catch (e) { } });
      if (GEO_SCORM) { for (const e of document.querySelectorAll('header.bar')) e.hidden = true; const c2 = $('curr'); if (c2) c2.disabled = true; }
      if (window.setupLabs) window.setupLabs();
      if (window.setupExplorers) window.setupExplorers();
      if (window.GSS_COURSE) GSS_COURSE.SYL.adult = ['Adults', ['adult']];
      window.KIT_CFG = { key: 'geo', strip: 'scale', solo: GEO_SCORM, nav: ['labs', 'explore', 'learn', 'family', 'settings'], find: 'Try “rivers” or “climate”', start: 'Pick any lab below to start filling the scale bar.',
        topics: [['map', 'Map skills', ['earthgr7', 'coords', 'scale', 'gridref', 'contours', 'gis', 'imagery', 'mapread', 'globe', 'graphs']], ['climate', 'Weather and climate', ['weatherstation', 'climate', 'climateregions', 'wind', 'circulation', 'atmosphere', 'drought', 'rainshadow', 'cyclone', 'cyclonedeep', 'synoptic', 'localclimate', 'greenhouse', 'warming', 'climatechange', 'biomes']], ['land', 'Land and water', ['tectonics', 'tectonicdeep', 'quakes', 'rivers', 'riverland', 'coasts', 'coastmanage', 'slope', 'slopes', 'rocks', 'soil', 'risk']], ['people', 'People and resources', ['population', 'migration', 'popdeep', 'pandemics', 'settlement', 'ruralsettle', 'townmodels', 'development', 'developmentdeep', 'trade', 'sustain', 'pyramids', 'energy', 'thermal', 'food', 'farming', 'industry', 'economy', 'mining', 'tourism', 'water']], ['home', 'Our region', ['eswatini', 'southafrica', 'myplace', 'fieldwork']], ['young', 'Grades 4 to 8', ['placesgr4', 'sagr5', 'worldgr6', 'resourcesgr7', 'transportgr8']], ['tools', 'Challenges and teacher tools', ['gamecapitals', 'gamecoords', 'gamesymbols', 'teacher', 'packs']]] };
      KIT.nav(); KIT.catalogue();
      const want = Q.get('lab'); if (want && window.openLab) window.openLab(want);
    }
  };
})();
