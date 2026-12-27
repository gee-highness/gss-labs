(function () {
  const M = window.GEO_MODEL;
  geoLab('circulation', 'Global winds and Africa’s rain belts', { eswatini: 'weather and climate: pressure and winds', caps: 'climatology: global air circulation and Africa’s weather' }, geoUnit('circulation', {
    intro: 'Hot air rises at the equator and sinks in the subtropics. Follow it, then test the Coriolis effect.',
    model: body => {
      geoCalc(body, [['ci-l', 'Latitude (south −)', -30, -90, 90], ['ci-v', 'Wind speed (m/s)', 10, 0, 150]], (l, v) => { const a = M.coriolis(l, v); return `Coriolis acceleration: ${Math.abs(a).toFixed(5)} m/s²${a === 0 ? '. It is zero.' : a < 0 ? ', to the left.' : ', to the right.'}`; });
      geoPick(body, 'ci-m', 'Season and event', [['January', 'The rain belt (ITCZ) lies south of the equator. Summer rain falls in southern Africa.'], ['July', 'The ITCZ moves north to the Sahel. Southern Africa is dry, except the winter-rain south-west.'], ['El Niño', 'The eastern Pacific warms. Southern African summers are more often dry, though not always.'], ['La Niña', 'The eastern Pacific cools. Wetter summers are more likely.']], ([, t]) => window.GEO.h('p', { text: t }));
    },
    cards: [
      ['Cells and belts', ['Pressure belts: equatorial low, subtropical highs near 30°, subpolar lows near 60° and polar highs.', 'Hadley cell: rising at the equator, sinking near 30°. Ferrel cell: the middle cell. Polar cell: sinking at the pole.', 'Trade winds blow towards the equator, westerlies towards the poles, and polar easterlies from the poles.', 'Subsidence is sinking air. It gives dry weather.']],
      ['What moves the air', ['The pressure gradient pushes air from high to low. A steeper gradient gives stronger wind.', 'The Coriolis effect turns it left in the south and right in the north.', 'Geostrophic wind, high up, blows along the isobars.']],
      ['Air masses and mountains', ['An air mass is a large body of air with similar temperature and moisture.', 'A föhn wind: air rises and drops rain, then sinks warmer and drier on the other side.']],
      ['Africa', ['The cold Benguela current dries the west coast; the warm Agulhas current brings moisture to the east.', 'The ITCZ follows the Sun.']]
    ],
    source: 'Coriolis: 2Ω sin φ v. El Niño and La Niña: World Meteorological Organization.',
    check: [['Air sinks near', ['30° north and south', 'the equator', '60° only', 'no latitude']], ['In the southern hemisphere wind is turned', ['left', 'right', 'up', 'not at all']]],
    lesson: { title: 'Global circulation', both: 1, notes: ['Three cells in each hemisphere.', 'Pressure gradient and Coriolis.', 'The ITCZ moves with the seasons.'], quiz: [['The cell nearest the equator is', 'Hadley', ['Ferrel', 'polar', 'Walker only']], ['A warm dry wind down a mountain is', 'föhn', ['monsoon', 'trade', 'sea breeze']], ['El Niño often brings southern Africa', 'drought', ['snow', 'floods always', 'no change ever']]] },
    exams: [
      ['x-ci1', 4, ['C11 Global air circulation'], 'Hadley cell', 'Explain the Hadley cell.', ['Strong heating makes air rise at the equator (1)', 'It flows poleward high up (1)', 'It sinks near 30° (1)', 'It returns as trade winds (1)']],
      ['x-ci2', 3, ['C11 Global air circulation'], 'Forces', 'What two effects control wind speed and direction aloft?', ['Pressure gradient drives it (1)', 'Coriolis turns it (1)', 'Balanced, wind blows along the isobars (1)']],
      ['x-ci3', 3, ['C11 Global air circulation'], 'Föhn', 'Explain why a föhn wind is warm.', ['Rising air cools and loses rain (1)', 'Condensation releases heat (1)', 'Drier air warms faster as it sinks (1)']]
    ]
  }));
})();
