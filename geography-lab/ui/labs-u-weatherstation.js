(function () {
  const { h, table } = window.GEO, M = window.GEO_MODEL;
  geoLab('weatherstation', 'Weather station and clouds', { eswatini: 'weather: instruments, recording and clouds', caps: 'weather and climate: elements, moisture and clouds' }, geoUnit('weatherstation', {
    intro: 'A weather station measures the air. Choose an instrument, then work out how damp the air is.',
    model: body => {
      geoPick(body, 'ws-i', 'Instrument', [
        ['Stevenson screen', 'A white box with slatted sides on legs. It shades thermometers and lets air flow. It stands over grass, away from buildings.'],
        ['Rain gauge', 'A funnel and jar. Read the water in millimetres with a measuring cylinder, at the same time each day.'],
        ['Maximum-minimum thermometer', 'Six’s thermometer. A U-shaped tube pushes two markers to the highest and lowest temperature. Reset them after reading.'],
        ['Wet and dry bulb thermometers', 'One bulb is dry and one is wrapped in wet cloth. The wet one is cooled by evaporation. A big gap means dry air.'],
        ['Barometer', 'Measures air pressure in hectopascals or millibars.'],
        ['Anemometer', 'Cups spin in the wind. It measures wind speed.'],
        ['Wind vane', 'An arrow that points into the wind. It shows wind direction. A wind is named after where it comes from.'],
        ['Sunshine recorder', 'A glass ball focuses sunlight and burns a line on a card. The length shows the hours of bright sunshine.'],
        ['Thermograph and barograph', 'A thermograph draws temperature on a chart over time. A barograph does the same for pressure.']], ([, t]) => h('p', { text: t }));
      body.append(h('h4', { text: 'How damp is the air?' }));
      geoCalc(body, [['ws-d', 'Dry bulb (°C)', 25, -10, 50], ['ws-w', 'Wet bulb (°C)', 20, -10, 50], ['ws-p', 'Pressure (hPa)', 1013, 500, 1100, 1]], (d, w, p) => w > d ? 'The wet bulb cannot be warmer than the dry bulb.' : `Relative humidity: about ${Math.round(M.humidityFromWet(d, w, p))}%.`);
      geoCalc(body, [['ws-t', 'Air temperature (°C)', 25, -10, 50], ['ws-td', 'Dew point (°C)', 15, -20, 40]], (t, td) => td > t ? 'The dew point cannot be above the air temperature.' : [`Relative humidity: about ${Math.round(M.humidityFromDew(t, td))}%.`, `Cloud base: about ${M.cloudBase(t, td).toLocaleString()} m above the ground.`]);
      body.append(h('h4', { text: 'Cloud cover in oktas' }));
      geoCalc(body, [['ws-o', 'Eighths of the sky covered (0 to 8)', 3, 0, 8, 1]], o => `${o} oktas: ${o === 0 ? 'clear sky' : o < 3 ? 'a few clouds' : o < 5 ? 'scattered cloud' : o < 8 ? 'mostly cloudy' : 'overcast'}.`);
    },
    cards: [
      ["Siting and digital stations", ["Place the Stevenson screen on grass, away from trees and buildings. It is usually wooden, with louvred sides and a double roof.", "A digital weather station uses sensors and records readings by itself."]],
      ['Elements of weather', ['Temperature, rainfall, pressure, humidity, cloud cover, sunshine, wind speed and wind direction.', 'Weather is what the air does today. Climate is the average over about 30 years.']],
      ['Recording weather', ['Keep a weather diary for two weeks.', 'Read each instrument at the same time every day.', 'Write the unit, and note anything that went wrong.']],
      ['Water in the air', ['Evaporation turns water into vapour. Condensation turns vapour into droplets.', 'Cooled air reaches its dew point, when it is full. The height where this happens is the condensation level.', 'Relative humidity compares the vapour in the air with the most it could hold. It depends on temperature.']],
      ['Cloud types', ['Cirrus: high, thin, wispy clouds of ice.', 'Cumulus: white heaps with flat bases, often in fair weather.', 'Stratus: a low grey sheet, sometimes with drizzle.', 'Cumulonimbus: a tall storm cloud with heavy rain, lightning and hail.']],
      ['Hail and frost', ['Hail grows when strong updraughts carry ice up and down inside a storm cloud.', 'Frost forms when a surface drops below 0 °C and vapour turns to ice on it.']]
    ],
    source: 'Vapour pressure by Bolton (1980). Wet bulb formula for a ventilated psychrometer, with Sprung’s coefficient. Cloud base is a rule of thumb, about 125 m for each degree.',
    check: [['An anemometer measures', ['wind speed', 'wind direction', 'rainfall', 'pressure']], ['Six oktas means the sky is', ['mostly cloudy', 'clear', 'six percent covered', 'foggy']]],
    lesson: { title: 'Weather instruments and clouds', both: 1, notes: ['Screen, rain gauge, thermometers, barometer, anemometer, vane.', 'Wet and dry bulbs show humidity.', 'Cloud cover is counted in eighths.'], quiz: [['A wind from the south-east is called', 'a south-east wind', ['a north-west wind', 'a sea wind', 'a down wind']], ['The tall storm cloud is', 'cumulonimbus', ['cirrus', 'stratus', 'fog']], ['A barograph records', 'pressure', ['rain', 'sunshine', 'wind']]] },
    exams: [
      ['x-ws1', 3, ['EG Weather and climate (no weather station or clouds)'], 'Stevenson screen', 'Explain three features of a Stevenson screen.', ['White to reflect sunlight (1)', 'Slatted sides so air can flow (1)', 'Raised on legs, away from ground heat (1)']],
      ['x-ws2', 3, ['EG Weather and climate (no weather station or clouds)'], 'Humidity', 'Describe how wet and dry bulb thermometers show humidity.', ['Water evaporates from the wet bulb and cools it (1)', 'The difference between the readings is found in a table or formula (1)', 'A large difference means low humidity (1)']],
      ['x-ws3', 3, ['EG Weather and climate (no weather station or clouds)', 'C10 Moisture, clouds and rain'], 'Clouds', 'Name and describe three cloud types.', ['Cirrus: high and wispy (1)', 'Stratus: low grey layer (1)', 'Cumulonimbus: tall storm cloud (1)']],
      ['x-ws4', 4, ['C10 Moisture, clouds and rain'], 'Cloud formation', 'Explain how a cloud forms when warm, damp air rises.', ['The air expands and cools as it rises (1)', 'It cools to the dew point (1)', 'This happens at the condensation level (1)', 'Vapour condenses on tiny particles into droplets (1)']],
      ['x-ws5', 3, ['C10 Moisture, clouds and rain'], 'Hail and frost', 'Explain how hail and frost differ.', ['Hail forms in storm clouds with strong updraughts (1)', 'It falls from the cloud as lumps of ice (1)', 'Frost forms on cold surfaces near the ground (1)']],
      ['x-ws6', 3, ['C5 Weather, climate and vegetation'], 'Weather diary', 'How would you record the weather for two weeks?', ['Choose instruments such as a thermometer and rain gauge (1)', 'Read them at the same time each day (1)', 'Write the readings with units in a table (1)']],
      ['x-ws7', 2, ['C5 Weather, climate and vegetation'], 'Weather or climate', 'What is the difference between weather and climate?', ['Weather is the state of the air now or today (1)', 'Climate is the average over many years (1)']],
      ['x-ws8', 2, ['C5 Weather, climate and vegetation'], 'Wind direction', 'A wind vane points to the west. Where does the wind come from and what is it called?', ['It comes from the west (1)', 'It is a west wind (1)']]
    ]
  }));
})();
