ML.lab({ id: 'units', area: 'meas', title: 'Units of measurement',
  about: 'Change a measurement from one unit to another.',
  in: [['v', 'Value', 2.5, -1000000, 1000000, 'any'], ['q', 'Quantity', ['length', 'mass', 'capacity', 'area', 'volume', 'temperature']]],
  run: v => { const { f, need } = ML.u, x = v.v;
    if (v.q === 'temperature') { need(x >= -273.15, 'Nothing can be colder than −273.15 °C.'); return { say: [f(x) + ' °C. Difference from freezing point: ' + f(Math.abs(x), 2) + ' degrees ' + (x >= 0 ? 'above 0.' : 'below 0.'), x >= 100 ? 'Water boils at 100 °C.' : x <= 0 ? 'Water freezes at 0 °C.' : 'Water is liquid.'] }; }
    need(x >= 0, 'A measurement cannot be negative. Type 0 or more.');
    const U = { length: [['mm', 1], ['cm', 10], ['m', 1000], ['km', 1e6]], mass: [['g', 1], ['kg', 1000], ['t', 1e6]], capacity: [['ml', 1], ['l', 1000], ['kl', 1e6]], area: [['mm²', 1], ['cm²', 100], ['m²', 1e6], ['km²', 1e12]], volume: [['mm³', 1], ['cm³ (= ml)', 1000], ['m³ (= kl)', 1e9]] }[v.q];
    return { say: ['Choose the row for the unit you start with.'], table: { head: ['If it is', ...U.map(u => 'in ' + u[0])], rows: U.map(([n, s]) => [f(x) + ' ' + n, ...U.map(u => f(x * s / u[1]))]) } };
  },
  steps: ['10 mm = 1 cm. 100 cm = 1 m. 1 000 m = 1 km.', '1 000 g = 1 kg. 1 000 ml = 1 l. 1 000 l = 1 kl.', 'To a smaller unit, multiply. To a bigger one, divide.', '1 m² = 10 000 cm². 1 cm³ = 1 ml.', 'Temperature is measured in degrees Celsius.'],
  cp: [['How many metres are in 3 km?', ['3 000', '300', '30', '30 000']], ['1 m² equals', ['10 000 cm²', '100 cm²', '1 000 cm²', '1 000 000 cm²']]],
  qs: ['length|4|How many centimetres are in 4 m?|400|1 m is 100 cm',
    'length|5|Change 3 500 m to kilometres.|3.5|Divide by 1 000',
    'length|6|A ribbon is 2.45 m long. You cut off 80 cm. How long is it now, in cm?|165|2.45 m is 245 cm;245 − 80',
    'mass|4|How many grams are in 2 kg?|2 000|1 kg is 1 000 g',
    'mass|5|A bag has half a kilogram of flour. You use 200 g. How many grams are left?|300|500 − 200',
    'mass|6|Change 1.75 kg to grams.|1 750|Multiply by 1 000',
    'capacity|4|A jug holds 2 litres. How many cups of 250 ml can you fill?|8|2 000 ÷ 250',
    'capacity|5|Change 4 500 ml to litres.|4.5|Divide by 1 000',
    'capacity|6|A tank holds 2.5 kl. How many litres is that?|2 500|1 kl is 1 000 l',
    'temp|4|It is 18 °C in the morning and 27 °C at noon. How many degrees warmer is it?|9|27 − 18',
    'temp|5|A fridge is at 4 °C and a room is at 23 °C. What is the difference?|19|23 − 4',
    'units|E I|Change 3.2 km to metres, then to centimetres.|3 200 m and 320 000 cm|3.2 × 1 000;3 200 × 100',
    'units|E I|A block is 2 cm by 3 cm by 5 cm and weighs 81 g. Find its density in g/cm³.|2.7|Volume 30 cm³;81 ÷ 30',
    'areaunits|7 8|Change 3 m² to cm².|30 000|× 100 × 100',
    'areaunits|7 8|Change 450 mm² to cm².|4.5|Divide by 100',
    'volunits|8|A tank has volume 2.4 m³. How many litres does it hold?|2 400|1 m³ is 1 000 litres',
    'volunits|8|Change 3 500 cm³ to litres.|3.5|1 000 cm³ is 1 litre'] });
