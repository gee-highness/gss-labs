// The Adults course reuses questions on these skills.
(function (root) {
  const REUSE = new Set(["water.clean","corrosion.protect","atom.isotope","electrons.orbital","shapes.shape","imf.type","ionic.lattice","mole.mass","mole.gas","limiting.limit","titration.calc","energychange.bond","rate.factor","equilibrium.shift","kc.calc","idealgas.law","acids.theory","ph.scale","redox.define","galvanic.emf","electrolysis.split","organicnames.name","organicreact.type","alcohols.make","polymers.join"]);
  root.CL.tech = (skill, list) => { if (REUSE.has(skill)) for (const q of list) if (q.skill === skill) q.grades.push('U'); };
})(typeof window !== 'undefined' ? window : globalThis);
