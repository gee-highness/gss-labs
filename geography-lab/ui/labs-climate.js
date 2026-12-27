// Climate labs. Data: climate.json (NASA POWER 25-year monthly climatology, MERRA-2 gridded).
(function () {
  const { h, canvas, table, note, out, button, C } = window.GEO;
  const MON = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const stats = p => { const T = p.temp, R = p.rain, tot = R.reduce((a, b) => a + b, 0), mean = T.reduce((a, b) => a + b, 0) / 12, wi = R.indexOf(Math.max(...R)), di = R.indexOf(Math.min(...R));
    return { tot, mean, range: Math.max(...T) - Math.min(...T), tmax: Math.max(...T), tmin: Math.min(...T), wet: wi, dry: di }; };
  // rule-of-thumb description (teaching shortcut, not the full Köppen scheme)
  const describe = p => { const s = stats(p), hot = s.tmin >= 18; if (s.tot < 250) return s.mean > 18 ? 'hot desert' : 'cold desert'; if (hot && s.tot > 1800) return 'tropical rainforest'; if (hot) return 'tropical savanna (wet and dry seasons)'; if (s.tmax < 10) return 'polar or very cold'; if (s.tot < 600) return 'semi-arid steppe'; if (s.mean < 6) return 'cool, cold-climate forest or grassland'; return 'temperate (warm or mild, moderate rain)'; };
  function chart(cv, p, p2) {
    const x = KIT.ctx(cv), W = cv.width, H = cv.height, L = 40, R = 34, T = 24, B = 28, w = W - L - R, hh = H - T - B; x.clearRect(0, 0, W, H); x.font = '12px sans-serif';
    const all = p2 ? [p, p2] : [p], rmax = Math.ceil(Math.max(...all.flatMap(q => q.rain) , 60) / 40) * 40, tstep = [10, 20, 25].find(s => Math.floor(Math.min(0, ...all.flatMap(q => q.temp)) / s) * s + 4 * s >= Math.max(30, ...all.flatMap(q => q.temp))) || 25, tmin = Math.floor(Math.min(0, ...all.flatMap(q => q.temp)) / tstep) * tstep, tspan = 4 * tstep;
    const ry = v => T + hh - v / rmax * hh, ty = v => T + hh - (v - tmin) / tspan * hh; x.strokeStyle = '#8886'; x.strokeRect(L, T, w, hh); x.fillStyle = '#444';
    for (let i = 0; i <= 4; i++) { x.fillText(String(Math.round(rmax * i / 4)), 4, ry(rmax * i / 4) + 4); x.fillText(String(Math.round(tmin + tspan * i / 4)), W - R + 6, ty(tmin + tspan * i / 4) + 4); }
    x.fillText('rain (mm)', 4, 12); x.textAlign = 'right'; x.fillText('temp (°C)', W - 4, 12); x.textAlign = 'left'; const bw = w / 12;
    all.forEach((q, k) => { q.rain.forEach((v, i) => { x.fillStyle = k ? '#7fb2f080' : '#0053d6aa'; x.fillRect(L + i * bw + 3 + k * bw * 0.4, ry(v), bw * (all.length > 1 ? 0.4 : 0.75) - 2, T + hh - ry(v)); }); x.strokeStyle = k ? '#e08a00' : '#d4493f'; x.lineWidth = 2.5; x.beginPath(); q.temp.forEach((v, i) => { const X = L + i * bw + bw / 2, Y = ty(v); i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); });
    x.fillStyle = '#222'; MON.forEach((m, i) => x.fillText(m, L + i * bw + bw / 2 - 4, H - 10));
  }
  geoLab('climate', 'Climate graphs: rain and temperature of 62 places', { eswatini: 'weather and climate: climate graphs, climate zones and their causes', caps: 'climate and weather: climate graphs, factors that affect climate' }, body => {
    body.append(h('p', {}, 'A climate graph shows the average rain (blue bars) and temperature (line) for each month. Pick a place, then compare it with a second one. Latitude, height and distance from the sea explain most differences. The source and years of each place are shown under the graph.'));
    const a = h('select', { 'aria-label': 'Place' }), b = h('select', { 'aria-label': 'Compare with' }), cv = canvas('cl-cv', 720, 300, 'Climate graph'), o = out(); b.append(new Option('(none)', ''));
    body.append(h('label', {}, 'Place ', a), h('label', {}, 'Compare with ', b), cv, o);
    geoData('climate').then(D => { D.places.forEach((p, i) => { a.append(new Option(p.name + ', ' + p.country, i)); b.append(new Option(p.name + ', ' + p.country, i)); }); a.value = 0;
      const go = () => { const p = D.places[+a.value], q = b.value === '' ? null : D.places[+b.value]; chart(cv, p, q); cv.setAttribute('aria-label', 'Climate graph for ' + p.name + (q ? ' and ' + q.name : '')); o.replaceChildren(); const row = pp => { const s = stats(pp); return [pp.name, pp.lat.toFixed(1) + '°', Math.round(s.tot) + ' mm', s.mean.toFixed(1) + ' °C', s.range.toFixed(1) + ' °C', 'wettest ' + 'JFMAMJJASOND'[s.wet] + ', driest ' + 'JFMAMJJASOND'[s.dry], describe(pp)]; };
        o.append(h('div', { style: 'overflow-x:auto' }, table(['Place', 'Latitude', 'Rain a year', 'Mean temp', 'Range', 'Season', 'Looks like (rule of thumb)'], q ? [row(p), row(q)] : [row(p)])), h('p', { text: 'Months from J (January) to D (December). In the southern hemisphere summer is December to February.' }), ...(q ? [p, q] : [p]).map(pp => note(window.GEO.placeSrc(pp))), note('The label is a simple teaching shortcut, not the full Köppen scheme. The model figures smooth out mountains. Take care when you compare places with different sources or years.')); };
      a.onchange = b.onchange = go; go(); }).catch(e => { o.textContent = String(e); });
  });
})();
