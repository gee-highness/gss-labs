ML.lab({ id: 'litshape', area: 'space', title: 'Perimeter, area and volume jobs',
  about: 'Plan a fence, a floor and a tank from their sizes.',
  in: [['l', 'Length in metres', 5, 0, 100000, 'any'], ['w', 'Width in metres', 4, 0, 100000, 'any'], ['h', 'Height in metres', 2, 0, 100000, 'any'], ['cover', 'Square metres that 1 litre of paint covers', 8, 0.1, 100, 'any']],
  run: v => { const { f, need } = ML.u, { l, w, h, cover } = v; need(l >= 0 && w >= 0 && h >= 0, 'A size cannot be less than 0.'); need(cover > 0, 'The paint must cover some area.');
    const walls = 2 * (l + w) * h;
    return { say: ['Perimeter of the floor: ' + f(2 * (l + w), 2) + ' m.', 'Area of the floor: ' + f(l * w, 2) + ' m².', 'Volume of the room or tank: ' + f(l * w * h, 2) + ' m³, or ' + f(l * w * h * 1000, 0) + ' litres.', 'Area of the four walls: ' + f(walls, 2) + ' m², which needs about ' + f(walls / cover, 1) + ' litres of paint for one coat.'] };
  },
  steps: ['Perimeter is the distance around a shape.', 'The area of a rectangle is length times width.', 'The area of a circle is π times the radius squared.', 'The volume of a box is length times width times height.', '1 cubic metre holds 1 000 litres.', 'Buy whole tins or packs, so round up.'],
  cp: [['The distance around a shape is its', ['perimeter', 'area', 'volume', 'radius']], ['1 m³ is the same as', ['1 000 litres', '100 litres', '10 litres', '1 litre']]],
  qs: [
    'litperimeter|L10 L11 L12|A garden is 12 m by 7 m. How much fence goes all the way round?|38 m|2 × (12 + 7)',
    'litperimeter|L10 L11 L12|Fence costs R45 a metre. What does a 38 m fence cost?|R1 710|38 × 45',
    'litperimeter|L10 L11 L12|A round table has diameter 1.4 m. Use π = 3.14. What is its circumference in metres, to one decimal place?|4.4|3.14 × 1.4 = 4.396',
    'litarea|L10 L11 L12|A floor is 5 m by 4 m. Tiles cost R90 for each square metre. What do the tiles cost?|R1 800|Area is 20 m²;20 × 90',
    'litarea|L10 L11 L12|Find the area of a triangle with base 6 m and height 4 m.|12 m²|Half of 6 × 4',
    'litarea|L10 L11 L12|1 litre of paint covers 8 m². How many whole litres are needed for 36 m²?|5|36 ÷ 8 = 4.5;Round up',
    'litvolume|L10 L11 L12|A tank is 2 m by 1.5 m by 1 m. How many litres does it hold?|3 000|Volume is 3 m³;3 × 1 000',
    'litvolume|L10 L11 L12|A box is 40 cm by 30 cm by 20 cm. What is its volume in cm³?|24 000|40 × 30 × 20',
    'litvolume|L10 L11 L12|A trench is 10 m long, 0.5 m wide and 0.6 m deep. How many cubic metres of soil come out?|3 m³|10 × 0.5 × 0.6'] });
