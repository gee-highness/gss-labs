// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('rivers', { art: '<path d="M10 100q40-10 70-5t50-70 60 55 120 20" fill="none"/><path d="M10 60h300" fill="none" stroke-dasharray="8 8"/><circle cx="125" cy="30" r="7"/>', goal: 'Stop the flood: get the peak flow to 60 m³/s or less.', reached: s => { const m = s.text.match(/Peak flow ([\d ,.]+) m³\/s/); return !!m && +m[1].replace(/[ ,]/g, '') <= 60 && s.v['rv-bank'] <= 60; }, solve: { 'rv-rain': 40 },
  ask: 'You pave more land. Does the flood peak come sooner or later?', options: ['Sooner', 'Later'], answer: 0, why: 'Water runs off hard ground quickly, so floods are higher and come sooner.' });
MISSION.add('southafrica', { art: '<path d="M60 20l90-10 100 25 20 30-40 40-70 10-60-20-40-45z" fill="none"/><circle cx="110" cy="60" r="8"/><circle cx="200" cy="45" r="6"/><circle cx="215" cy="85" r="7"/>', goal: 'Find the driest place on the map.', way: { name: 'touch', options: { label: 'Four places in southern Africa, west on the left', say: n => n + ': ' + { 'Windhoek': 443, 'Cape Town': 489, 'Upington': 192, 'Durban': 887 }[n] + ' mm of rain a year.',
  places: [{ name: 'Windhoek', x: 18, y: 20 }, { name: 'Upington', x: 40, y: 52 }, { name: 'Cape Town', x: 22, y: 85 }, { name: 'Durban', x: 70, y: 62 }] }, reached: s => s.picked === 'Upington', solve: { picked: 'Upington' } },
  ask: 'Which side of southern Africa is wetter?', options: ['East', 'West'], answer: 0, why: 'The warm Indian Ocean is on the east. The cold Benguela current is on the west.' });

// in a block of its own: other pages of this app use some of the same short names
(() => {
const near = (a, b) => Math.abs(a - b) < 1e-9;
const W = () => window.WAY;
const G = (id, goal, way, ask, options, answer, why, proof, art) => { MISSION.add(id, { goal, way, won: way.won, ask, options, answer, why, proof, art }); };
const count = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const txt = (x, y, t, cls) => W().word(x, y, typeof t === 'number' && t < 0 ? '−' + -t : t, cls ? { class: cls } : {});
const rect = (x, y, w, h, cls) => W().svg('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), class: cls || 'block' });
const line = (x1, y1, x2, y2, cls) => W().svg('line', { x1, y1, x2, y2, class: cls || 'axis' });
const dot = (x, y, r, cls) => W().svg('circle', { cx: x, cy: y, r: r || 6, class: cls || 'dot' });
const path = (d, cls) => W().svg('path', { d, class: cls || 'line' });
const move = (won, board, reached, solve, extra) => Object.assign({ name: 'move', won, options: { board }, reached: s => !!reached(s.points), solve: { points: solve } }, extra);
const sortW = (won, key, groups, peek, items, extra) => Object.assign({ name: 'sort', won, options: { items: items || Object.keys(key), groups, peek }, reached: s => Object.keys(key).every(k => s.in[k] === key[k]), solve: { in: key } }, extra);
const kase = (won, tests, suspects, answer, prompt, art, extra) => Object.assign({ name: 'case', won, options: { tests, suspects, answer, prompt, art }, reached: s => s.guess === answer && s.used.length > 0, solve: { used: [0], guess: answer } }, extra);

const note = words => W().plate(300, 64, words, txt(150, 38, words));
const chip = (label, on, key, fn) => W().el('button', { type: 'button', 'data-k': key, 'aria-pressed': String(on), text: label, onclick: fn });
const svg = (t, a, ...k) => W().svg(t, a, ...k), oval = (cx, cy, rx, ry, cls) => svg('ellipse', { cx, cy, rx, ry, class: cls });
const hunt = (won, label, h, jobs, draw) => ({ name: 'touch', won, options: { start: { done: 0, miss: false }, scene: (s, change) => {
  const job = jobs[s.done], tap = (name, key, ...shapes) => W().hit(svg('g', {}, ...shapes), 'Part: ' + name, key, () => { if (job) change(job[1] === name ? { done: s.done + 1, miss: false } : { miss: true }); });
  return [W().el('p', { class: 'way-show', text: job ? job[0] : 'All found.' }), W().plate(300, h, label, ...draw(tap, jobs.slice(0, s.done).map(j => j[1]))), W().el('p', { role: 'status', text: s.miss ? 'Not that one. Try again.' : s.done + ' of ' + jobs.length })]; } }, reached: s => s.done === jobs.length, solve: { done: jobs.length } });
const cards = (won, key, groups, items, art) => ({ name: 'sort', won, options: { items, groups, art: art || ico }, reached: s => Object.keys(key).every(k => s.in[k] === key[k]), solve: { in: key } });
const g = (id, goal, way, ask, options, answer, why) => G(id, goal, way, ask, options, answer, why, null);


// land from the app's own world map, drawn under the learner's marks when it has loaded
const land = (X, Y, box, extra) => { const g0 = svg('g', {}); if (window.geoData) geoData('world').then(w => { for (const c of w.countries) for (const r of c.rings) { if (!r.some(([x, y]) => x > box[0] - 20 && x < box[1] + 20 && y > box[2] - 20 && y < box[3] + 20)) continue; g0.append(path('M' + r.map(([x, y]) => X(x).toFixed(1) + ' ' + Y(y).toFixed(1)).join('L') + 'Z', 'land')); } if (extra) extra(g0); }); return g0; };

// ---------- batch 1: maps and climate ----------
g('coords', 'Land on Mbabane using numbers only: 26° S, 31° E.', move('Mbabane: about 26.3° south and 31.1° east.', { xr: [10, 42], yr: [-36, -6], h: 303, label: 'A map of southern Africa with lines of latitude and longitude', points: [{ name: 'the marker', x: 15, y: -10, step: 0.5 }],
  draw: (p, X, Y) => [land(X, Y, [10, 42, -36, -6]), ...[10, 20, 30, 40].map(v => [line(X(v), Y(-6), X(v), Y(-36), 'grid'), txt(X(v), Y(-36) + 16, v + '° E', 'small')]), ...[-10, -20, -30].map(v => [line(X(10), Y(v), X(42), Y(v), 'grid'), txt(X(10) + 14, Y(v) - 4, -v + '° S', 'small')])], say: p => 'You are at ' + Math.abs(p[0].y) + '° S, ' + p[0].x + '° E' }, p => Math.abs(p[0].x - 31.1) <= 0.6 && Math.abs(p[0].y + 26.3) <= 0.6, [{ name: 'the marker', x: 31, y: -26.5 }]),
  'Is 26° south above or below the equator on a north-up map?', ['Below', 'Above'], 0, 'South of the equator is drawn below it.');

g('scale', 'A road is 4 cm long on a 1 : 50 000 map. Walk the marker that far in real kilometres.', move('4 × 50 000 cm = 200 000 cm = 2 km.', { xr: [-0.5, 6.5], yr: [0, 4], h: 160, label: 'A road on a map, and a line of real distance in kilometres', points: [{ name: 'the walker', x: 0.5, y: 1, step: 0.5, fixY: true }],
  draw: (p, X, Y) => [path('M60 30q30-22 60 0t60 0t60 0', 'line'), txt(150, 58, '4 cm on the map', 'small'), line(X(0), Y(1), X(6), Y(1)), ...count(7, i => [line(X(i), Y(1.2), X(i), Y(0.8)), txt(X(i), Y(0.2), i)]), txt(X(6) - 6, Y(1.7), 'km', 'small')], say: p => p[0].x + ' km on the ground' }, p => p[0].x === 2, [{ name: 'the walker', x: 2, y: 1 }]),
  'Which map shows more detail?', ['1 : 10 000', '1 : 50 000'], 0, 'It shows a smaller area, drawn larger.');

g('gridref', 'On this made-up map, find the school at grid reference 324 657.', move('Across first: 32 and 4 tenths. Then up: 65 and 7 tenths.', { xr: [31, 33], yr: [65, 67], h: 276, label: 'Two grid squares each way, with tenths', points: [{ name: 'your finger', x: 31.5, y: 65.2, step: 0.1 }],
  draw: (p, X, Y) => [...count(21, i => [line(X(31 + i / 10), Y(65), X(31 + i / 10), Y(67), 'grid'), line(X(31), Y(65 + i / 10), X(33), Y(65 + i / 10), 'grid')]), ...[31, 32, 33].map(v => [line(X(v), Y(65), X(v), Y(67), 'axis'), txt(X(v) + 8, Y(65) + 16, v)]), ...[65, 66, 67].map(v => [line(X(31), Y(v), X(33), Y(v), 'axis'), txt(X(31) - 12, Y(v) + 5, v)])], say: p => 'You are at ' + Math.round(p[0].x * 10) + ' ' + Math.round(p[0].y * 10) }, p => near(p[0].x, 32.4) && near(p[0].y, 65.7), [{ name: 'your finger', x: 32.4, y: 65.7 }]),
  'In a grid reference, which do you read first?', ['Across', 'Up'], 0, 'Eastings first, then northings.');

g('contours', 'Drag the walker to where the climb to the top is gentlest.', move('The lines are far apart on that side, so the ground rises slowly.', { xr: [0, 10], yr: [0, 8], h: 265, label: 'A hill drawn with contour lines, close together on one side', points: [{ name: 'the walker', x: 9, y: 4, step: 0.5 }],
  draw: (p, X, Y) => [...[0, 1, 2, 3].map(i => svg('ellipse', { cx: X(5.2 + i * 0.3), cy: Y(4), rx: (X(1) - X(0)) * (4.2 - i * 1.1), ry: (Y(0) - Y(1)) * (3.2 - i * 0.8), class: 'axis' })), txt(X(6.2), Y(4) + 4, '▲ top', 'small')], say: p => p[0].x < 3 ? 'Lines far apart here: gentle.' : p[0].x > 8 ? 'Lines close here: steep.' : 'Part way.' }, p => p[0].x <= 2 && Math.abs(p[0].y - 4) <= 1.5, [{ name: 'the walker', x: 1, y: 4 }]),
  'What do contour lines that are close together mean?', ['Steep ground', 'Flat ground'], 0, 'The height changes quickly.');

const siteScore = (f, r, rd, fl) => f * 1 + r * 5 + rd * 1 - fl * 0;
const SITES = { A: { flat: 5, river: 1, road: 5 }, B: { flat: 2, river: 5, road: 2 }, C: { flat: 4, river: 2, road: 4 } };
g('gis', 'For a dam the river counts five times as much as flat land or a road. Pick the best made-up site.', { name: 'build', won: 'Site B: the river counts five times as much as the others here.', options: { start: { at: '' }, scene: (s, change) => [
  W().plate(300, 130, 'Three sites scored for flat land, river and road', ...Object.entries(SITES).map(([n, v], i) => [txt(55 + i * 95, 16, 'site ' + n), ...[['flat', v.flat, 'c6'], ['river ×5', v.river, 'c3'], ['road', v.road, 'c7']].map(([k, val, cls], j) => [rect(20 + i * 95 + j * 24, 100 - val * 15, 20, val * 15, cls)]), rect(12 + i * 95, 22, 86, 90, s.at === n ? 'slot' : 'clear')]), ...[['flat', 'c6'], ['river', 'c3'], ['road', 'c7']].map(([k, cls], i) => [rect(40 + i * 90, 115, 12, 12, cls), txt(75 + i * 90, 126, k, 'small')])),
  W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Sites' }, Object.keys(SITES).map(n => chip('Site ' + n, s.at === n, 's' + n, () => change({ at: n }))))] }, reached: s => s.at === 'B', solve: { at: 'B' } },
  'If flat land mattered most, what would happen to the best site?', ['It could move to another site', 'It could never change'], 0, 'The answer depends on what you count most.');

g('imagery', 'Seen from straight above: tap the road, the river and a field.', hunt('Roads run straight or in smooth curves, rivers wind, fields are patches.', 'A made-up view from above', 180, [['Tap the road.', 'road'], ['Tap the river.', 'river'], ['Tap a field.', 'field']], tap => [rect(0, 0, 300, 180, 'c2'),
  tap('field', 'f', rect(20, 20, 80, 60, 'c6'), ...[35, 50, 65].map(y => line(20, y, 100, y))),
  tap('river', 'rv', path('M0 150q40-60 80-10t80-20t70 30t70-20', 'line'), rect(0, 110, 90, 60, 'clear')),
  tap('road', 'rd', path('M150 0L190 180', 'axis'), rect(150, 20, 34, 70, 'clear'), path('M150 0L190 180', 'ghost')),
  ...[[220, 30], [245, 30], [220, 55], [245, 55]].map(([x, y]) => rect(x, y, 18, 16, 'c5'))]),
  'Which view hides the sides of buildings?', ['Straight down', 'At a slant'], 0, 'Only roofs show from straight above.');

const CAPE = [14, 9, 17, 37, 51, 91, 81, 76, 40, 31, 30, 12];
const graph = used => W().plate(300, 120, 'Rain month by month at a mystery place', ...['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => { const show = (i === 0 && used.includes(0)) || (i === 6 && used.includes(1)) || used.includes(2); return [rect(14 + i * 23, 100 - (show ? CAPE[i] : 0), 18, show ? CAPE[i] : 0, 'c3'), txt(23 + i * 23, 115, m, 'small')]; }));
g('climate', 'Name the mystery place from its rain.', kase('Little rain in January, much in July: winter rain, as at Cape Town.', [{ name: 'January', clue: 'about 14 mm' }, { name: 'July', clue: 'about 81 mm' }, { name: 'Whole year', clue: 'see the graph' }], ['Cape Town', 'Mbabane', 'Cairo'], 'Cape Town', 'Which place?', s => graph(s.used), { reached: s => s.guess === 'Cape Town' && s.used.length >= 2, solve: { used: [0, 1], guess: 'Cape Town' } }),
  'Most of southern Africa gets its summer rain around which month?', ['January', 'July'], 0, 'South of the equator January is summer. The far south-west is different.');

g('rainshadow', 'The wind blows from the east, off the sea. Move the town to the driest place.', move('Air rises over the mountain, rains on the east side and comes down dry on the west.', { xr: [0, 10], yr: [0, 6], h: 210, label: 'A mountain between a dry side and the sea', points: [{ name: 'the town', x: 8, y: 0.5, step: 0.5, fixY: true }],
  draw: (p, X, Y) => [rect(X(9), Y(0.5), X(10) - X(9), 30, 'water'), path('M' + X(0) + ' ' + Y(0.5) + 'H' + X(3) + 'L' + X(5) + ' ' + Y(4.5) + 'L' + X(7) + ' ' + Y(0.5) + 'H' + X(9), 'area'), txt(X(7.6), Y(5), '← wind from the east', 'small'), txt(X(9.4), Y(0) + 6, 'sea', 'small'), txt(X(0.8), Y(0) + 6, 'west', 'small'), ...count(9, i => line(X(5.6 + i * 0.3), Y(3.8 - i % 3 * 0.3), X(5.5 + i * 0.3), Y(3.4 - i % 3 * 0.3)))], say: p => p[0].x < 3.5 ? 'Behind the mountain: very dry.' : p[0].x > 5 ? 'Facing the wind: wet.' : 'On the mountain.' }, p => p[0].x <= 3, [{ name: 'the town', x: 2, y: 0.5 }]),
  'Which side of a mountain gets the rain?', ['The side facing the wind', 'The side away from it'], 0, 'Rising air cools and drops its water there.');

const CLIMATES = { 'hot and dry': [25, 100], 'hot and very wet': [27, 2500], 'warm, rain in one season': [22, 900], 'very cold': [-10, 300] };
g('biomes', 'Match each climate to what grows there.', cards('Warmth and rain together decide which plants can live in a place.', { 'hot and dry': 'Desert', 'hot and very wet': 'Rainforest', 'warm, rain in one season': 'Savanna', 'very cold': 'Tundra' }, ['Desert', 'Rainforest', 'Savanna', 'Tundra'], Object.keys(CLIMATES), k => svg('svg', { viewBox: '0 0 64 62', width: 56, height: 54, class: 'way-plate', 'aria-hidden': 'true' }, rect(12, 6, 10, 46, 'slot'), rect(12, 52 - (CLIMATES[k][0] + 15), 10, CLIMATES[k][0] + 15, 'pr'), ...count(Math.ceil(CLIMATES[k][1] / 500), i => path('M' + (34 + (i % 2) * 16) + ' ' + (10 + Math.floor(i / 2) * 16) + 'q6 8 0 11q-6-3 0-11z', 'c3')))),
  'What grows where it is warm and dry for most of the year?', ['Few, tough plants', 'Tall thick forest'], 0, 'Water decides how much can grow.');

// ---------- batch 2: the earth, people and Eswatini ----------
const WX = lon => (lon + 180) / 360 * 300, WY = lat => (80 - lat) / 140 * 170, RINGS = [['Japan', 140, 37], ['Chile', -72, -30], ['Sahara', 10, 22], ['Canada', -100, 55]];
const quakeMap = (s, change) => [W().plate(300, 185, 'A world map with earthquake dots and four rings', land(WX, WY, [-180, 180, -60, 80], g0 => { if (window.geoData) geoData('quakes').then(q => { for (const [lon, lat, , mag] of q.events) if (mag >= 6.3) g0.append(dot(WX(lon), WY(lat), 1.2, 'dot')); }); }),
  ...RINGS.map(([n, lon, lat]) => W().hit(svg('g', {}, rect(WX(lon) - 16, WY(lat) - 16, 32, 32, 'clear'), svg('ellipse', { cx: WX(lon), cy: WY(lat), rx: 14 * 300 / 360, ry: 10 * 170 / 140, class: s.picked.includes(n) ? 'block alt' : 'ghost' }), txt(WX(lon), n === 'Chile' ? WY(lat) + 26 : WY(lat) - 16, n, 'small')), n, n, () => change({ picked: s.picked.includes(n) ? s.picked : s.picked.concat(n) })))),
  W().el('p', { role: 'status', text: s.picked.length ? s.picked.map(n => n + (n === 'Japan' || n === 'Chile' ? ': many earthquakes, a plate edge.' : ': very few. Not an edge.')).join(' ') : 'Tap two rings.' })];
g('quakes', 'Large earthquakes from 2000 to 2025 are dots. Tap the two places where plates meet.', { name: 'touch', won: 'Japan and Chile. Most earthquakes, not all, happen along the edges of plates.', options: { scene: quakeMap, start: { picked: [] } }, reached: s => s.picked.includes('Japan') && s.picked.includes('Chile'), solve: { picked: ['Chile', 'Japan'] } },
  'Where are there almost no large earthquakes?', ['Far from plate edges', 'Along plate edges'], 0, 'A few still happen there.');

const POP = [['Japan', 126843000, 126261000], ['Germany', 82211508, 83160871], ['Eswatini', 1041414, 1192729], ['Botswana', 1677382, 2365894], ['Nigeria', 126382494, 213996181]]; // World Bank, 2000 and 2020
const grew = c => (c[2] - c[1]) / c[1] * 100;
g('population', 'From 2000 to 2020, find a country that grew faster than Eswatini.', move('These grew by a larger share than Eswatini did. Source: World Bank.', { xr: [0.4, 5.6], yr: [-10, 80], h: 190, label: 'Population growth from 2000 to 2020 as bars', points: [{ name: 'your choice', x: 3, y: 75, step: 1, fixY: true }],
  draw: (p, X, Y) => [line(X(0.4), Y(0), X(5.6), Y(0)), ...POP.map((c, i) => [rect(X(i + 1) - 18, Math.min(Y(0), Y(grew(c))), 36, Math.abs(Y(grew(c)) - Y(0)) + 1, i === 2 ? 'c6' : i + 1 === p[0].x ? 'c1' : 'c7'), txt(X(i + 1), Y(-9) + (i % 2) * 14, c[0], 'small'), txt(X(i + 1), Math.min(Y(0), Y(grew(c))) - 6, c[2] < c[1] ? 'less' : Math.round(grew(c)) + '%', 'small')])], say: p => { const c = POP[p[0].x - 1], n = grew(c); return c[0] + ': ' + (n < -0.05 || (n < 0.05 && c[2] < c[1]) || Math.round(n) === 0 && c[2] < c[1] ? 'slightly fewer people' : Math.round(n) + '% more people') + ' in 2020 than in 2000'; } }, p => grew(POP[p[0].x - 1]) > grew(POP[2]), [{ name: 'your choice', x: 4, y: 75 }]),
  'A country with many children now will probably…', ['keep growing for a while', 'shrink at once'], 0, 'Those children grow up and may have children.');

// World Bank, 2020: dollars for each person and years of life
const LIFE = [['Japan', 41098.97, 84.56], ['Germany', 47394.87, 81.04], ['Sri Lanka', 3847.6, 76.93], ['South Africa', 5580.6, 65.15], ['Nigeria', 2797.18, 53.07]];
const DX = m => 30 + m / 50000 * 250, DY = y => 150 - (y - 50) / 40 * 135;
g('development', 'Figures for 2020. Of the countries earning under 10 000 dollars a person, tap the one with the longest lives.', hunt('Sri Lanka: long lives on far less money than the richest. An average hides differences inside a country.', 'Money against years of life, five countries', 180, [['Which dot on the left is highest?', 'Sri Lanka']], tap => [line(30, 155, 290, 155), line(30, 10, 30, 155), txt(200, 172, 'money for each person →', 'small'), txt(70, 14, '↑ years', 'small'),
  ...LIFE.map(([n, m, y]) => tap(n, n, rect(DX(m) - 18, DY(y) - 18, 36, 36, 'clear'), dot(DX(m), DY(y), 6), txt(Math.max(62, Math.min(255, DX(m))), DY(y) + (n === 'Germany' ? 18 : -10), n, 'small')))]),
  'Do countries with more money always have longer lives?', ['Mostly longer, but not always', 'Always longer'], 0, 'Care, water and schools matter too.');

g('migration', 'Two made-up towns: A has 100 000 people, 100 km away. B has 50 000, 50 km away. Choose where more people move from here.', move('Pull grows with size and falls fast with distance: B pulls twice as hard.', { xr: [-110, 60], yr: [0, 4], h: 150, label: 'Home, town A 100 km to the west and town B 50 km to the east', points: [{ name: 'your choice', x: 0, y: 1, step: 10, fixY: true }],
  draw: (p, X, Y) => [line(X(-100), Y(1), X(50), Y(1)), svg('ellipse', { cx: X(-100), cy: Y(2.2), rx: 20, ry: 20, class: 'c3' }), txt(X(-100), Y(3.3), 'A: 100 000', 'small'), svg('ellipse', { cx: X(50), cy: Y(2.2), rx: 14, ry: 14, class: 'c1' }), txt(X(50) - 14, Y(3.3), 'B: 50 000', 'small'), rect(X(0) - 10, Y(2), 20, 20, 'c5'), txt(X(0), Y(0.1), 'home', 'small')], say: p => p[0].x === 50 ? 'Town B' : p[0].x === -100 ? 'Town A' : 'Drag to a town.' }, p => p[0].x === 50, [{ name: 'your choice', x: 50, y: 1 }]),
  'The same town is twice as far away. Its pull becomes about…', ['a quarter', 'a half'], 0, 'In this simple model. People also move for many other reasons.');

const HOMES = [[1, 1], [2, 3], [5, 4], [6, 1], [8, 3]], PLOTS = { one: [2, 2], two: [4, 1], three: [6, 3] }, reach = on => HOMES.every(([x, y]) => on.some(k => Math.hypot(PLOTS[k][0] - x, PLOTS[k][1] - y) <= 2.3));
g('settlement', 'Open as few shops as you can so that every home is within reach of one.', { name: 'build', won: 'Two shops, well placed, reach every home.', options: { start: { on: [] }, scene: (s, change) => [
  W().plate(300, 150, 'Five homes and three places for a shop', ...s.on.map(k => svg('ellipse', { cx: PLOTS[k][0] * 32, cy: 150 - PLOTS[k][1] * 30, rx: 74, ry: 69, class: 'ghost' })), ...HOMES.map(([x, y]) => path('M' + (x * 32 - 10) + ' ' + (150 - y * 30) + 'v-10l10-9 10 9v10z', 'c5')), ...Object.entries(PLOTS).map(([k, [x, y]]) => W().hit(svg('g', {}, rect(x * 32 - 18, 132 - y * 30, 36, 36, 'clear'), rect(x * 32 - 9, 141 - y * 30, 18, 18, s.on.includes(k) ? 'c1' : 'block off')), 'Shop place ' + k, k, () => change({ on: s.on.includes(k) ? s.on.filter(v => v !== k) : s.on.concat(k) })))),
  W().el('p', { role: 'status', text: s.on.length + ' shop(s). ' + (reach(s.on) ? 'Every home can reach one.' : 'Some homes are too far.') })] }, reached: s => reach(s.on) && s.on.length === 2, solve: { on: ['one', 'three'] } },
  'Which needs more people living near it to stay open?', ['A hospital', 'A bakery'], 0, 'A hospital is costly and each person rarely needs it.');

// energy for each person (kg of oil) and money for each person (dollars), both World Bank 2023
const USE = [['Japan', 3039.42, 35215], ['Iceland', 15685.7, 82201.29], ['Costa Rica', 1078.94, 17140.77], ['Botswana', 1278.35, 7827.3], ['South Africa', 1936.36, 6034.27]];
g('energy', 'Which country earns the most money for each unit of energy it uses? Tap it. Figures for 2023.', hunt('Costa Rica: about 16 dollars for each unit of energy, more than the others here. Source: World Bank.', 'Energy and money for each person in five countries', 200, [['Compare each money bar with its energy bar.', 'Costa Rica']], tap => [txt(150, 12, 'blue: energy · orange: money', 'small'), ...USE.map(([n, e, m], i) => tap(n, n, rect(0, 18 + i * 36, 300, 34, 'clear'), txt(45, 40 + i * 36, n, 'small'), rect(90, 22 + i * 36, Math.min(200, e / 80), 12, 'c3'), rect(90, 36 + i * 36, Math.min(200, m / 420), 12, 'c1')))]),
  'Does a country with more money always use more energy for each person?', ['No, not always', 'Yes, always'], 0, 'Climate, industry and how things are built matter too.');

const BANDS = [['Highveld', 20, 70, 'c2'], ['Middleveld', 90, 70, 'c6'], ['Lowveld', 160, 75, 'c5'], ['Lubombo', 235, 45, 'c7']], TOPS = [[20, 30], [90, 75], [160, 110], [235, 70], [280, 80]];
g('eswatini', 'Travel across Eswatini from west to east. Tap each region in turn.', hunt('Highveld, Middleveld, Lowveld, then the Lubombo, from west to east.', 'A slice through Eswatini from west to east', 170, [['Start in the west: the high mountains.', 'Highveld'], ['Next, the middle land.', 'Middleveld'], ['Now the low, hot land.', 'Lowveld'], ['Last, the ridge in the east.', 'Lubombo']], (tap, got) => [txt(30, 165, 'west', 'small'), txt(270, 165, 'east', 'small'),
  ...BANDS.map(([n, x, w, cls], i) => tap(n, n, path('M' + x + ' 150V' + TOPS[i][1] + 'L' + (x + w) + ' ' + TOPS[i + 1][1] + 'V150Z', cls), got.includes(n) ? txt(x + w / 2, 140, n.slice(0, 7), 'small') : null))]),
  'Which region of Eswatini is usually the hottest?', ['The Lowveld', 'The Highveld'], 0, 'Low land is warmer than high land.');

// ---------- batches 3 and 4: weather, land, people and skills ----------
const slide = (label, key, s, change, min, max, step, shown) => W().el('label', {}, W().el('span', { text: label + ': ' + (shown === undefined ? s[key] : shown) }), W().el('input', { type: 'range', class: 'slide', 'data-k': key, min, max, step, value: s[key], 'aria-label': label, onchange: e => change({ [key]: +e.target.value }) }));
const turn = (won, start, scene, reached, solve) => ({ name: 'turn', won, options: { start, scene }, reached: s => !!reached(s), solve });
const picks = (name, list, cur, key, fn) => W().el('div', { class: 'way-parts', role: 'group', 'aria-label': name }, W().el('span', { class: 'way-over', text: name }), ...list.map(x => chip(x, cur === x, key + x, () => fn(x))));
const say = text => W().el('p', { role: 'status', text });
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

g('greenhouse', 'With no greenhouse gases this model Earth is at −18 °C. Add gases until it is 15 °C.', turn('The natural greenhouse effect keeps us alive. Adding more than that is the problem. A simple model.', { gas: 0 }, (s, change) => { const T = -18 + 33 * s.gas / 100; return [W().plate(300, 140, 'The Earth and its blanket of gases, at ' + Math.round(T) + ' °C', svg('ellipse', { cx: 110, cy: 75, rx: 40 + s.gas / 5, ry: 40 + s.gas / 5, class: 'c3' }), svg('ellipse', { cx: 110, cy: 75, rx: 38, ry: 38, class: 'c2' }), svg('ellipse', { cx: 270, cy: 30, rx: 18, ry: 18, class: 'c6' }), rect(230, 50, 16, 80, 'slot'), rect(230, 130 - (T + 25) * 1.3, 16, (T + 25) * 1.3, 'pr'), txt(200, 90, Math.round(T) + ' °C')), slide('greenhouse gases, % of natural', 'gas', s, change, 0, 130, 10)]; }, s => s.gas === 100, { gas: 100 }),
  'Without any greenhouse gases, the Earth would be?', ['Frozen', 'Much hotter'], 0, 'About −18 °C in a simple model.');

g('wind', 'Make the wind bend to the right on its way from high to low pressure.', turn('North of the equator winds bend right. South of it they bend left.', { half: 'south' }, (s, change) => { const k = s.half === 'north' ? 1 : -1; return [W().plate(300, 130, 'Wind from high to low pressure in the ' + s.half, svg('ellipse', { cx: 50, cy: 65, rx: 32, ry: 32, class: 'c1' }), txt(50, 70, 'HIGH', 'small'), svg('ellipse', { cx: 250, cy: 65, rx: 32, ry: 60, class: 'c3' }), txt(250, 70, 'LOW', 'small'), path('M85 65Q150 65 212 ' + (65 + k * 40), 'line'), path('M212 ' + (65 + k * 40) + 'l-14 ' + (-k * 1) + 'M212 ' + (65 + k * 40) + 'l-4 ' + (-k * 13), 'line')), picks('Which half of the Earth?', ['north', 'south'], s.half, 'h', v => change({ half: v }))]; }, s => s.half === 'north', { half: 'north' }),
  'Air moves from…', ['high pressure to low', 'low pressure to high'], 0, 'It flows towards where there is less air pressing down.');

g('cyclone', 'Give this model storm what it needs to form.', turn('Warm sea and some distance from the equator. When a real one comes, follow official warnings.', { sea: 22, lat: 0 }, (s, change) => { const ok = s.sea >= 27 && s.lat >= 5; return [W().plate(300, 120, ok ? 'A spinning storm, turning clockwise as in the south' : 'No storm yet', rect(0, 70, 300, 50, 'water'), ...(ok ? [path('M150 60c20 0 28-26 6-32c-34-10-56 22-38 44c22 28 76 14 76-22M150 60c-20 0-28 26-6 32', 'line'), dot(150, 60, 6)] : [svg('ellipse', { cx: 150, cy: 45, rx: 40, ry: 14, class: 'c7' })]), txt(150, 112, 'sea ' + s.sea + ' °C, ' + s.lat + '° south', 'small')), slide('sea temperature in °C', 'sea', s, change, 20, 31, 1), slide('degrees from the equator', 'lat', s, change, 0, 20, 1)]; }, s => s.sea >= 27 && s.lat >= 5, { sea: 28, lat: 12 }),
  'Can a cyclone form right on the equator?', ['No', 'Yes'], 0, 'There is no spin from the turning Earth there.');

const warm = c => 3 * Math.log2(c / 280);
g('warming', 'Set the carbon dioxide so this model warms by less than 2 °C, with as much as that allows.', turn('440 parts per million in this model. A model, not a forecast.', { c: 560 }, (s, change) => { const d = warm(s.c); return [W().plate(300, 120, 'Warming of ' + d.toFixed(1) + ' °C', line(20, 100, 280, 100), line(20, 50, 280, 50, 'ghost'), txt(255, 44, '2 °C', 'small'), rect(130, 100 - d * 25, 40, d * 25, d < 2 ? 'c2' : 'c1'), txt(150, 115, '+' + d.toFixed(1) + ' °C')), slide('carbon dioxide, parts per million', 'c', s, change, 280, 840, 20)]; }, s => s.c === 440, { c: 440 }),
  'Doubling carbon dioxide again adds about…', ['the same amount again', 'twice as much'], 0, 'Each doubling adds a similar step in this model.');

g('tectonics', 'Move the two sides until the layers of rock fold.', turn('Pushing folds rock or breaks it with a reverse fault. Pulling opens gaps and rift valleys.', { m: 0 }, (s, change) => { const m = s.m; return [W().plate(300, 120, m > 0 ? 'Rock layers pushed together' : m < 0 ? 'Rock layers pulled apart' : 'Flat rock layers', ...[0, 1, 2].map(i => { const y = 45 + i * 22; return m < 0 ? [path('M20 ' + y + 'H' + (140 + m * 4) + 'v16H20z', ['c5', 'c6', 'c7'][i]), path('M' + (160 - m * 4) + ' ' + y + 'H280v16H' + (160 - m * 4) + 'z', ['c5', 'c6', 'c7'][i])] : path('M20 ' + y + 'Q85 ' + (y - m * 6) + ' 150 ' + y + 't130 0v16q-65 ' + m * 6 + ' -130 0t-130 0z', ['c5', 'c6', 'c7'][i]); }), m > 0 ? txt(150, 14, '→ push ←') : m < 0 ? txt(150, 14, '← pull →') : null), slide('pull or push', 'm', s, change, -5, 5, 1, s.m < 0 ? 'pull ' + -s.m : s.m > 0 ? 'push ' + s.m : 'none')]; }, s => s.m >= 3, { m: 4 }),
  'Pulling rock apart makes…', ['a gap or rift', 'a fold'], 0, 'The crust stretches and drops.');

// a made-up score: water and steepness push, roots hold; 3 or less stays put
const slides = s => s.water + (s.angle - 20) / 5 + (s.plants === 'yes' ? 0 : 2);
g('slope', 'Change this model slope until it holds.', turn('Water and steepness push it to slide. Roots help hold it. A model only: never judge a real slope safe.', { water: 3, angle: 40, plants: 'no' }, (s, change) => { const holds = slides(s) <= 3, h = s.angle * 1.6; return [W().plate(300, 120, holds ? 'The slope holds' : 'The slope slides', path('M20 105H280V' + (105 - h) + 'z', holds ? 'c2' : 'c5'), ...count(s.water * 3, i => path('M' + (40 + i * 26) + ' ' + (8 + i % 2 * 10) + 'q5 7 0 10q-5-3 0-10z', 'c3')), ...(s.plants === 'yes' ? [120, 170, 220].map(x => path('M' + x + ' ' + (105 - h * (x - 20) / 260) + 'v-14m-7 6l7-10 7 10', 'line')) : []), txt(90, 118, holds ? 'holds' : 'slides', 'small')), slide('rain water in the soil', 'water', s, change, 0, 3, 1), slide('steepness in degrees', 'angle', s, change, 20, 45, 5), picks('Plants with roots?', ['yes', 'no'], s.plants, 'p', v => change({ plants: v }))]; }, s => slides(s) <= 3, { water: 0, angle: 25, plants: 'yes' }),
  'Heavy rain makes a slope…', ['more likely to slide', 'hold together better'], 0, 'Water adds weight and lowers grip.');

g('coasts', 'Choose the wave direction that builds a spit towards the east.', turn('Waves from the south-west push sand eastward along the shore.', { from: 'south-east' }, (s, change) => { const east = s.from === 'south-west'; return [W().plate(300, 130, 'A coast with waves from the ' + s.from, rect(0, 0, 300, 130, 'water'), path('M0 0H300V40H180L170 62H0z', 'c6'), east ? path('M178 45q40 8 90 22l-6 10q-50-12-92-18z', 'c6') : path('M20 62q-6 14-18 22l12 4q12-10 20-24z', 'c6'), ...[0, 1, 2].map(i => path(east ? 'M' + (30 + i * 70) + ' 120l30-28m0 0l-14 4m14-4l-4 14' : 'M' + (110 + i * 70) + ' 120l-30-28m0 0l14 4m-14-4l4 14', 'line')), txt(20, 125, 'west', 'small'), txt(280, 125, 'east', 'small')), picks('Waves come from the', ['south-west', 'south-east'], s.from, 'w', v => change({ from: v }))]; }, s => s.from === 'south-west', { from: 'south-west' }),
  'Which way does sand travel along a beach?', ['The way the waves push it', 'Against the waves'], 0, 'Each wave moves it a little further.');

g('soil', 'Cut the soil loss from this sloping field as low as you can.', turn('Plants cover the soil, and ploughing across the slope traps water.', { cover: 'bare', rows: 'down the slope' }, (s, change) => { const lost = (s.cover === 'bare' ? 6 : 2) * (s.rows === 'down the slope' ? 2 : 1); return [W().plate(300, 120, 'A field losing ' + lost + ' units of soil', path('M10 30L290 90V115H10z', 'c5'), ...(s.rows === 'down the slope' ? [0, 1, 2].map(i => line(20, 45 + i * 18, 285, 100 + i * 5)) : count(8, i => line(30 + i * 33, 36 + i * 7, 30 + i * 33, 114))), ...(s.cover === 'covered' ? count(14, i => path('M' + (20 + i * 19) + ' ' + (32 + i * 4) + 'q-6-10 0-14q6 4 0 14', 'c2')) : []), ...count(Math.max(0, lost - 2), i => dot(292 - i * 3, 96 + i % 3 * 6, 3)), txt(230, 20, 'soil lost: ' + lost, 'small')), picks('The soil is', ['bare', 'covered'], s.cover, 'c', v => change({ cover: v })), picks('Rows run', ['down the slope', 'across the slope'], s.rows, 'r', v => change({ rows: v }))]; }, s => s.cover === 'covered' && s.rows === 'across the slope', { cover: 'covered', rows: 'across the slope' }),
  'What holds soil best on a slope?', ['Plants covering it', 'Leaving it bare'], 0, 'Leaves break the rain and roots hold.');

const MANZINI = [139,  142,  103,  64,  18,  8,  12,  24,  56,  108,  132,  117], four = m => [0, 1, 2, 3].reduce((a, k) => a + MANZINI[(m + k) % 12], 0);
g('food', 'At Manzini, pick the month to plant so the next four months bring the most rain.', turn('Planting in November gets November to February: the wettest four months.', { m: 4 }, (s, change) => [W().plate(300, 120, 'Rain at Manzini month by month; four months from ' + MONTHS[s.m] + ' are marked', ...MANZINI.map((r, i) => [rect(14 + i * 23, 100 - r * 0.55, 18, r * 0.55, (i - s.m + 12) % 12 < 4 ? 'c2' : 'c7'), txt(23 + i * 23, 115, MONTHS[i][0], 'small')])), slide('plant in', 'm', s, change, 0, 11, 1, MONTHS[s.m]), say('These four months bring ' + four(s.m) + ' mm (1961–1990 average).'), say('Rain is one part. Ask local farmers or extension officers before you plant.')], s => s.m === 10, { m: 10 }),
  'Which month at Manzini is too dry to plant maize?', ['July', 'January'], 0, 'Winter is the dry season there.');

g('risk', 'The storm will come either way. Cut the risk for this town.', turn('Warnings and stronger buildings cut the harm. The storm is the same.', { warn: 'no', build: 'weak' }, (s, change) => { const r = 9 - (s.warn === 'yes' ? 3 : 0) - (s.build === 'strong' ? 3 : 0); return [W().plate(300, 110, 'A town under a storm, risk ' + r + ' out of 9', svg('ellipse', { cx: 80, cy: 24, rx: 50, ry: 16, class: 'c7' }), path('M80 40l-8 16h10l-8 16', 'line'), ...[120, 170, 220].map(x => path('M' + x + ' 95v-22l18-16 18 16v22z', s.build === 'strong' ? 'c2' : 'c5')), s.warn === 'yes' ? path('M255 45h20v-12l18 20-18 20v-12h-20z', 'c6') : null, rect(20, 98, 260, 10, 'block off'), rect(20, 98, 260 * r / 9, 10, 'c1')), picks('Warnings reach people?', ['yes', 'no'], s.warn, 'w', v => change({ warn: v })), picks('Buildings are', ['weak', 'strong'], s.build, 'b', v => change({ build: v }))]; }, s => s.warn === 'yes' && s.build === 'strong', { warn: 'yes', build: 'strong' }),
  'The same storm hits two towns. Is the risk the same?', ['Not always', 'Always'], 0, 'It depends on buildings, warnings and help.');

// places with weather in the app: name, lon, lat, rain in a year (mm)
const WET = [['Mbabane', 31.14, -26.32, 1442], ['Manzini', 31.38, -26.49, 923], ['Durban', 31.02, -29.86, 887], ['Johannesburg', 28.04, -26.2, 642], ['Cape Town', 18.42, -33.92, 489], ['Upington', 21.26, -28.45, 192], ['Maputo', 32.57, -25.97, 778], ['Windhoek', 17.08, -22.56, 443], ['Harare', 31.05, -17.83, 788], ['Gaborone', 25.91, -24.65, 504]];
const nearest = (x, y) => WET.reduce((a, v) => Math.hypot(v[1] - x, v[2] - y) < Math.hypot(a[1] - x, a[2] - y) ? v : a);
// the app's data files, fetched when first wanted (the loader is defined after this file runs)
const GOT = {}, need = n => { if (!GOT[n] && window.geoData) geoData(n).then(d => { GOT[n] = d; }); return GOT[n]; };
const inRing = (x, y, r) => r.reduce((in_, a, i) => { const b = r[(i || r.length) - 1]; return (a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0] ? !in_ : in_; }, false);
const onLand = (x, y) => !!need('world') && need('world').countries.some(c => c.rings.some(r => inRing(x, y, r)));
g('myplace', 'Put your own place, or the nearest place to you, on the land of this map. Nothing about it leaves this device.', move('Now you can compare your part of the map with Mbabane. No location is read and nothing is sent.', { xr: [11, 37], yr: [-36, -16], h: 256, label: 'A map of southern Africa', points: [{ name: 'your place', x: 13, y: -33, step: 0.5 }],
  draw: (p, X, Y) => [land(X, Y, [11, 37, -36, -16]), dot(X(31.14), Y(-26.32), 4), txt(X(31.14), Y(-26.32) - 7, 'Mbabane', 'small')], say: p => { if (!onLand(p[0].x, p[0].y)) return 'That is in the sea. Move on to the land.'; const n = nearest(p[0].x, p[0].y); return 'Nearest place with weather here: ' + n[0] + ', ' + n[3] + ' mm a year. Mbabane: 1 442 mm (1961–1990).'; } }, p => onLand(p[0].x, p[0].y), [{ name: 'your place', x: 30, y: -27 }]),
  'Is Upington wetter or drier than Mbabane?', ['Drier', 'Wetter'], 0, '192 mm a year against 1 442 mm.');

g('fieldwork', 'Plan a fair and safe survey of a river.', { name: 'build', won: 'Many sites give a fairer answer, and river work needs an adult.', options: { start: { sites: '', who: '' }, scene: (s, change) => { const n = +s.sites || 0; return [W().plate(300, 100, 'A river with ' + n + ' places to measure', path('M0 60q40-30 80 0t80 0t80 0t80 0', 'line'), ...count(n, i => dot(8 + i * (284 / Math.max(1, n)), 60 - 14 * Math.sin((8 + i * (284 / Math.max(1, n))) * Math.PI / 80), 4)), s.who === 'with an adult' ? [dot(40, 20, 6), path('M40 26v16', 'line'), dot(58, 24, 5), path('M58 29v13', 'line')] : s.who ? [dot(40, 22, 5), path('M40 27v14', 'line')] : null), picks('Measure at how many places?', ['1', '3', '20'], s.sites, 's', v => change({ sites: v })), picks('Who goes?', ['alone', 'with an adult'], s.who, 'w', v => change({ who: v }))]; } }, reached: s => s.sites === '20' && s.who === 'with an adult', solve: { sites: '20', who: 'with an adult' } },
  'Will 3 places or 30 give a truer answer?', ['30', '3'], 0, 'One odd place matters less when there are many.');

const GRAPHS = { 'heat through one day': 'M6 50l14-12 12-20 12 8 14 20', 'shops of each kind': 'M10 54V30h10v24M28 54V14h10v40M46 54V40h10v14', 'parts of one day': 'M32 8a23 23 0 1 0 1 0M32 31V8M32 31l20 12', 'height and arm span': 'M10 50a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M18 44a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M22 46a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M28 36a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M34 32a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M40 30a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M44 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M52 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M48 22a2 2 0 1 0 4 0a2 2 0 1 0 -4 0' };
g('graphs', 'Match each set of data to the graph that shows it best.', cards('Change over time: line. Kinds to compare: bar. Parts of a whole: pie. Two measures: scatter.', { 'heat through one day': 'Line', 'shops of each kind': 'Bar', 'parts of one day': 'Pie', 'height and arm span': 'Scatter' }, ['Line', 'Bar', 'Pie', 'Scatter'], Object.keys(GRAPHS), k => svg('svg', { viewBox: '0 0 64 62', width: 56, height: 54, class: 'way-plate', 'aria-hidden': 'true' }, path(GRAPHS[k], 'line'))),
  'Which graph shows change over time?', ['A line graph', 'A pie chart'], 0, 'The line runs from earlier to later.');

g('globe', 'It is noon at home (UTC+2). Find the time zone where it is midnight.', turn('12 hours away, on the other side of the Earth: UTC−10.', { z: 2 }, (s, change) => { const hour = ((12 + s.z - 2) % 24 + 24) % 24, a = (s.z - 2) * Math.PI / 12; return [say('Seen from above the North Pole. The Sun is on the right.'), W().plate(300, 150, 'The Earth seen from above the North Pole, the Sun to the right', svg('ellipse', { cx: 130, cy: 65, rx: 55, ry: 55, class: 'c3' }), path('M130 10a55 55 0 0 0 0 110z', 'ink'), svg('ellipse', { cx: 265, cy: 65, rx: 18, ry: 18, class: 'c6' }), dot(130 + 55 * Math.cos(0), 65, 6, 'block alt'), dot(130 + 55 * Math.cos(a), 65 - 55 * Math.sin(a), 8, 'dot'), txt(130, 143, 'there it is ' + hour + ':00', 'small')), slide('time zone, UTC', 'z', s, change, -12, 12, 1, (s.z >= 0 ? '+' : '−') + Math.abs(s.z))]; }, s => s.z === -10, { z: -10 }),
  'Which month has the longest day south of the equator?', ['December', 'June'], 0, 'The south leans towards the Sun then.');

const views = tap => [['map', 10, 8], ['from above', 155, 8], ['from the side', 10, 98], ['3D', 155, 98]].map(([name, x, y], i) => [rect(x, y, 135, 82, 'block off'), txt(x + 67, y + 78, name, 'small'),
  tap('school in the ' + name + ' view', 'v' + i, rect(x + 14, y + 14, 56, 46, 'clear'), i === 0 ? [rect(x + 22, y + 24, 36, 24, 'c7'), path('M' + (x + 40) + ' ' + (y + 24) + 'v-12h12v6h-12', 'line')] : i === 1 ? [rect(x + 20, y + 22, 40, 28, 'c1'), line(x + 20, y + 36, x + 60, y + 36), rect(x + 62, y + 14, 3, 14)] : i === 2 ? [rect(x + 20, y + 32, 40, 24, 'c6'), path('M' + (x + 62) + ' ' + (y + 56) + 'v-34h12v10h-12', 'line'), rect(x + 36, y + 42, 8, 14, 'c5')] : [path('M' + (x + 18) + ' ' + (y + 34) + 'h32v22h-32z', 'c6'), path('M' + (x + 50) + ' ' + (y + 34) + 'l14-10v22l-14 10z', 'c5'), path('M' + (x + 18) + ' ' + (y + 34) + 'l14-10h32l-14 10z', 'c1'), path('M' + (x + 68) + ' ' + (y + 40) + 'v-28h10v8h-10', 'line')]),
  tap('house in the ' + name + ' view', 'h' + i, rect(x + 86, y + 26, 36, 34, 'clear'), rect(x + 94, y + 40, 20, 16, i === 0 ? 'c7' : 'c2'), i > 1 ? path('M' + (x + 92) + ' ' + (y + 40) + 'l12-10 12 10z', 'c5') : null)]);
g('mapread', 'The school has a flag. Find it in all four views.', hunt('A map shows a symbol, a view from above shows the roof, and the others show height.', 'One place drawn four ways', 190, [['Tap the school on the map.', 'school in the map view'], ['Now from straight above.', 'school in the from above view'], ['Now from the side.', 'school in the from the side view'], ['Now in 3D.', 'school in the 3D view']], views),
  'Which view shows how tall things are?', ['From the side', 'From straight above'], 0, 'Height cannot be seen from directly overhead.');

g('riverland', 'Follow the river from the mountain to the sea. Tap each landform.', hunt('Waterfall, then a meander, then a delta where the river slows and drops its load.', 'A river from mountain to sea', 190, [['Where does the water drop over a step?', 'waterfall'], ['Where does it swing in wide bends?', 'meander'], ['Where does it drop its load?', 'delta']], tap => [path('M0 40L60 10l40 60v120H0z', 'c7'), rect(100, 70, 200, 120, 'c2'), rect(250, 70, 50, 120, 'water'), path('M62 24l18 26v34q10 30 40 16t30 14t40 6t36 22t30-2', 'line'),
  tap('waterfall', 'wf', rect(60, 44, 40, 44, 'clear'), path('M80 50v34', 'ghost'), line(70, 50, 90, 50)),
  tap('meander', 'me', rect(104, 92, 92, 44, 'clear'), svg('ellipse', { cx: 150, cy: 112, rx: 46, ry: 22, class: 'ghost' })),
  tap('delta', 'de', path('M232 140l40-22v54z', 'c6'), path('M232 140l38-12M232 140l38 8M232 140l38 26', 'axis'))]),
  'Where does a river drop what it carries?', ['Where it slows down', 'Where it speeds up'], 0, 'Slow water cannot carry as much.');

// ---------- batch 5: challenges, settlement and economy ----------
const rand = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const newSeed = () => window.GL_SEED || Math.floor(Math.random() * 1e9) + 1;
const mixed = (list, r) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BEST = id => { try { return JSON.parse(localStorage.getItem('geo-game-best') || '{}')[id] || 0; } catch (e) { return 0; } };
const keepBest = (id, n) => { try { const b = JSON.parse(localStorage.getItem('geo-game-best') || '{}'); if (n > (b[id] || 0)) { b[id] = n; localStorage.setItem('geo-game-best', JSON.stringify(b)); } } catch (e) { } };
// ten fresh questions; make(r) gives [{ q, ok: [right answers], all: [buttons] }]. The best score is the one the lab keeps.
const rounds = (way, id, make, board, data) => ({ name: way, won: 'Ten done, as good as your best or better. New questions are waiting.', options: { start: { seed: 0, n: 0, score: 0, was: 0, last: '' }, scene: (s, change) => {
  if (!s.seed) { s.seed = newSeed(); s.was = BEST(id); }
  const ready = make(rand(s.seed));
  if (!ready) { geoData(data).then(d => { GOT[data] = d; setTimeout(() => change({})); }); return [say('Loading the questions…')]; }
  const q = ready[s.n];
  return [board(s, q, choice => { const right = q.ok.includes(choice), score = s.score + (right ? 1 : 0); if (s.n === 9) keepBest(id, score); change({ n: s.n + 1, score, last: right ? 'Yes: ' + choice + '.' : 'No. ' + q.ok.join(' or ') + '.' }); }),
    say((s.last ? s.last + ' ' : '') + 'Score ' + s.score + ' of ' + s.n + '. Your best: ' + BEST(id) + ' of 10.'),
    q ? null : chip('Ten new questions', false, 'again', () => change({ seed: newSeed(), n: 0, score: 0, was: BEST(id), last: '' }))]; } }, reached: s => s.n === 10 && s.score > 0 && s.score >= s.was, solve: { seed: 7, n: 10, score: 10, was: 0, last: '' } });
const marks = s => W().plate(300, 40, 'Question ' + Math.min(10, s.n + 1) + ' of 10', ...count(10, i => rect(8 + i * 29, 10, 24, 20, i < s.n ? 'c2' : 'slot')));
const quizBoard = (s, q, pick) => W().el('div', {}, marks(s), q ? W().el('p', { class: 'way-show', text: q.q }) : null, q ? W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Answers' }, q.all.map(a => chip(a, false, 'a' + a, () => pick(a)))) : null);

const LANDS = ['South Africa', 'Eswatini', 'Lesotho', 'Botswana', 'Namibia', 'Mozambique', 'Zimbabwe', 'Zambia', 'Malawi', 'Tanzania', 'Kenya', 'Uganda', 'Rwanda', 'Ghana', 'Senegal', 'Ethiopia', 'Angola', 'Madagascar', 'France', 'United Kingdom', 'Japan', 'China', 'India', 'Brazil', 'Argentina', 'Australia', 'Canada', 'Chile', 'Peru', 'Italy', 'Germany', 'Spain'];
// two countries share out the job between more than one city
const SHARED = { 'South Africa': ['Pretoria', 'Cape Town', 'Bloemfontein'], Eswatini: ['Mbabane', 'Lobamba'] };
const capitalQs = r => { if (!need('worldbank')) return null; const C = Object.values(need('worldbank').countries), of = n => SHARED[n] || [C.find(c => c.name === n).capital];
  return mixed(LANDS, r).slice(0, 10).map(n => { const ok = of(n), wrong = mixed(LANDS.filter(x => x !== n).flatMap(of), r).slice(0, Math.max(2, 4 - ok.length)); return { q: ok.length > 1 ? 'Name a capital of ' + n + '.' : 'What is the capital of ' + n + '?', ok, all: mixed(ok.concat(wrong), r) }; }); };
g('gamecapitals', 'Ten capitals. Beat your own best.', rounds('sort', 'capitals', capitalQs, quizBoard, 'worldbank'),
  'How many capital cities does South Africa have?', ['Three', 'One'], 0, 'Pretoria, Cape Town and Bloemfontein share the job.');

const QUARTERS = ['north and west', 'north and east', 'south and west', 'south and east'];
const coordQs = r => need('climate') && mixed(need('climate').places.filter(p => Math.abs(p.lat) > 5 && Math.abs(p.lon) > 5 && Math.abs(p.lat) < 70), r).slice(0, 10).map(p => ({ q: 'Tap the quarter of the world where ' + p.name + ', ' + p.country + ', is.', ok: [(p.lat > 0 ? 'north' : 'south') + ' and ' + (p.lon > 0 ? 'east' : 'west')] }));
const quarterBoard = (s, q, pick) => { const X = lon => (lon + 180) / 360 * 300, Y = lat => (80 - lat) / 160 * 190; return W().el('div', {}, marks(s), q ? W().el('p', { class: 'way-show', text: q.q }) : null,
  W().plate(300, 190, 'A world map cut in four by the equator and the zero line', land(X, Y, [-180, 180, -80, 80]), line(150, 0, 150, 190), line(0, 95, 300, 95), txt(178, 12, '0° line', 'small'), txt(30, 92, 'equator', 'small'),
    ...QUARTERS.map((n, i) => q ? W().hit(svg('g', {}, rect(i % 2 * 150 + 3, (i > 1) * 95 + 3, 144, 89, 'clear')), n, n, () => pick(n)) : null))); };
g('gamecoords', 'Ten places. Tap the right quarter of the world and beat your best.', rounds('move', 'coordinates', coordQs, quarterBoard, 'climate'),
  'Which line splits north from south?', ['The equator', 'The zero line through Greenwich'], 0, 'The zero line splits east from west.');

const symbolQs = r => mixed(window.GEO_SYMBOLS || [], r).slice(0, 10).map(([q, ok, wrong]) => ({ q, ok: [ok], all: mixed([ok, ...wrong], r) }));
g('gamesymbols', 'Ten map signs and colours. Beat your own best.', rounds('sort', 'symbols', symbolQs, quizBoard),
  'Before you trust a colour on a map, what do you read?', ['The key', 'The title only'], 0, 'Maps do not all use the same colours.');

const house = (x, y) => [rect(x, y, 10, 8, 'c7'), path('M' + (x - 2) + ' ' + y + 'l7-6 7 6z', 'c5')];
g('ruralsettle', 'Three made-up villages. Tap each settlement pattern.', hunt('Nucleated bunches together, linear follows a line, dispersed is spread out.', 'Three village patterns seen from above', 150, [['Tap the linear village.', 'linear'], ['Tap the nucleated village.', 'nucleated'], ['Tap the dispersed farms.', 'dispersed']], tap => [
  tap('dispersed', 'di', rect(4, 4, 92, 142, 'block off'), ...[[14, 20], [70, 34], [30, 70], [72, 98], [20, 122]].flatMap(([x, y]) => house(x, y))),
  tap('linear', 'li', rect(104, 4, 92, 142, 'block off'), line(150, 8, 150, 142), ...[20, 46, 72, 98, 124].flatMap(y => house(y % 52 ? 132 : 158, y))),
  tap('nucleated', 'nu', rect(204, 4, 92, 142, 'block off'), ...[[232, 58], [250, 52], [268, 60], [236, 76], [254, 72], [266, 84], [246, 92]].flatMap(([x, y]) => house(x, y)))]),
  'Why do farms often line up along a road?', ['It is easier to reach the road', 'A road brings more rain'], 0, 'Rivers can line houses up in the same way.');

const barometer = used => W().plate(300, 110, 'Weather instruments', ...['noon', '3 pm', '6 pm'].map((t, i) => [rect(20 + i * 34, 20 + i * 14, 24, 70 - i * 14, used.includes(0) ? 'c3' : 'slot'), txt(32 + i * 34, 104, t, 'small')]),
  ...(used.includes(1) ? [path('M140 55h50l-10-8m10 8l-10 8', 'line'), txt(165, 80, 'off the sea', 'small')] : []),
  ...(used.includes(2) ? [[240, 34, 24], [262, 46, 30], [222, 50, 20]].map(([x, y, r]) => oval(x, y, r, r * 0.6, 'c7')) : [oval(245, 42, 30, 18, 'ghost')]));
g('weatherstation', 'Use the instruments to forecast tomorrow.', kase('Falling pressure, damp air off the sea and thickening cloud: rain is likely, not certain.', [{ name: 'Barometer', clue: 'pressure has fallen all day' }, { name: 'Wind vane', clue: 'damp air is coming off the sea' }, { name: 'Sky', clue: 'cloud is getting thicker' }], ['Cloud or rain likely', 'Clear and dry likely', 'Rain is certain'], 'Cloud or rain likely', 'What is your forecast?', s => barometer(s.used), { reached: s => s.guess === 'Cloud or rain likely' && s.used.length >= 2, solve: { used: [0, 2], guess: 'Cloud or rain likely' } }),
  'What does falling pressure often bring?', ['Cloud or rain', 'Clear skies'], 0, 'Often, not always.');

const CROP = { 'rain only': [4, 0], flood: [7, 8], drip: [8, 5] };
const harvest = s => CROP[s.water][0] + (s.mulch === 'yes' ? 1 : 0), used = s => Math.max(0, CROP[s.water][1] - (s.mulch === 'yes' ? 2 : 0));
g('farming', 'Get 9 baskets of harvest using no more than 3 drums of water.', turn('Drip pipes feed the roots and mulch keeps the soil damp. Made-up figures.', { water: 'flood', mulch: 'no' }, (s, change) => [
  W().plate(300, 110, harvest(s) + ' baskets, ' + used(s) + ' drums of water', ...count(harvest(s), i => oval(18 + i * 30, 30, 12, 10, 'c2')), txt(150, 58, harvest(s) + ' baskets', 'small'), ...count(used(s), i => rect(18 + i * 30, 68, 20, 24, 'c3')), txt(150, 106, used(s) + ' drums of water', 'small')),
  picks('Water by', Object.keys(CROP), s.water, 'w', v => change({ water: v })), picks('Cover the soil with straw (mulch)?', ['yes', 'no'], s.mulch, 'm', v => change({ mulch: v }))], s => harvest(s) >= 9 && used(s) <= 3, { water: 'drip', mulch: 'yes' }),
  'Which farm sells most of what it grows?', ['A commercial farm', 'A subsistence farm'], 0, 'A subsistence farm feeds its family first. Both are real work.');

// loads to carry, per load of product: from the mine to the factory, then on to the market
const carry = (x, inn, out) => inn * x + out * (10 - x);
g('industry', 'Put each factory where carrying costs least.', move('A smelter loses weight, so it sits at the mine. Bottled drinks gain weight, so they are made near the market.', { xr: [-1, 11], yr: [0, 5], h: 190, label: 'A road from a mine to a market', points: [{ name: 'the metal smelter', x: 6, y: 3.6, step: 1, fixY: true }, { name: 'the drink bottler', x: 4, y: 1.4, step: 1, fixY: true }],
  draw: (p, X, Y) => [...[3.6, 1.4].map(v => line(X(0), Y(v), X(10), Y(v))), ...[3.6, 1.4].map(v => [rect(X(0) - 8, Y(v) - 8, 16, 16, 'c5'), rect(X(10) - 8, Y(v) - 8, 16, 16, 'c2')]), txt(X(0) + 4, 14, 'source', 'small'), txt(X(10) - 8, 14, 'market', 'small'), txt(150, Y(3.6) + 26, 'smelter: 5 loads of ore make 1 of metal', 'small'), txt(150, Y(1.4) + 26, 'bottler: 1 load of syrup makes 5 of drinks', 'small')],
  say: p => 'Carrying cost: smelter ' + carry(p[0].x, 5, 1) + ', bottler ' + carry(p[1].x, 1, 5) + '.' }, p => p[0].x === 0 && p[1].x === 10, [{ name: 'the metal smelter', x: 0, y: 3.6 }, { name: 'the drink bottler', x: 10, y: 1.4 }]),
  'Heavy raw material that loses weight: where should the factory be?', ['Near the mine', 'Near the market'], 0, 'Carry the light product, not the heavy rock.');

const stays = s => 10 + (s.owner === 'local' ? 30 : 0) + (s.food === 'bought here' ? 20 : 0) + (s.guides === 'from here' ? 10 : 0);
g('tourism', 'Keep at least R60 of every R100 a visitor spends in the town.', turn('Local owners, food and guides keep money here. Made-up figures.', { owner: 'far away', food: 'trucked in', guides: 'from elsewhere' }, (s, change) => [
  W().plate(300, 70, 'R' + stays(s) + ' stays, R' + (100 - stays(s)) + ' leaves', rect(10, 16, stays(s) * 2.8, 24, 'c2'), rect(10 + stays(s) * 2.8, 16, (100 - stays(s)) * 2.8, 24, 'c7'), txt(70, 60, 'stays: R' + stays(s), 'small'), txt(230, 60, 'leaves: R' + (100 - stays(s)), 'small')),
  picks('The lodge owner is', ['far away', 'local'], s.owner, 'o', v => change({ owner: v })), picks('The food is', ['trucked in', 'bought here'], s.food, 'f', v => change({ food: v })), picks('The guides are', ['from elsewhere', 'from here'], s.guides, 'g', v => change({ guides: v }))], s => stays(s) >= 60, { owner: 'local', food: 'bought here', guides: 'from here' }),
  'What happens to profit when the lodge is owned far away?', ['It leaves the town', 'It stays in the town'], 0, 'Wages may still stay.');

const USES = ['shops', 'factories', 'homes'], RING = ['centre', 'middle ring', 'outer ring'], MODEL = ['shops', 'factories', 'homes'];
g('townmodels', 'Build the simple ring model: shops in the centre, factories next, homes outside.', { name: 'build', won: 'That is the ring model. Real towns differ.', options: { start: { r: ['', '', ''], at: 0 }, scene: (s, change) => [
  W().plate(300, 190, 'A town in three rings', ...[[92, 2], [62, 1], [32, 0]].map(([rad, i]) => W().hit(svg('g', {}, oval(150, 95, rad, rad, s.r[i] ? ['c5', 'c7', 'c2'][USES.indexOf(s.r[i])] : 'ghost'), s.at === i ? dot(150, 95 - rad + 28, 4) : null, txt(150, 95 - rad + 17, s.r[i] || RING[i], 'small')), RING[i], 'r' + i, () => change({ at: i })))),
  picks('Tap a ring, then fill it with', USES, s.r[s.at], 'u', v => { const r = s.r.slice(); r[s.at] = v; change({ r, at: Math.min(2, s.at + 1) }); }),
  say('A model only. Southern African towns were also shaped by colonial planning and apartheid, whose laws decided where people could live.')] }, reached: s => MODEL.every((u, i) => s.r[i] === u), solve: { r: MODEL, at: 2 } },
  'Who usually pays most to be in the centre?', ['Shops', 'Farms'], 0, 'Shops want the most passers-by.');

const DRY = [['Apr', 4], ['May', 2], ['Jun', 1], ['Jul', 1], ['Aug', 2], ['Sep', 3]], EVAP = 4;
const dam = use => DRY.reduce((a, [, rain]) => a.concat(a[a.length - 1] + rain - use - EVAP), [60]);
g('water', 'Use as much water a month as you can and still have some left after six dry months.', { name: 'run', won: 'Eight a month lasts, with a little left. Nine would run dry. Made-up figures.', options: { start: { use: 12, ran: false }, scene: (s, change) => { const L = dam(s.use);
  return [W().plate(300, 130, s.ran ? 'Water in the dam month by month' : 'A dam holding 60 units', ...(s.ran ? L.slice(1).map((v, i) => [rect(18 + i * 46, 100 - Math.max(0, v), 36, Math.max(0, v), 'c3'), txt(36 + i * 46, 115, DRY[i][0], 'small'), txt(36 + i * 46, 94 - Math.max(0, v), Math.max(0, v), 'small')]) : [rect(100, 40, 100, 60, 'c3'), line(90, 100, 210, 100), txt(150, 115, '60 units', 'small')])),
    slide('water used each month', 'use', s, (c) => change(Object.assign({ ran: false }, c)), 5, 12, 1), chip('Run the six months', false, 'go', () => change({ ran: true })),
    say(!s.ran ? 'Each month 4 units also evaporate.' : 'Rain in: 13. Used: ' + 6 * s.use + '. Evaporated: ' + 6 * EVAP + '. ' + (L[6] > 0 ? (s.use < 8 ? 'It lasted. Could you use a little more?' : 'Left: ' + L[6] + '.') : 'The dam ran dry.'))]; } }, reached: s => s.ran && s.use === 8, solve: { use: 8, ran: true } },
  'On a hot, windy day, does a dam lose more water or less?', ['More', 'Less'], 0, 'Heat and wind speed up evaporation.');

const SANTIAGO = [8, 8, 10, 12, 44, 63, 47, 40, 15, 12, 9, 7];
g('climateregions', 'Name the mystery city from its climate.', kase('Dry warm months, rain in the cool months around June: Santiago.', [{ name: 'January', clue: 'about 22°, only 8 mm of rain' }, { name: 'July', clue: 'about 8°, 47 mm of rain' }, { name: 'Whole year', clue: '275 mm of rain' }], ['Santiago', 'Buenos Aires', 'Dakar', 'London'], 'Santiago', 'Which city?', s => W().plate(300, 120, 'Rain month by month at the mystery city', ...SANTIAGO.map((mm, i) => { const show = (i === 0 && s.used.includes(0)) || (i === 6 && s.used.includes(1)) || s.used.includes(2); return [rect(14 + i * 23, 100 - (show ? mm : 0), 18, show ? mm : 0, 'c3'), txt(23 + i * 23, 115, MONTHS[i][0], 'small')]; })), { reached: s => s.guess === 'Santiago' && s.used.length >= 2, solve: { used: [0, 1], guess: 'Santiago' } }),
  'Which city has its rain in winter?', ['Cape Town', 'Durban'], 0, 'Cape Town is wettest from May to August. Durban is wetter in summer.');

// each sick person meets some others; each of them catches it 1 time in 4
const spread = (meet, seed) => { const r = rand(seed), out = [8]; for (let i = 0; i < 6; i++) { let next = 0; for (let k = 0; k < Math.min(out[i], 400) * meet; k++) if (r() < 0.25) next++; out.push(next); } return out; };
g('pandemics', 'Stop a made-up illness, the Zib sniffles: each sick person must pass it to fewer than one other.', { name: 'run', won: 'Under one each, so it shrinks. Luck changes each run, not the trend.', options: { start: { meet: 8, seed: 0 }, scene: (s, change) => { const L = s.seed ? spread(s.meet, s.seed) : [8], top = Math.max(...L, 8);
  return [W().plate(300, 130, 'Sick people, round by round', ...count(7, i => { const v = L[i]; return [rect(14 + i * 40, 105 - (v === undefined ? 0 : v / top * 85), 30, v === undefined ? 0 : v / top * 85, 'c5'), line(14 + i * 40, 105, 44 + i * 40, 105), v === undefined ? null : txt(29 + i * 40, 99 - v / top * 85, v, 'small'), txt(29 + i * 40, 122, i, 'small')]; })),
    slide('others each sick person meets', 'meet', s, (c) => change(Object.assign({ seed: 0 }, c)), 1, 8, 1), chip('Run six rounds', false, 'go', () => change({ seed: newSeed() })),
    say('Each one met catches it 1 time in 4, so on average each sick person passes it to ' + s.meet / 4 + '.'), say('HIV does not spread this way. It is not passed on by meeting, touching or sharing food.')]; } }, reached: s => !!s.seed && s.meet < 4, solve: { meet: 3, seed: 7 } },
  'Can you get HIV by sharing food?', ['No', 'Yes'], 0, 'HIV is not passed on by meeting, touching or sharing food.');

const BORN = 30, DIED = 18, change_ = s => BORN - DIED + s.in - s.out;
g('popdeep', 'Hold this made-up town steady: 30 born and 18 die each year.', turn('Births − deaths + arrivals − departures = 0.', { in: 10, out: 5 }, (s, change) => [
  W().plate(300, 130, 'People added and lost in a year', ...[['born', BORN, 'c2'], ['died', DIED, 'c5'], ['arrived', s.in, 'c3'], ['left', s.out, 'c7']].map(([n, v, cls], i) => [rect(20 + i * 70, 100 - v * 2.2, 46, v * 2.2, cls), txt(43 + i * 70, 94 - v * 2.2, v, 'small'), txt(43 + i * 70, 118, n, 'small')])),
  slide('arrivals', 'in', s, change, 0, 30, 1), slide('departures', 'out', s, change, 0, 40, 1), say(change_(s) ? 'The town changes by ' + (change_(s) > 0 ? '+' : '−') + Math.abs(change_(s)) + ' a year.' : 'Steady: no change.')], s => change_(s) === 0, { in: 10, out: 22 }),
  'If 30 are born, 18 die and nobody moves, what happens?', ['It grows by 12', 'It stays the same'], 0, '30 − 18 = 12 more people.');

g('tectonicdeep', 'Make a rift valley: move the two plates.', turn('Pulled apart, the middle drops down into a rift. Real plates move a few centimetres a year.', { a: 'right', b: 'left' }, (s, change) => { const gap = (s.a === 'left') + (s.b === 'right'), up = (s.a === 'right') + (s.b === 'left');
  const shape = gap === 2 ? 'M10 40H110L135 85H165L190 40H290V115H10z' : up === 2 ? 'M10 60H110L150 20L190 60H290V115H10z' : 'M10 50H290V115H10z';
  return [W().plate(300, 130, gap === 2 ? 'A rift valley' : up === 2 ? 'Mountains pushed up' : 'No rift', path(shape, 'c6'), line(150, 85, 150, 115), ...[[s.a, 70], [s.b, 230]].map(([d, x]) => path(d === 'left' ? 'M' + (x + 20) + ' 102h-40l8-7m-8 7l8 7' : 'M' + (x - 20) + ' 102h40l-8-7m8 7l-8 7', 'line')), txt(150, 14, gap === 2 ? 'rift valley' : up === 2 ? 'mountains' : 'sliding along', 'small')),
    picks('Left plate moves', ['left', 'right'], s.a, 'a', v => change({ a: v })), picks('Right plate moves', ['left', 'right'], s.b, 'b', v => change({ b: v }))]; }, s => s.a === 'left' && s.b === 'right', { a: 'left', b: 'right' }),
  'How much more energy has a magnitude 7 quake than a 6?', ['About 32 times', 'About 2 times'], 0, 'The ground shakes about 10 times as much.');

const eff = s => 30 + (s.steam === 'hotter' ? 5 : 0) + (s.cool === 'colder' ? 4 : 0) + (s.leak === 'sealed' ? 3 : 0), coal = s => Math.round(10000 / eff(s));
g('thermal', 'Make 100 units of electricity from 250 units of coal or less.', turn('Hotter steam, colder cooling and no leaks: more of the heat does work. Made-up figures.', { steam: 'cooler', cool: 'warmer', leak: 'leaking' }, (s, change) => [
  W().plate(300, 120, coal(s) + ' units of coal for 100 of electricity', rect(10, 12, coal(s) * 0.8, 22, 'c5'), txt(70, 50, 'coal in: ' + coal(s), 'small'), rect(10, 62, 80, 22, 'c2'), rect(90, 62, (coal(s) - 100) * 0.8, 22, 'c7'), txt(50, 100, 'electricity: 100', 'small'), txt(200, 100, 'lost as heat: ' + (coal(s) - 100), 'small')),
  picks('Steam', ['cooler', 'hotter'], s.steam, 's', v => change({ steam: v })), picks('Cooling water', ['warmer', 'colder'], s.cool, 'c', v => change({ cool: v })), picks('Pipes', ['leaking', 'sealed'], s.leak, 'l', v => change({ leak: v })),
  say('Efficiency = useful ÷ total = 100 ÷ ' + coal(s) + ', about ' + eff(s) + '%.')], s => coal(s) <= 250, { steam: 'hotter', cool: 'colder', leak: 'sealed' }),
  'Where does most of the heat in a coal station go?', ['Into cooling water and steam', 'Into the power lines'], 0, 'Less than half becomes electricity.');

g('cyclonedeep', 'Find the calm place in the storm, then the worst wind.', hunt('Calm in the eye, worst in the wall around it. If it goes calm, stay inside until officials say it is over: the wind comes back from the other side.', 'A cyclone seen from above', 190, [['Tap where it is calm.', 'eye'], ['Tap where the wind is worst.', 'eyewall'], ['Tap the weaker outer rain bands.', 'rain bands']], tap => [
  tap('rain bands', 'rb', oval(150, 95, 92, 92, 'c7'), path('M150 12q80 10 80 80M150 178q-80-10-80-80', 'line')),
  tap('eyewall', 'ew', oval(150, 95, 48, 48, 'c5')), tap('eye', 'ey', oval(150, 95, 18, 18, 'c3'))]),
  'Which storm has an eye?', ['A mature cyclone', 'A young cluster of clouds'], 0, 'The eye forms as the storm grows strong.');

const times = p => 1 / (1 - p / 100), round2 = v => Math.round(v * 100) / 100;
g('economy', 'Make R1 spent in town cause at least R3 of spending.', turn('The multiplier is 1 ÷ (1 − the share spent again). The same works in emalangeni.', { p: 30 }, (s, change) => [
  W().plate(300, 130, 'R1 spent again and again', ...count(6, i => { const v = Math.pow(s.p / 100, i); return [rect(16 + i * 46, 100 - v * 80, 36, v * 80, 'c2'), txt(34 + i * 46, 116, i ? 'again' : 'first', 'small')]; })),
  slide('cents of each rand spent again in town', 'p', s, change, 0, 90, 10), say('All the spending adds up to R' + round2(times(s.p)) + ' from R1.')], s => times(s.p) >= 3, { p: 70 }),
  'If people save more, what happens to the multiplier?', ['It gets smaller', 'It gets bigger'], 0, 'Less is passed on each time.');

const VALLEY = [[0, 9, 9], [1, 8, 10], [2, 6, 11], [3, 4, 9], [4, 2, 6], [5, 1, 4], [6, 2, 6], [7, 4, 9], [8, 6, 11], [9, 8, 10], [10, 9, 9]]; // place, height, night °C (made up)
g('localclimate', 'A still, clear night. Put the house in the warmest part of this valley.', move('Cold air sinks to the floor. Part way up the side stays warmer, and the top is cooler again.', { xr: [-0.5, 10.5], yr: [0, 12], h: 200, label: 'A valley cut across', points: [{ name: 'the house', x: 5, y: 0.5, step: 1, fixY: true }],
  draw: (p, X, Y) => [path('M' + X(0) + ' ' + Y(0) + VALLEY.map(([x, h]) => 'L' + X(x) + ' ' + Y(h)).join('') + 'L' + X(10) + ' ' + Y(0) + 'z', 'area'), oval(X(5), Y(2.6), 30, 10, 'c3'), txt(X(5), Y(4.2), 'cold air', 'small'), ...house(X(p[0].x) - 5, Y(VALLEY[p[0].x][1]) - 8), line(X(p[0].x), Y(VALLEY[p[0].x][1]), X(p[0].x), Y(0.5), 'grid')],
  say: p => 'Here it is about ' + VALLEY[p[0].x][2] + '° tonight.' }, p => VALLEY[p[0].x][2] === 11, [{ name: 'the house', x: 2, y: 0.5 }]),
  'South of the equator, which slope gets more sun?', ['A north-facing slope', 'A south-facing slope'], 0, 'The midday sun is to the north.');

// ---------- batch 6: the last nineteen ----------
const ore = p => 100 * p, DIG = 500, MEND = 300;
g('mining', 'Find the lowest price at which this ore is worth digging, repairs included.', turn('At R9 a tonne the ore is worth more than digging it and mending the land. Made-up figures.', { p: 4 }, (s, change) => [
  W().plate(300, 120, 'Value of the ore against the cost', rect(20, 100 - ore(s.p) / 14, 70, ore(s.p) / 14, 'c2'), rect(130, 100 - DIG / 14, 70, DIG / 14, 'c7'), rect(130, 100 - (DIG + MEND) / 14, 70, MEND / 14, 'c5'), txt(55, 115, 'value R' + ore(s.p), 'small'), txt(165, 115, 'cost R' + (DIG + MEND), 'small'), txt(245, 62, 'repairs R' + MEND, 'small'), txt(245, 90, 'digging R' + DIG, 'small')),
  slide('price of one tonne (100 tonnes in the ground)', 'p', s, change, 2, 12, 1, 'R' + s.p), say(ore(s.p) > DIG + MEND ? 'Worth digging.' : 'Not worth digging.')], s => s.p === 9, { p: 9 }),
  'What if the price halves?', ['It may not pay any more', 'It pays even more'], 0, 'The costs stay, but the value drops.');

g('synoptic', 'Read a South African weather map: find the cold front and the two winds.', hunt('The front comes from the west. North-westerly wind before it, south-westerly and colder after it.', 'A weather map of southern Africa with a cold front', 190, [['Tap the cold front.', 'front'], ['Tap where the front has not arrived yet.', 'ahead'], ['Tap where it has passed and the air is colder.', 'behind']], tap => [land(lon => (lon - 8) / 34 * 300, lat => (-16 - lat) / 22 * 190, [8, 42, -38, -16]),
  tap('behind', 'bh', rect(4, 4, 110, 182, 'clear'), txt(58, 20, 'west', 'small'), path('M25 150l40-30m0 0l-15 2m15-2l-6 14', 'line')),
  tap('ahead', 'ah', rect(186, 4, 110, 182, 'clear'), txt(240, 20, 'east', 'small'), path('M215 60l40 30m0 0l-6-14m6 14l-15-2', 'line')),
  tap('front', 'fr', rect(118, 4, 64, 182, 'clear'), path('M130 10q40 80 10 170', 'line'), ...[30, 70, 110, 150].map(y => path('M' + (146 + (y > 40 && y < 140 ? 6 : 0)) + ' ' + (y - 8) + 'l14 8-14 8z', 'c3')))]),
  'After a cold front passes in South Africa, the wind is usually', ['South-westerly and colder', 'North-westerly and warmer'], 0, 'It swings from north-west to south-west.');

const AIR = [[0, 15], [11, -56], [20, -56], [50, -2], [85, -90], [100, -75]];
const degAt = h => { const i = Math.max(1, AIR.findIndex(a => a[0] >= h)), [h0, t0] = AIR[i - 1], [h1, t1] = AIR[i]; return Math.round(t0 + (t1 - t0) * (h - h0) / (h1 - h0)); };
g('atmosphere', 'Send the sensor to the coldest place on this chart.', move('The top of the mesosphere, about 85 km up, is the coldest.', { xr: [-120, 70], yr: [-14, 100], h: 280, label: 'Temperature from the ground up to 100 km', points: [{ name: 'the sensor', x: -40, y: 30, step: 5 }],
  draw: (p, X, Y) => [path('M' + AIR.map(([h, t]) => X(t) + ' ' + Y(h)).join('L'), 'line'), ...[[12, 'troposphere'], [50, 'stratosphere'], [85, 'mesosphere']].map(([h, n]) => [line(X(-120), Y(h), X(70), Y(h), 'grid'), txt(X(44), Y(h) + 13, n, 'small')]), ...[0, 50, 100].map(h => txt(X(-112), Y(h) - 2, h + ' km', 'small')), ...[-80, -40, 0, 40].map(t => [line(X(t), Y(-2), X(t), Y(0)), txt(X(t), Y(-6), (t < 0 ? '−' : '') + Math.abs(t) + '°', 'small')]), txt(150, Y(-13), 'temperature in °C', 'small'), line(X(degAt(p[0].y)), Y(p[0].y), X(p[0].x), Y(p[0].y), 'grid'), dot(X(degAt(p[0].y)), Y(p[0].y), 5, 'block alt')],
  say: p => 'At ' + p[0].y + ' km it is about ' + degAt(p[0].y) + ' °C.' }, p => p[0].y >= 80 && p[0].y <= 90, [{ name: 'the sensor', x: -90, y: 85 }]),
  'Does it always get colder as you go up?', ['No', 'Yes'], 0, 'It gets warmer going up through the stratosphere.');

const belt = m => Math.round(-10 * Math.cos((m - 1) * Math.PI / 6));
g('circulation', 'Move the rain belt as far south as it goes.', turn('Around January the rain belt is south. Around July it is north.', { m: 6 }, (s, change) => { const y = 75 - belt(s.m) * 4; return [
  W().plate(300, 150, 'Africa’s rain belt by month', line(0, 75, 300, 75), txt(30, 70, 'equator', 'small'), txt(270, 14, 'north', 'small'), txt(270, 146, 'south', 'small'), rect(40, y - 14, 220, 28, 'c3'), ...count(10, i => path('M' + (55 + i * 21) + ' ' + (y - 6) + 'q5 7 0 10q-5-3 0-10z', 'axis'))),
  slide('month', 'm', s, change, 1, 12, 1, MONTHS[s.m - 1])]; }, s => belt(s.m) <= -10, { m: 1 }),
  'Which month brings most rain to southern Africa’s summer-rain areas?', ['January', 'July'], 0, 'January is summer south of the equator.');

const soilW = s => count(9, w => 40 + w * (5 + s.add - 8 - (s.mulch === 'yes' ? 3 : 6)));
g('drought', 'Keep the soil wet enough for eight weeks, adding at most 3 units of water a week.', { name: 'run', won: 'Straw slows drying, so 3 units are enough. Made-up figures.', options: { start: { add: 0, mulch: 'no', ran: false }, scene: (s, change) => { const L = soilW(s), dry = L.findIndex(v => v <= 10), c = o => change(Object.assign({ ran: false }, o));
  return [W().plate(300, 120, 'Water in the soil week by week', line(10, 90, 290, 90, 'grid'), txt(280, 86, 'wilts', 'small'), ...count(9, i => [rect(14 + i * 31, 100 - (s.ran || !i ? Math.max(0, L[i]) : 0), 24, s.ran || !i ? Math.max(0, L[i]) : 0, 'c3'), txt(26 + i * 31, 115, i, 'small')])),
    slide('water added each week', 'add', s, c, 0, 8, 1), picks('Straw on the soil?', ['yes', 'no'], s.mulch, 'm', v => c({ mulch: v })), chip('Run eight weeks', false, 'go', () => change({ ran: true })),
    say(!s.ran ? 'Each week: 5 units of rain, plants use 8, and some evaporates.' : dry < 0 ? 'The crop lasted.' : 'The crop wilts in week ' + dry + '.')]; } }, reached: s => s.ran && s.add <= 3 && soilW(s)[8] > 10, solve: { add: 3, mulch: 'yes', ran: true } },
  'What does straw on the soil slow down?', ['Evaporation', 'Rain'], 0, 'Less water is lost to the air.');

g('rocks', 'Make a cuesta: tilt the layers gently, with hard rock on top.', turn('One gentle side along the hard layer, one steep side across the layers.', { tilt: 0, top: 'soft' }, (s, change) => { const t = Math.tan(s.tilt * Math.PI / 180), hard = s.top === 'hard', cuesta = hard && s.tilt >= 10 && s.tilt <= 20; return [
  W().plate(300, 130, cuesta ? 'A cuesta' : 'Rock layers', cuesta ? [path('M10 100L220 ' + (100 - 210 * t * 0.9) + 'L232 105H290V120H10z', 'c6'), path('M10 100L220 ' + (100 - 210 * t * 0.9) + 'l4 12L14 112z', 'c5'), txt(100, 45, 'gentle side', 'small'), txt(262, 70, 'steep side', 'small')] : [0, 1, 2].map(i => path('M10 ' + (60 + i * 20 + Math.min(40, 140 * t)) + 'L290 ' + (60 + i * 20 - Math.min(40, 140 * t)) + 'v18L10 ' + (78 + i * 20 + Math.min(40, 140 * t)) + 'z', (i === 0) === hard ? 'c5' : 'c6'))),
  slide('tilt in degrees', 'tilt', s, change, 0, 60, 5), picks('The top layer is', ['hard', 'soft'], s.top, 't', v => change({ top: v }))]; }, s => s.top === 'hard' && s.tilt >= 10 && s.tilt <= 20, { tilt: 15, top: 'hard' }),
  'Which layer wears away first?', ['The soft one', 'The hard one'], 0, 'Hard rock stands out as a ridge.');

const MOVES = ['soil creep', 'slump', 'mudflow', 'rockfall'], SPEED = ['1 slowest', '2', '3', '4 fastest'];
const slopeArt = k => svg('svg', { viewBox: '0 0 64 48', width: 56, height: 42, class: 'way-plate', 'aria-hidden': 'true' }, path('M4 44H60V8z', 'c5'), k === 'rockfall' ? [dot(14, 14, 6), path('M14 22v14', 'line')] : k === 'mudflow' ? path('M44 20q-4 12-14 14t-24 10', 'line') : k === 'slump' ? path('M50 14q2 18-20 20', 'line') : [20, 34, 48].map(x => path('M' + x + ' ' + (48 - x * 0.7) + 'v-9', 'line')));
g('slopes', 'Sort these slope movements from slowest to fastest.', cards('Creep, then slump, then mudflow, then rockfall.', { 'soil creep': SPEED[0], slump: SPEED[1], mudflow: SPEED[2], rockfall: SPEED[3] }, SPEED, MOVES, slopeArt),
  'Which one is too slow to see?', ['Soil creep', 'Rockfall'], 0, 'It moves a few centimetres a year or less.');

const CAUSE = 'Gases from people';
g('climatechange', 'Test each suspect for today’s warming.', kase('Greenhouse gases from people are the main cause.', [{ name: 'The Sun', clue: 'its output has not risen in step with the warming' }, { name: 'Volcanoes', clue: 'they give under 1% as much carbon dioxide as people do' }, { name: 'Burning fuel', clue: 'it adds carbon dioxide, which traps heat' }], ['The Sun', 'Volcanoes', CAUSE], CAUSE, 'What is the main cause?', s => W().plate(300, 90, 'Three suspects', ...[['Sun', 50], ['volcanoes', 150], ['people', 250]].map(([n, x], i) => [oval(x, 36, 28, 28, s.used.includes(i) ? (i === 2 ? 'c5' : 'c7') : 'ghost'), txt(x, 82, n, 'small')])), { reached: s => s.guess === CAUSE && s.used.length >= 2, solve: { used: [0, 2], guess: CAUSE } }),
  'Did the Sun cause today’s warming?', ['No', 'Yes'], 0, 'The Sun has not grown stronger in step with it.');

const SAVE = { groynes: ['Your beach grows. The next beach is starved of sand.', 40, 6], 'a sea wall': ['The land is held, but the beach in front washes away.', 6, 18], 'added sand': ['Both beaches keep sand. It must be topped up.', 30, 26], 'dune plants': ['Both beaches keep sand, slowly.', 26, 26] };
g('coastmanage', 'Save your beach without harming the next one.', { name: 'build', won: 'Both beaches keep their sand. Every plan has a cost.', options: { start: { plan: '' }, scene: (s, change) => { const v = SAVE[s.plan] || ['Sand drifts east, from your beach to the next.', 14, 24]; return [
  W().plate(300, 120, 'Two beaches', rect(0, 60, 300, 60, 'water'), rect(10, 60, 130, v[1], 'c6'), rect(160, 60, 130, v[2], 'c6'), path('M0 0H300V60H0z', 'c2'), txt(75, 40, 'yours', 'small'), txt(225, 40, 'next door', 'small'), ...(s.plan === 'groynes' ? [50, 95, 138].map(x => rect(x, 60, 6, 46, 'c7')) : []), ...(s.plan === 'a sea wall' ? [rect(10, 56, 130, 8, 'c7')] : [])),
  picks('Build', Object.keys(SAVE), s.plan, 'b', p => change({ plan: p })), say(v[0])]; } }, reached: s => s.plan === 'added sand' || s.plan === 'dune plants', solve: { plan: 'added sand' } },
  'With groynes, what happens further along the coast?', ['The next beach loses sand', 'The next beach gains sand'], 0, 'The sand is trapped before it gets there.');

const PARTS = { health: 0.8, schooling: 0.4, income: 0.6 };
const index = k => Math.round(Math.cbrt(Object.entries(PARTS).reduce((a, [n, v]) => a * (v + (n === k ? 0.2 : 0)), 1)) * 100) / 100;
g('developmentdeep', 'This made-up country can make one change. Raise its index the most.', turn('The weakest part, schooling, lifts the index most.', { k: '' }, (s, change) => [
  W().plate(300, 130, 'Three parts of the index', ...Object.entries(PARTS).map(([n, v], i) => { const now = v + (s.k === n ? 0.2 : 0); return [rect(30 + i * 90, 100 - now * 90, 60, now * 90, s.k === n ? 'c2' : 'c3'), txt(60 + i * 90, 118, n, 'small')]; })),
  picks('Improve', Object.keys(PARTS), s.k, 'k', v => change({ k: v })), say('Index: ' + index(s.k) + ' (0 to 1).')], s => s.k === 'schooling', { k: 'schooling' }),
  'Can more money alone lift it all the way?', ['No, only part of the way', 'Yes'], 0, 'Health and schooling count as well.');

const AGES = ['children', 'adults', 'old'];
g('pyramids', 'Shape the pyramid for an ageing country.', move('A narrow base and a wider top: few children, many older people.', { xr: [-10, 10], yr: [0, 6], h: 200, label: 'Three age bars', points: AGES.map((n, i) => ({ name: n, x: 8 - i * 3, y: 1 + i * 2, step: 1, fixY: true })),
  draw: (p, X, Y) => p.map((q, i) => [rect(X(-q.x), Y(1 + i * 2) - 14, X(q.x) - X(-q.x), 28, ['c2', 'c3', 'c5'][i]), txt(X(-8.6), Y(1 + i * 2) - 18, AGES[i], 'small')]), say: p => 'Bar widths: children ' + p[0].x + ', adults ' + p[1].x + ', old ' + p[2].x + '.' }, p => p[0].x > 0 && p[2].x > p[0].x && p[1].x > p[0].x, AGES.map((n, i) => ({ name: n, x: [3, 7, 6][i], y: 1 + i * 2 }))),
  'What does a wide base tell you?', ['There are many children', 'There are many old people'], 0, 'The bottom bar is the youngest group.');

const earn = s => s.sell === 'chocolate' ? 40 : 20;
g('trade', 'Earn at least 30, and keep earning if one buyer stops.', turn('Making chocolate earns more, and many buyers are safer. Made-up figures.', { sell: 'cocoa beans', who: 'one' }, (s, change) => { const left = s.who === 'one' ? 0 : Math.round(earn(s) * 2 / 3); return [
  W().plate(300, 110, 'Earnings now and if a buyer stops', rect(50, 90 - earn(s) * 2, 70, earn(s) * 2, 'c2'), rect(180, 90 - left * 2, 70, left * 2, 'c5'), line(30, 90, 270, 90), txt(85, 106, 'now: ' + earn(s), 'small'), txt(215, 106, 'one stops: ' + left, 'small')),
  picks('Sell', ['cocoa beans', 'chocolate'], s.sell, 's', v => change({ sell: v })), picks('Buyers', ['one', 'three'], s.who, 'w', v => change({ who: v }))]; }, s => earn(s) >= 30 && s.who === 'three', { sell: 'chocolate', who: 'three' }),
  'What happens if imports cost more?', ['The country can buy less', 'The country can buy more'], 0, 'The same earnings pay for fewer goods.');

g('placesgr4', 'Find the clinic in block C3.', move('C first, then 3. You found it.', { xr: [-0.5, 4.5], yr: [-0.5, 3.5], h: 250, label: 'A grid with letters along the bottom and numbers up the side', points: [{ name: 'you', x: 0, y: 0, step: 1 }],
  draw: (p, X, Y) => [...count(6, i => line(X(i - 0.5), Y(-0.5), X(i - 0.5), Y(3.5))), ...count(5, i => line(X(-0.5), Y(i - 0.5), X(4.5), Y(i - 0.5))), ...count(5, i => txt(X(i), Y(-0.5) - 4, 'ABCDE'[i])), ...count(4, i => txt(X(-0.5) + 8, Y(i) + 4, i + 1)), ...[['clinic', 2, 2, 'c5'], ['school', 1, 2, 'c3'], ['shop', 3, 1, 'c2']].map(([n, x, y, cls]) => [rect(X(x) - 12, Y(y) - 20, 24, 18, cls), txt(X(x), Y(y) + 12, n, 'small')])], say: p => 'You are in block ' + 'ABCDE'[p[0].x] + (p[0].y + 1) + '.' }, p => p[0].x === 2 && p[0].y === 2, [{ name: 'you', x: 2, y: 2 }]),
  'Which do you say first?', ['The letter', 'The number'], 0, 'Along first, then up.');

const AFX = lon => (lon + 20) / 72 * 300, AFY = lat => (38 - lat) / 74 * 300;
g('sagr5', 'Find Africa’s highest mountain, then its great desert.', hunt('Kilimanjaro, in Tanzania, and the Sahara in the north.', 'A map of Africa with four places marked', 300, [['Tap Africa’s highest mountain.', 'Kilimanjaro'], ['Tap the great desert.', 'Sahara']], tap => [land(AFX, AFY, [-18, 51, -35, 37]),
  ...[['Lake Victoria', 33, -1, 'v'], ['Drakensberg', 29.3, -29.3, 'd'], ['Sahara', 10, 23, 's'], ['Kilimanjaro', 37.4, -3.1, 'k']].map(([n, lon, lat, k]) => tap(n, k, rect(AFX(lon) - 14, AFY(lat) - 14, 28, 28, 'clear'), dot(AFX(lon), AFY(lat), 5), txt(AFX(lon) + (n === 'Lake Victoria' ? -36 : n === 'Kilimanjaro' ? 16 : 0), AFY(lat) + (n === 'Lake Victoria' ? 16 : n === 'Kilimanjaro' ? 30 : -9), n, 'small')))]),
  'Which is bigger?', ['The Sahara desert', 'Lake Victoria'], 0, 'The desert covers much of the north.');

const STEPS = ['farm', 'ship', 'factory', 'shop'];
g('worldgr6', 'Move the cocoa to where it is made into chocolate.', move('The beans are grown on farms, shipped, then made into chocolate in a factory.', { xr: [-0.5, 3.5], yr: [0, 2], h: 110, label: 'From farm to shop', points: [{ name: 'the cocoa', x: 0, y: 1, step: 1, fixY: true }],
  draw: (p, X, Y) => [line(X(0), Y(1), X(3), Y(1)), ...STEPS.map((n, i) => [rect(X(i) - 14, Y(1) - 14, 28, 28, ['c2', 'c3', 'c5', 'c7'][i]), txt(X(i), Y(0) + 4, n, 'small')])], say: p => 'The cocoa is at the ' + STEPS[p[0].x] + '.' }, p => p[0].x === 2, [{ name: 'the cocoa', x: 2, y: 1 }]),
  'How much of the shop price does a cocoa farmer get?', ['Often a small part', 'Nearly all of it'], 0, 'Shipping, making and selling take shares too.');

const fish = c => count(10, () => 0).reduce(a => a.concat(Math.max(0, Math.min(100, Math.round((a[a.length - 1] - c) * 1.25)))), [100]);
g('resourcesgr7', 'Catch as many fish as you can each year and never run out.', { name: 'run', won: '20 a year is made up again by the fish that are left. More than that, and they run out.', options: { start: { c: 40, ran: false }, scene: (s, change) => { const L = fish(s.c);
  return [W().plate(300, 130, 'Fish in the lake, year by year', ...count(11, i => { const v = s.ran || !i ? L[i] : 0; return [rect(8 + i * 26, 105 - v * 0.9, 20, v * 0.9, 'c3'), txt(18 + i * 26, 122, i, 'small')]; })),
    slide('fish caught each year', 'c', s, o => change(Object.assign({ ran: false }, o)), 5, 40, 5), chip('Fish for ten years', false, 'go', () => change({ ran: true })),
    say(!s.ran ? 'Each year the fish left behind grow by a quarter. The lake holds 100.' : L[10] === 100 ? 'The lake stays full. Can you catch more?' : L[10] ? 'Fish left: ' + L[10] + ', and falling.' : 'No fish are left.')]; } }, reached: s => s.ran && s.c === 20, solve: { c: 20, ran: true } },
  'What happens if you catch twice as many?', ['The fish run out', 'You get twice as many for ever'], 0, 'Too few are left to breed.');

const loadArt = k => svg('svg', { viewBox: '0 0 64 48', width: 56, height: 42, class: 'way-plate', 'aria-hidden': 'true' }, k === 'fresh flowers' ? [20, 32, 44].map(x => [line(x, 24, x, 44), oval(x, 18, 6, 6, 'c5')]) : k === 'urgent medicine' ? [rect(16, 12, 32, 30, 'c3'), path('M32 18v18M23 27h18', 'axis')] : path('M6 42q14-30 26-26t26 26z', k === 'coal' ? 'ink' : 'c5'));
g('transportgr8', 'Send each load the best way.', cards('Light and urgent goes by air. Heavy and not urgent goes by rail or ship.', { 'fresh flowers': 'By air', coal: 'By rail or ship', 'urgent medicine': 'By air', 'iron ore': 'By rail or ship' }, ['By air', 'By rail or ship'], ['fresh flowers', 'coal', 'urgent medicine', 'iron ore'], loadArt),
  'Which way for fresh flowers going far?', ['By air', 'By ship'], 0, 'They wilt quickly.');

g('earthgr7', 'Find where the earthquake starts, then the place right above it.', hunt('It starts at the focus, underground. The epicentre is on the ground above.', 'A slice through the ground', 190, [['Tap where the earthquake starts.', 'focus'], ['Tap the ground right above that.', 'epicentre']], tap => [rect(0, 50, 300, 140, 'c6'), line(0, 50, 300, 50), path('M90 190L200 50', 'axis'),
  tap('epicentre', 'ep', rect(125, 26, 44, 34, 'clear'), house(142, 42), line(147, 50, 147, 120, 'grid')),
  tap('focus', 'fo', oval(147, 122, 22, 22, 'c5'), dot(147, 122, 6)),
  tap('a town far away', 'fa', rect(238, 26, 44, 34, 'clear'), house(255, 42))]),
  'What is the point on the ground above the focus called?', ['The epicentre', 'The crater'], 0, 'The quake starts below it, at the focus.');

// [plan, people, money, nature]
const PLANS = [['a mine, no repairs', 1, 1, 0], ['close all farms', 0, 0, 1], ['guided nature walks', 1, 1, 1], ['farming that rests the soil', 1, 1, 1]], ASKS = ['people', 'money', 'nature'];
g('sustain', 'Choose a plan that works for people, money and nature.', { name: 'case', won: 'This plan passes all three. More than one plan can.', options: { start: { used: [], guess: '' }, scene: (s, change) => [
  W().plate(300, 132, 'Four plans and three checks', ...PLANS.map((p, i) => [txt(75, 24 + i * 26, p[0], 'small'), ...ASKS.map((a, j) => [oval(180 + j * 45, 20 + i * 26, 9, 9, !s.used.includes(j) ? 'ghost' : p[j + 1] ? 'c2' : 'c5'), s.used.includes(j) ? path(p[j + 1] ? 'M' + (175 + j * 45) + ' ' + (20 + i * 26) + 'l4 4 7-8' : 'M' + (176 + j * 45) + ' ' + (16 + i * 26) + 'l8 8m0-8l-8 8', 'axis') : null])]), ...ASKS.map((a, j) => txt(180 + j * 45, 126, a, 'small'))),
  W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Checks' }, ASKS.map((a, j) => chip('Check ' + a, s.used.includes(j), 't' + j, () => change({ used: s.used.includes(j) ? s.used : s.used.concat(j) })))),
  say(s.used.length ? 'A tick passes. A cross fails.' : 'Check before you choose.'),
  picks('Choose', PLANS.map(p => p[0]), s.guess, 'a', v => change({ guess: v }))] }, reached: s => s.used.length === 3 && PLANS.some(p => p[0] === s.guess && p[1] && p[2] && p[3]), solve: { used: [0, 1, 2], guess: 'guided nature walks' } },
  'Which plan fails one of the three?', ['A mine with no repairs', 'Farming that rests the soil'], 0, 'It harms nature.');

const M = MISSION.list();
M.coords.goalProof = () => Math.abs(-26.32 + 26.3) < 0.1 && Math.abs(31.14 - 31.1) < 0.1; // Mbabane in climate.json
M.scale.goalProof = () => 4 * 50000 / 100000 === 2;
M.gridref.goalProof = () => 324 / 10 === 32.4 && 657 / 10 === 65.7;
M.gis.goalProof = () => ['A', 'B', 'C'].sort((a, b) => siteScore(SITES[b].flat, SITES[b].river, SITES[b].road, 0) - siteScore(SITES[a].flat, SITES[a].river, SITES[a].road, 0))[0] === 'B';
M.population.goalProof = () => (2365894 - 1677382) / 1677382 > (1192729 - 1041414) / 1041414;
M.migration.goalProof = () => 50000 / 50 ** 2 === 2 * (100000 / 100 ** 2);
M.migration.proof = () => 1 / 2 ** 2 === 0.25;
M.greenhouse.goalProof = () => -18 + 33 * 100 / 100 === 15;
M.warming.goalProof = () => 3 * Math.log2(440 / 280) < 2 && 3 * Math.log2(460 / 280) >= 2;
M.food.goalProof = () => [...Array(12).keys()].sort((a, b) => four(b) - four(a))[0] === 10;
M.globe.goalProof = () => 2 - 12 === -10;
M.settlement.goalProof = () => reach(['one', 'three']) && !Object.keys(PLOTS).some(k => reach([k]));
const SA = [['Windhoek', 17.08, -22.56, 443], ['Upington', 21.26, -28.45, 192], ['Cape Town', 18.42, -33.92, 489], ['Durban', 31.02, -29.86, 887]], AX = lon => (lon - 11) / 24 * 300, AY = lat => (-18 - lat) / 18 * 225;
M.southafrica.way.options = { start: { picked: null }, scene: (s, change) => [W().plate(300, 225, 'Southern Africa with four places', land(AX, AY, [11, 35, -36, -18]), ...SA.map(([n, lon, lat]) => W().hit(svg('g', {}, rect(AX(lon) - 22, AY(lat) - 22, 44, 44, 'clear'), dot(AX(lon), AY(lat), 7, s.picked === n ? 'block alt' : 'dot'), txt(AX(lon), AY(lat) - 11, n, 'small')), n, n, () => change({ picked: n })))),
  W().el('p', { role: 'status', text: s.picked ? s.picked + ': ' + SA.find(v => v[0] === s.picked)[3] + ' mm of rain a year.' : 'Tap a place.' })] };
M.southafrica.goalProof = () => Math.min(...SA.map(v => v[3])) === 192;
M.climate.figures = { rain: { 'Cape Town': CAPE } };
M.population.figures = { pop: POP, answers: POP.filter(c => grew(c) > grew(POP[2])).map(c => c[0]) };
M.development.figures = { life: LIFE, answers: ['Sri Lanka'] };
M.energy.figures = { use: USE, answers: ['Costa Rica'] };
M.southafrica.figures = { sa: SA, answers: ['Upington'] };
M.coords.figures = { places: [['Mbabane', 31.14, -26.32]] };
M.quakes.figures = { rings: RINGS, answers: ['Japan', 'Chile'] };
M.food.figures = { rain: { Manzini: MANZINI } };
M.myplace.figures = { wet: WET };
M.gamecapitals.goalProof = M.gamecoords.goalProof = M.gamesymbols.goalProof = () => mixed([1, 2, 3, 4, 5], rand(1)).length === 5;
M.industry.goalProof = () => [0, 10].every((at, i) => [...Array(11).keys()].every(x => carry(at, ...[[5, 1], [1, 5]][i]) <= carry(x, ...[[5, 1], [1, 5]][i])));
M.farming.goalProof = () => 8 + 1 === 9 && 5 - 2 === 3;
M.tourism.goalProof = () => 10 + 30 + 20 === 60;
M.water.goalProof = () => dam(8)[6] === 1 && dam(9)[6] < 0;
M.pandemics.goalProof = () => 3 * 0.25 < 1 && 4 * 0.25 === 1;
M.popdeep.goalProof = () => 30 - 18 + 10 - 22 === 0;
M.thermal.goalProof = () => Math.round(100 / 0.42) <= 250;
M.economy.goalProof = () => 1 / (1 - 0.7) >= 3 && 1 / (1 - 0.6) < 3;
M.mining.goalProof = () => ore(9) > DIG + MEND && ore(8) <= DIG + MEND;
M.drought.goalProof = () => soilW({ add: 3, mulch: 'yes' })[8] > 10 && soilW({ add: 3, mulch: 'no' })[8] <= 10;
M.developmentdeep.goalProof = () => index('schooling') > Math.max(index('health'), index('income'));
M.resourcesgr7.goalProof = () => fish(20)[10] === 100 && fish(25)[10] === 0;
M.climateregions.figures = { rain: { Santiago: SANTIAGO } };
// follow-ups worked out from what they state, or from the app's own figures
M.popdeep.proof = () => 30 - 18 === 12;
M.scale.proof = () => 1 / 10000 > 1 / 50000;
M.myplace.proof = () => WET.find(v => v[0] === 'Upington')[3] < WET.find(v => v[0] === 'Mbabane')[3];
for (const m of Object.values(M)) if (!m.proof) m.fact = true;
})();
