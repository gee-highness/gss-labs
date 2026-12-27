const R = Math.PI / 180;
export default { cases: [[{ A: 90 }, 'not defined'], [{}, '0.9659'], [{ A: 0, B: 0 }, '1']], a: [{ s: 'cos x' }, { s: 'sin x' }, Math.cos(Math.asin(0.6)), Math.sin(75 * R), Math.sin(2 * Math.asin(0.6)), Math.cos(2 * Math.acos(0.25))], cp: [null, null] };
