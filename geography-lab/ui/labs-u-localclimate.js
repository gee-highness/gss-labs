(function () {
  const M = window.GEO_MODEL;
  geoLab('localclimate', WORDS['geography.2256'], { eswatini: WORDS['geography.2257'], caps: WORDS['geography.2258'] }, geoUnit('localclimate', {
    intro: WORDS['geography.2259'],
    model: body => {
      geoCalc(body, [['lc-lat', WORDS['geography.2260'], 30, 0, 60], ['lc-t', WORDS['geography.489'], 20, 0, 45]], (l, t) => { const r = M.slopeSun(l, t); return [`Noon sun strength at an equinox. North-facing: ${r.north.toFixed(2)}.`, `South-facing: ${r.south.toFixed(2)}.`, t ? WORDS['geography.2261'] : WORDS['geography.2262']]; });
      geoPick(body, 'lc-w', WORDS['geography.2263'], [[WORDS['geography.2264'], WORDS['geography.2265']], [WORDS['geography.2266'], WORDS['geography.2267']], [WORDS['geography.2268'], WORDS['geography.2269']], [WORDS['geography.2270'], WORDS['geography.2271']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      [WORDS['geography.2272'], [WORDS['geography.2273'], WORDS['geography.2274'], WORDS['geography.2275']]],
      [WORDS['geography.2276'], [WORDS['geography.2277'], WORDS['geography.2278'], WORDS['geography.2279']]]
    ],
    source: WORDS['geography.2280'],
    check: [[WORDS['geography.2281'], [WORDS['geography.2282'], WORDS['geography.2283'], WORDS['geography.2284'], WORDS['geography.2285']]], [WORDS['geography.2286'], ['north', 'south', WORDS['geography.2287'], WORDS['geography.2288']]]],
    lesson: { title: WORDS['geography.2289'], both: 1, notes: [WORDS['geography.2290'], WORDS['geography.2291'], WORDS['geography.2292']], quiz: [[WORDS['geography.2293'], WORDS['geography.2294'], [WORDS['geography.2295'], WORDS['geography.2296'], 'front']], [WORDS['geography.2297'], WORDS['geography.2296'], [WORDS['geography.102'], WORDS['geography.2298'], WORDS['geography.2299']]], [WORDS['geography.2300'], WORDS['geography.2301'], [WORDS['geography.2302'], WORDS['geography.2303'], WORDS['geography.2304']]]] },
    exams: [
      ['x-lc1', 4, [WORDS['geography.2305']], WORDS['geography.2306'], WORDS['geography.2307'], [WORDS['geography.2308'], WORDS['geography.2309'], WORDS['geography.2310'], WORDS['geography.2311']]],
      ['x-lc2', 3, [WORDS['geography.2305']], 'Aspect', WORDS['geography.2312'], [WORDS['geography.2313'], WORDS['geography.2314'], WORDS['geography.2315']]],
      ['x-lc3', 3, [WORDS['geography.2305']], WORDS['geography.2316'], WORDS['geography.2317'], [WORDS['geography.2318'], WORDS['geography.2319'], WORDS['geography.2320']]],
      ['x-lc4', 4, [WORDS['geography.2321']], WORDS['geography.2322'], WORDS['geography.2323'], [WORDS['geography.2324'], WORDS['geography.2325'], WORDS['geography.2326'], WORDS['geography.2327']]],
      ['x-lc5', 3, [WORDS['geography.2321']], WORDS['geography.2328'], WORDS['geography.2329'], [WORDS['geography.2330'], WORDS['geography.2331'], WORDS['geography.2332']]],
      ['x-lc6', 3, [WORDS['geography.2321']], WORDS['geography.2333'], WORDS['geography.2334'], [WORDS['geography.2335'], WORDS['geography.2336'], WORDS['geography.2337']]]
    ]
  }));
})();
