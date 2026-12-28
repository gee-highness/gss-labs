PL.lab({ id: 'halflife', area: 'atom', title: 'Half-life',
  about: 'Throw dice as atoms. Draw the decay curve. Take away the background count.',
  safety: 'Radioactive sources are for trained adults only.',
  leaves: 'radioactive daughters that also decay',
  in: [['N0', 'Starting count rate (without background)', 800, 1, 1000000, 1], ['T', 'Half-life', 8, 0.001, 100000, 0.001], ['t', 'Time passed, in the same units', 24, 0, 1000000, 0.001], ['bg', 'Background count rate', 0, 0, 1000, 1], ['dice', 'Number of dice to throw', 100, 6, 1000, 1]],
  run: v => { const { f, range } = PL.u, left = v.N0 * 0.5 ** (v.t / v.T), n = v.t / v.T, ts = range(0, Math.max(5 * v.T, v.t), 60);
    // the same "random" throws every time, so a test can check them
    let seed = 1, alive = v.dice; const rows = [[0, alive]]; for (let k = 1; k <= 8 && alive; k++) { let d = 0; for (let i = 0; i < alive; i++) { seed = seed * 48271 % 2147483647; if (seed % 6 === 0) d++; } alive -= d; rows.push([k, alive]); }
    return { say: ['Half-lives passed: ' + f(n, 3) + '.', 'Count rate from the source = ' + f(v.N0, 0) + ' × ½^' + f(n, 3) + ' = ' + f(left, 3) + '.', 'A detector would read ' + f(left + v.bg, 3) + '. Take the background ' + f(v.bg, 0) + ' away before using the half-life.', 'Dice: each die showing a six has “decayed”. You cannot say which die goes next, but many dice fall in a smooth pattern. About half are gone after 4 throws.'],
      line: { series: [{ name: 'Count rate from the source', xs: ts, ys: ts.map(t => v.N0 * 0.5 ** (t / v.T)) }], o: { xlabel: 'Time', label: 'Count rate against time', ymin: 0 } }, table: { head: ['Throw', 'Dice left'], rows } };
  },
  steps: ['Radioactive decay is random. No one can say which nucleus will decay next.', 'Half-life is the time for half the nuclei (or the count rate) to fall to half.', 'After n half-lives the amount left is the start × (½)ⁿ.', 'Take the background count away before you read a half-life from data.', 'Carbon-14, with a half-life of about 5 700 years, is used to date old bone and wood.'],
  cp: [['After two half-lives the amount left is', ['one quarter', 'one half', 'nothing', 'one third']], ['Background radiation must be', ['taken away from the reading', 'added to the reading', 'doubled', 'ignored always']]],
  qs: ['halflife.calc|E I|A count rate of 800 per second falls with a half-life of 8 days. Find it after 24 days.|100|3 half-lives;800 → 400 → 200 → 100',
    'halflife.calc|E I|A count rate drops from 640 to 80 in 30 minutes. Find the half-life.|10 minutes|640 → 320 → 160 → 80 is 3 half-lives;30 ÷ 3',
    'halflife.calc|E I|A detector reads 90 with a background of 10. After one half-life what does it read?|50|Source rate is 80;Half is 40, plus 10',
    'halflife.calc|E I|Define half-life.|the time for half of the radioactive nuclei to decay|It is a time;Half of the sample decays',
    'halflife.calc|E I|A half-life is 6 hours. What fraction is left after 18 hours?|1/8|3 half-lives;½ × ½ × ½'] });
