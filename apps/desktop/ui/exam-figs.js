// Diagrams for exam-style questions. Parts are marked with letters, as in exam papers. Original drawings, shared with the labs (labs-art*.js).
(function () {
  const { art, txt, shape, line, arrow } = GLD, { svg } = GLH, ink = GLD.INK;
  const tag = (l, x, y, tx, ty) => [line(x, y, tx, ty), txt(x - 5, y + 5, l, { 'font-weight': 700, 'font-size': 15, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' })];
  const path = (d, o) => svg('path', Object.assign({ d, fill: 'none', stroke: ink, 'stroke-width': 3 }, o || {}));
  const fig = (label, w, h, ...k) => () => art('Diagram: ' + label, w, h, ...k.flat());
  const axes = (x, y) => [line(40, 10, 40, 160), line(40, 160, 300, 160), txt(46, 18, y), txt(210, 180, x)];
  // a lab drawing with its names swapped for letters
  const real = (name, letters, o) => () => GLART(name, Object.assign({ letters }, o));
  window.GL_FIGS = {
    heart: real('heart', { ra: 'A', lv: 'B', pa: 'C', lav: 'D' }),
    nephron: real('nephron', { cap: 'A', pct: 'B', loop: 'C', duct: 'D' }),
    flower: real('flower', { ant: 'A', sti: 'B', ova: 'C', ovu: 'D' }),
    cell: real('plantcell', { wall: 'A', nuc: 'B', chl: 'C', vac: 'D' }, { v: 'light' }),
    eye: real('eye', { cor: 'A', iris: 'B', lens: 'C', nerve: 'D' }),
    gut: real('gut', { liv: 'A', sto: 'B', pan: 'C', col: 'D' }),
    reflex: real('reflex', { s: 'A', c: 'B', m: 'C', r: 'receptor', e: 'muscle', cord: 'spinal cord' }),
    pedigree: fig('a family tree. Shaded people have the condition. 1 and 2 are parents of 3, 4 and 5', 320, 200, shape('rect', { x: 90, y: 30, width: 30, height: 30, fill: '#fff' }), shape('circle', { cx: 215, cy: 45, r: 15, fill: '#fff' }), line(120, 45, 200, 45), line(160, 45, 160, 100), line(70, 100, 250, 100), line(70, 100, 70, 125), line(160, 100, 160, 125), line(250, 100, 250, 125), shape('rect', { x: 55, y: 125, width: 30, height: 30, fill: ink }), shape('circle', { cx: 160, cy: 140, r: 15, fill: '#fff' }), shape('circle', { cx: 250, cy: 140, r: 15, fill: ink }),
      txt(101, 22, '1'), txt(211, 22, '2'), txt(66, 175, '3'), txt(156, 175, '4'), txt(246, 175, '5'), txt(8, 195, 'square: male; circle: female')),
    growth: fig('a graph of a population over time, with parts A to C', 320, 190, axes('time', 'number'), path('M40 150 C110 148 130 140 160 90 S215 32 300 30', { stroke: '#0053d6' }), tag('A', 80, 120, 80, 148), tag('B', 130, 70, 158, 92), tag('C', 260, 60, 265, 33)),
    enzyme: fig('a graph of reaction rate against temperature, with points X, Y and Z', 320, 190, axes('temperature (°C)', 'rate'), path('M40 150 Q130 130 175 40 Q200 20 215 155', { stroke: '#c0392b' }), txt(40, 176, '0'), txt(112, 176, '20'), txt(178, 176, '40'), tag('X', 80, 110, 90, 137), tag('Y', 185, 14, 183, 34), tag('Z', 250, 110, 209, 112)),
    potometer: real('potometer', { sho: 'A', bub: 'B', sca: 'scale in mm' })
  };
})();
