// Missions of the showpiece labs (docs/MISSIONS.md). `solve` is what scripts/check_missions.cjs does to reach the goal.
MISSION.add('rivers', { goal: 'Stop the flood: get the peak flow to 60 m³/s or less.', reached: s => { const m = s.text.match(/Peak flow ([\d ,.]+) m³\/s/); return !!m && +m[1].replace(/[ ,]/g, '') <= 60 && s.v['rv-bank'] <= 60; }, solve: { 'rv-rain': 40 },
  ask: 'You pave more land. Does the flood peak come sooner or later?', options: ['Sooner', 'Later'], answer: 0, why: 'Water runs off hard ground quickly, so floods are higher and come sooner.' });
MISSION.add('southafrica', { goal: 'Read the table. Which of these places is the driest?', choose: ['Cape Town', 'Upington', 'Windhoek', 'Durban'], right: 1,
  ask: 'Which side of southern Africa is wetter?', options: ['East', 'West'], answer: 0, why: 'The warm Indian Ocean is on the east. The cold Benguela current is on the west.' });
