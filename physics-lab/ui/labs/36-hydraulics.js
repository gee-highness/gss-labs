PL.lab({ id: 'hydraulics', area: 'mech', title: 'Pressure and hydraulics',
  about: 'Stand on snow, dive in a dam, lift a car with a small piston, or drop a ball in oil.',
  leaves: 'the weight of the pistons and any leaks',
  in: [['what', 'Try', ['boots or skis', 'dive in a dam', 'hydraulic jack', 'thick and thin liquids']], ['F', 'Force in N', 100, 0, 1000000, 1], ['A', 'Area in m²', 0.01, 0.0001, 100, 0.0001], ['h', 'Depth of water in m', 10, 0, 11000, 0.1], ['A2', 'Area of the big piston in m²', 0.5, 0.001, 100, 0.001], ['liq', 'Liquid', ['water', 'motor oil', 'honey']]],
  only: { F: ['boots or skis', 'hydraulic jack'], A: ['boots or skis', 'hydraulic jack'], h: ['dive in a dam'], A2: ['hydraulic jack'], liq: ['thick and thin liquids'] },
  run: v => { const { f } = PL.u;
    if (v.what === 'dive in a dam') { const p = 1000 * 9.8 * v.h; return { say: ['Water pressure p = ρgh = 1 000 × 9.8 × ' + f(v.h, 1) + ' = ' + f(p, 0) + ' Pa.', 'With air pressure (about 101 300 Pa) the total is ' + f(p + 101300, 0) + ' Pa.', 'It depends on depth, not on how wide the dam is.'] }; }
    if (v.what === 'thick and thin liquids') { const eta = { water: 0.001, 'motor oil': 0.2, honey: 10 }[v.liq]; return { say: ['Viscosity of ' + v.liq + ' is roughly ' + eta + ' Pa·s.', 'A liquid with higher viscosity flows more slowly and slows a falling ball more.', 'Engine oil must be thin enough to flow when cold and thick enough to protect when hot. Heating a liquid lowers its viscosity.'] }; }
    const p = v.F / v.A;
    if (v.what === 'hydraulic jack') return { say: ['Pressure = F ÷ A = ' + f(p, 1) + ' Pa. It is passed to the whole liquid.', 'Force on the big piston = p × A₂ = ' + f(p * v.A2, 1) + ' N.', 'The big piston moves less than the small one: the work in equals the work out.'] };
    return { say: ['Pressure = F ÷ A = ' + f(p, 1) + ' Pa.', 'A larger area gives a smaller pressure: skis do not sink in snow. A sharp knife has a tiny area, so a large pressure.'] };
  },
  steps: ['Pressure is force on each square metre: p = F ÷ A, in pascals.', 'In a liquid at depth h, p = ρgh. Thrust is the force a liquid at rest puts on a surface.', 'Pressure in a liquid acts in all directions.', 'Pressure applied to an enclosed liquid is passed on everywhere (Pascal). Small force on a small piston gives a large force on a large one.', 'Viscosity is a liquid’s resistance to flowing.'],
  cp: [['Water pressure in a dam is greatest', ['at the bottom', 'at the top', 'in the middle', 'the same everywhere']], ['Wide tyres on soft ground', ['lower the pressure', 'raise the pressure', 'raise the weight', 'do nothing']]],
  qs: ['hydraulics.pressure|12 I|Find the water pressure 10 m deep. Use ρ = 1 000 kg/m³ and g = 9.8 m/s².|98000 Pa|p = ρgh;1 000 × 9.8 × 10',
    'hydraulics.pressure|12 I|100 N acts on a piston of 0.01 m². A second piston has 0.5 m². Find the force on it.|5000 N|p = 10 000 Pa;10 000 × 0.5',
    'hydraulics.pressure|12 I|A 600 N person stands on 0.03 m². Find the pressure.|20000 Pa|600 ÷ 0.03',
    'hydraulics.viscosity|12|Define viscosity.|the resistance of a fluid to flow|Layers rub;It opposes relative motion',
    'hydraulics.viscosity|12|What happens to the viscosity of oil when it is heated?|it decreases|It flows more easily'] });
