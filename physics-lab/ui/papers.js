// Longer exam-style questions and practice papers. All original.
// Marks, times and topic weights: CAPS Physical Sciences (2011) section 4 for Grades 10 and 11; DBE Grade 12 Examination Guidelines 2021 (Paper 1);
// EGCSE 6888 (2027-2029), physics half of Papers 1 and 2; Cambridge 0625 (2026-2028), theory Papers 3 and 4.
(function () {
  const extra = PL.extra = [];
  // part: 'question|answer|step;step'  (marks = steps + 1)
  const X = (grade, topic, title, intro, ...parts0) => { const id = 'p' + (extra.length + 1); const q = { id, grade: grade === 'E' || grade === 'I' ? grade : 'Grade ' + grade, level: 'Practice papers', grades: [grade], topic, title, intro, parts: parts0.map((s, i) => { const [t, a, st] = s.split('|'); return PL.part({ id: id + '.' + (i + 1), q: t, a, steps: st.split(';') }, i + 1); }) }; extra.push(q); GL_NSC.push(q); };

  X('11', 'Mech', 'A crate on a floor (Grade 11)', 'A 20 kg crate is pulled along a flat floor by a 90 N force parallel to the floor. Friction is 30 N. Use g = 9.8 m/s².', 'Find the net force.|60 N|The forces are opposite;90 − 30', 'Find the acceleration.|3 m/s²|a = F ÷ m;60 ÷ 20', 'Find the normal force.|196 N|No vertical movement, so N = mg;20 × 9.8', 'Find the coefficient of kinetic friction, to 3 decimals.|0.153|μ = f ÷ N;30 ÷ 196', 'The crate starts from rest. Find its speed after 4 s.|12 m/s|v = u + at;0 + 3 × 4');
  X('11', 'Mech', 'Two blocks and a string (Grade 11)', 'Blocks of 3 kg and 5 kg are joined by a light string on a smooth flat table. A 32 N force pulls the 5 kg block.', 'Find the acceleration of the blocks.|4 m/s²|One system of 8 kg;32 ÷ 8', 'Find the tension in the string.|12 N|The string pulls only the 3 kg block;T = 3 × 4', 'Find the net force on the 5 kg block.|20 N|F = ma;5 × 4', 'Name the law that says the string pulls each block equally in opposite directions.|Newton’s third law|It is about pairs of forces');
  X('11', 'Mech', 'A block on a slope (Grade 11)', 'A 4 kg block rests on a smooth slope at 30° to the floor. Use g = 9.8 m/s².', 'Find the weight of the block.|39.2 N|w = mg;4 × 9.8', 'Find the part of the weight along the slope.|19.6 N|w sin θ;39.2 × 0.5', 'Find the acceleration down the slope.|4.9 m/s²|a = g sin θ;9.8 × 0.5', 'Find the speed after sliding for 2 s from rest.|9.8 m/s|v = at;4.9 × 2');
  X('12', 'Waves', 'An ambulance passes (Grade 12)', 'An ambulance siren sounds at 600 Hz. Sound travels at 340 m/s. The ambulance moves at 40 m/s.', 'Find the frequency heard as it comes towards a still listener, to 1 decimal.|680 Hz|f = 600 × 340 ÷ (340 − 40);600 × 340 ÷ 300', 'Find the frequency heard as it moves away, to 1 decimal.|536.8 Hz|f = 600 × 340 ÷ (340 + 40);204 000 ÷ 380', 'Find the wavelength of the sound in front of the siren.|0.5 m|The speed of sound is unchanged;λ = 340 ÷ 680', 'Name one medical use of this effect.|measuring blood flow|Ultrasound reflects from moving blood');
  X('12', 'Mech', 'A trolley stops (Grade 12)', 'A 2 kg trolley moving at 6 m/s is stopped by a 24 N force.', 'Find its momentum at the start.|12 kg·m/s|p = mv;2 × 6', 'Find the time it takes to stop.|0.5 s|FΔt = Δp;12 ÷ 24', 'Find its kinetic energy at the start.|36 J|½mv²;½ × 2 × 36', 'Find the distance it travels while stopping.|1.5 m|Work = force × distance;36 ÷ 24');
  X('E', 'Physics', 'A journey by bicycle (EGCSE)', 'A cyclist speeds up from rest to 8 m/s in 4 s, keeps that speed for 10 s, then stops in 2 s.', 'Find the acceleration in the first part.|2 m/s²|change in speed ÷ time;8 ÷ 4', 'Find the distance travelled at steady speed.|80 m|speed × time;8 × 10', 'Find the whole distance.|104 m|Area under the graph: 16 + 80 + 8', 'Find the average speed for the whole trip.|6.5 m/s|104 ÷ 16');
  X('I', 'Physics', 'A lamp on a supply (IGCSE)', 'A lamp takes 0.5 A from a 12 V supply.', 'Find the resistance of the lamp.|24 Ω|R = V ÷ I;12 ÷ 0.5', 'Find the power of the lamp.|6 W|P = IV;0.5 × 12', 'Find the energy used in 2 minutes.|720 J|E = Pt;6 × 120', 'Find the charge that flows in 2 minutes.|60 C|Q = It;0.5 × 120');

  const NAMES = { Mech: 'Mechanics', Waves: 'Waves, sound and light', EM: 'Electricity and magnetism', MM: 'Matter and materials', Physics: 'Physics' };
  const LABS = {
    '10': { Mech: ['measure', 'vectors', 'motion', 'energycons', 'forces', 'moments'], Waves: ['pulses', 'waves', 'sound', 'spectrum'], EM: ['magnets', 'charge', 'circuits', 'ohm'] },
    '11': { Mech: ['vectors', 'newton', 'incline', 'gravity', 'forces'], Waves: ['refract', 'diffraction', 'reflect'], EM: ['coulomb', 'emfield', 'induction', 'ohm', 'homepower', 'circuits'] },
    '12': { Mech: ['newton', 'momentum', 'projectile', 'workpower', 'incline'], Waves: ['doppler'], EM: ['coulomb', 'internalr', 'motorgen', 'ohm', 'circuits', 'homepower'], MM: ['photo', 'spectra'] }
  };
  window.GL_PAPERS = [
    { id: 'g10p1', grade: '10', name: 'Grade 10 Physics paper (CAPS and IEB content)', marks: 150, minutes: 120, split: { Mech: 75, Waves: 40, EM: 35 } },
    { id: 'g11p1', grade: '11', name: 'Grade 11 Physics paper (CAPS and IEB content)', marks: 150, minutes: 180, split: { Mech: 68, Waves: 32, EM: 50 } },
    { id: 'g12p1', grade: '12', name: 'Grade 12 Paper 1: Physics (CAPS and IEB content)', marks: 150, minutes: 180, split: { Mech: 65, Waves: 15, EM: 55, MM: 15 } },
    { id: 'eg1', grade: 'E', name: 'EGCSE 6888 Paper 1, physics half', marks: 20, minutes: 30, split: { Physics: 20 } },
    { id: 'eg2', grade: 'E', name: 'EGCSE 6888 Paper 2, physics half', marks: 40, minutes: 38, split: { Physics: 40 } },
    { id: 'ig3', grade: 'I', name: 'IGCSE 0625 theory practice A (Paper 3 length)', marks: 80, minutes: 75, split: { Physics: 80 } },
    { id: 'ig4', grade: 'I', name: 'IGCSE 0625 theory practice B (Paper 4 length)', marks: 80, minutes: 75, split: { Physics: 80 } }];
  // pick parts that add up to the target exactly (or as near below as they can)
  function pick(pool, target) {
    const best = [[]]; pool.forEach(x => { for (let s = target; s >= x.p.m; s--) if (!best[s] && best[s - x.p.m]) best[s] = [...best[s - x.p.m], x]; });
    for (let s = target; s >= 0; s--) if (best[s]) return best[s];
  }
  const group = chosen => { const out = []; for (const x of chosen) { let q = out.find(o => o.id === x.q.id); if (!q) out.push(q = Object.assign({}, x.q, { parts: [] })); q.parts.push(x.p); } out.forEach((q, k) => q.parts = q.parts.map((p, i) => Object.assign({}, p, { n: 'Question ' + (k + 1) + '.' + (i + 1) }))); return out; };
  // a fixed shuffle: the same paper is the same every time, and two versions differ
  const mix = (list, seed) => list.map((x, i) => [((i + 1) * 2654435761 + seed * 40503) % 4294967291, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  window.GL_COMPOSE = (paper, version) => {
    const V = version || 1, lab = new Map(PL.labs.flatMap(l => l.q.map(q => [q.id, q])));
    const all = GL_NSC.flatMap(q => q.parts.map(p => ({ q, p, src: lab.get(p.src), long: extra.includes(q) })));
    // EGCSE and IGCSE papers of one syllabus draw from one pool, so a question does not appear twice in the set
    const taken = new Set(), idx = GL_PAPERS.indexOf(paper), before = paper.grade === 'E' || paper.grade === 'I' ? GL_PAPERS.slice(0, idx).filter(p => p.grade === paper.grade) : [];
    for (const p of before) GL_COMPOSE(p, V).forEach(q => q.parts.forEach(x => taken.add(x.src)));
    return group(Object.entries(paper.split).flatMap(([name, marks]) => {
      const exam = paper.grade === '12' ? ['11', '12'] : [paper.grade], ids = (LABS[paper.grade] || {})[name];
      const fits = x => x.long ? x.q.grades[0] === paper.grade && (x.q.topic === name) : x.src && (!ids || ids.includes(x.src.lab)) && x.src.grades.some(g => exam.includes(g));
      const pool = all.filter(x => fits(x) && !taken.has(x.p.src));
      const got = pick([...mix(pool.filter(x => x.long), V), ...mix(pool.filter(x => !x.long), 7 * V + idx)], marks); got.forEach(x => taken.add(x.p.src)); return got;
    }));
  };
  window.GL_PAPER_TOPICS = NAMES;
})();
