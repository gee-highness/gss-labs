PL.lab({ id: 'magnets', area: 'elec', title: 'Magnets and the Earth’s field',
  about: 'Move a compass round a bar magnet. Then turn a magnetic bearing into a true one.',
  leaves: 'the true shape of the field close to the ends; the magnet is drawn as two point poles',
  in: [['x', 'Compass place, right of the middle in cm', 0, -10, 10, 0.5], ['y', 'Compass place, above the middle in cm', 4, -8, 8, 0.5], ['two', 'Second magnet', ['none', 'unlike poles face', 'like poles face']], ['bearing', 'True bearing you want in degrees', 360, 0, 360, 1], ['dec', 'Magnetic north lies this many degrees west of true north', 20, -60, 60, 1]],
  run: v => { const { f, need } = PL.u, poles = [[-3, 0, -1], [3, 0, 1]]; if (v.two !== 'none') { const s = v.two === 'unlike poles face' ? 1 : -1; poles.push([8, 0, -1 * s], [14, 0, 1 * s]); }
    const field = (x, y) => poles.reduce((a, [px, py, q]) => { const dx = x - px, dy = y - py, r = Math.hypot(dx, dy) || 0.01; return [a[0] + q * dx / r ** 3, a[1] + q * dy / r ** 3]; }, [0, 0]);
    need(!poles.some(p => Math.hypot(v.x - p[0], v.y - p[1]) < 0.4), 'The compass is on top of a pole. Move it a little.');
    const lines = []; for (let k = 0; k < 14; k++) { let x = 3 + 0.3 * Math.cos(2 * Math.PI * (k + 0.5) / 14), y = 0.3 * Math.sin(2 * Math.PI * (k + 0.5) / 14); const pts = [[x, y]]; for (let n = 0; n < 600; n++) { const [bx, by] = field(x, y), m = Math.hypot(bx, by); if (m < 1e-9) break; x += 0.15 * bx / m; y += 0.15 * by / m; pts.push([x, y]); if (poles.some(p => p[2] < 0 && Math.hypot(x - p[0], y - p[1]) < 0.25) || Math.abs(x) > 16 || Math.abs(y) > 9) break; } lines.push(pts); }
    const [bx, by] = field(v.x, v.y), m = Math.hypot(bx, by), mag = (v.bearing + v.dec + 360) % 360, items = lines.map(p => ['path', p, 'd']); items.push(['rect', -3, -0.6, 6, 1.2], ['text', 2.4, -0.3, 'N'], ['text', -2.4, -0.3, 'S']); if (v.two !== 'none') items.push(['rect', 8, -0.6, 6, 1.2]);
    if (m > 1e-9) items.push(['line', v.x - 0.8 * bx / m, v.y - 0.8 * by / m, v.x + 0.8 * bx / m, v.y + 0.8 * by / m, 'a'], ['dot', v.x + 0.8 * bx / m, v.y + 0.8 * by / m]);
    return { say: [m > 1e-9 ? 'The compass needle’s north end (the dot) points ' + (bx / m > 0.5 ? 'right' : bx / m < -0.5 ? 'left' : by > 0 ? 'up' : 'down') + '.' : 'Here the fields cancel: a neutral point.', 'Field lines leave the N pole and go into the S pole.', 'Compass bearing = true bearing + ' + f(v.dec, 0) + '° = ' + f(mag, 0) + '°.'], svg: { box: [-10, -8, 14, 8], items, alt: 'Field lines around the bar magnet with a compass needle' } };
  },
  steps: ['A magnet has a north and a south pole. Like poles repel and unlike poles attract.', 'A magnetic field is where a magnet or iron feels a force. Field lines run from N to S outside the magnet.', 'Iron, nickel and cobalt are magnetic. Soft iron loses magnetism easily. Steel keeps it.', 'The Earth acts like a magnet. A compass points to magnetic north, which is not the same as true north.', 'The Earth’s field helps to shield us from charged particles from the Sun and causes the auroras.'],
  cp: [['Outside a bar magnet, field lines go from', ['N to S', 'S to N', 'N to N', 'end to middle']], ['Two north poles brought together will', ['repel', 'attract', 'do nothing', 'stick']]],
  qs: ['magnets.basic|10 E I|Name three magnetic metals.|iron, nickel and cobalt|Iron is one;Two more are needed',
    'magnets.basic|10 E I|Which keeps its magnetism longer: soft iron or steel?|steel|Steel is hard to magnetise and to demagnetise',
    'magnets.basic|10 E I|What happens when a north pole is near a south pole?|they attract|Unlike poles',
    'magnets.basic|10 E I|How can you tell a magnet from plain iron?|only a magnet repels another magnet|Attraction can happen with both;Repulsion needs two magnets',
    'magnets.field|10 11 E I|Define a magnetic field.|a region where a magnet or magnetic material feels a force|It is a region;A force acts there',
    'magnets.field|10 11 E I|Name a tool to show the direction of a magnetic field.|compass|It lines up with the field',
    'magnets.field|10 11 E I|Where is the field of a bar magnet strongest?|at the poles|The lines are closest there',
    'magnets.earth|10 11|A compass is used where magnetic north is 20° west of true north. To walk true north, what compass bearing do you follow?|20°|Add the angle for west;360 + 20 − 360',
    'magnets.earth|10 11|Name the lights seen near the poles that the Earth’s field helps to make.|aurora|Also called Northern or Southern Lights',
    'magnets.earth|10 11|What kind of magnetic pole is near the geographic North Pole?|a south pole|A compass north end is drawn to it'] });
