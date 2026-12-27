// The Adults course reuses questions on these skills.
(function (root) {
  const REUSE = new Set(["homepower.cost","homepower.power","homepower.safety","circuits.parallel","workpower.efficiency","fuelpower.sources","heatflow.insulate","motion.calc","newton.second","momentum.conserve","workpower.work","circular.motion","projectile.motion","waves.basic","refract.snell","doppler.effect","diffraction.gap","coulomb.force","coulomb.field","ohm.resistance","internalr.emf","induction.faraday","gaslaws.laws","heatcap.calc","engines.thermo","density.calc","photo.effect","halflife.calc","spectra.lines"]);
  root.PL.tech = (skill, list) => { if (REUSE.has(skill)) for (const q of list) if (q.skill === skill) q.grades.push('U'); };
})(typeof window !== 'undefined' ? window : globalThis);
