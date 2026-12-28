// Longer exam-style questions and practice papers. All original.
// Marks, times and topic weights: CAPS Physical Sciences (2011) section 4, Paper 2 (Grades 10, 11, 12); EGCSE 6888 (2027-2029), chemistry half of Papers 1 and 2; Cambridge 0620 (2026-2028), theory Papers 3 and 4.
(function () {
  const extra = CL.extra = [];
  // part: 'question|answer|step;step'  (marks = steps + 1)
  const X = (grade, topic, title, intro, ...parts0) => { const id = 'p' + (extra.length + 1); const q = { id, grade: grade === 'E' || grade === 'I' ? grade : 'Grade ' + grade, level: WORDS['chemistry.1756'], grades: [grade], topic, title, intro, parts: parts0.map((s, i) => { const [t, a, st] = s.split('|'); return CL.part({ id: id + '.' + (i + 1), q: t, a, steps: st.split(';') }, i + 1); }) }; extra.push(q); GL_NSC.push(q); };

  X('10', 'Sys', WORDS['chemistry.1757'], WORDS['chemistry.1758'], WORDS['chemistry.1759'], WORDS['chemistry.1760'], WORDS['chemistry.1761'], WORDS['chemistry.1762'], WORDS['chemistry.1763'], WORDS['chemistry.1764'], WORDS['chemistry.1765']);
  X('11', 'Sys', WORDS['chemistry.1766'], WORDS['chemistry.1767'], WORDS['chemistry.1768'], WORDS['chemistry.1769'], WORDS['chemistry.1770'], WORDS['chemistry.1771'], WORDS['chemistry.1772'], WORDS['chemistry.1773'], WORDS['chemistry.1774']);
  X('12', 'Sys', WORDS['chemistry.1775'], WORDS['chemistry.1776'], WORDS['chemistry.1777'], WORDS['chemistry.1778'], WORDS['chemistry.1779'], WORDS['chemistry.1780'], WORDS['chemistry.1781'], WORDS['chemistry.1782']);
  X('11', 'MM', WORDS['chemistry.1783'], WORDS['chemistry.1784'], WORDS['chemistry.1785'], WORDS['chemistry.1786'], WORDS['chemistry.1787'], WORDS['chemistry.1788'], WORDS['chemistry.1789'], WORDS['chemistry.1790'], WORDS['chemistry.1791']);
  X('11', 'MM', WORDS['chemistry.1792'], WORDS['chemistry.1793'], WORDS['chemistry.1794'], WORDS['chemistry.1795'], WORDS['chemistry.1796'], WORDS['chemistry.1797'], WORDS['chemistry.1798'], WORDS['chemistry.1799'], WORDS['chemistry.1800']);
  X('10', 'CC', WORDS['chemistry.1801'], WORDS['chemistry.1802'], WORDS['chemistry.1803'], WORDS['chemistry.1804'], WORDS['chemistry.1805'], WORDS['chemistry.1806'], WORDS['chemistry.1807']);
  X('10', 'MM', WORDS['chemistry.1808'], WORDS['chemistry.1809'], WORDS['chemistry.1810'], WORDS['chemistry.1811'], WORDS['chemistry.1812'], WORDS['chemistry.1813'], WORDS['chemistry.1814']);
  X('11', 'CC', WORDS['chemistry.1815'], WORDS['chemistry.1816'], WORDS['chemistry.1817'], WORDS['chemistry.1818'], WORDS['chemistry.1819'], WORDS['chemistry.1820'], WORDS['chemistry.1821']);
  X('12', 'CC', WORDS['chemistry.1822'], WORDS['chemistry.1823'], WORDS['chemistry.1824'], WORDS['chemistry.1825'], WORDS['chemistry.1826'], WORDS['chemistry.1827'], WORDS['chemistry.1828']);
  X('E', 'Chem', WORDS['chemistry.1829'], WORDS['chemistry.1830'], WORDS['chemistry.1831'], WORDS['chemistry.1832'], WORDS['chemistry.1833'], WORDS['chemistry.1834'], WORDS['chemistry.1835']);
  X('E', 'Chem', WORDS['chemistry.1836'], WORDS['chemistry.1837'], WORDS['chemistry.1838'], WORDS['chemistry.1839'], WORDS['chemistry.1840'], WORDS['chemistry.1841'], WORDS['chemistry.1842']);
  X('I', 'Chem', WORDS['chemistry.1843'], WORDS['chemistry.1844'], WORDS['chemistry.1845'], WORDS['chemistry.1846'], WORDS['chemistry.1847'], WORDS['chemistry.1848'], WORDS['chemistry.1849']);
  X('I', 'Chem', WORDS['chemistry.1850'], WORDS['chemistry.1851'], WORDS['chemistry.1852'], WORDS['chemistry.1853'], WORDS['chemistry.1854'], WORDS['chemistry.1855'], WORDS['chemistry.1856']);

  const NAMES = { MM: WORDS['chemistry.1857'], CC: WORDS['chemistry.1858'], Sys: WORDS['chemistry.1859'], Chem: 'Chemistry' };
  const LABS = {
    '10': { MM: ['materials', 'states', 'classify', 'atom', 'electrons', 'periodic', 'ionic', 'covalent', 'metallic', 'structures'], CC: ['reactions', 'balance', 'mole', 'solutions', 'iontests'], Sys: ['water'] },
    '11': { MM: ['shapes', 'imf', 'idealgas'], CC: ['mole', 'limiting', 'energychange', 'acids', 'titration', 'redox'], Sys: ['extraction'] },
    '12': { MM: ['organicnames', 'organicprops', 'organicreact', 'alcohols', 'polymers', 'imf'], CC: ['rate', 'equilibrium', 'kc', 'titration', 'ph', 'galvanic', 'electrolysis', 'balance', 'limiting', 'energychange', 'redox'], Sys: ['fertiliser'] }
  };
  window.GL_PAPERS = [
    { id: 'g10p2', grade: '10', name: 'Grade 10 Chemistry paper (CAPS and IEB content)', marks: 150, minutes: 120, split: { MM: 70, CC: 60, Sys: 20 } },
    { id: 'g11p2', grade: '11', name: 'Grade 11 Chemistry paper (CAPS and IEB content)', marks: 150, minutes: 180, split: { MM: 60, CC: 70, Sys: 20 } },
    { id: 'g12p2', grade: '12', name: 'Grade 12 Paper 2: Chemistry (CAPS and IEB content)', marks: 150, minutes: 180, split: { MM: 48, CC: 84, Sys: 18 } },
    { id: 'eg1', grade: 'E', name: 'EGCSE 6888 Paper 1, chemistry half', marks: 20, minutes: 30, split: { Chem: 20 } },
    { id: 'eg2', grade: 'E', name: 'EGCSE 6888 Paper 2, chemistry half', marks: 40, minutes: 38, split: { Chem: 40 } },
    { id: 'ig3', grade: 'I', name: 'IGCSE 0620 theory practice A (Paper 3 length)', marks: 80, minutes: 75, split: { Chem: 80 } },
    { id: 'ig4', grade: 'I', name: 'IGCSE 0620 theory practice B (Paper 4 length)', marks: 80, minutes: 75, split: { Chem: 80 } }];
  // pick parts that add up to the target exactly (or as near below as they can)
  function pick(pool, target) {
    const best = [[]]; pool.forEach(x => { for (let s = target; s >= x.p.m; s--) if (!best[s] && best[s - x.p.m]) best[s] = [...best[s - x.p.m], x]; });
    for (let s = target; s >= 0; s--) if (best[s]) return best[s];
  }
  const group = chosen => { const out = []; for (const x of chosen) { let q = out.find(o => o.id === x.q.id); if (!q) out.push(q = Object.assign({}, x.q, { parts: [] })); q.parts.push(x.p); } out.forEach((q, k) => q.parts = q.parts.map((p, i) => Object.assign({}, p, { n: 'Question ' + (k + 1) + '.' + (i + 1) }))); return out; };
  // a fixed shuffle: the same paper is the same every time, and two versions differ
  const mix = (list, seed) => list.map((x, i) => [((i + 1) * 2654435761 + seed * 40503) % 4294967291, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  window.GL_COMPOSE = (paper, version) => {
    const V = version || 1, lab = new Map(CL.labs.flatMap(l => l.q.map(q => [q.id, q])));
    const all = GL_NSC.flatMap(q => q.parts.map(p => ({ q, p, src: lab.get(p.src), long: extra.includes(q) })));
    // EGCSE and IGCSE papers of one syllabus draw from one pool, so a question does not appear twice in the set
    const taken = new Set(), idx = GL_PAPERS.indexOf(paper), before = paper.grade === 'E' || paper.grade === 'I' ? GL_PAPERS.slice(0, idx).filter(p => p.grade === paper.grade) : [];
    for (const p of before) GL_COMPOSE(p, V).forEach(q => q.parts.forEach(x => taken.add(x.src)));
    return group(Object.entries(paper.split).flatMap(([name, marks]) => {
      const exam = paper.grade === '12' ? ['10', '11', '12'] : [paper.grade], ids = (LABS[paper.grade] || {})[name];
      const fits = x => x.long ? x.q.grades[0] === paper.grade && (x.q.topic === name) : x.src && (!ids || ids.includes(x.src.lab)) && x.src.grades.some(g => exam.includes(g));
      const pool = all.filter(x => fits(x) && !taken.has(x.p.src));
      const got = pick([...mix(pool.filter(x => x.long), V), ...mix(pool.filter(x => !x.long), 7 * V + idx)], marks); got.forEach(x => taken.add(x.p.src)); return got;
    }));
  };
  window.GL_PAPER_TOPICS = NAMES;
})();
