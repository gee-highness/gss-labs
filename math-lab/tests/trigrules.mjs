const R = Math.PI / 180;
export default { cases: [[{}, 'a = 5.'], [{ b: 5, c: 5, A: 60 }, 'angle B = 60°'], [{}, 'sin A = 6.']], a: [8 * Math.sin(65 * R) / Math.sin(40 * R), Math.hypot(5 - 7 * Math.cos(60 * R), 7 * Math.sin(60 * R)), Math.acos((36 + 49 - 64) / 84) / R, 0.5 * 10 * 12 * Math.sin(30 * R)], cp: [null, null] };
