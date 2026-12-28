// Map skills labs. Data: world.json (Natural Earth 110m, public domain).
(function () {
  const { h, field, canvas, table, note, out, button, C, $ } = window.GEO;
  // equirectangular world drawing shared by several labs
  window.geoWorld = {
    px: (cv, lon, lat) => [(lon + 180) / 360 * cv.width, (90 - lat) / 180 * cv.height],
    inv: (cv, x, y) => [x / cv.width * 360 - 180, 90 - y / cv.height * 180],
    draw(cv, W, extra) {
      const x = cv.getContext('2d'), w = cv.width, hh = cv.height; x.clearRect(0, 0, w, hh); x.fillStyle = '#cfe6f7'; x.fillRect(0, 0, w, hh);
      x.strokeStyle = '#ffffff99'; x.lineWidth = 1; x.fillStyle = '#334'; x.font = '11px sans-serif';
      for (let lon = -180; lon <= 180; lon += 30) { const [a] = this.px(cv, lon, 0); x.beginPath(); x.moveTo(a, 0); x.lineTo(a, hh); x.stroke(); if (lon > -180 && lon < 180) x.fillText(lon + '°', a + 2, hh - 4); }
      for (let lat = -60; lat <= 60; lat += 30) { const [, b] = this.px(cv, 0, lat); x.beginPath(); x.moveTo(0, b); x.lineTo(w, b); x.stroke(); x.fillText(lat + '°', 3, b - 2); }
      x.strokeStyle = '#ff8c00'; x.setLineDash([6, 4]); const [, eq] = this.px(cv, 0, 0); x.beginPath(); x.moveTo(0, eq); x.lineTo(w, eq); x.stroke(); x.setLineDash([]);
      for (const c of W.countries) { x.fillStyle = c.iso === 'SWZ' ? '#e08a00' : '#d9d5b8'; x.strokeStyle = '#8a8670'; for (const ring of c.rings) { x.beginPath(); ring.forEach(([lo, la], i) => { const [a, b] = this.px(cv, lo, la); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); x.fill(); x.stroke(); } }
      if (extra) extra(x);
    },
    countryAt(W, lon, lat) { const inside = (ring, px, py) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; }; return W.countries.find(c => c.rings.some(r => inside(r, lon, lat))); }
  };
  const fmtLat = v => Math.abs(v).toFixed(1) + '° ' + (v >= 0 ? 'N' : 'S'), fmtLon = v => Math.abs(v).toFixed(1) + '° ' + (v >= 0 ? 'E' : 'W');
  geoLab('coords', 'Latitude, longitude and time zones', { eswatini: 'map skills: latitude and longitude, time and the Earth’s rotation', caps: 'map skills: latitude, longitude and time' }, body => {
    body.append(h('p', {}, 'Tap or click the map to read the latitude and longitude of any place. The dashed line is the equator (0°). Every 15° of longitude is one hour of the Sun’s time. The Earth turns 360° in 24 hours. Eswatini is shaded orange.'));
    const cv = canvas('co-cv', 720, 360, 'World map; click to read coordinates'), o = out(), mapw = h('div', { class: 'mapwrap' }, cv); let pt = null, W = null;
    const redraw = () => geoWorld.draw(cv, W, x => { if (pt) { const [a, b] = geoWorld.px(cv, pt[0], pt[1]); x.fillStyle = '#d4493f'; x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.stroke(); } });
    body.append(mapw, o);
    geoData('world').then(w => { W = w; redraw(); cv.onclick = e => { const r = cv.getBoundingClientRect(), [lon, lat] = geoWorld.inv(cv, (e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height); pt = [lon, lat]; redraw(); const c = geoWorld.countryAt(W, lon, lat), sol = lon / 15, mb = 31.1 / 15;
      o.replaceChildren(h('div', { text: 'Latitude ' + fmtLat(lat) + ', longitude ' + fmtLon(lon) + (c ? ' (' + c.name + ')' : ' (ocean)') + '.' }), h('div', { text: 'Sun time here is ' + Math.abs(sol).toFixed(1) + ' hours ' + (sol >= 0 ? 'ahead of' : 'behind') + ' Greenwich, and ' + Math.abs(sol - mb).toFixed(1) + ' hours ' + (sol - mb >= 0 ? 'ahead of' : 'behind') + ' Mbabane. Official clocks follow borders, not exact longitude.' }), h('div', { text: 'Distance from the equator: about ' + Math.round(Math.abs(lat) * 111) + ' km (1° of latitude is about 111 km).' })); }; }).catch(e => { o.textContent = String(e); });
    // practice
    const g = h('div'), msg = h('p', { role: 'status' }), targets = [['Mbabane', -26.3, 31.1], ['Cairo', 30.0, 31.2], ['Nairobi', -1.3, 36.8], ['Cape Town', -33.9, 18.4], ['London', 51.5, -0.1], ['Sydney', -33.9, 151.2], ['Lima', -12.0, -77.0], ['Tokyo', 35.7, 139.7]];
    let tgt = null; const next = () => { tgt = targets[Math.floor(Math.random() * targets.length)]; msg.textContent = 'Find ' + tgt[0] + ' on the map: click where you think it is.'; };
    body.append(h('h4', { text: 'Practice: find the city' }), button('New city', next), msg); next();
    cv.addEventListener('click', e => { if (!tgt || !W) return; const r = cv.getBoundingClientRect(), [lon, lat] = geoWorld.inv(cv, (e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height), d = Math.round(Math.hypot((lat - tgt[1]) * 111, (lon - tgt[2]) * 111 * Math.cos(tgt[1] * Math.PI / 180))); msg.textContent = tgt[0] + ' is at ' + fmtLat(tgt[1]) + ', ' + fmtLon(tgt[2]) + '. You were about ' + d.toLocaleString() + ' km away' + (d < 500 ? ': very close!' : '.'); });
    body.append(note('Map: Natural Earth (public domain). Positions are approximate at this scale.'));
  });
})();
