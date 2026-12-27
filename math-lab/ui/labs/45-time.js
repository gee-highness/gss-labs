ML.lab({ id: 'time', area: 'meas', title: 'Time, calendars and time zones',
  about: 'Choose a start time and an end time. Then see another time zone.',
  in: [['h1', 'Start hour', 13, 0, 23], ['m1', 'Start minute', 45, 0, 59], ['h2', 'End hour', 15, 0, 23], ['m2', 'End minute', 10, 0, 59], ['tz', 'Hours the other place is ahead', 2, -12, 14]],
  run: v => { const { h1, m1, h2, m2, tz } = v, two = x => String(x).padStart(2, '0'), t24 = (h, m) => two(h) + ':' + two(m), t12 = (h, m) => (h % 12 || 12) + ':' + two(m) + (h < 12 ? ' a.m.' : ' p.m.'), mins = ((h2 * 60 + m2) - (h1 * 60 + m1) + 1440) % 1440;
    const other = (h1 + tz + 24) % 24, day = h1 + tz >= 24 ? ' the next day' : h1 + tz < 0 ? ' the day before' : '';
    return { say: ['From ' + t24(h1, m1) + ' (' + t12(h1, m1) + ') to ' + t24(h2, m2) + ' (' + t12(h2, m2) + ') is ' + Math.floor(mins / 60) + ' h ' + mins % 60 + ' min, or ' + mins + ' minutes.' + (h2 * 60 + m2 < h1 * 60 + m1 ? ' It passes midnight.' : ''), 'When it is ' + t24(h1, m1) + ' here, it is ' + t24(other, m1) + day + ' there.'] };
  },
  steps: ['60 seconds is 1 minute. 60 minutes is 1 hour. 24 hours is 1 day.', 'The 24-hour clock runs from 00:00 to 23:59.', 'For times after noon, add 12 hours.', 'A year has 365 days. A leap year has 366.', 'Places to the east are ahead in time.', 'Long ago people used sundials, water clocks and candle clocks.'],
  cp: [['What is 3:20 p.m. on the 24-hour clock?', ['15:20', '03:20', '13:20', '32:00']], ['From 13:45 to 15:10 is', ['1 h 25 min', '2 h 35 min', '1 h 65 min', '2 h 25 min']]],
  qs: ['clock|4|A clock shows 8:30 in the evening. Write it in 24-hour time.|20:30|Add 12 to the hour',
    'clock|5|How many minutes are in 2 and a half hours?|150|60 + 60 + 30',
    'clock|E|Write 2.4 hours in hours and minutes.|2 h 24 min|0.4 × 60 = 24',
    'interval|4|A lesson starts at 09:15 and lasts 45 minutes. When does it end?|10:00|15 + 45 = 60 minutes',
    'interval|5|How many days are there from 5 March to 2 April, not counting 5 March?|28|26 days left in March;Plus 2 in April',
    'interval|6 E|A bus leaves at 22:40 and arrives at 01:15. How long is the trip?|2 h 35 min|To midnight 1 h 20 min;Add 1 h 15 min',
    'timezone|6 I|Town B is 3 hours ahead of town A. It is 14:00 in A. What time is it in B?|17:00|Add 3 hours',
    'timezone|I|A flight leaves at 08:00 local time and lands at 14:00 local time. The destination is 2 hours ahead. How long is the flight?|4 h|14:00 there is 12:00 at home',
    'history|4|Which old tool told the time with a shadow?|sundial|The sun makes a shadow that moves'] });
