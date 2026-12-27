PL.lab({ id: 'cells', area: 'elec', title: 'Making a cell',
  about: 'Push zinc and copper into a lemon. Then join cells.',
  safety: 'Never cut open a battery. Do not eat fruit used in the experiment.',
  leaves: 'the cell’s own resistance, so real lemon cells give very little current',
  in: [['what', 'Build', ['lemon cell', 'a row of 1.5 V cells']], ['n', 'Number of cells in the row', 3, 1, 12, 1], ['turned', 'Number turned the wrong way', 0, 0, 6, 1]],
  only: { n: ['a row of 1.5 V cells'], turned: ['a row of 1.5 V cells'] },
  run: v => { const { f, need } = PL.u;
    if (v.what === 'lemon cell') return { say: ['Zinc and copper in lemon juice make about 0.9 V.', 'Zinc is used up and pushes electrons through the wire to the copper.', 'The fruit is not the source of energy. It is the chemicals, mostly the zinc.'] };
    need(v.turned <= v.n, 'You cannot turn more cells than you have.'); const V = 1.5 * (v.n - 2 * v.turned);
    return { say: ['Cells in series add their voltages: ' + f(v.n - v.turned, 0) + ' forwards and ' + f(v.turned, 0) + ' backwards give ' + f(Math.abs(V), 1) + ' V' + (V < 0 ? ', the other way round.' : '.'), 'A battery is a group of cells joined together.'] };
  },
  steps: ['A cell stores energy as chemicals. When the circuit is closed, the chemicals react and push charge round.', 'A simple cell has two different metals in a liquid that conducts.', 'Cells in series add their voltages. One turned round takes its voltage away.', 'A battery is several cells.', 'Used batteries hold chemicals. Put them in the right bin.'],
  cp: [['Three 1.5 V cells in a row, all the same way, give', ['4.5 V', '1.5 V', '3 V', '0.5 V']], ['A battery is', ['a group of cells', 'one wire', 'a lamp', 'a switch']]],
  qs: ['cells.series|9|Find the voltage of three 1.5 V cells in series.|4.5 V|Add them;3 × 1.5',
    'cells.series|9|Two 1.5 V cells face opposite ways in a row. Find the total.|0 V|They cancel',
    'cells.series|9|What energy store does a cell use?|chemical|The chemicals react',
    'cells.series|9|What must a simple cell have, besides a liquid that conducts?|two different metals|Such as zinc and copper;One gives electrons'] });
