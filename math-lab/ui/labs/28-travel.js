ML.lab({ id: 'travel', area: 'meas', title: 'Travel and speed graphs',
  about: 'A car speeds up, travels steadily and stops. See its speed graph.',
  in: [['v', 'Top speed in m/s', 20, 1, 100], ['t1', 'Seconds speeding up', 10, 1, 1000], ['t2', 'Seconds at top speed', 30, 0, 1000], ['t3', 'Seconds slowing down', 5, 1, 1000]],
  run: v => { const { f } = ML.u, { v: V, t1, t2, t3 } = v, T = t1 + t2 + t3, s = V * (t1 / 2 + t2 + t3 / 2);
    return { say: ['Acceleration: ' + f(V / t1, 3) + ' m/s². Deceleration: ' + f(V / t3, 3) + ' m/s².', 'Distance is the area under the graph: ' + f(s, 1) + ' m.', 'Average speed: ' + f(s / T, 2) + ' m/s, which is ' + f(s / T * 3.6, 2) + ' km/h.'],
      line: { series: [{ name: 'Speed in m/s', xs: [0, t1, t1 + t2, T], ys: [0, V, V, 0] }], o: { xlabel: 'Time in seconds', label: 'Speed against time', ymin: 0, xmax: T } } };
  },
  steps: ['Speed = distance ÷ time.', 'On a distance-time graph the slope is the speed. A flat part means stopped.', 'On a speed-time graph the slope is the acceleration.', 'The area under a speed-time graph is the distance.', '1 m/s is 3.6 km/h.'],
  cp: [['150 km in 2 hours is a speed of', ['75 km/h', '300 km/h', '152 km/h', '50 km/h']], ['A flat part of a distance-time graph means', ['not moving', 'top speed', 'slowing down', 'going back']]],
  qs: ['storygraph|7 8|A graph of a plant’s height rises, then stays flat. What happens in the flat part?|the height stays the same|A flat line means no change',
    'storygraph|7 8|A line goes down from left to right. Is it increasing or decreasing?|decreasing|The values get smaller',
    'speed|E I|A bus travels 210 km in 3 hours 30 minutes. Find its average speed.|60 km/h|3 h 30 min = 3.5 h;210 ÷ 3.5',
    'speed|E I|A block has mass 540 g and volume 200 cm³. Find its density.|2.7 g/cm³|mass ÷ volume',
    'speed|E I|Convert 25 m/s to km/h.|90 km/h|25 × 3 600 ÷ 1 000',
    'travel|E I|R1 is worth 0.055 dollars on a conversion graph. How many dollars is R600?|33|600 × 0.055',
    'travel|E I|A walker goes 6 km in 1.5 h, rests 0.5 h, then returns at 4 km/h. How long is the whole trip?|3.5 h|Return time 6 ÷ 4 = 1.5 h;1.5 + 0.5 + 1.5',
    'speedtime|E I|A train speeds up from 0 to 24 m/s in 60 s. Find the acceleration.|0.4 m/s²|24 ÷ 60',
    'speedtime|E I|A car speeds up to 18 m/s in 6 s, then holds it for 20 s. How far does it go?|414 m|Triangle: ½ × 6 × 18 = 54;Rectangle: 18 × 20 = 360',
    'storygraph|7|A graph of distance against time is a straight line going up. Is the speed changing?|no|A straight line means a steady rate'] });
