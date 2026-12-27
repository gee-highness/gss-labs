(function () {
  const M = window.GEO_MODEL;
  geoLab('atmosphere', 'The atmosphere: layers, heating and ozone', { eswatini: 'weather and climate: the atmosphere', caps: 'climatology: atmosphere structure, heating and ozone' }, geoUnit('atmosphere', {
    intro: 'Send a balloon up and read the temperature. Then see how sunlight changes with latitude.',
    model: body => {
      geoCalc(body, [['at-z', 'Height above sea level (km)', 0, 0, 84]], z => [`Standard temperature: ${M.isa(z).toFixed(1)} °C.`, `Layer: ${z < 11 ? 'troposphere' : z < 47 ? (z < 20 ? 'lower stratosphere' : 'stratosphere') : z < 51 ? 'stratopause' : 'mesosphere'}.`]);
      geoCalc(body, [['at-l', 'Latitude (°)', 0, -90, 90]], l => `Average sunlight reaching the top of the air at an equinox: ${Math.abs(M.insolation(l)).toFixed(0)} W/m².`);
    },
    cards: [
      ['Layers', ['Troposphere: the lowest, with weather; temperature falls with height.', 'Stratosphere: holds the ozone layer; temperature rises with height.', 'Mesosphere: temperature falls again; meteors burn up.', 'Thermosphere: very thin and very hot.', 'The pauses are the boundaries between layers.']],
      ['Heating', ['Insolation is incoming sunlight.', 'Some is reflected, some absorbed, and some spread by scattering, which makes the sky blue.', 'The ground warms, then warms the air by conduction, convection and radiation.']],
      ['Ozone', ['Ozone in the stratosphere absorbs harmful ultraviolet light.', 'Ozone depletion was caused mainly by CFCs from fridges and sprays. It is strongest over Antarctica in spring.', 'The Montreal Protocol of 1987 cut these gases, and the layer is slowly recovering.', 'The ozone hole is not the cause of global warming.']]
    ],
    source: 'International Standard Atmosphere. Solar constant 1361 W/m². UN Environment Programme on ozone.',
    check: [['The ozone layer is in the', ['stratosphere', 'troposphere', 'mesosphere', 'core']], ['In the troposphere temperature usually', ['falls with height', 'rises with height', 'stays fixed', 'is zero']]],
    lesson: { title: 'The atmosphere', both: 1, notes: ['Four main layers.', 'The air is heated mostly from below.', 'Ozone blocks ultraviolet light.'], quiz: [['CFCs harm the', 'ozone layer', ['core', 'sea floor', 'soil']], ['Weather happens in the', 'troposphere', ['thermosphere', 'mesosphere', 'stratosphere']], ['Heat passing by touch is', 'conduction', ['radiation', 'convection', 'scattering']]] },
    exams: [
      ['x-at1', 4, ['C10 Atmosphere: structure, heating, ozone'], 'Layers', 'Name the four main layers from the ground up and say what temperature does in the first two.', ['Troposphere then stratosphere (1)', 'Mesosphere then thermosphere (1)', 'Falls with height in the troposphere (1)', 'Rises in the stratosphere (1)']],
      ['x-at2', 3, ['C10 Atmosphere: structure, heating, ozone'], 'Heating', 'Explain how the air near the ground is heated.', ['Sunlight passes through and warms the ground (1)', 'Ground warms touching air by conduction (1)', 'Warm air rises by convection, and ground radiation is absorbed (1)']],
      ['x-at3', 3, ['C10 Atmosphere: structure, heating, ozone'], 'Ozone', 'Give the cause and one effect of ozone depletion and one solution.', ['CFCs (1)', 'More ultraviolet, causing skin cancer or eye damage (1)', 'The Montreal Protocol bans them (1)']]
    ]
  }));
})();
