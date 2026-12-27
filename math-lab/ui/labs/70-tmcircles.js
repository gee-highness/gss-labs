ML.lab({ id: 'tmcircles', area: 'space', title: 'Radians, turning speed and mid-ordinates',
  about: 'Find an arc and a sector, the speed of a turning wheel, and an area under an uneven edge.',
  in: [['r', 'Radius in metres', 0.5, 0, 100000, 'any'], ['deg', 'Angle in degrees', 90, 0, 360, 'any'], ['rpm', 'Turns each minute', 120, 0, 1000000, 'any'], ['width', 'Width of each strip in metres', 2, 0, 10000, 'any'], ['mids', 'Middle heights of the strips', '3, 4, 6, 5']],
  run: v => { const { f, need } = ML.u, { r, deg, rpm, width, mids } = v; need(r >= 0 && deg >= 0 && rpm >= 0 && width >= 0, 'These values cannot be less than 0.');
    const h = String(mids).split(/[,;\s]+/).filter(Boolean).map(Number); need(h.length && h.length <= 50 && h.every(x => isFinite(x) && x >= 0), 'Type the heights as numbers, none below 0.');
    const th = deg * Math.PI / 180, w = rpm / 60 * 2 * Math.PI;
    return { say: [f(deg) + '° = ' + f(th, 4) + ' radians.', 'Arc length: ' + f(r * th, 3) + ' m. Sector area: ' + f(r * r * th / 2, 3) + ' m².', 'Angular velocity: ' + f(w, 3) + ' radians per second. Speed on the rim: ' + f(w * r, 3) + ' m per second.', 'Mid-ordinate area: ' + f(width * h.reduce((a, b) => a + b, 0), 3) + ' m².'] };
  },
  steps: ['One radian is the angle whose arc is as long as the radius.', '180° is π radians.', 'With the angle in radians, arc length is s = rθ and sector area is r²θ ÷ 2.', 'A segment is the sector minus the triangle.', 'Angular velocity is ω = 2πn, with n in turns each second.', 'Speed on the rim is v = ω × r.', 'Mid-ordinate rule: area = strip width × the sum of the middle heights.'],
  cp: [['180 degrees in radians is', ['π', '2π', 'π/2', '180π']], ['The speed of a point on a wheel rim is', ['ω times r', 'ω divided by r', 'ω plus r', 'r divided by ω']]],
  qs: [
    'tmradian|T10|Change 60° to radians. Give two decimal places.|1.05|60 × π ÷ 180',
    'tmradian|T10|Change π/4 radians to degrees.|45|180 ÷ 4',
    'tmradian|T10|An arc is as long as the radius. How many radians is the angle at the centre?|1|This is the definition of a radian',
    'tmarc|T11 T12|A circle has radius 6 cm. Find the arc length for an angle of 2 radians.|12 cm|6 × 2',
    'tmarc|T11 T12|Find the area of a sector with radius 4 m and angle 1.5 radians.|12 m²|4² × 1.5 ÷ 2',
    'tmarc|T11 T12|A sector has area 20 cm². The triangle inside it has area 14 cm². What is the area of the segment?|6 cm²|20 − 14',
    'tmangvel|T11 T12|A wheel turns 5 times each second. Find its angular velocity in radians per second, to one decimal place.|31.4|2 × π × 5',
    'tmangvel|T11 T12|A pulley has radius 0.2 m and angular velocity 30 radians per second. Find the belt speed in m/s.|6|30 × 0.2',
    'tmangvel|T11 T12|A point moves at 12 m/s on a wheel of radius 0.4 m. Find the angular velocity in radians per second.|30|12 ÷ 0.4',
    'tmmidord|T11 T12|Strips are 3 m wide with middle heights 2 m, 5 m and 4 m. Find the area.|33 m²|3 × (2 + 5 + 4)',
    'tmmidord|T11 T12|A shape 20 m long is cut into 4 equal strips. How wide is each strip?|5 m|20 ÷ 4',
    'tmmidord|T11 T12|Middle heights add up to 18 m and each strip is 1.5 m wide. Find the area.|27 m²|1.5 × 18'] });
