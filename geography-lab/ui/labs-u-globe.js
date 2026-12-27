(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  const hm = t => { const m = Math.round(t * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  geoLab('globe', 'The turning Earth: time, seasons and map projections', { eswatini: 'map skills: rotation, time zones and projections', caps: 'mapwork: rotation, revolution, seasons and projections' }, geoUnit('globe', {
    intro: 'The Earth spins once a day and goes round the Sun once a year. Change the numbers and see what happens to time and daylight.',
    model: body => {
      body.append(h('h4', { text: 'Time round the world' }));
      geoCalc(body, [['gb-gmt', 'Time at Greenwich (hour, 0 to 23)', 12, 0, 23, 1], ['gb-lon', 'Longitude (east +, west −)', 30, -180, 180]], (t, lon) => [`Sun time there: ${hm(M.time(t, lon))}.`, `South African Standard Time, set by longitude 30° E: ${hm(M.time(t, 30))}. Eswatini uses the same time.`]);
      body.append(h('h4', { text: 'Seasons and day length' }));
      geoCalc(body, [['gb-lat', 'Latitude (south −, north +)', -26, -90, 90], ['gb-day', 'Day of the year (1 to 365)', 355, 1, 365, 1]], (lat, d) => { const dec = M.sunDec(d), len = M.dayLength(lat, dec); return [`The Sun is overhead at about ${Math.abs(dec).toFixed(1)}° ${dec < 0 ? 'S' : 'N'}.`, `Day length: about ${len.toFixed(1)} hours. Night: ${(24 - len).toFixed(1)} hours.`]; });
      body.append(h('h4', { text: 'Flattening the globe' }));
      const cv = canvas('gb-cv', 480, 320, 'World map'), say = h('p', { role: 'status' }), s = h('select', { id: 'gb-proj' }, ...[['plate', 'Simple grid (equirectangular)'], ['mercator', 'Mercator'], ['equal', 'Equal area (cylindrical)']].map(([v, t]) => h('option', { value: v, text: t })));
      const TEXT = { plate: 'Degrees are drawn as equal squares. Both shape and area are stretched near the poles.', mercator: 'Mercator keeps angles, so it suits navigation. Areas near the poles look far too big.', equal: 'This equal area projection keeps areas true. Shapes near the poles are squashed.' };
      let W; const draw = () => { say.textContent = TEXT[s.value]; if (!W) return; const x = cv.getContext('2d'); x.clearRect(0, 0, 480, 320); x.fillStyle = '#cfe6f7'; x.fillRect(0, 0, 480, 320); x.fillStyle = '#d9d5b8'; x.strokeStyle = '#6b684f';
        for (const c of W.countries) for (const r of c.rings) { x.beginPath(); r.forEach(([lo, la], i) => { const [a, b] = M.project[s.value](lo, la), X = (a + 180) * 480 / 360, Y = 160 - b * 320 / 280; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); x.stroke(); }
        cv.setAttribute('aria-label', 'World map, ' + s.options[s.selectedIndex].text); };
      s.onchange = draw; body.append(h('label', {}, 'Projection ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw(); geoData('world').then(w => { W = w; draw(); }).catch(() => { say.textContent = 'The world map could not load. Open the app once while online.'; });
    },
    cards: [
      ['Rotation: day and night', ['The Earth turns on its axis, from west to east, once in about 24 hours.', 'The half facing the Sun has day; the other half has night.', 'It turns 15° of longitude each hour, so each time zone is about 15° wide.', 'Time zones follow borders, not exact lines of longitude.']],
      ['The International Date Line', ['It runs close to longitude 180°, with bends round island groups.', 'Cross it going west and you skip a day ahead. Cross it going east and you repeat a day.']],
      ['South African Standard Time', ['It is two hours ahead of Greenwich (UTC+2), set by 30° E.', 'Noon at Greenwich is 14:00 in South Africa and Eswatini.']],
      ['Revolution and the seasons', ['Revolution is the yearly path of the Earth round the Sun.', 'The axis is tilted about 23.4°. This axial tilt causes the seasons, not distance from the Sun.', 'At the December solstice, about 21 December, the Sun is overhead at the Tropic of Capricorn. The south has its longest day.', 'At the June solstice, about 21 June, it is overhead at the Tropic of Cancer.', 'At an equinox, about 21 March and 23 September, it is overhead at the equator. Day and night are nearly equal.']],
      ['Map projections and hemispheres', ['A projection shows the round Earth on flat paper. Every flat map distorts something.', 'An equal area projection keeps sizes true. Mercator keeps angles.', 'The equator divides the Northern and Southern hemispheres. The prime meridian and 180° divide east from west.']]
    ],
    source: 'Sun’s declination by Cooper’s formula. Day length ignores the bending of light, so real days are a few minutes longer. Tilt about 23.44°.',
    check: [['Seasons are caused mainly by', ['the tilt of the Earth’s axis', 'the distance to the Sun', 'the Moon', 'the daily spin']], ['Crossing the date line going west you', ['move one day ahead', 'move one day back', 'keep the same date', 'lose one hour only']]],
    lesson: { title: 'Time, seasons and projections', both: 1, notes: ['15° of longitude is one hour.', 'The tilted axis gives the seasons.', 'No flat map keeps everything true.'], quiz: [['Noon at Greenwich is what time at 30° E?', '14:00', ['10:00', '12:30', '15:00']], ['The longest day in Eswatini is near', '21 December', ['21 June', '21 March', '23 September']], ['A map that keeps areas true is called', 'equal area', ['Mercator', 'a sketch map', 'large scale']]] },
    exams: [
      ['x-gb1', 3, ['C8 Maps and globes'], 'Time zones', 'It is 09:00 at Greenwich. Work out the time at 45° E and at 60° W, and explain the rule.', ['45° E: 12:00 (1)', '60° W: 05:00 (1)', 'Each 15° is one hour; add to the east, subtract to the west (1)']],
      ['x-gb2', 3, ['C8 Maps and globes'], 'Solstice', 'Describe what happens at the December solstice in South Africa.', ['The Sun is overhead at the Tropic of Capricorn (1)', 'It is the longest day and shortest night (1)', 'It is midsummer (1)']],
      ['x-gb3', 3, ['C11 Energy balance'], 'Seasons', 'Explain why summer is warmer than winter at 26° S.', ['The axis is tilted, so the southern half leans to the Sun in summer (1)', 'The noon Sun is higher, so its rays are more concentrated (1)', 'Days are longer, giving more hours of heating (1)']],
      ['x-gb4', 3, ['C11 Energy balance'], 'Axis and revolution', 'Explain the difference between rotation and revolution, and give the tilt of the axis.', ['Rotation is the daily spin on the axis (1)', 'Revolution is the yearly orbit round the Sun (1)', 'About 23.4° (1)']],
      ['x-gb5', 3, ['C11 Energy balance'], 'Latitude and energy', 'Explain why places near the equator receive more energy than places near the poles.', ['The Sun’s rays strike more nearly straight on (1)', 'The same energy is spread over a smaller area (1)', 'The rays pass through less atmosphere (1)']]
    ]
  }));
})();
