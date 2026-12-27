PL.lab({ id: 'doppler', area: 'waves', title: 'The Doppler effect',
  about: 'A siren drives past. Hear how the pitch changes. See the same idea with starlight.',
  leaves: 'wind, and the angle when the source passes to one side',
  in: [['fs', 'Frequency of the source in Hz', 400, 20, 100000, 1], ['c', 'Speed of sound in m/s', 340, 300, 1600, 1], ['vs', 'Speed of the source in m/s', 20, 0, 250], ['sd', 'The source moves', ['towards the listener', 'away from the listener']], ['vl', 'Speed of the listener in m/s', 0, 0, 100], ['ld', 'The listener moves', ['towards the source', 'away from the source']]],
  run: v => { const { f, need } = PL.u, top = v.c + (v.ld.startsWith('towards') ? v.vl : -v.vl), bot = v.c + (v.sd.startsWith('towards') ? -v.vs : v.vs); need(bot > 0 && top > 0, 'These speeds must stay below the speed of sound.'); const fl = v.fs * top / bot;
    return { say: ['Frequency heard = ' + f(v.fs, 0) + ' × ' + f(top, 0) + ' ÷ ' + f(bot, 0) + ' = ' + f(fl, 1) + ' Hz.', Math.abs(fl - v.fs) < 1e-9 ? 'There is no change.' : fl > v.fs ? 'The pitch is higher: the waves reach the listener more often.' : 'The pitch is lower.', 'At steady speeds the heard frequency stays steady. It does not climb as the source gets nearer. It drops as it passes.', 'Light does this too. Light from far galaxies is shifted to red, so they are moving away.'],
      bars: { label: 'Frequency sent and frequency heard', cats: ['Source', 'Listener'], series: [{ name: 'Hz', values: [v.fs, fl] }] } };
  },
  steps: ['The Doppler effect is the change in observed frequency when a source and listener move relative to each other.', 'Moving towards each other: higher frequency. Moving apart: lower.', 'f_L = f_s (v ± v_L) ÷ (v ∓ v_s). Use the top signs for movement towards.', 'Doctors use ultrasound and the Doppler effect to measure blood flow and an unborn baby’s heartbeat.', 'Red shift of light from stars and galaxies is evidence that the universe is expanding.'],
  cp: [['An ambulance comes towards you. The siren sounds', ['higher', 'lower', 'the same', 'silent']], ['Red-shifted light from a galaxy shows that it is', ['moving away', 'coming closer', 'at rest', 'getting hotter']]],
  qs: ['doppler.effect|12|A 400 Hz siren moves towards you at 20 m/s. Sound travels at 340 m/s. Find the frequency you hear.|425 Hz|400 × 340 ÷ (340 − 20);400 × 340 ÷ 320',
    'doppler.effect|12|The same siren now moves away at 20 m/s. Find the frequency, to 1 decimal.|377.8 Hz|400 × 340 ÷ (340 + 20)',
    'doppler.effect|12|You drive at 34 m/s towards a still 500 Hz horn. Sound travels at 340 m/s. Find the frequency you hear.|550 Hz|500 × (340 + 34) ÷ 340',
    'doppler.effect|12|State the Doppler effect.|the change in observed frequency when source and listener move relative to each other|A change in the frequency detected;Caused by relative motion',
    'doppler.effect|12|What does red shift of galaxies tell us about the universe?|it is expanding|Most galaxies move away from us'] });
