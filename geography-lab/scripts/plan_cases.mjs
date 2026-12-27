// Worked cases from docs/BUILD_PLAN.md: [what, worked out here, the plan's answer, tolerance]. When a lab is built, its own function must give the same answer.
const rad = Math.PI / 180, es = t => 6.112 * Math.exp(17.67 * t / (t + 243.5)), heat = 3600 / 0.35;
const isa = z => { let t = 15, at = 0; for (const [top, k] of [[11, -6.5], [20, 0], [32, 1], [47, 2.8], [51, 0], [71, -2.8], [84.852, -2]]) { const d = Math.min(z, top) - at; if (d <= 0) break; t += k * d; at = top; } return t; };
const day = (lat, dec) => 2 * Math.acos(-Math.tan(lat * rad) * Math.tan(dec * rad)) / rad / 15;
const gini = x => { const m = x.reduce((a, b) => a + b) / x.length; let s = 0; for (const a of x) for (const b of x) s += Math.abs(a - b); return s / (2 * x.length ** 2 * m); };
export const cases = [
  ['humidity from dew point', 100 * es(15) / es(25), 54, 0.5],
  ['humidity from wet bulb', 100 * (es(20) - 0.000662 * 1013 * 5) / es(25), 63, 0.5],
  ['cloud base', 125 * (25 - 15), 1250],
  ['Manning speed', 0.001 ** 0.5 / 0.03, 1.05, 0.005],
  ['drainage density', 24 / 8, 3],
  ['nearest neighbour', 2 * Math.sqrt(25 / 100), 1],
  ['bid rent', 40 / 15, 2.67, 0.005],
  ['farm profit', 4 * 5000 - 12000, 8000],
  ['Weber, build at the raw material', 1 * 100, 100], ['Weber, build at the market', 2 * 100, 200],
  ['tourism multiplier', 60 / (1 - 0.25), 80],
  ['hydropower MW', 1000 * 9.81 * 10 * 50 * 0.85 / 1e6, 4.17, 0.005],
  ['coal kg', heat / 20, 514, 0.5], ['coal carbon dioxide', heat / 1000 * 96.1, 988, 0.6],
  ['immune share', 100 * (1 - 1 / 3), 66.7, 0.05],
  ['map distance km', 4 * 50000 / 1e5, 2], ['map area km2', 4 * (50000 / 1e5) ** 2, 1],
  ['vertical exaggeration', 50000 / 10000, 5], ['magnetic bearing', 60 + 18, 78],
  ['local time at 30 E', 12 + 30 / 15, 14], ['day length at 26 S in December', day(-26, -23.44), 13.6, 0.05], ['day length at an equinox', day(-26, 0), 12],
  ['north slope', Math.cos((30 - 20) * rad), 0.98, 0.006], ['south slope', Math.cos((30 + 20) * rad), 0.64, 0.005],
  ['multiplier', 1 / (1 - 0.8), 5], ['stripping ratio', (500 - 200) / 50, 6],
  ['11 km', isa(11), -56.5], ['47 km', isa(47), -2.5], ['85 km', isa(85), -86.2, 0.1],
  ['equator sunlight', 1361 / Math.PI, 433, 0.5], ['60 degrees sunlight', 1361 * Math.cos(60 * rad) / Math.PI, 217, 0.5],
  ['Coriolis', 2 * 7.2921e-5 * Math.sin(30 * rad) * 10, 0.00073, 0.000002],
  ['dependency', 45 / 55 * 100, 81.8, 0.05], ['terms of trade', 110 / 125 * 100, 88],
  ['HDI', Math.cbrt((65 - 20) / 65 * ((12 / 18 + 7.5 / 15) / 2) * (Math.log(80) / Math.log(750))), 0.644, 0.0006],
  ['Gini', gini([1, 1, 1, 1, 6]), 0.4], ['doubling time', Math.log(2) / Math.log(1.02), 35, 0.05],
  ['energy ratio', 10 ** (1.5 * 2), 1000], ['energy for one step', 10 ** 1.5, 32, 0.4],
];
