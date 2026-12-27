// Copies the bundled figures that exam graphs use into ui/exam-figs-data.js. Run: node scripts/make_exam_figs.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const ui = new URL('../ui/', import.meta.url), J = f => JSON.parse(readFileSync(new URL(f, ui)));
const C = J('climate.json').places, W = J('worldbank.json').countries;
const places = 'Mbabane|Manzini|Big Bend|Pretoria|Durban|Cape Town|Upington|Maputo|Harare|Windhoek|Nairobi|Kampala|Lagos|Dakar|Cairo|Addis Ababa|London|Moscow|Mumbai|Singapore|Tokyo|Sydney|Manaus|Lima'.split('|');
const isos = 'SWZ ZAF MOZ BWA NAM NGA KEN ETH UGA EGY IND CHN BRA DEU JPN USA'.split(' ');
writeFileSync(new URL('exam-figs-data.js', ui), '// Made by scripts/make_exam_figs.mjs. Do not edit by hand.\nwindow.GEO_FIG_DATA = ' + JSON.stringify({
  climate: places.map(n => { const p = C.find(x => x.name === n); return { name: n, temp: p.temp, rain: p.rain }; }),
  age: isos.map(i => { const c = W[i], d = c.data['2023']; return { name: c.name, u15: d.u15, w: d.w, o65: d.o65 }; })
}) + ';\n');
