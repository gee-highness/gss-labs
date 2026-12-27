PL.lab({ id: 'density', area: 'mech', title: 'Density, floating and sinking',
  about: 'Weigh a block and find its volume by displacement. Will it float?',
  leaves: 'water soaking into the block and surface tension',
  in: [['m', 'Mass in g', 54, 0.1, 100000, 0.1], ['v1', 'Water level before, in cm³', 50, 0, 100000, 0.1], ['v2', 'Water level with the block under, in cm³', 70, 0, 100000, 0.1], ['liq', 'Liquid to try it in', ['water', 'sea water', 'cooking oil', 'mercury']]],
  run: v => { const { f, need } = PL.u, V = v.v2 - v.v1; need(V > 0, 'The level must rise when the block goes under.'); const d = v.m / V, L = { water: 1, 'sea water': 1.03, 'cooking oil': 0.92, mercury: 13.6 }[v.liq];
    return { say: ['Volume = ' + f(v.v2, 1) + ' − ' + f(v.v1, 1) + ' = ' + f(V, 2) + ' cm³.', 'Density = mass ÷ volume = ' + f(d, 2) + ' g/cm³ = ' + f(d * 1000, 0) + ' kg/m³.', d < L ? 'It floats in ' + v.liq + ' (' + L + ' g/cm³). About ' + f(d / L * 100, 1) + '% of it is under the surface.' : d > L ? 'It sinks in ' + v.liq + ' (' + L + ' g/cm³).' : 'It has the same density as the ' + v.liq + ', so it neither rises nor sinks.'] };
  },
  steps: ['Density is the mass in each unit of volume: ρ = m ÷ V.', 'Units: g/cm³ or kg/m³. 1 g/cm³ = 1 000 kg/m³.', 'For an odd shape, find the volume by the water it pushes aside.', 'A thing floats if its average density is less than the liquid’s. A steel ship is mostly air inside, so it floats.', 'A less dense liquid floats on a denser one if they do not mix.'],
  cp: [['An object sinks in water if its density is', ['more than 1 g/cm³', 'less than 1 g/cm³', 'exactly zero', 'the same as air']], ['A hollow steel ship floats because', ['its average density is less than water', 'steel is lighter than water', 'it moves fast', 'water is solid under it']]],
  qs: ['density.calc|E|A block of 54 g has a volume of 20 cm³. Find its density.|2.7 g/cm³|ρ = m ÷ V;54 ÷ 20',
    'density.calc|E|A liquid of 800 kg/m³ fills 0.5 m³. Find its mass.|400 kg|m = ρV;800 × 0.5',
    'density.calc|E|Water rises from 40 cm³ to 65 cm³ when a stone goes in. Find the volume of the stone.|25 cm³|65 − 40',
    'density.float|I|Oil of density 0.92 g/cm³ and water do not mix. Which floats on top?|oil|It is less dense',
    'density.float|I|Will a block of density 0.6 g/cm³ float in water?|yes|0.6 is less than 1',
    'density.float|I|Define density.|mass per unit volume|Mass;Divided by volume'] });
