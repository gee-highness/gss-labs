// Technical Mathematics reuses CAPS questions on the same skill: those up to that grade, or all of them if there are none.
(function (root) {
  const REUSE = {"realnums":[10,11],"round":[10],"indexfrac":[10,11],"expand":[10],"factorcubes":[10],"algfrac":[10],"quadratic":[10],"inequality":[10],"simul":[10],"subject":[10],"trigratio":[10],"trigspecial":[10],"trigquad":[10],"trigsolve":[10,11],"parabola":[10,11],"hyperbola":[10],"trigraph":[10,11],"parallel":[10],"midpointthm":[10],"quads":[10],"distance":[10],"perp":[10],"growth":[10],"solidsvol":[10,11,12],"surds":[11],"logs":[11,12],"quadineq":[11],"simulquad":[11],"nature":[11],"lineeq2":[11],"incline":[11],"avggrad":[11],"circle":[11],"tangent":[11],"trigid":[11,12],"reduction":[11],"sinecos":[11],"decay":[11],"effective":[11,12],"inverse":[12],"cubic":[12],"factorthm":[12],"limits":[12],"deriv":[12],"tangentline":[12],"optimise":[12],"circleeq":[12],"proportional":[12],"congruent":[12],"trigeq":[12],"trig3d":[12],"findn":[12],"annuity":[12]};
  root.ML.tech = (skill, list) => { for (const g of REUSE[skill] || []) {
    const near = list.filter(q => q.skill === skill && q.grades.some(x => x === 'E' || x === 'I' || +x <= g)), use = near.length ? near : list.filter(q => q.skill === skill);
    for (const q of use) q.grades.push('T' + g);
  } };
})(typeof window !== 'undefined' ? window : globalThis);
