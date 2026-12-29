// Everyday missions for adults. Hours and ratings are examples.
(() => {
  const USE = { kettle: [2000, 0.25], fridge: [150, 8], geyser: [3000, 3], TV: [100, 5] }, kwh = n => USE[n][0] * USE[n][1] * 30 / 1000;
  EVERYDAY.add({ id: 'power', title: 'Where the electricity goes', goal: 'Which one uses the most electricity in a month?', start: { a: '' },
    draw: (s, k) => [k.bars('Electricity used in a month', Object.keys(USE).map(n => [n, s.a ? kwh(n) : 0, n === s.a ? 'c2' : 'c3', s.a ? kwh(n) : '?']), 270), k.pick('Choose one', 'a', Object.keys(USE)), k.say(s.a ? s.a + ': ' + USE[s.a][0] + ' W × ' + USE[s.a][1] + ' h a day = ' + kwh(s.a) + ' kWh a month.' : 'Example ratings and hours. Watts × hours ÷ 1000 = kWh.')],
    done: s => s.a === 'geyser', solve: { a: 'geyser' }, won: 'The geyser: a high rating used for hours. Look for the watts on your own appliances. An electrician can advise on a geyser.' });
  const stop = v => Math.round(v / 3.6 * 1.5 + (v / 3.6) ** 2 / 14);
  EVERYDAY.add({ id: 'stopping', title: 'Stopping distance', goal: 'Something blocks the road 60 m ahead. Find the fastest speed that still stops in time.', start: { v: 120 },
    draw: (s, k) => [k.plate('A car, the distance it needs, and something 60 m ahead', 70, k.svg('rect', { x: 10, y: 20, width: Math.min(280, stop(s.v) * 2.1), height: 16, class: stop(s.v) <= 60 ? 'c2' : 'c5' }), k.svg('line', { x1: 136, y1: 8, x2: 136, y2: 50, class: 'axis' }), k.word(136, 64, 'block, 60 m')), k.slide('speed, km/h', 'v', 30, 120, 10), k.say('At ' + s.v + ' km/h you need about ' + stop(s.v) + ' m: seeing, then braking.')],
    done: s => s.v === 70, solve: { v: 70 }, won: 'At 70 km/h it takes about 56 m, at 80 about 69 m. Wet roads, worn tyres and a phone make it longer. A model, not a promise. Near homes and schools, drive far slower and keep to the limit.' });
  const push = d => Math.round(400 * d / 1.2);
  EVERYDAY.add({ id: 'barrow', title: 'Carry with less strain', goal: 'A 40 kg load in a wheelbarrow. Place it so you lift 100 N or less.', start: { d: 1 },
    draw: (s, k) => [k.plate('A wheelbarrow with the load', 90, k.svg('line', { x1: 40, y1: 60, x2: 260, y2: 60, class: 'axis' }), k.svg('circle', { cx: 40, cy: 66, r: 12, class: 'c7' }), k.svg('rect', { x: 40 + s.d * 180 - 16, y: 30, width: 32, height: 30, class: 'c5' }), k.word(40, 88, 'wheel'), k.word(256, 88, 'hands')), k.slide('load from the wheel, metres', 'd', 0.2, 1, 0.2), k.say('You lift about ' + push(s.d) + ' N. Without the barrow: 400 N.')],
    done: s => s.d <= 0.25, solve: { d: 0.2 }, won: 'Close to the wheel, the wheel carries most of the weight. The same idea works for any lever.' });
  const AMPS = { kettle: 9, heater: 7, iron: 5, TV: 1, lamp: 0.3 };
  EVERYDAY.add({ id: 'fuse', title: 'Why a fuse trips', goal: 'This made-up strip trips at 13 A. The kettle is on. Add the most things without tripping it.', start: { heater: false, iron: false, TV: false, lamp: false },
    safe: 'Read the limit on yours. If it keeps tripping, switch off and call an electrician.', fact: 'A fuse melts and breaks the circuit when too much current flows.',
    draw: (s, k) => { const total = Math.round((9 + ['heater', 'iron', 'TV', 'lamp'].reduce((a, n) => a + (s[n] ? AMPS[n] : 0), 0)) * 10) / 10; return [k.bars('Current drawn and the limit of the strip', [['your strip', total, total > 13 ? 'c5' : 'c2', total + ' A'], ['limit', 13, 'c7', '13 A']], 22),
      window.WAY.el('div', { class: 'way-parts', role: 'group', 'aria-label': 'Switch on' }, ['heater', 'iron', 'TV', 'lamp'].map(n => window.WAY.el('button', { type: 'button', 'data-k': n, 'aria-pressed': String(s[n]), text: n + ' ' + AMPS[n] + ' A', onclick: () => k.set({ [n]: !s[n] }) }))), k.say(total > 13 ? 'The strip trips.' : 'The strip holds.')]; },
    done: s => s.TV && s.lamp && !s.heater && !s.iron, solve: { TV: true, lamp: true }, won: 'Kettle, TV and lamp draw 10.3 A. Heating things draw the most, so they should not share a strip.' });
})();
