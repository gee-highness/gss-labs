(function () {
  const { h } = window.GEO, M = window.GEO_MODEL;
  geoExtend('fieldwork', {
    title: 'Sampling and methods',
    model: body => {
      body.append(h('p', {}, 'A stratified sample takes the same share from each group. Type the size of two groups and the sample you can manage.'));
      geoCalc(body, [['fws-a', 'People in group 1', 600, 0, 1000000, 1], ['fws-b', 'People in group 2', 400, 0, 1000000, 1], ['fws-n', 'Sample size', 50, 0, 10000, 1]], (a, b, n) => { if (n > a + b) return 'The sample cannot be larger than the two groups together.'; const [p, q] = M.strata([a, b], n); return `Ask ${p} from group 1 and ${q} from group 2.`; });
    },
    cards: [
      ['From question to aim', ['The aim says what you want to find out.', 'A hypothesis is a statement you can test with data.', 'You accept or reject it from the data. One small study does not prove it for every place.']],
      ['Primary and secondary data', ['Primary data is collected by you: counts, measurements, observation, interview or questionnaire.', 'Secondary data was collected by someone else: census tables, maps, reports.']],
      ['Three ways to sample', ['Random: every person or point has an equal chance, using random numbers.', 'Systematic: take them at equal steps, such as every tenth house or every 5 m.', 'Stratified: take from each group in proportion to its size.']],
      ['Methods', ['Observation: watch and record, for example with a tally or a field sketch.', 'Interview: talk to a person and ask follow-up questions.', 'Questionnaire: the same written questions for many people. Keep them short and fair.']],
      ['Limitations and safety', ['Limitations are weaknesses of the method, such as a small sample or one day only.', 'Work in pairs, tell an adult where you are, ask permission and keep answers private.']]
    ],
    lesson: { title: 'Planning fieldwork', both: 1, notes: ['Aim, hypothesis, data, analysis, conclusion.', 'Random, systematic and stratified sampling.', 'Say the limitations honestly.'], quiz: [['Every tenth house is', 'systematic sampling', ['random sampling', 'stratified sampling', 'secondary data']], ['A census table is', 'secondary data', ['primary data', 'an interview', 'a sample frame only']], ['A statement to be tested is', 'a hypothesis', ['a limitation', 'a conclusion', 'a questionnaire']]] },
    exams: [
      ['x-fw1', 3, ['EG Research methods'], 'Primary and secondary', 'Define primary and secondary data and give one example of each for a river study.', ['Primary is collected by the researcher; secondary by others (1)', 'Primary example: measured width, depth or speed (1)', 'Secondary example: rainfall records or an old map (1)']],
      ['x-fw2', 4, ['EG Research methods', 'IG Geographical skills and investigation'], 'Stratified sample', 'A school has 300 girls and 200 boys. Work out a stratified sample of 40 and say why it is used.', ['Total 500 (1)', '24 girls (1)', '16 boys (1)', 'Each group is represented in proportion (1)']],
      ['x-fw3', 3, ['EG Research methods'], 'Planning', 'For a study of litter near a market, write an aim, a hypothesis and one limitation.', ['A clear aim (1)', 'A testable hypothesis, such as more litter near stalls (1)', 'A limitation of the method, such as one day only (1)']],
      ['x-fw4', 3, ['IG Geographical skills and investigation'], 'Sampling', 'Describe random, systematic and stratified sampling.', ['Random: equal chance for each (1)', 'Systematic: equal steps (1)', 'Stratified: in proportion from each group (1)']]
    ]
  });
})();
