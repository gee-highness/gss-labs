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

g('gridref', 'On this made-up map, find the school at grid reference 324 657.', move('Across first: 32 and 4 tenths. Then up: 65 and 7 tenths.', { xr: [30, 34], yr: [64, 68], h: 276, label: 'A grid with eastings across and northings up', points: [{ name: 'your finger', x: 30.5, y: 64.5, step: 0.1 }],
  draw: (p, X, Y) => [...[30, 31, 32, 33, 34].map(v => [line(X(v), Y(64), X(v), Y(68), 'axis'), txt(X(v), Y(64) + 16, v)]), ...[64, 65, 66, 67, 68].map(v => [line(X(30), Y(v), X(34), Y(v), 'axis'), txt(X(30) - 12, Y(v) + 5, v)])], say: p => 'You are at ' + Math.round(p[0].x * 10) + ' ' + Math.round(p[0].y * 10) }, p => near(p[0].x, 32.4) && near(p[0].y, 65.7), [{ name: 'your finger', x: 32.4, y: 65.7 }]),
  'In a grid reference, which do you read first?', ['Across', 'Up'], 0, 'Eastings first, then northings.');

g('contours', 'Drag the walker to where the climb to the top is gentlest.', move('The lines are far apart on that side, so the ground rises slowly.', { xr: [0, 10], yr: [0, 8], h: 265, label: 'A hill drawn with contour lines, close together on one side', points: [{ name: 'the walker', x: 9, y: 4, step: 0.5 }],
  draw: (p, X, Y) => [...[0, 1, 2, 3].map(i => svg('ellipse', { cx: X(5.2 + i * 0.3), cy: Y(4), rx: (X(1) - X(0)) * (4.2 - i * 1.1), ry: (Y(0) - Y(1)) * (3.2 - i * 0.8), class: 'axis' })), txt(X(6.2), Y(4) + 4, '▲ top', 'small')], say: p => p[0].x < 3 ? 'Lines far apart here: gentle.' : p[0].x > 8 ? 'Lines close here: steep.' : 'Part way.' }, p => p[0].x <= 2 && Math.abs(p[0].y - 4) <= 1.5, [{ name: 'the walker', x: 1, y: 4 }]),
  'What do contour lines that are close together mean?', ['Steep ground', 'Flat ground'], 0, 'The height changes quickly.');

const siteScore = (f, r, rd, fl) => f * 1 + r * 5 + rd * 1 - fl * 0;
const SITES = { A: { flat: 5, river: 1, road: 5 }, B: { flat: 2, river: 5, road: 2 }, C: { flat: 4, river: 2, road: 4 } };
g('gis', 'A dam needs a river most of all. Pick the best of these three made-up sites.', { name: 'build', won: 'Site B: the river counts five times as much as the others here.', options: { start: { at: '' }, scene: (s, change) => [
  W().plate(300, 130, 'Three sites scored for flat land, river and road', ...Object.entries(SITES).map(([n, v], i) => [txt(55 + i * 95, 16, 'site ' + n), ...[['flat', v.flat, 'c6'], ['river ×5', v.river, 'c3'], ['road', v.road, 'c7']].map(([k, val, cls], j) => [rect(20 + i * 95 + j * 24, 100 - val * 15, 20, val * 15, cls)]), rect(12 + i * 95, 22, 86, 90, s.at === n ? 'slot' : 'clear')]), ...[['flat', 'c6'], ['river', 'c3'], ['road', 'c7']].map(([k, cls], i) => [rect(40 + i * 90, 115, 12, 12, cls), txt(75 + i * 90, 126, k, 'small')])),
  W().el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Sites' }, Object.keys(SITES).map(n => chip('Site ' + n, s.at === n, 's' + n, () => change({ at: n }))))] }, reached: s => s.at === 'B', solve: { at: 'B' } },
  'If flat land mattered most, what would happen to the best site?', ['It could move to another site', 'It could never change'], 0, 'The answer depends on what you count most.');

g('imagery', 'Seen from straight above: tap the road, the river and a field.', hunt('Roads run straight or in smooth curves, rivers wind, fields are patches.', 'A made-up view from above', 180, [['Tap the road.', 'road'], ['Tap the river.', 'river'], ['Tap a field.', 'field']], tap => [rect(0, 0, 300, 180, 'c2'),
  tap('field', 'f', rect(20, 20, 80, 60, 'c6'), ...[35, 50, 65].map(y => line(20, y, 100, y))),
  tap('river', 'rv', path('M0 150q40-60 80-10t80-20t70 30t70-20', 'line'), rect(0, 110, 90, 60, 'clear')),
  tap('road', 'rd', path('M150 0L190 180', 'axis'), rect(150, 20, 34, 70, 'clear'), path('M150 0L190 180', 'ghost')),
  ...[[220, 30], [245, 30], [220, 55], [245, 55]].map(([x, y]) => rect(x, y, 18, 16, 'c5'))]),
  'Which view hides the sides of buildings?', ['Straight down', 'At a slant'], 0, 'Only roofs show from straight above.');

const CAPE = [14, 9, 17, 41, 69, 93, 81, 80, 46, 30, 12, 0];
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
const spot = (tap, name, key, X, Y, lon, lat) => tap(name, key, rect(X(lon) - 20, Y(lat) - 20, 40, 40, 'clear'), svg('ellipse', { cx: X(lon), cy: Y(lat), rx: 18, ry: 18, class: 'ghost' }), txt(X(lon), Y(lat) - 22, name, 'small'));
const WX = lon => (lon + 180) / 360 * 300, WY = lat => (80 - lat) / 140 * 170;
g('quakes', 'Large earthquakes from 2000 to 2025 are dots. Tap two places on a plate edge.', hunt('Most earthquakes, not all, happen along the edges of plates.', 'A world map with earthquake dots', 170, [['Tap a place with very many dots.', 'Japan'], ['And another.', 'Chile']], tap => [land(WX, WY, [-180, 180, -60, 80], g0 => { if (window.geoData) geoData('quakes').then(q => { for (const [lon, lat, , mag] of q.events) if (mag >= 6.3) g0.append(dot(WX(lon), WY(lat), 1.2, 'dot')); }); }),
  spot(tap, 'Japan', 'jp', WX, WY, 140, 37), spot(tap, 'Chile', 'cl', WX, WY, -72, -33), spot(tap, 'Brazil', 'br', WX, WY, -52, -10), spot(tap, 'Australia', 'au', WX, WY, 134, -25)]),
  'Where are there almost no large earthquakes?', ['Far from plate edges', 'Along plate edges'], 0, 'A few still happen there.');

const POP = [['Japan', 126843000, 126261000], ['Germany', 82211508, 83160871], ['Eswatini', 1041414, 1192729], ['Botswana', 1677382, 2365894], ['Nigeria', 126382494, 213996181]]; // World Bank, 2000 and 2020
const grew = c => (c[2] - c[1]) / c[1] * 100;
g('population', 'From 2000 to 2020, find a country that grew faster than Eswatini.', move('These grew by a larger share than Eswatini did. Source: World Bank.', { xr: [0.4, 5.6], yr: [-10, 80], h: 190, label: 'Population growth from 2000 to 2020 as bars', points: [{ name: 'your choice', x: 3, y: 75, step: 1, fixY: true }],
  draw: (p, X, Y) => [line(X(0.4), Y(0), X(5.6), Y(0)), ...POP.map((c, i) => [rect(X(i + 1) - 18, Math.min(Y(0), Y(grew(c))), 36, Math.abs(Y(grew(c)) - Y(0)) + 1, i === 2 ? 'c6' : i + 1 === p[0].x ? 'c1' : 'c7'), txt(X(i + 1), Y(-9) + (i % 2) * 14, c[0], 'small'), txt(X(i + 1), Y(grew(c)) - 6, Math.round(grew(c)) + '%', 'small')])], say: p => POP[p[0].x - 1][0] + ': ' + Math.round(grew(POP[p[0].x - 1])) + '% more people in 2020 than in 2000' }, p => grew(POP[p[0].x - 1]) > grew(POP[2]), [{ name: 'your choice', x: 4, y: 75 }]),
  'A country with many children now will probably…', ['keep growing for a while', 'shrink at once'], 0, 'Those children grow up and may have children.');

// World Bank, 2020: dollars for each person and years of life
const LIFE = [['Japan', 41099, 84.6], ['Germany', 47395, 81], ['Sri Lanka', 3848, 76.9], ['South Africa', 5581, 65.2], ['Nigeria', 2797, 53.1]];
const DX = m => 30 + m / 50000 * 250, DY = y => 150 - (y - 50) / 40 * 135;
g('development', 'Figures for 2020. Tap a country where people live long on less money.', hunt('Sri Lanka: long lives on far less money than the richest. An average hides differences inside a country.', 'Money against years of life, five countries', 180, [['Which dot is high, and far to the left?', 'Sri Lanka']], tap => [line(30, 155, 290, 155), line(30, 10, 30, 155), txt(200, 172, 'money for each person →', 'small'), txt(70, 14, '↑ years', 'small'),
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

// energy for each person (World Bank, 2023, kg of oil) and money for each person (2020, dollars)
const USE = [['Japan', 3039, 41099], ['Iceland', 15686, 60128], ['Costa Rica', 1079, 12476], ['Botswana', 1278, 6323], ['South Africa', 1936, 5581]];
g('energy', 'Tap a country that uses little energy for the money it earns.', hunt('Costa Rica earns about twice as much as Botswana on less energy. Source: World Bank.', 'Energy and money for each person in five countries', 200, [['Short energy bar, longer money bar.', 'Costa Rica']], tap => [txt(150, 12, 'blue: energy 2023 · orange: money 2020', 'small'), ...USE.map(([n, e, m], i) => tap(n, n, rect(0, 18 + i * 36, 300, 34, 'clear'), txt(45, 40 + i * 36, n, 'small'), rect(90, 22 + i * 36, Math.min(200, e / 80), 12, 'c3'), rect(90, 36 + i * 36, m / 320, 12, 'c1')))]),
  'Does a country with more money always use more energy for each person?', ['No, not always', 'Yes, always'], 0, 'Climate, industry and how things are built matter too.');

const BANDS = [['Highveld', 20, 70, 'c2'], ['Middleveld', 90, 70, 'c6'], ['Lowveld', 160, 75, 'c5'], ['Lubombo', 235, 45, 'c7']], TOPS = [[20, 30], [90, 75], [160, 110], [235, 70], [280, 80]];
g('eswatini', 'Travel across Eswatini from west to east. Tap each region in turn.', hunt('Highveld, Middleveld, Lowveld, then the Lubombo, from west to east.', 'A slice through Eswatini from west to east', 170, [['Start in the west: the high mountains.', 'Highveld'], ['Next, the middle land.', 'Middleveld'], ['Now the low, hot land.', 'Lowveld'], ['Last, the ridge in the east.', 'Lubombo']], (tap, got) => [txt(30, 165, 'west', 'small'), txt(270, 165, 'east', 'small'),
  ...BANDS.map(([n, x, w, cls], i) => tap(n, n, path('M' + x + ' 150V' + TOPS[i][1] + 'L' + (x + w) + ' ' + TOPS[i + 1][1] + 'V150Z', cls), got.includes(n) ? txt(x + w / 2, 140, n.slice(0, 7), 'small') : null))]),
  'Which region of Eswatini is usually the hottest?', ['The Lowveld', 'The Highveld'], 0, 'Low land is warmer than high land.');

const M = MISSION.list();
M.coords.goalProof = () => Math.abs(-26.32 + 26.3) < 0.1 && Math.abs(31.14 - 31.1) < 0.1; // Mbabane in climate.json
M.scale.goalProof = () => 4 * 50000 / 100000 === 2;
M.gridref.goalProof = () => 324 / 10 === 32.4 && 657 / 10 === 65.7;
M.gis.goalProof = () => ['A', 'B', 'C'].sort((a, b) => siteScore(SITES[b].flat, SITES[b].river, SITES[b].road, 0) - siteScore(SITES[a].flat, SITES[a].river, SITES[a].road, 0))[0] === 'B';
M.population.goalProof = () => (2365894 - 1677382) / 1677382 > (1192729 - 1041414) / 1041414;
M.migration.goalProof = () => 50000 / 50 ** 2 === 2 * (100000 / 100 ** 2);
M.migration.proof = () => 1 / 2 ** 2 === 0.25;
M.settlement.goalProof = () => reach(['one', 'three']) && !Object.keys(PLOTS).some(k => reach([k]));
const SA = [['Windhoek', 17.08, -22.56, 443], ['Upington', 21.26, -28.45, 192], ['Cape Town', 18.42, -33.92, 489], ['Durban', 31.02, -29.86, 887]], AX = lon => (lon - 11) / 24 * 300, AY = lat => (-18 - lat) / 18 * 225;
M.southafrica.way.options = { start: { picked: null }, scene: (s, change) => [W().plate(300, 225, 'Southern Africa with four places', land(AX, AY, [11, 35, -36, -18]), ...SA.map(([n, lon, lat]) => W().hit(svg('g', {}, rect(AX(lon) - 22, AY(lat) - 22, 44, 44, 'clear'), dot(AX(lon), AY(lat), 7, s.picked === n ? 'block alt' : 'dot'), txt(AX(lon), AY(lat) - 11, n, 'small')), n, n, () => change({ picked: n })))),
  W().el('p', { role: 'status', text: s.picked ? s.picked + ': ' + SA.find(v => v[0] === s.picked)[3] + ' mm of rain a year.' : 'Tap a place.' })] };
M.southafrica.goalProof = () => Math.min(...SA.map(v => v[3])) === 192;
for (const m of Object.values(M)) if (!m.proof) m.fact = 'source not yet opened';
})();
