CL.lab({ id: 'diffusion', area: 'matter', title: 'Diffusion',
  about: 'Let two gases spread from the two ends of a tube. Where do they meet?',
  safety: 'Ammonia and hydrogen chloride are toxic and corrosive. Only a teacher does this, in a fume cupboard.', haz: ['ammonia gas', 'hydrogen chloride gas'],
  leaves: 'air in the tube slowing the gases; the ring forming a little off the simple prediction',
  in: [['L', 'Length of the tube in cm', 100, 10, 500, 10]],
  run: v => { const { f } = CL.u, r = Math.sqrt(36.5 / 17), d = v.L * r / (r + 1);
    return { say: ['Ammonia (M = 17) spreads ' + f(+r.toFixed(3)) + ' times as fast as hydrogen chloride (M = 36.5): rate goes as 1 ÷ √M.', 'A white ring of ammonium chloride forms about ' + f(+d.toFixed(1)) + ' cm from the ammonia end, nearer the acid end.'], svg: { box: [-8, -20, 108, 20], tall: 140, items: [['line', 0, -6, 100, -6, 'l'], ['line', 0, 6, 100, 6, 'l'], ...[2, 98].flatMap(x => [['circle', x, -2.5, 2.2, 's'], ['circle', x + 1, 2, 2.4, 's'], ['circle', x - 1, 1, 2, 's']]), ['line', d / v.L * 100, -6, d / v.L * 100, 6, 'a'], ['text', 0, 10, 'NH₃', 'start'], ['text', 100, 10, 'HCl', 'end'], ['text', d / v.L * 100, -14, 'ring']], alt: 'A tube with a white ring nearer the hydrogen chloride end' } };
  },
  steps: ['Diffusion is the spreading of particles from where they are crowded to where they are not.', 'It happens because particles move at random. It is evidence that they move.', 'Gases diffuse fastest, liquids slowly, solids hardly at all.', 'Lighter molecules move faster. Rate is proportional to 1 ÷ √(molecular mass).', 'Higher temperature makes diffusion faster.'],
  cp: [['Which gas diffuses fastest?', ['hydrogen, M = 2', 'oxygen, M = 32', 'carbon dioxide, M = 44', 'chlorine, M = 71']], ['Diffusion is evidence that particles', ['move', 'are all the same', 'have no mass', 'stand still']]],
  qs: ['diffusion.mass|E I|Which diffuses faster, ammonia (M = 17) or hydrogen chloride (M = 36.5)?|ammonia|It is lighter',
    'diffusion.mass|E I|Find √(36.5 ÷ 17) to 2 decimals.|1.47|36.5 ÷ 17 = 2.147;Take the square root',
    'diffusion.mass|E I|In the tube experiment, where does the white ring form?|nearer the hydrogen chloride end|Ammonia travels farther',
    'diffusion.mass|E I|How does warming change the rate of diffusion?|it gets faster|Particles move faster',
    'diffusion.mass|E I|Why does a smell reach across a room?|particles move at random|They spread out'] });
