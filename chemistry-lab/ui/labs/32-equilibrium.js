CL.lab({ id: 'equilibrium', area: 'react', title: 'Reversible reactions',
  about: 'Disturb a balanced reaction: 2SO₂ + O₂ ⇌ 2SO₃. Guess which way it shifts, then run.',
  safety: 'This reaction is run in industry only. Sulfur dioxide is poisonous.', haz: ['sulfur dioxide'],
  leaves: 'how fast the new balance is reached; the numbers (it shows direction only)',
  in: [['what', 'Change', ['add SO₂', 'remove SO₃', 'raise the pressure', 'raise the temperature', 'add a catalyst', 'lower the temperature', 'lower the pressure']]],
  run: v => { const R = { 'add SO₂': [1, 'The system uses up some of the added SO₂.', 'same'], 'remove SO₃': [1, 'The system makes more SO₃ to replace it.', 'same'], 'raise the pressure': [1, 'The side with fewer gas molecules is favoured: 2 on the right, 3 on the left.', 'same'], 'lower the pressure': [-1, 'The side with more gas molecules is favoured: 3 on the left.', 'same'], 'raise the temperature': [-1, 'The forward reaction gives out heat, so more heat favours the reverse, which takes heat in.', 'smaller'], 'lower the temperature': [1, 'The forward reaction gives out heat, so cooling favours it.', 'larger'], 'add a catalyst': [0, 'Both directions speed up equally.', 'same'] }[v.what];
    const [d, why, K] = R;
    return { say: [(d > 0 ? 'Shifts right: more SO₃.' : d < 0 ? 'Shifts left: less SO₃.' : 'No shift: the same amounts, reached sooner.') + ' ' + why, 'The equilibrium constant Kc stays ' + (K === 'same' ? 'the same.' : 'no longer the same: it gets ' + K + '.')] };
  },
  steps: ['A reversible reaction goes both ways. It is shown with ⇌.', 'In a closed system the two rates become equal. This is dynamic equilibrium: both reactions go on, and the amounts stay steady.', 'An open system lets substances out, so equilibrium is not reached.', 'Le Chatelier’s principle: if a system at equilibrium is disturbed, it shifts to reduce the disturbance.', 'Adding a reactant shifts right. More pressure favours the side with fewer gas molecules. Heating favours the endothermic direction.', 'Only temperature changes Kc. A catalyst shifts nothing.'],
  cp: [['At dynamic equilibrium', ['both reactions go on at equal rates', 'both reactions have stopped', 'only products remain', 'the amounts must be equal']], ['Adding a catalyst to a system at equilibrium', ['does not shift it', 'shifts it right', 'shifts it left', 'changes Kc']]],
  qs: ['equilibrium.idea|12|What is a system called when no substances can get in or out?|closed system|Equilibrium needs it',
    'equilibrium.idea|12|At equilibrium, how do the forward and reverse rates compare?|they are equal|So the amounts stay steady',
    'equilibrium.idea|12|Which symbol shows that a reaction is reversible?|⇌|Two half arrows',
    'equilibrium.shift|12 I|For N₂ + 3H₂ ⇌ 2NH₃, which way does higher pressure shift it?|right|4 gas molecules become 2',
    'equilibrium.shift|12 I|The forward reaction is exothermic. Which way does heating shift it?|left|The reverse takes in heat',
    'equilibrium.shift|12 I|What is the one change that alters Kc?|temperature|Other changes only move the amounts',
    'equilibrium.shift|12 I|A reactant is added at equilibrium. Which way does the system shift?|right|It uses up some of what was added'] });
