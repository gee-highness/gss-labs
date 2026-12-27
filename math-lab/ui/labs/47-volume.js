ML.lab({ id: 'volume', area: 'meas', title: 'Volume and surface area',
  about: 'Choose a solid and its sizes. See how much it holds and covers.',
  in: [['s', 'Solid', ['rectangular prism', 'triangular prism', 'cylinder', 'cone', 'sphere', 'square pyramid', 'frustum of a cone']], ['a', 'Length, base side or radius', 3, 0.1, 1000, 'any'], ['b', 'Width (or top radius)', 2, 0.1, 1000, 'any'], ['h', 'Height', 4, 0.1, 1000, 'any'], ['k', 'Scale all sizes by', 1, 0.5, 4, 'any']],
  run: v => { const { f, need } = ML.u, PI = Math.PI, k = v.k, a = v.a * k, b = v.b * k, h = v.h * k, s = v.s; let V, S, how;
    if (s === 'rectangular prism') { V = a * b * h; S = 2 * (a * b + a * h + b * h); how = 'V = length × width × height.'; }
    if (s === 'triangular prism') { V = a * b / 2 * h; S = a * b + h * (a + b + Math.hypot(a, b)); how = 'Right-angled ends with legs a and b. V = end area × height.'; }
    if (s === 'cylinder') { V = PI * a * a * h; S = 2 * PI * a * (a + h); how = 'V = πr²h. Surface = 2πr² + 2πrh.'; }
    if (s === 'cone') { const l = Math.hypot(a, h); V = PI * a * a * h / 3; S = PI * a * (a + l); how = 'V = ⅓πr²h. Slant height = ' + f(l, 3) + '. Surface = πr² + πrl.'; }
    if (s === 'sphere') { V = 4 / 3 * PI * a ** 3; S = 4 * PI * a * a; how = 'V = 4/3 πr³. Surface = 4πr².'; }
    if (s === 'square pyramid') { const l = Math.hypot(a / 2, h); V = a * a * h / 3; S = a * a + 2 * a * l; how = 'V = ⅓ × base area × height.'; }
    if (s === 'frustum of a cone') { need(b < a, 'The top radius must be smaller than the bottom radius.'); const l = Math.hypot(a - b, h); V = PI * h * (a * a + a * b + b * b) / 3; S = PI * (a * a + b * b + (a + b) * l); how = 'A frustum is a cone with its tip cut off.'; }
    return { say: ['Volume = ' + f(V, 2) + ' cubic units.', 'Surface area = ' + f(S, 2) + ' square units.', how, k === 1 ? 'Change the scale to see the effect.' : 'Scaling by ' + f(k) + ' gives ' + f(k * k, 3) + ' times the surface and ' + f(k ** 3, 3) + ' times the volume.'] };
  },
  steps: ['Volume is the space inside, in cubic units.', 'Surface area is the total area of all the faces.', 'A prism or cylinder: end area × height.', 'A pyramid or cone holds one third of that.', 'A sphere: volume 4/3 πr³, surface 4πr².', 'Double every length: volume becomes 8 times.'],
  cp: [['A box 2 by 3 by 4 has volume', ['24', '9', '52', '12']], ['A cone holds what fraction of a cylinder with the same base and height?', ['one third', 'one half', 'two thirds', 'one quarter']]],
  qs: ['cubes|4|A box holds 2 layers of 6 cubes. How many cubes is that?|12|2 × 6',
    'cubes|5|A block is 4 cubes long, 3 wide and 2 high. How many cubes?|24|4 × 3 × 2',
    'prismvol|6|Find the volume of a box 5 cm by 4 cm by 3 cm.|60 cm³|5 × 4 × 3',
    'prismvol|7|Find the surface area of a cube of side 4 cm.|96 cm²|6 faces of 16 cm²',
    'prismvol|8|A triangular prism has a right-angled end with legs 3 and 4, and length 10. Find its volume.|60|End area ½ × 3 × 4 = 6;6 × 10',
    'cylinder|9 E I|Find the volume of a cylinder of radius 3 and height 10, to 2 decimals.|282.74|π × 9 × 10',
    'cylinder|9 E I|Find the total surface area of a closed cylinder of radius 2 and height 5, to 2 decimals.|87.96|2π × 2 × (2 + 5)',
    'cylinder|E I|A prism has a cross-section of 14 cm² and length 25 cm. Find its volume.|350 cm³|14 × 25',
    'solidsvol|10 11 E I|Find the volume of a sphere of radius 6, to 2 decimals.|904.78|4/3 × π × 216',
    'solidsvol|10 11 E I|A cone has radius 6 and height 8. Find its slant height and curved surface area, to 2 decimals.|10 and 188.50|√(36 + 64);π × 6 × 10',
    'solidsvol|10 11 E I|A square pyramid has base side 9 and height 10. Find its volume.|270|⅓ × 81 × 10',
    'solidsvol|E I|A solid is a cylinder of radius 3 and height 4 with a half sphere on top. Find its volume, to 2 decimals.|169.65|36π + 18π = 54π',
    'prismvol|7|A box is 8 cm by 5 cm by 2 cm. How many millilitres can it hold?|80|Volume 80 cm³;1 cm³ is 1 ml',
    'prismvol|7|A cube holds 27 cm³. How long is each edge?|3 cm|3 × 3 × 3 = 27'] });
