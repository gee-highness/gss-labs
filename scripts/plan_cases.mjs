// Worked cases from docs/BUILD_PLAN.md: [what, worked out here, the plan's answer, tolerance]. When a lab is built, its own function must give the same answer.
export const cases = [
  ['cardiac output L/min', 70 * 70 / 1000, 4.9], ['breathed air L/min', 0.5 * 12, 6],
  ['surface to volume, 1 cm cube', 6 / 1, 6], ['surface to volume, 3 cm cube', 54 / 27, 2],
  ['kidney filtrate L/day', 125 * 60 * 24 / 1000, 180], ['water taken back %', 100 * (1 - 1.5 / 180), 99.2, 0.05],
  ['reaction time s', Math.sqrt(2 * 0.2 / 9.81), 0.2, 0.003], ['eye power, far', 1 / 0.017, 58.8, 0.05], ['eye power, 25 cm', 1 / 0.017 + 1 / 0.25, 62.8, 0.05],
  ['bacteria after 8 hours', 2 ** (8 * 60 / 20) / 1e6, 16.8, 0.05], ['mark-recapture', 40 * 50 / 10, 200], ['logistic growth at half of K', 0.5 * 500 * (1 - 500 / 1000), 125],
  ['energy after three steps', 10000 * 0.1 ** 3, 10], ['potometer mm3', Math.PI * 0.5 ** 2 * 50, 39.3, 0.05], ['magnification', 40 / 0.05, 800],
  ['carbon-14 years at a quarter', 5730 * Math.log2(4), 11460], ['chromosome mixes, millions', 2 ** 23 / 1e6, 8.4, 0.02], ['enzyme rate after +20 C at Q10 of 2', 2 ** 2, 4], ['body mass index', 70 / 1.75 ** 2, 22.9, 0.05],
];
