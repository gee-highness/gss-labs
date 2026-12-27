// Independent working for every exam question with a figure: [worked here, expected, text the marking points must show].
const R = Math.PI / 180;
export const calc = {
  'x-gr1': [[3.5 * 50000 / 100000, 1.75, '1.75 km']],
  'x-gr2': [[(72 + 23) % 360, 95, '095°'], [(72 + 180) % 360, 252, '252°']],
  'x-gr3': [[(18 + 6 / 2) * 4 * (50000 / 100000) ** 2 / 4, 5.25, '5.25 km²']],
  'x-gr6': [[18 + 6 * 10 / 60, 19, '19°'], [(100 + 19) % 360, 119, '119°']],
  'x-gr8': [[(14 + 10 / 2) * (50000 / 100000) ** 2, 4.75, '4.75 km²']],
  'x-gr9': [[25000 / 100000 * 6, 1.5, '1.5 km']],
};
Object.assign(calc, { 'x-ct3': [[1500 / (570 - 420), 10, '1 in 10']], 'x-ct6': [[(1 / 5000) / (1 / 50000), 10, '10 times']] });
Object.assign(calc, { 'x-gb1': [[9 + 45 / 15, 12, '12:00'], [9 - 60 / 15, 5, '05:00']], 'x-gp2': [[360 * 50 / 200, 90, '90°']], 'x-fw2': [[40 * 300 / 500, 24, '24 girls'], [40 * 200 / 500, 16, '16 boys']] });
Object.assign(calc, { 'x-rl3': [[45 / 15, 3, '3 km per km²']] });
Object.assign(calc, { 'x-th11': [[2 * 3600 / 0.4 / 24, 750, '750 kg']], 'x-cr2': [[30 - 14, 16, '16 °C']], 'x-po1': [[(1500 - 500) / 50000 * 100, 2, '2%']] });
Object.assign(calc, { 'x-ec2': [[90 - 100, -10, '−R10 billion']], 'x-ec3': [[1 / (1 - 0.75), 4, '= 4']] });
Object.assign(calc, { 'x-py1': [[90000 / 1500, 60, '60 people']], 'x-tr1': [[90 / 120 * 100, 75, '= 75']] });
Object.assign(calc, { 'x-g61': [[4 * 500, 2000, '2 000 km']] });
