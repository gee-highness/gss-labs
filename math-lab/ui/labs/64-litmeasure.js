ML.lab({ id: 'litmeasure', area: 'space', title: 'Measuring and time',
  about: 'Change units, convert a temperature and find how long a journey takes.',
  in: [['m', 'Length in metres', 2.5, 0, 1000000, 'any'], ['kg', 'Mass in kilograms', 1.2, 0, 1000000, 'any'], ['l', 'Volume in litres', 0.75, 0, 1000000, 'any'], ['c', 'Temperature in degrees Celsius', 25, -273.15, 1000000, 'any'], ['start', 'Start time, 24-hour clock', '07:45'], ['mins', 'Minutes the journey takes', 95, 0, 100000]],
  run: v => { const { f, need } = ML.u, { m, kg, l, c, start, mins } = v; need(m >= 0 && kg >= 0 && l >= 0 && mins >= 0, 'These values cannot be less than 0.'); need(c >= -273.15, 'Nothing is colder than -273.15 °C.');
    const t = String(start).trim().match(/^(\d{1,2}):(\d{2})$/); need(t && +t[1] < 24 && +t[2] < 60, 'Write the time like 07:45.');
    const end = +t[1] * 60 + +t[2] + Math.round(mins), two = n => String(n).padStart(2, '0');
    return { say: [f(m) + ' m = ' + f(m * 100) + ' cm = ' + f(m * 1000) + ' mm.', f(kg) + ' kg = ' + f(kg * 1000) + ' g.', f(l) + ' l = ' + f(l * 1000) + ' ml.', f(c) + ' °C = ' + f(c * 9 / 5 + 32, 1) + ' °F.', 'You arrive at ' + two(Math.floor(end / 60) % 24) + ':' + two(end % 60) + (end >= 1440 ? ' on a later day.' : '.')] };
  },
  steps: ['1 km is 1 000 m. 1 m is 100 cm. 1 cm is 10 mm.', '1 kg is 1 000 g. 1 litre is 1 000 ml.', 'To go to a smaller unit, multiply. To go to a bigger unit, divide.', 'To change Celsius to Fahrenheit, multiply by 9, divide by 5 and add 32.', 'There are 60 minutes in an hour, so 1.5 hours is 90 minutes.', 'A timetable uses the 24-hour clock.'],
  cp: [['1.5 hours is the same as', ['90 minutes', '150 minutes', '105 minutes', '65 minutes']], ['To change kilograms to grams you', ['multiply by 1 000', 'divide by 1 000', 'multiply by 100', 'add 1 000']]],
  qs: [
    'litconvert|L10 L11 L12|Change 3.2 km to metres.|3 200|3.2 × 1 000',
    'litconvert|L10 L11 L12|Change 4 500 ml to litres.|4.5|4 500 ÷ 1 000',
    'litconvert|L10 L11 L12|A cup holds 250 ml. How many cups can you fill from 2 litres?|8|2 000 ÷ 250',
    'litmeasuring|L10 L11 L12|A plank of 2.4 m is cut into 4 equal parts. How long is each part in cm?|60|240 cm ÷ 4',
    'litmeasuring|L10 L11 L12|A box holds 24 tins of 410 g each. What is the total mass in kg?|9.84|24 × 410 = 9 840 g',
    'litmeasuring|L10 L11 L12|Change 30 °C to degrees Fahrenheit.|86|30 × 9 ÷ 5 = 54;54 + 32',
    'littime|L10 L11 L12|A bus leaves at 07:45 and arrives at 09:20. How many minutes is the trip?|95|15 minutes to 08:00;80 minutes more',
    'littime|L10 L11 L12|A shift starts at 14:30 and lasts 8 hours. At what time does it end?|22:30|14:30 + 8 hours',
    'littime|L10 L11 L12|A film of 135 minutes starts at 18:00. At what time does it end?|20:15|135 minutes is 2 hours 15 minutes'] });
