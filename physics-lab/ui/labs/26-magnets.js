PL.lab({ id: 'magnets', area: 'elec', title: WORDS['physics.943'],
  about: WORDS['physics.944'],
  leaves: WORDS['physics.945'],
  in: [['x', WORDS['physics.946'], 0, -10, 10, 0.5], ['y', WORDS['physics.947'], 4, -8, 8, 0.5], ['two', WORDS['physics.948'], ['none', 'unlike poles face', WORDS['physics.949']]], ['bearing', WORDS['physics.950'], 360, 0, 360, 1], ['dec', WORDS['physics.951'], 20, -60, 60, 1]],
  run: v => { const { f, need } = PL.u, poles = [[-3, 0, -1], [3, 0, 1]]; if (v.two !== 'none') { const s = v.two === 'unlike poles face' ? 1 : -1; poles.push([8, 0, -1 * s], [14, 0, 1 * s]); }
    const field = (x, y) => poles.reduce((a, [px, py, q]) => { const dx = x - px, dy = y - py, r = Math.hypot(dx, dy) || 0.01; return [a[0] + q * dx / r ** 3, a[1] + q * dy / r ** 3]; }, [0, 0]);
    need(!poles.some(p => Math.hypot(v.x - p[0], v.y - p[1]) < 0.4), WORDS['physics.952']);
    const lines = []; for (let k = 0; k < 14; k++) { let x = 3 + 0.3 * Math.cos(2 * Math.PI * (k + 0.5) / 14), y = 0.3 * Math.sin(2 * Math.PI * (k + 0.5) / 14); const pts = [[x, y]]; for (let n = 0; n < 600; n++) { const [bx, by] = field(x, y), m = Math.hypot(bx, by); if (m < 1e-9) break; x += 0.15 * bx / m; y += 0.15 * by / m; pts.push([x, y]); if (poles.some(p => p[2] < 0 && Math.hypot(x - p[0], y - p[1]) < 0.25) || Math.abs(x) > 16 || Math.abs(y) > 9) break; } lines.push(pts); }
    const [bx, by] = field(v.x, v.y), m = Math.hypot(bx, by), mag = (v.bearing + v.dec + 360) % 360, items = lines.map(p => ['path', p, 'd']); items.push(['rect', -3, -0.6, 6, 1.2], ['text', 2.4, -0.3, 'N'], ['text', -2.4, -0.3, 'S']); if (v.two !== 'none') items.push(['rect', 8, -0.6, 6, 1.2]);
    if (m > 1e-9) items.push(['line', v.x - 0.8 * bx / m, v.y - 0.8 * by / m, v.x + 0.8 * bx / m, v.y + 0.8 * by / m, 'a'], ['dot', v.x + 0.8 * bx / m, v.y + 0.8 * by / m]);
    return { say: [m > 1e-9 ? WORDS['physics.953'] + (bx / m > 0.5 ? 'right' : bx / m < -0.5 ? 'left' : by > 0 ? 'up' : 'down') + '.' : WORDS['physics.954'], WORDS['physics.955'], WORDS['physics.956'] + f(v.dec, 0) + '° = ' + f(mag, 0) + '°.'], svg: { box: [-10, -8, 14, 8], items, alt: WORDS['physics.957'] } };
  },
  steps: [WORDS['physics.958'], WORDS['physics.959'], WORDS['physics.960'], WORDS['physics.961'], WORDS['physics.962']],
  cp: [[WORDS['physics.963'], ['N to S', 'S to N', 'N to N', WORDS['physics.964']]], [WORDS['physics.965'], ['repel', 'attract', WORDS['physics.966'], 'stick']]],
  qs: [WORDS['physics.967'],
    WORDS['physics.968'],
    WORDS['physics.969'],
    WORDS['physics.970'],
    WORDS['physics.971'],
    WORDS['physics.972'],
    WORDS['physics.973'],
    WORDS['physics.974'],
    WORDS['physics.975'],
    WORDS['physics.976']] });
