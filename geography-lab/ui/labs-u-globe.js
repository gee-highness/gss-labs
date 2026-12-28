(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  const hm = t => { const m = Math.round(t * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  geoLab('globe', WORDS['geography.1961'], { eswatini: WORDS['geography.1962'], caps: WORDS['geography.1963'] }, geoUnit('globe', {
    intro: WORDS['geography.1964'],
    model: body => {
      body.append(h('h4', { text: WORDS['geography.1965'] }));
      geoCalc(body, [['gb-gmt', WORDS['geography.1966'], 12, 0, 23, 1], ['gb-lon', WORDS['geography.1967'], 30, -180, 180]], (t, lon) => [`Sun time there: ${hm(M.time(t, lon))}.`, `South African Standard Time, set by longitude 30° E: ${hm(M.time(t, 30))}. Eswatini uses the same time.`]);
      body.append(h('h4', { text: WORDS['geography.1968'] }));
      geoCalc(body, [['gb-lat', WORDS['geography.1969'], -26, -90, 90], ['gb-day', WORDS['geography.1970'], 355, 1, 365, 1]], (lat, d) => { const dec = M.sunDec(d), len = M.dayLength(lat, dec); return [`The Sun is overhead at about ${Math.abs(dec).toFixed(1)}° ${dec < 0 ? 'S' : 'N'}.`, `Day length: about ${len.toFixed(1)} hours. Night: ${(24 - len).toFixed(1)} hours.`]; });
      body.append(h('h4', { text: WORDS['geography.1971'] }));
      const cv = canvas('gb-cv', 480, 320, WORDS['geography.1972']), say = h('p', { role: 'status' }), s = h('select', { id: 'gb-proj' }, ...[['plate', WORDS['geography.1973']], ['mercator', 'Mercator'], ['equal', WORDS['geography.1974']]].map(([v, t]) => h('option', { value: v, text: t })));
      const TEXT = { plate: WORDS['geography.1975'], mercator: WORDS['geography.1976'], equal: WORDS['geography.1977'] };
      let W; const draw = () => { say.textContent = TEXT[s.value]; if (!W) return; const x = cv.getContext('2d'); x.clearRect(0, 0, 480, 320); x.fillStyle = '#cfe6f7'; x.fillRect(0, 0, 480, 320); x.fillStyle = '#d9d5b8'; x.strokeStyle = '#6b684f';
        for (const c of W.countries) for (const r of c.rings) { x.beginPath(); r.forEach(([lo, la], i) => { const [a, b] = M.project[s.value](lo, la), X = (a + 180) * 480 / 360, Y = 160 - b * 320 / 280; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); x.stroke(); }
        cv.setAttribute('aria-label', WORDS['geography.1978'] + s.options[s.selectedIndex].text); };
      s.onchange = draw; body.append(h('label', {}, 'Projection ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw(); geoData('world').then(w => { W = w; draw(); }).catch(() => { say.textContent = WORDS['geography.1979']; });
    },
    cards: [
      [WORDS['geography.1980'], [WORDS['geography.1981'], WORDS['geography.1982'], WORDS['geography.1983'], WORDS['geography.1984']]],
      [WORDS['geography.1985'], [WORDS['geography.1986'], WORDS['geography.1987']]],
      [WORDS['geography.1988'], [WORDS['geography.1989'], WORDS['geography.1990']]],
      [WORDS['geography.1991'], [WORDS['geography.1992'], WORDS['geography.1993'], WORDS['geography.1994'], WORDS['geography.1995'], WORDS['geography.1996']]],
      [WORDS['geography.1997'], [WORDS['geography.1998'], WORDS['geography.1999'], WORDS['geography.2000']]]
    ],
    source: WORDS['geography.2001'],
    check: [[WORDS['geography.2002'], [WORDS['geography.2003'], WORDS['geography.2004'], WORDS['geography.2005'], WORDS['geography.2006']]], [WORDS['geography.2007'], [WORDS['geography.2008'], WORDS['geography.2009'], WORDS['geography.2010'], WORDS['geography.2011']]]],
    lesson: { title: WORDS['geography.2012'], both: 1, notes: [WORDS['geography.2013'], WORDS['geography.2014'], WORDS['geography.2015']], quiz: [[WORDS['geography.2016'], '14:00', ['10:00', '12:30', '15:00']], [WORDS['geography.2017'], '21 December', ['21 June', '21 March', '23 September']], [WORDS['geography.2018'], WORDS['geography.2019'], ['Mercator', WORDS['geography.2020'], WORDS['geography.2021']]]] },
    exams: [
      ['x-gb1', 3, [WORDS['geography.2022']], WORDS['geography.2023'], WORDS['geography.2024'], ['45° E: 12:00 (1)', '60° W: 05:00 (1)', WORDS['geography.2025']]],
      ['x-gb2', 3, [WORDS['geography.2022']], 'Solstice', WORDS['geography.2026'], [WORDS['geography.2027'], WORDS['geography.2028'], WORDS['geography.2029']]],
      ['x-gb3', 3, [WORDS['geography.2030']], 'Seasons', WORDS['geography.2031'], [WORDS['geography.2032'], WORDS['geography.2033'], WORDS['geography.2034']]],
      ['x-gb4', 3, [WORDS['geography.2030']], WORDS['geography.2035'], WORDS['geography.2036'], [WORDS['geography.2037'], WORDS['geography.2038'], 'About 23.4° (1)']],
      ['x-gb5', 3, [WORDS['geography.2030']], WORDS['geography.2039'], WORDS['geography.2040'], [WORDS['geography.2041'], WORDS['geography.2042'], WORDS['geography.2043']]]
    ]
  }));
})();
