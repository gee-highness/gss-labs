// Formulas with no screen code, so tests can call them.
(function (root) {
  const M = root.GEO_MODEL = {};
  const POINTS16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const wrap = d => ((d % 360) + 360) % 360;
  M.compass16 = b => POINTS16[Math.round(wrap(b) / 22.5) % 16];
  M.dms = x => { const s = Math.round(Math.abs(x) * 3600); return [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60]; };
  M.declinationNow = (printed, yearlyMinutes, years) => printed + yearlyMinutes * years / 60; // westerly, in degrees
  M.magnetic = (trueBearing, west) => wrap(trueBearing + west);
  M.groundKm = (cm, scale) => cm * scale / 100000;
  M.groundKm2 = (cm2, scale) => cm2 * scale * scale / 1e10;
  M.squaresArea = (whole, part, scale, side) => M.groundKm2((whole + part / 2) * side * side, scale);
  // South African and Eswatini 1:50 000 sheet: degree square, then two quarterings (A north-west, B north-east, C south-west, D south-east)
  M.sheet = (latS, lonE) => { let y = latS % 1, x = lonE % 1, out = String(Math.floor(latS)).padStart(2, '0') + String(Math.floor(lonE)).padStart(2, '0'); for (let i = 0; i < 2; i++) { y *= 2; x *= 2; out += 'ABCD'[(y >= 1 ? 2 : 0) + (x >= 1 ? 1 : 0)]; y %= 1; x %= 1; } return out; };
  if (typeof module !== 'undefined') module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
(function (M) {
  M.exaggeration = (vCm, vMetres, hScale) => (vCm / (vMetres * 100)) / (1 / hScale); // vertical scale ÷ horizontal scale
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  const R = Math.PI / 180;
  M.time = (greenwichHours, lonEast) => ((greenwichHours + lonEast / 15) % 24 + 24) % 24;
  // sun's declination through the year (Cooper's formula), day 1 = 1 January
  M.sunDec = day => 23.44 * Math.sin(2 * Math.PI * (284 + day) / 365);
  M.dayLength = (lat, dec) => { const c = -Math.tan(lat * R) * Math.tan(dec * R); return c <= -1 ? 24 : c >= 1 ? 0 : 2 / 15 * Math.acos(c) / R; };
  // map projections: x and y in degrees-like units
  M.project = {
    plate: (lon, lat) => [lon, lat],
    mercator: (lon, lat) => [lon, Math.log(Math.tan(Math.PI / 4 + Math.max(-80, Math.min(80, lat)) * R / 2)) / R],
    equal: (lon, lat) => [lon, Math.sin(lat * R) / R]
  };
  M.graphAngle = (part, total) => total > 0 ? 360 * part / total : 0;
  M.strata = (sizes, sample) => { const n = sizes.reduce((a, b) => a + b, 0); return sizes.map(s => n ? Math.round(sample * s / n) : 0); };
  M.bufferKm2 = (lengthKm, widthM) => { const w = widthM / 1000; return 2 * w * lengthKm + Math.PI * w * w; };
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  const es = t => 6.112 * Math.exp(17.67 * t / (t + 243.5)); // Bolton 1980, hPa
  M.humidityFromDew = (t, td) => 100 * es(td) / es(t);
  M.humidityFromWet = (dry, wet, p) => Math.max(0, 100 * (es(wet) - 0.000662 * p * (dry - wet)) / es(dry)); // ventilated, Sprung coefficient
  M.cloudBase = (t, td) => 125 * Math.max(0, t - td);
  M.strahler = (a, b) => a === b ? a + 1 : Math.max(a, b);
  M.drainageDensity = (streamKm, areaKm2) => areaKm2 > 0 ? streamKm / areaKm2 : 0;
  M.manning = (R, S, n) => Math.pow(R, 2 / 3) * Math.sqrt(S) / n;
  M.nearestNeighbour = (meanKm, n, areaKm2) => areaKm2 > 0 ? 2 * meanKm * Math.sqrt(n / areaKm2) : 0;
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  M.bidRent = (a, fa, b, fb) => fa === fb ? null : (a - b) / (fa - fb); // distance where two uses offer the same rent
  M.farm = (water, nutrients, sun, best, price, cost) => { const y = best * Math.min(water, nutrients, sun) / 100; return { yield: y, profit: y * price - cost }; };
  M.transport = (rawTonnes, productTonnes, km) => ({ atRaw: productTonnes * km, atMarket: rawTonnes * km });
  M.tourism = (spend, leak, again) => { const stays = spend * (1 - leak / 100); return { stays, total: stays / (1 - again / 100) }; };
  M.hydro = (flow, head, eff) => 1000 * 9.81 * flow * head * eff / 100 / 1e6; // MW
  M.dam = (store, inflow, use, evap, capacity) => { const s = store + inflow - use - evap; return { store: Math.max(0, Math.min(capacity, s)), spill: Math.max(0, s - capacity), short: Math.max(0, -s) }; };
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  M.coalKg = (mwh, efficiency, mjPerKg) => mwh * 3600 / (efficiency / 100) / mjPerKg; // kg of coal
  M.co2Kg = (mwh, efficiency) => mwh * 3.6 / (efficiency / 100) * 96.1; // IPCC 2006, sub-bituminous coal
  M.sir = (r0, days, infectious) => { let s = 0.999, i = 0.001, r = 0, peak = i; const gamma = 1 / infectious, beta = r0 * gamma; for (let d = 0; d < days; d++) { const n = beta * s * i, m = gamma * i; s -= n; i += n - m; r += m; peak = Math.max(peak, i); } return { peak, ever: i + r }; };
  M.herd = r0 => r0 > 1 ? 1 - 1 / r0 : 0;
  M.growthRate = (births, deaths, net, people) => people > 0 ? (births - deaths + net) / people : 0;
  M.doubling = pct => pct > 0 ? Math.LN2 / Math.log(1 + pct / 100) : Infinity;
  M.quakeEnergy = (a, b) => Math.pow(10, 1.5 * (a - b));
  M.quakeShaking = (a, b) => Math.pow(10, a - b);
  M.annual = temps => { const mean = temps.reduce((x, y) => x + y, 0) / temps.length; return { mean, max: Math.max(...temps), min: Math.min(...temps), range: Math.max(...temps) - Math.min(...temps) }; };
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  M.slopeSun = (lat, tilt) => { const R = Math.PI / 180, z = Math.abs(lat); return { north: Math.max(0, Math.cos((z - tilt) * R)), south: Math.max(0, Math.cos((z + tilt) * R)) }; }; // noon, equinox, southern hemisphere
  M.multiplier = again => again >= 0 && again < 1 ? 1 / (1 - again) : null;
  M.breakEven = (value, mine, waste) => waste > 0 ? Math.max(0, (value - mine) / waste) : null;
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  M.isa = km => { let t = 15, at = 0; for (const [top, k] of [[11, -6.5], [20, 0], [32, 1], [47, 2.8], [51, 0], [71, -2.8], [84.852, -2]]) { const d = Math.min(km, top) - at; if (d <= 0) break; t += k * d; at = top; } return t; };
  M.insolation = lat => 1361 * Math.cos(lat * Math.PI / 180) / Math.PI; // daily mean at an equinox, top of the atmosphere
  M.coriolis = (lat, v) => 2 * 7.292e-5 * Math.sin(lat * Math.PI / 180) * v; // negative in the south: to the left
  M.soilMonth = (store, rain, evap, capacity) => Math.max(0, Math.min(capacity, store + rain - evap));
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  M.dependency = (young, working, old) => working > 0 ? (young + old) / working * 100 : null;
  M.PROVINCES = [['Gauteng', 15099422, 18178], ['KwaZulu-Natal', 12423907, 94361], ['Western Cape', 7433019, 129462], ['Eastern Cape', 7230204, 168966], ['Limpopo', 6572720, 125755], ['Mpumalanga', 5143324, 76495], ['North West', 3804548, 104882], ['Free State', 2964412, 129825], ['Northern Cape', 1355946, 372889]];
  M.hdi = (life, expected, mean, gni) => { const c = x => Math.max(0, Math.min(1, x)); const health = c((life - 20) / 65), edu = (c(expected / 18) + c(mean / 15)) / 2, income = c(Math.log(Math.max(100, gni) / 100) / Math.log(750)); return Math.cbrt(health * edu * income); };
  M.gini = x => { const m = x.reduce((a, b) => a + b, 0) / x.length; if (!m) return 0; let s = 0; for (const a of x) for (const b of x) s += Math.abs(a - b); return s / (2 * x.length ** 2 * m); };
  M.termsOfTrade = (ex, im) => im > 0 ? ex / im * 100 : null;
  M.groyne = (width, gain) => ({ updrift: width + gain, downdrift: Math.max(0, width - gain) });
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  M.wordScale = (cm, kmPerCm) => cm * kmPerCm;
  M.fishStock = (stock, growth, catch_, capacity, years) => { let s = stock; for (let i = 0; i < years; i++) s = Math.max(0, s + growth / 100 * s * (1 - s / capacity) - catch_); return s; };
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
(function (M) {
  // pick questions whose marks add to the target exactly, or as near below as the pool allows
  M.pickMarks = (pool, target, rand) => {
    const order = pool.map(q => [(rand || Math.random)(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]), best = new Map([[0, []]]);
    for (const q of order) for (const [sum, list] of [...best]) { const s = sum + q.marks; if (s <= target && !best.has(s)) best.set(s, list.concat(q)); }
    return best.get(Math.max(...best.keys()));
  };
})((typeof window !== 'undefined' ? window : globalThis).GEO_MODEL);
