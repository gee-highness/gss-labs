PL.lab({ id: 'lens', area: 'waves', title: 'Lenses, eye and camera',
  about: 'Move a candle in front of a lens. Find the image. Then fix long and short sight.',
  safety: 'Never look at the Sun through a lens. It can blind you and start fires.',
  leaves: 'the thickness of the lens and coloured edges on real images',
  in: [['what', 'Look at', ['candle and lens', 'the eye']], ['type', 'Lens', ['converging', 'diverging']], ['F', 'Focal length in cm', 10, 1, 200, 0.5], ['u', 'Object distance in cm', 30, 1, 1000, 0.5], ['sight', 'Eyesight', ['normal', 'short sight', 'long sight']]],
  only: { type: ['candle and lens'], F: ['candle and lens'], u: ['candle and lens'], sight: ['the eye'] },
  run: v => { const { f } = PL.u;
    if (v.what === 'the eye') return { say: { normal: ['The cornea and lens focus light on the retina. The eye lens gets fatter to see near things.'], 'short sight': ['Far things focus in front of the retina. The eyeball is too long or the lens too strong.', 'A diverging lens in glasses moves the focus back on to the retina.'], 'long sight': ['Near things would focus behind the retina. The eyeball is too short or the lens too weak.', 'A converging lens in glasses moves the focus forward on to the retina.'] }[v.sight] };
    const F = v.type === 'converging' ? v.F : -v.F, inv = 1 / F - 1 / v.u;
    if (Math.abs(inv) < 1e-12) return { say: ['The object is at the focal point. The rays leave side by side, so there is no image at any distance.'] };
    const d = 1 / inv, m = -d / v.u, real = d > 0, size = Math.abs(Math.abs(m) - 1) < 1e-9 ? 'the same size' : Math.abs(m) > 1 ? 'enlarged' : 'diminished', hi = 3, W = Math.max(v.u, Math.abs(d), Math.abs(F)) * 1.15, H = Math.max(4, Math.abs(m) * hi) * 1.3;
    return { say: ['1/f = 1/u + 1/v gives image distance v = ' + f(d, 2) + ' cm.', 'The image is ' + (real ? 'real, upside down' : 'virtual, upright') + ' and ' + size + '. Magnification = ' + f(Math.abs(m), 2) + '.', real ? 'You can catch it on a screen, on the far side of the lens.' : 'It is on the same side as the object. No screen can catch it.'],
      svg: { box: [-W, -H, W, H], tall: 280, alt: 'Object, lens and image with two rays', items: [['line', -W, 0, W, 0, 'x'], ['line', 0, -H * 0.9, 0, H * 0.9, 'a'], ['line', -v.u, 0, -v.u, hi, 'l'], ['text', -v.u, -H * 0.15, 'object'], ['line', d, 0, d, m * hi, 'd'], ['text', d, H * 0.8, 'image'], ['dot', Math.abs(F), 0], ['dot', -Math.abs(F), 0], ['line', -v.u, hi, 0, hi, 'l'], ['line', 0, hi, W, hi - hi * W / F, 'l'], ['line', -v.u, hi, W, -hi * W / v.u, 'l'], ...(real ? [] : [['line', 0, hi, d, m * hi, 'd'], ['line', -v.u, hi, d, m * hi, 'd']])] } };
  },
  steps: ['A converging (convex) lens is thicker in the middle. Rays parallel to the axis meet at its focal point.', 'A diverging (concave) lens spreads rays. They seem to come from its focal point.', 'A ray through the centre of a thin lens goes straight on.', '1/f = 1/u + 1/v. A negative v means a virtual image.', 'An object inside the focal length of a converging lens gives an enlarged virtual image: a magnifying glass.', 'Short sight is corrected with a diverging lens, long sight with a converging lens.'],
  cp: [['An image you can catch on a screen is', ['real', 'virtual', 'upright', 'imaginary']], ['Short sight is corrected with a', ['diverging lens', 'converging lens', 'plane mirror', 'prism']]],
  qs: ['lens.images|8 12 E I|An object is 30 cm from a converging lens of focal length 10 cm. Find the image distance.|15 cm|1/v = 1/10 − 1/30;1/v = 2/30',
    'lens.images|8 12 E I|What kind of lens is thicker in the middle?|converging lens|It brings rays together',
    'lens.images|8 12 E I|An object is inside the focal length of a converging lens. Is the image real or virtual?|virtual|The rays still spread after the lens',
    'lens.images|8 12 E I|State one use of a converging lens.|magnifying glass|Name a device that uses it',
    'lens.images|8 12 E I|An image is 6 cm tall and the object is 2 cm tall. Find the magnification.|3|image height ÷ object height;6 ÷ 2'] });
