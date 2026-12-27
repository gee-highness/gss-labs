// Technical and Additional (A) Mathematics reuse questions on the same skill: those up to that grade, or all of them if there are none.
(function (root) {
  const REUSE = {"realnums":[10,11],"round":[10],"indexfrac":[10,11],"expand":[10],"factorcubes":[10],"algfrac":[10],"quadratic":[10],"inequality":[10],"simul":[10],"subject":[10],"trigratio":[10],"trigspecial":[10],"trigquad":[10],"trigsolve":[10,11],"parabola":[10,11,"A"],"hyperbola":[10],"trigraph":[10,11,"A"],"parallel":[10],"midpointthm":[10],"quads":[10],"distance":[10],"perp":[10,"A"],"growth":[10],"solidsvol":[10,11,12],"surds":[11],"logs":[11,12,"A"],"quadineq":[11,"A"],"simulquad":[11,"A"],"nature":[11,"A"],"lineeq2":[11,"A"],"incline":[11],"avggrad":[11],"circle":[11],"tangent":[11],"trigid":[11,12,"A"],"reduction":[11],"sinecos":[11],"decay":[11],"effective":[11,12],"inverse":[12,"A"],"cubic":[12,"A"],"factorthm":[12,"A"],"limits":[12],"deriv":[12,"A"],"tangentline":[12],"optimise":[12,"A"],"circleeq":[12,"A"],"proportional":[12],"congruent":[12],"trigeq":[12,"A"],"trig3d":[12],"findn":[12],"annuity":[12],"composite":["A"],"expeq":["A"],"tmradian":["A"],"tmarc":["A"],"counting":["A"],"arith":["A"],"geom":["A"],"vector":["A"]};
  root.ML.tech = (skill, list) => { for (const g of REUSE[skill] || []) {
    const near = list.filter(q => q.skill === skill && q.grades.some(x => x === 'E' || x === 'I' || +x <= g)), use = near.length ? near : list.filter(q => q.skill === skill);
    for (const q of use) q.grades.push(g === 'A' ? 'A' : 'T' + g);
  } };
})(typeof window !== 'undefined' ? window : globalThis);
