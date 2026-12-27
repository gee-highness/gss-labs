// Physics Lab engine: fixed-step movement, a circuit solver and a 2D ray tracer. Pure functions, no screen code.
(function (root) {
  const PL = root.PL;
  const need = (ok, msg) => { if (!ok) throw new Error(msg); };

  // Movement along one line, in SI units. accel(t, x, v) gives the acceleration. Fourth-order Runge-Kutta with a fixed step.
  // stop(t, x, v) ends the run early; the last point is then interpolated onto the step where it first became true.
  function motion({ x = 0, v = 0, accel, T, dt = 0.01, stop, max = 200000 }) {
    need(T >= 0 && dt > 0, 'Time and step must not be negative.');
    need(T / dt <= max, 'That run needs too many steps. Use a shorter time.');
    const n = Math.ceil(T / dt - 1e-9), h = n ? T / n : 0, out = { t: [0], x: [x], v: [v] };
    let t = 0;
    for (let i = 1; i <= n; i++) {
      const a1 = accel(t, x, v), a2 = accel(t + h / 2, x + h / 2 * v, v + h / 2 * a1), a3 = accel(t + h / 2, x + h / 2 * (v + h / 2 * a1), v + h / 2 * a2), a4 = accel(t + h, x + h * (v + h / 2 * a2), v + h * a3);
      const nx = x + h * v + h * h / 6 * (a1 + a2 + a3), nv = v + h / 6 * (a1 + 2 * a2 + 2 * a3 + a4), nt = i * h;
      if (stop && stop(nt, nx, nv)) {
        let lo = 0, hi = 1; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; stop(t + m * h, x + m * (nx - x), v + m * (nv - v)) ? hi = m : lo = m; }
        out.t.push(t + hi * h); out.x.push(x + hi * (nx - x)); out.v.push(v + hi * (nv - v)); out.stopped = true; return out;
      }
      t = nt; x = nx; v = nv; out.t.push(t); out.x.push(x); out.v.push(v);
    }
    return out;
  }
  // keep about n points of a long run, always keeping the last
  const thin = (run, n = 60) => { const k = Math.max(1, Math.ceil(run.t.length / n)), pick = a => a.filter((_, i) => i % k === 0 || i === a.length - 1); return { t: pick(run.t), x: pick(run.x), v: pick(run.v), stopped: run.stopped }; };

  // Solve A x = b by Gaussian elimination with partial pivoting. Returns null when there is no single answer.
  function solveLinear(A, b) {
    const n = b.length, M = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-14) return null;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = c + 1; r < n; r++) { const k = M[r][c] / M[c][c]; if (k) for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j]; }
    }
    const x = new Array(n).fill(0);
    for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let j = r + 1; j < n; j++) s -= M[r][j] * x[j]; x[r] = s / M[r][r]; }
    return x;
  }

  // Circuit solver (modified nodal analysis).
  // parts: { id, type: 'R' | 'V' | 'D' | 'wire' | 'open', a, b, value }. A cell 'V' lifts b to a: V(a) − V(b) = value.
  // A diode 'D' conducts from a to b with a fixed forward drop (value, 0.7 V if not given) and otherwise passes nothing.
  // Returns { v: {node: volts}, i: {id: amps from a to b through the part} }. The first cell's b node is 0 V.
  // Throws 'short circuit' when cells and wires form a loop with no resistance in it.
  function circuit(parts) {
    need(parts.length, 'Add a part to the circuit.');
    for (const p of parts) if (p.type === 'R') need(p.value > 0, 'A resistance must be more than zero.');
    const diodes = parts.filter(p => p.type === 'D');
    need(diodes.length <= 8, 'Use at most eight diodes.');
    const solve = on => {
      const names = [...new Set(parts.flatMap(p => [p.a, p.b]))], first = parts.find(p => p.type === 'V'), ground = first ? first.b : names[0];
      const node = new Map(names.filter(n => n !== ground).map((n, i) => [n, i]));
      const src = parts.filter(p => p.type === 'V' || p.type === 'wire' || (p.type === 'D' && on.has(p))), N = node.size, size = N + src.length;
      const A = Array.from({ length: size }, () => new Array(size).fill(0)), z = new Array(size).fill(0);
      for (let i = 0; i < N; i++) A[i][i] = 1e-12; // a tiny leak so a part left hanging still has a voltage
      const at = n => node.has(n) ? node.get(n) : -1;
      for (const p of parts) if (p.type === 'R') { const g = 1 / p.value, i = at(p.a), j = at(p.b); if (i >= 0) A[i][i] += g; if (j >= 0) A[j][j] += g; if (i >= 0 && j >= 0) { A[i][j] -= g; A[j][i] -= g; } }
      src.forEach((p, k) => { const r = N + k, i = at(p.a), j = at(p.b); if (i >= 0) { A[i][r] += 1; A[r][i] += 1; } if (j >= 0) { A[j][r] -= 1; A[r][j] -= 1; } z[r] = p.type === 'V' ? p.value : p.type === 'D' ? (p.value == null ? 0.7 : p.value) : 0; });
      const x = solveLinear(A, z);
      need(x, 'short circuit');
      const v = Object.fromEntries(names.map(n => [n, node.has(n) ? x[node.get(n)] : 0])), i = {};
      for (const p of parts) { const k = src.indexOf(p); i[p.id] = p.type === 'R' ? (v[p.a] - v[p.b]) / p.value : k >= 0 ? x[N + k] : 0; }
      return { v, i };
    };
    // try each set of conducting diodes until every diode agrees with its own state
    for (let mask = 0; mask < 1 << diodes.length; mask++) {
      const on = new Set(diodes.filter((_, k) => mask >> k & 1));
      let s; try { s = solve(on); } catch (e) { if (!diodes.length) throw e; continue; }
      if (diodes.every(d => on.has(d) ? s.i[d.id] >= -1e-9 : s.v[d.a] - s.v[d.b] <= (d.value == null ? 0.7 : d.value) + 1e-9)) return s;
    }
    throw new Error('short circuit');
  }

  // Ray tracer in two dimensions.
  // elements: { type: 'mirror' | 'face' | 'lens' | 'wall', p: [x, y], q: [x, y] } plus n1, n2 for a face (n1 is on the left of p→q) or f for a thin lens.
  // Returns { points: [[x, y], ...], dir: [dx, dy], events: ['reflect' | 'refract' | 'total' | 'lens' | 'stop'] }.
  function trace(origin, dir, elements, { reach = 100, max = 30 } = {}) {
    let o = origin.slice(), d = unit(dir), last = null;
    const points = [o.slice()], events = [];
    for (let hit = 0; hit < max; hit++) {
      let best = null;
      for (const e of elements) {
        if (e === last) continue;
        const s = [e.q[0] - e.p[0], e.q[1] - e.p[1]], den = d[0] * s[1] - d[1] * s[0];
        if (Math.abs(den) < 1e-12) continue;
        const w = [e.p[0] - o[0], e.p[1] - o[1]], t = (w[0] * s[1] - w[1] * s[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den;
        if (t > 1e-9 && u >= -1e-9 && u <= 1 + 1e-9 && (!best || t < best.t)) best = { t, e, s: unit(s), u };
      }
      if (!best || best.t > reach) break;
      const e = best.e; o = [o[0] + best.t * d[0], o[1] + best.t * d[1]]; points.push(o.slice()); last = e;
      let n = [-best.s[1], best.s[0]]; // normal pointing to the left of p→q
      const fromLeft = d[0] * n[0] + d[1] * n[1] < 0;
      if (!fromLeft) n = [-n[0], -n[1]]; // now the normal points back towards the incoming ray
      const cos = -(d[0] * n[0] + d[1] * n[1]);
      if (e.type === 'wall') { events.push('stop'); return { points, dir: d, events }; }
      if (e.type === 'mirror') { d = [d[0] + 2 * cos * n[0], d[1] + 2 * cos * n[1]]; events.push('reflect'); }
      else if (e.type === 'face') {
        const r = fromLeft ? e.n1 / e.n2 : e.n2 / e.n1, k = 1 - r * r * (1 - cos * cos);
        if (k < 0) { d = [d[0] + 2 * cos * n[0], d[1] + 2 * cos * n[1]]; events.push('total'); }
        else { d = [r * d[0] + (r * cos - Math.sqrt(k)) * n[0], r * d[1] + (r * cos - Math.sqrt(k)) * n[1]]; events.push('refract'); }
      } else { // thin lens: a ray leaving height y bends so that its slope changes by −y/f
        const mid = [(e.p[0] + e.q[0]) / 2, (e.p[1] + e.q[1]) / 2], y = (o[0] - mid[0]) * best.s[0] + (o[1] - mid[1]) * best.s[1], axial = -(d[0] * n[0] + d[1] * n[1]), slope = (d[0] * best.s[0] + d[1] * best.s[1]) / axial - y / e.f;
        d = unit([-n[0] + slope * best.s[0], -n[1] + slope * best.s[1]]); events.push('lens');
      }
      d = unit(d);
    }
    points.push([o[0] + reach * d[0], o[1] + reach * d[1]]);
    return { points, dir: d, events };
  }
  function unit(a) { const n = Math.hypot(a[0], a[1]); need(n > 0, 'A ray needs a direction.'); return [a[0] / n, a[1] / n]; }

  PL.sim = { motion, thin, circuit, trace, solveLinear };
})(typeof window !== 'undefined' ? window : globalThis);
