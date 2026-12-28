(function () {
  const M = window.GEO_MODEL;
  geoLab('industry', WORDS['geography.2147'], { eswatini: WORDS['geography.2148'], caps: WORDS['geography.2149'] }, geoUnit('industry', {
    intro: WORDS['geography.2150'],
    model: body => {
      geoCalc(body, [['in-r', WORDS['geography.2151'], 2, 0, 1000000], ['in-p', WORDS['geography.2152'], 1, 0, 1000000], ['in-k', WORDS['geography.2153'], 100, 0, 20000]], (r, p, k) => { const t = M.transport(r, p, k); return [`Built at the raw material: ${t.atRaw.toLocaleString()} tonne-kilometres.`, `Built at the market: ${t.atMarket.toLocaleString()} tonne-kilometres.`, t.atRaw < t.atMarket ? WORDS['geography.2154'] : t.atRaw > t.atMarket ? WORDS['geography.2155'] : WORDS['geography.2156']]; });
      geoPick(body, 'in-z', WORDS['geography.2157'], [[WORDS['geography.2158'], WORDS['geography.2159']], ['Durban-Pinetown', WORDS['geography.2160']], [WORDS['geography.2161'], WORDS['geography.2162']], [WORDS['geography.2163'], WORDS['geography.2164']]], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      [WORDS['geography.2165'], [WORDS['geography.2166']]],
      [WORDS['geography.2167'], [WORDS['geography.2168'], WORDS['geography.2169'], WORDS['geography.2170']]],
      [WORDS['geography.2171'], [WORDS['geography.2172'], WORDS['geography.2173']]],
      [WORDS['geography.2174'], [WORDS['geography.2175'], WORDS['geography.2176'], WORDS['geography.2177'], WORDS['geography.2178'], WORDS['geography.2179'], WORDS['geography.2180']]],
      [WORDS['geography.2181'], [WORDS['geography.2182'], WORDS['geography.2183'], WORDS['geography.2184'], WORDS['geography.2185']]],
      [WORDS['geography.2186'], [WORDS['geography.2187'], WORDS['geography.2188'], WORDS['geography.2189'], WORDS['geography.2190'], WORDS['geography.2191']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.2192'],
    check: [[WORDS['geography.2193'], ['quaternary', 'primary', 'secondary', 'mining']], [WORDS['geography.2194'], [WORDS['geography.2195'], WORDS['geography.2196'], WORDS['geography.2197'], WORDS['geography.2198']]]],
    lesson: { title: 'Industry', both: 1, notes: [WORDS['geography.2199'], WORDS['geography.2200'], WORDS['geography.2201']], quiz: [[WORDS['geography.2202'], WORDS['geography.2203'], [WORDS['geography.2204'], WORDS['geography.2205'], WORDS['geography.2206']]], [WORDS['geography.2207'], 'Maputo', ['Durban', WORDS['geography.740'], 'Windhoek']], [WORDS['geography.2208'], 'containerisation', [WORDS['geography.2209'], 'a zone', 'craft']]] },
    exams: [
      ['x-in1', 4, [WORDS['geography.2210'], WORDS['geography.2211']], 'Sectors', WORDS['geography.2212'], [WORDS['geography.2213'], WORDS['geography.2214'], WORDS['geography.2215'], WORDS['geography.2216']]],
      ['x-in2', 4, [WORDS['geography.2210']], 'Transnationals', WORDS['geography.2217'], ['Jobs (1)', WORDS['geography.2218'], WORDS['geography.2219'], WORDS['geography.2220']]],
      ['x-in3', 3, [WORDS['geography.2211']], 'Location', WORDS['geography.2221'], [WORDS['geography.2222'], WORDS['geography.2223'], WORDS['geography.2224']]],
      ['x-in4', 3, [WORDS['geography.2211']], WORDS['geography.2225'], WORDS['geography.2226'], [WORDS['geography.2227'], WORDS['geography.2228'], WORDS['geography.2229']]],
      ['x-in5', 3, [WORDS['geography.2230']], 'Orientation', WORDS['geography.2231'], [WORDS['geography.2232'], WORDS['geography.2233'], WORDS['geography.2234']]],
      ['x-in6', 3, [WORDS['geography.2230']], 'Regions', WORDS['geography.2235'], [WORDS['geography.2236'], WORDS['geography.2237'], WORDS['geography.2238']]],
      ['x-in7', 3, [WORDS['geography.2230']], 'Services', WORDS['geography.2239'], [WORDS['geography.2240'], WORDS['geography.2241'], WORDS['geography.2242']]],
      ['x-in8', 3, [WORDS['geography.2243']], 'SDI', WORDS['geography.2244'], [WORDS['geography.2245'], WORDS['geography.2246'], WORDS['geography.2247']]],
      ['x-in9', 3, [WORDS['geography.2243']], 'Decentralisation', WORDS['geography.2248'], [WORDS['geography.2249'], WORDS['geography.2250'], WORDS['geography.2251']]],
      ['x-in10', 3, [WORDS['geography.2243']], 'Zones', WORDS['geography.2252'], [WORDS['geography.2253'], WORDS['geography.2254'], WORDS['geography.2255']]]
    ]
  }));
})();
