CL.lab({ id: 'reactivity', area: 'metal', title: 'The reactivity series',
  about: 'Drop a metal into water, acid, or a solution of another metal. See what happens.',
  safety: 'Potassium, sodium and calcium react violently. Only a teacher handles the first two, behind a screen.', haz: ['potassium', 'sodium', 'hydrochloric acid', 'copper sulfate', 'hydrogen'],
  leaves: 'oxide coats (aluminium looks unreactive because of one); speed in numbers',
  in: [['m', 'Metal', ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'zinc', 'iron', 'copper', 'silver', 'gold']], ['into', 'Put it into', ['cold water', 'dilute acid', 'potassium salt solution', 'magnesium salt solution', 'zinc salt solution', 'iron(II) salt solution', 'copper(II) salt solution', 'silver nitrate solution']]],
  run: v => { const S = ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'zinc', 'iron', 'hydrogen', 'copper', 'silver', 'gold'], i = S.indexOf(v.m); let say;
    if (v.into === 'cold water') say = i <= 2 ? ['Reacts, giving hydrogen and an alkaline hydroxide.', ['Very fast: it moves, melts and the hydrogen burns lilac.', 'Fast: it melts into a ball and fizzes.', 'Steady bubbles.'][i]] : i === 3 ? ['Very slow with cold water. With steam it burns to magnesium oxide and hydrogen.'] : i <= 6 ? ['No clear reaction in cold water. Hot metal reacts with steam.'] : ['No reaction.'];
    else if (v.into === 'dilute acid') say = i <= 1 ? ['Dangerously violent. This is never done in school.'] : i < 7 ? ['Reacts, giving a salt and hydrogen. The higher in the series, the faster.'] : ['No reaction: it is below hydrogen.'];
    else { const other = v.into.startsWith('silver') ? 'silver' : v.into.split(/[ (]/)[0], j = S.indexOf(other);
      if (i <= 2) say = ['It reacts with the water in the solution first, so this is not a fair displacement test.'];
      else say = i < j ? [v.m + ' is more reactive than ' + other + ', so it pushes ' + other + ' out of the solution.'] : [v.m + ' is not more reactive than ' + other + ', so nothing is displaced.']; }
    return { say, table: { head: ['Most reactive at the top'], rows: S.map(m => [m === v.m ? '▶ ' + m : m]) } };
  },
  steps: ['Metals can be listed by how readily they react: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, (hydrogen), copper, silver, gold.', 'Metals near the top react with cold water. Those above hydrogen react with dilute acid.', 'A more reactive metal pushes a less reactive one out of its salt solution. This is displacement, a redox reaction.', 'Aluminium has a thin oxide coat that hides how reactive it is.', 'The series decides how a metal is got from its ore.'],
  cp: [['Which metal does not react with dilute acid?', ['copper', 'zinc', 'magnesium', 'iron']], ['Zinc in copper(II) sulfate solution', ['gets a coat of copper', 'does nothing', 'gives oxygen', 'turns into gold']]],
  qs: ['reactivity.series|E I|Which is more reactive, iron or copper?|iron|Iron displaces copper',
    'reactivity.series|E I|Name the most reactive metal in this list: zinc, sodium, silver.|sodium|It is near the top',
    'reactivity.series|E I|A metal does not react with acid. Is it above or below hydrogen?|below|Only metals above give hydrogen',
    'reactivity.react|E I|Name the gas made when calcium meets water.|hydrogen|Calcium hydroxide also forms',
    'reactivity.react|E I|What is seen when zinc is put in copper(II) sulfate solution?|a brown coat of copper|The blue colour fades',
    'reactivity.react|E I|Name the oxide formed when magnesium burns in steam.|magnesium oxide|Hydrogen forms too'] });
