(function () {
  const M = window.GEO_MODEL;
  geoLab('pandemics', 'HIV and other pandemics', { eswatini: 'population: pandemics, HIV and AIDS', caps: 'population geography: HIV and AIDS and health' }, geoUnit('pandemics', {
    intro: 'See how an outbreak spreads, and what stops it. This simple model is for diseases people recover from, not for HIV.',
    model: body => geoCalc(body, [['pa-r', 'People each case infects at the start (R0)', 3, 0, 20], ['pa-v', 'Share already immune (%)', 0, 0, 100], ['pa-d', 'Days a person can infect others', 7, 1, 60]], (r, v, d) => { const eff = r * (1 - v / 100), x = M.sir(eff, 365, d); return [`Spread now: each case infects about ${eff.toFixed(2)} others.`, eff <= 1 ? 'The outbreak dies out.' : `At the peak about ${(x.peak * 100 * (1 - v / 100)).toFixed(0)}% are ill at once.`, `Immune share needed to stop it: ${(M.herd(r) * 100).toFixed(1)}%.`]; }),
    cards: [
      ["Prevention in Eswatini", ["Abstaining from sex, using condoms, voluntary medical circumcision, and voluntary counselling and testing all help.", "Neighbourhood care points feed and care for orphans and vulnerable children.", "Government and non-government groups run education and treatment."]],
      ['Words', ['An epidemic is a sharp rise of a disease. A pandemic is an epidemic over many countries.', 'Covid-19, caused by a coronavirus, was a pandemic from 2020.', 'The Black Death, a plague, killed a large share of Europe in the 1340s.']],
      ['HIV', ['HIV is a virus that attacks the immune system. AIDS is the late stage.', 'Transmission means how it spreads: through unprotected sex, or infected blood or needles. A mother can pass it on at birth or in breast milk.', 'It does not spread by touching, sharing food or mosquitoes.', 'Prevention: condoms, testing, treatment, clean needles and medicine for mothers and babies.', 'With treatment and an undetectable viral load it is not passed on through sex. There is no cure yet, but treatment gives long life.']],
      ['TB and malaria', ['TB spreads through the air and can be cured with a full course of medicine. It is common with HIV.', 'Malaria is spread by mosquitoes in warm, wet areas, including parts of Eswatini’s Lowveld. Nets and spraying help.']],
      ['Effects in southern Africa', ['Southern Africa has the world’s highest infection rates. In Eswatini about a quarter of adults live with HIV (UNAIDS, early 2020s).', 'Economic effects: a smaller labour force, lost income and higher health costs.', 'Social effects: orphans, child-headed families, stigma and pressure on grandparents.', 'Effect on the population pyramid: fewer adults of working age than expected, and fewer births.', 'Treatment has greatly cut deaths since the mid 2000s.']]
    ],
    cardsTitle: 'What to know',
    source: 'SIR model (Kermack and McKendrick, 1927). HIV figures: UNAIDS; check the latest year. This is not medical advice: ask a clinic.',
    check: [['A pandemic is', ['an epidemic across many countries', 'any cold', 'a disease of animals only', 'one case']], ['HIV spreads through', ['infected blood and unprotected sex', 'shaking hands', 'mosquitoes', 'sharing plates']]],
    lesson: { title: 'Pandemics and HIV', both: 1, notes: ['HIV is the virus; AIDS the late stage.', 'Treatment keeps people well.', 'Effects reach families, work and pyramids.'], quiz: [['TB spreads mainly through', 'the air', ['food', 'mosquitoes', 'touch']], ['A home led by a child is', 'child-headed', ['nuclear', 'extended', 'urban']], ['If R0 is below 1 an outbreak', 'dies out', ['grows fast', 'stays for ever', 'doubles']]] },
    exams: [
      ['x-pa1', 4, ['EG Pandemics, HIV and AIDS'], 'Spread and prevention', 'Give two ways HIV spreads and two ways to prevent it.', ['Unprotected sex (1)', 'Infected blood, needles, or mother to baby (1)', 'Condoms or testing (1)', 'Treatment or prevention of mother-to-child spread (1)']],
      ['x-pa2', 3, ['EG Pandemics, HIV and AIDS'], 'Pandemic', 'Define pandemic and give two examples.', ['A disease spread over many countries (1)', 'Covid-19 (1)', 'HIV or the Black Death (1)']],
      ['x-pa3', 3, ['EG Pandemics, HIV and AIDS', 'C10 HIV and AIDS'], 'Families and work', 'Explain two social effects and one economic effect of HIV and AIDS.', ['Orphans or child-headed families (1)', 'Stigma or pressure on carers (1)', 'Smaller labour force or lost income (1)']],
      ['x-pa4', 3, ['C10 HIV and AIDS'], 'Pyramid', 'Describe how AIDS deaths without treatment change a population pyramid.', ['Fewer young and middle-aged adults (1)', 'Women affected from a young age (1)', 'Fewer children born, narrowing the base (1)']],
      ['x-pa5', 3, ['C10 HIV and AIDS'], 'Rates', 'Why are infection rates and treatment both important to planners?', ['Rates show where need is greatest (1)', 'Treatment lowers deaths and spread (1)', 'Planners budget clinics and support (1)']]
    ]
  }));
})();
