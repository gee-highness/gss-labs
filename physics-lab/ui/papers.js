// Longer exam-style questions and practice papers. All original.
// Marks, times and topic weights: CAPS Physical Sciences (2011) section 4 for Grades 10 and 11; DBE Grade 12 Examination Guidelines 2021 (Paper 1);
// EGCSE 6888 (2027-2029), physics half of Papers 1 and 2; Cambridge 0625 (2026-2028), theory Papers 3 and 4.
(function () {
  const extra = PL.extra = [];
  // part: 'question|answer|step;step'  (marks = steps + 1)
  const X = (grade, topic, title, intro, ...parts0) => { const id = 'p' + (extra.length + 1); const q = { id, grade: grade === 'E' || grade === 'I' ? grade : 'Grade ' + grade, level: WORDS['physics.1945'], grades: [grade], topic, title, intro, parts: parts0.map((s, i) => { const [t, a, st] = s.split('|'); return PL.part({ id: id + '.' + (i + 1), q: t, a, steps: st.split(';') }, i + 1); }) }; extra.push(q); GL_NSC.push(q); };

  X('11', 'Mech', WORDS['physics.1946'], WORDS['physics.1947'], WORDS['physics.1948'], WORDS['physics.1949'], WORDS['physics.1950'], WORDS['physics.1951'], WORDS['physics.1952']);
  X('11', 'Mech', WORDS['physics.1953'], WORDS['physics.1954'], WORDS['physics.1955'], WORDS['physics.1956'], WORDS['physics.1957'], WORDS['physics.1958']);
  X('11', 'Mech', WORDS['physics.1959'], WORDS['physics.1960'], WORDS['physics.1961'], WORDS['physics.1962'], WORDS['physics.1963'], WORDS['physics.1964']);
  X('12', 'Waves', WORDS['physics.1965'], WORDS['physics.1966'], WORDS['physics.1967'], WORDS['physics.1968'], WORDS['physics.1969'], WORDS['physics.1970']);
  X('12', 'Mech', WORDS['physics.1971'], WORDS['physics.1972'], WORDS['physics.1973'], WORDS['physics.1974'], WORDS['physics.1975'], WORDS['physics.1976']);
  X('E', 'Physics', WORDS['physics.1977'], WORDS['physics.1978'], WORDS['physics.1979'], WORDS['physics.1980'], WORDS['physics.1981'], WORDS['physics.1982']);
  X('I', 'Physics', WORDS['physics.1983'], WORDS['physics.1984'], WORDS['physics.1985'], WORDS['physics.1986'], WORDS['physics.1987'], WORDS['physics.1988']);
  X('10', 'Mech', WORDS['physics.1989'], WORDS['physics.1990'], WORDS['physics.1991'], WORDS['physics.1992'], WORDS['physics.1993'], WORDS['physics.1994'], WORDS['physics.1995']);
  X('10', 'Waves', WORDS['physics.1996'], WORDS['physics.1997'], WORDS['physics.1998'], WORDS['physics.1999'], WORDS['physics.2000'], WORDS['physics.2001'], WORDS['physics.2002']);
  X('10', 'EM', WORDS['physics.2003'], WORDS['physics.2004'], WORDS['physics.2005'], WORDS['physics.2006'], WORDS['physics.2007'], WORDS['physics.1988'], WORDS['physics.2008']);
  X('11', 'Waves', WORDS['physics.2009'], WORDS['physics.2010'], WORDS['physics.2011'], WORDS['physics.2012'], WORDS['physics.2013'], WORDS['physics.2014'], WORDS['physics.2015']);
  X('11', 'EM', WORDS['physics.2016'], WORDS['physics.2017'], WORDS['physics.2018'], WORDS['physics.2019'], WORDS['physics.2020'], WORDS['physics.2021']);
  X('12', 'Mech', WORDS['physics.2022'], WORDS['physics.2023'], WORDS['physics.2024'], WORDS['physics.2025'], WORDS['physics.2026'], WORDS['physics.2027'], WORDS['physics.2028']);
  X('12', 'Mech', WORDS['physics.2029'], WORDS['physics.2030'], WORDS['physics.2031'], WORDS['physics.2032'], WORDS['physics.2033'], WORDS['physics.2034'], WORDS['physics.2035']);
  X('12', 'EM', WORDS['physics.2036'], WORDS['physics.2037'], WORDS['physics.2038'], WORDS['physics.2039'], WORDS['physics.2040'], WORDS['physics.2041'], WORDS['physics.2042']);
  X('E', 'Physics', WORDS['physics.2043'], WORDS['physics.2044'], WORDS['physics.2045'], WORDS['physics.2046'], WORDS['physics.2047'], WORDS['physics.2048'], WORDS['physics.2049']);
  X('E', 'Physics', WORDS['physics.2050'], WORDS['physics.2051'], WORDS['physics.2052'], WORDS['physics.2053'], WORDS['physics.2054'], WORDS['physics.2055'], WORDS['physics.2056']);
  X('I', 'Physics', WORDS['physics.2057'], WORDS['physics.2058'], WORDS['physics.2059'], WORDS['physics.2060'], WORDS['physics.2061'], WORDS['physics.2062'], WORDS['physics.2063']);
  X('I', 'Physics', WORDS['physics.2064'], WORDS['physics.2065'], WORDS['physics.2066'], WORDS['physics.2067'], WORDS['physics.2068'], WORDS['physics.2069'], WORDS['physics.2070']);
  X('I', 'Physics', WORDS['physics.2071'], WORDS['physics.2072'], WORDS['physics.2073'], WORDS['physics.2074'], WORDS['physics.2075'], WORDS['physics.2076'], WORDS['physics.2077']);

  const NAMES = { Mech: 'Mechanics', Waves: WORDS['physics.2078'], EM: WORDS['physics.2079'], MM: WORDS['physics.2080'], Physics: 'Physics' };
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
