// Grades 4 to 9: short activities, one choice at a time, plain words.
(function () {
  const { h, canvas, button } = window.GEO, M = window.GEO_MODEL;
  const pick = (id, label, items) => body => geoPick(body, id, label, items, ([, t]) => h('p', { text: t }));

  geoLab('placesgr4', 'Places, food and water', { eswatini: 'our surroundings: places, maps, food and water', caps: 'Grade 4: places, map skills, food and water' }, geoUnit('placesgr4', {
    intro: 'Find each place on the grid. Say the letter first, then the number.',
    model: body => {
      const cv = canvas('p4-cv', 300, 250, 'Village on a grid'), say = h('p', { role: 'status', text: 'Choose a place to find.' });
      const AT = { School: [0, 0], Clinic: [2, 0], Shop: [1, 2], Farm: [3, 3], River: [4, 1] };
      const draw = name => { const x = cv.getContext('2d'); x.fillStyle = '#eef5e6'; x.fillRect(0, 0, 300, 250); x.strokeStyle = '#555'; x.lineWidth = 1; x.fillStyle = '#111'; x.font = '14px sans-serif';
        for (let i = 0; i <= 5; i++) { x.beginPath(); x.moveTo(25 + i * 54, 10); x.lineTo(25 + i * 54, 226); x.stroke(); if (i < 5) x.fillText('ABCDE'[i], 47 + i * 54, 244); } for (let j = 0; j <= 4; j++) { x.beginPath(); x.moveTo(25, 10 + j * 54); x.lineTo(295, 10 + j * 54); x.stroke(); if (j < 4) x.fillText(String(j + 1), 8, 202 - j * 54); }
        for (const [n, [c, r]] of Object.entries(AT)) { x.fillStyle = n === name ? '#c0392b' : '#333'; x.fillRect(38 + c * 54, 182 - r * 54, 28, 20); x.fillText(n, 30 + c * 54, 218 - r * 54); } };
      body.append(h('div', { class: 'row' }, ...Object.entries(AT).map(([n, [c, r]]) => button(n, () => { draw(n); say.textContent = `The ${n.toLowerCase()} is in block ${'ABCDE'[c]}${r + 1}.`; }))), h('div', { class: 'mapwrap' }, cv), say); draw();
      pick('p4-s', 'Learn about', [['Places', 'A farm, a village, a town and a city. Each is bigger than the last.'], ['Water', 'Rain fills rivers and dams. Water is cleaned and piped to us.'], ['Food', 'Farms grow plants and keep animals.']])(body);
    },
    cards: [
      ['Places where people live', ['People need water, food and shelter.', 'A village is small. A city is very big.', 'People do different jobs: farmer, nurse, teacher, driver.', 'Buildings have uses: a clinic, a school, a shop.', 'A landmark is a thing that helps you find your way.', 'Explain the way like this: go straight, then turn left.']],
      ['Map skills', ['A side view shows a thing from the side. A plan view shows it from above.', 'A key shows what each symbol means.', 'An alpha-numeric grid uses a letter and a number.', 'Compass points: north, south, east and west.', 'South Africa has nine provinces.', 'They are Eastern Cape, Free State, Gauteng and KwaZulu-Natal.', 'Also Limpopo, Mpumalanga, North West, Northern Cape and Western Cape.', 'The world has seven continents and large oceans, such as the Indian Ocean.']],
      ['Food and farming', ['We get food from plants and animals.', 'Subsistence farming feeds a family. Commercial farming sells food.', 'People can grow food in towns, in a food garden.', 'Crop farming grows maize. Fruit farming grows oranges and apples.', 'Stock farming keeps cattle and sheep. Poultry farming keeps chickens.', 'Unprocessed food is as it was picked. Processed food has been changed.', 'Wheat to bread: grow it, mill it into flour, bake it.']],
      ['Water', ['Uses of water: drinking, cooking, washing, farming.', 'Most water is salty. We need fresh water.', 'The water cycle: water rises, makes clouds and falls as rain.', 'Wetlands clean and hold water.', 'We store water in dams and tanks. Boreholes and wells reach water underground.', 'Purification makes water safe. Pollution makes it dirty.', 'Wastewater and sewage must be cleaned before going back to rivers.']]
    ],
    source: 'The village is invented.',
    check: [['In block B3, you find the letter', ['first', 'last', 'never', 'after the number']], ['Poultry means', ['chickens and other farm birds', 'sheep', 'maize', 'fruit']]],
    lesson: { title: 'Grade 4: places, food and water', notes: ['Letter first, then number.', 'Food comes from plants and animals.', 'Keep water clean.'], quiz: [['A plan view is seen from', 'above', ['the side', 'below', 'inside']], ['Water from under the ground comes from a', 'borehole', ['tank', 'cloud', 'key']], ['Bread is', 'processed food', ['unprocessed food', 'a crop', 'an animal']]] },
    exams: [
      ['x-g41', 2, ['C4 Places where people live'], 'Needs', 'Name two things people need where they live.', ['Water or food (1)', 'Shelter or another need (1)']],
      ['x-g42', 2, ['C4 Places where people live'], 'Jobs', 'Name one job in a village and one in a city.', ['A village job, such as farmer (1)', 'A city job, such as bus driver (1)']],
      ['x-g43', 2, ['C4 Places where people live'], 'The way', 'Tell a friend the way to your door. Use two direction words.', ['A first word, such as left (1)', 'A second word, such as straight (1)']],
      ['x-g44', 2, ['C4 Map skills'], 'Views', 'What is a plan view? Why do maps use it?', ['A view from above (1)', 'It shows where things are (1)']],
      ['x-g45', 2, ['C4 Map skills'], 'Grid', 'A shop is in block C2. What do C and 2 tell you?', ['C is the column (1)', '2 is the row (1)']],
      ['x-g46', 3, ['C4 Map skills'], 'Provinces', 'Name three provinces of South Africa.', ['One province (1)', 'A second (1)', 'A third (1)']],
      ['x-g47', 2, ['C4 Food and farming in South Africa'], 'Kinds', 'What is the difference between subsistence and commercial farming?', ['Subsistence: for the family (1)', 'Commercial: to sell (1)']],
      ['x-g48', 3, ['C4 Food and farming in South Africa'], 'Bread', 'Put these in order and name the food: flour, wheat, baking.', ['Wheat comes first (1)', 'Then flour (1)', 'Then baking makes bread (1)']],
      ['x-g49', 2, ['C4 Food and farming in South Africa'], 'Animals', 'Name two foods we get from animals.', ['Milk or meat (1)', 'Eggs or another (1)']],
      ['x-g410', 2, ['C4 Water in South Africa'], 'Saving', 'Give two ways to save water.', ['Close the tap (1)', 'Fix leaks or reuse water (1)']],
      ['x-g411', 3, ['C4 Water in South Africa'], 'Cycle', 'How does water get into the clouds and back?', ['Sun heats water and it rises as vapour (1)', 'It cools into clouds (1)', 'It falls as rain (1)']],
      ['x-g412', 2, ['C4 Water in South Africa'], 'Dirty water', 'Why must dirty water be cleaned?', ['It can carry disease (1)', 'It harms rivers and living things (1)']]
    ]
  }));

  geoLab('sagr5', 'Africa and South Africa', { eswatini: 'Africa and southern Africa', caps: 'Grade 5: map skills and physical features' }, geoUnit('sagr5', {
    intro: 'Choose a feature and find out about it.',
    model: pick('g5-f', 'Feature', [['Kilimanjaro', 'Africa’s highest mountain, in Tanzania.'], ['Lake Victoria', 'Africa’s largest lake, shared by Uganda, Kenya and Tanzania.'], ['Victoria Falls', 'A great waterfall on the Zambezi River.'], ['Sahara', 'A very large hot desert in the north.'], ['Drakensberg', 'High mountains along the Great Escarpment.'], ['Augrabies Falls', 'A waterfall on the Orange River.'], ['Lake St Lucia', 'An estuary in KwaZulu-Natal, where river meets sea.'], ['Table Mountain', 'A flat-topped mountain above Cape Town.']]),
    cards: [
      ['Africa', ['The equator crosses Africa. The North Pole and South Pole are far away.', 'Eight compass points: N, NE, E, SE, S, SW, W and NW.', 'Countries have borders and capital cities.', 'A landlocked country has no coast, like Eswatini.', 'Big rivers: the Nile, Niger, Congo and Zambezi.']],
      ['South Africa’s land', ['A low coastal plain lies along the sea.', 'The escarpment rises to a high plateau.', 'The Highveld is high and cool. The Lowveld is low and hot.', 'The Karoo is dry. Table Mountain and the Drakensberg are high.', 'Tributaries are small rivers that join a bigger one. All that land is a catchment.', 'People change the land with a dam, farms, towns and road building.']],
      ['Weather', ['Weather has temperature, wind, cloud cover and rainfall.', 'A thermometer measures temperature. A rain gauge measures rain.', 'Wind direction is where the wind comes from.', 'Keep a weather diary for two weeks.']],
      ['Climate and plants', ['Weather is one day. There is a difference between weather and climate.', 'Some places get summer rain. The south-west gets winter rain.', 'Savanna grassland has grass and some trees.', 'Plants adapt to climate. An aloe stores water.']],
      ['Minerals and mining', ['Minerals are non-renewable. They can run out.', 'South Africa mines gold, platinum and diamonds.', 'It also mines iron ore, chrome, copper and manganese.', 'Coal formed from plants buried long ago.', 'Open pit mining digs from the top. Shaft mining goes deep down.', 'Mining leaves waste and can cause pollution.', 'Miners need ventilation and support against rock fall.', 'Mine dust can cause silicosis, a lung disease.']]
    ],
    source: 'Heights and places as in school atlases.',
    check: [['A landlocked country has', ['no coast', 'no rivers', 'no capital', 'no land']], ['Victoria Falls is on the', ['Zambezi', 'Nile', 'Niger', 'Orange']]],
    lesson: { title: 'Grade 5: Africa', notes: ['Find rivers, lakes and mountains.', 'South Africa has coast, escarpment and plateau.'], quiz: [['Kilimanjaro is in', 'Tanzania', ['Egypt', 'Ghana', 'Angola']], ['Augrabies Falls is on the', 'Orange River', ['Nile', 'Congo', 'Niger']], ['A small river joining a big one is a', 'tributary', ['delta', 'border', 'plateau']]] },
    exams: [
      ['x-g51', 3, ['C5 Map skills: Africa'], 'Rivers', 'Name three big African rivers.', ['One river (1)', 'A second (1)', 'A third (1)']],
      ['x-g52', 2, ['C5 Map skills: Africa'], 'Landlocked', 'What does landlocked mean? Give one example.', ['No coast (1)', 'Eswatini, Lesotho or another (1)']],
      ['x-g53', 2, ['C5 Map skills: Africa'], 'Compass', 'Which point is between north and east? Which is opposite it?', ['North-east (1)', 'South-west (1)']],
      ['x-g54', 3, ['C5 Physical features of South Africa'], 'Land', 'Name the three parts of the land from the sea inland.', ['Coastal plain (1)', 'Escarpment (1)', 'Plateau (1)']],
      ['x-g55', 2, ['C5 Physical features of South Africa'], 'Dams', 'Give one good and one bad effect of a dam.', ['Stores water (1)', 'Floods land or moves people (1)']],
      ['x-g56', 2, ['C5 Physical features of South Africa'], 'Catchment', 'What is a catchment?', ['An area of land (1)', 'Its water drains to one river (1)']]
    ]
  }));

  geoLab('worldgr6', 'The world and trade', { eswatini: 'the world: maps and trade', caps: 'Grade 6: world map skills and trade' }, geoUnit('worldgr6', {
    intro: 'Measure on the map, then follow things we buy.',
    model: body => {
      geoCalc(body, [['g6-c', 'Distance on the map (cm)', 3, 0, 1000], ['g6-k', 'Kilometres for each cm', 200, 1, 10000]], (c, k) => `Real distance: ${M.wordScale(c, k).toLocaleString()} km in a straight line.`);
      pick('g6-t', 'Follow the goods', [['Cocoa to chocolate', 'Farmers pick pods. Beans are dried and shipped. Factories make chocolate.'], ['Gold to jewellery', 'Ore is mined and crushed. Gold is refined, then shaped into rings.'], ['Fair trade', 'Growers get a fair minimum price and extra money for their community.']])(body);
    },
    cards: [
      ['World maps', ['Latitude and longitude fix places. The equator and the Greenwich Meridian make hemispheres.', 'A word scale says 1 cm is so many kilometres. A line scale is a ruler.', 'A large-scale map shows a small area. A small-scale map shows a large area.', 'The longest river is usually given as the Nile; some studies say the Amazon.', 'Longest three: Nile, Amazon, Yangtze. Highest mountain: Everest, then K2 and Kangchenjunga.', 'Biggest countries by area: Russia, Canada, then the USA or China.']],
      ['Trade', ['People once used barter, swapping goods. Money makes exchange easier.', 'Imports come in. Exports go out.', 'Raw materials are turned into manufactured goods.', 'The maker of the final good usually earns more than the farmer or miner.']],
      ['Climates of the world', ['There are hot, mild and cold climate zones. Near the poles is a cold climate.', 'Maps show January and July temperatures.', 'A tropical rainforest is hot and wet all year.', 'Deforestation is cutting forests down.', 'A hot desert is very dry. Some San and nomad people live in deserts.', 'A coniferous forest has cone trees. It grows where winters are cold.']],
      ['Where people live', ['Population distribution shows where people live.', 'Population density is people per square kilometre.', 'Each province has its own density. Gauteng is crowded.', 'Rural places are farms and villages. Urban places are towns.', 'Many move from rural to urban areas to find work.', 'Climate, water and minerals affect where people settle.', 'Cape Town grew by a harbour.']]
    ],
    source: 'Ranks as in school atlases; measures of length and area differ a little.',
    check: [['An export is', ['sold to another country', 'bought from abroad', 'a map', 'a price']], ['Barter means', ['swapping goods', 'using coins', 'mining', 'shipping']]],
    lesson: { title: 'Grade 6: the world and trade', notes: ['Use the scale.', 'Raw goods become made goods.'], quiz: [['At 1 cm for 200 km, 3 cm is', '600 km', ['200 km', '60 km', '6 000 km']], ['Cocoa is used to make', 'chocolate', ['rings', 'bread', 'petrol']], ['The highest mountain is', 'Everest', ['Kilimanjaro', 'K2', 'Table Mountain']]] },
    exams: [
      ['x-g61', 2, ['C6 Map skills: world'], 'Scale', 'A map uses 1 cm for 500 km. How far is 4 cm?', ['4 × 500 (1)', '2 000 km (1)']],
      ['x-g62', 2, ['C6 Map skills: world'], 'Hemispheres', 'Which lines divide the world north and south, and east and west?', ['The equator (1)', 'The Greenwich Meridian with 180° (1)']],
      ['x-g63', 2, ['C6 Map skills: world'], 'Scales', 'What is the difference between a large-scale and a small-scale map?', ['Large shows a small area in detail (1)', 'Small shows a big area (1)']],
      ['x-g64', 2, ['C6 Trade'], 'Imports', 'What are imports and exports?', ['Imports are bought in (1)', 'Exports are sold out (1)']],
      ['x-g65', 3, ['C6 Trade'], 'Chocolate', 'Describe how cocoa becomes chocolate.', ['Pods are picked (1)', 'Beans are dried and shipped (1)', 'A factory makes chocolate (1)']],
      ['x-g66', 2, ['C6 Trade'], 'Fair trade', 'How can fair trade help a farmer?', ['A fair minimum price (1)', 'Extra money for the community (1)']]
    ]
  }));

  geoLab('resourcesgr7', 'Natural resources and conservation', { eswatini: 'environment: conservation of resources', caps: 'Grade 7: natural resources and conservation' }, geoUnit('resourcesgr7', {
    intro: 'Fish breed, but only so fast. Choose how many to catch each year.',
    model: body => geoCalc(body, [['g7-c', 'Tonnes caught each year', 20, 0, 1000]], c => { const s = M.fishStock(500, 20, c, 1000, 20); return [`Fish start at 500 tonnes. After 20 years: ${Math.round(s)} tonnes.`, s === 0 ? 'The fish are gone.' : s < 500 ? 'The stock is shrinking.' : 'The stock is holding or growing.']; }),
    cards: [
      ['Looking after nature', ['Conservation means using nature wisely so it lasts.', 'Marine reserves protect parts of the sea so fish can breed.', 'In community conservation, local people share the care and the gains.', 'Eco-tourism brings visitors who help pay for protection.']],
      ['Water and rivers', ['In South Africa irrigation uses the most water. Towns and industry use much of the rest.', 'River health is judged by water quality, plants, insects and fish.', 'Wetlands filter water and soak up floods.']]
    ],
    source: 'The fish model is a teaching model with invented numbers.',
    check: [['A marine reserve helps fish to', ['breed in safety', 'be caught faster', 'leave the sea', 'eat plastic']], ['The largest water user in South Africa is', ['irrigation', 'homes', 'schools', 'sport']]],
    lesson: { title: 'Grade 7: conservation', notes: ['Use, but do not use up.', 'Healthy rivers need care.'], quiz: [['Fish taken faster than they breed', 'run out', ['grow more', 'stay the same', 'move inland']], ['A filter for dirty water in nature is a', 'wetland', ['road', 'desert', 'mine']], ['Visitors who help protect nature are doing', 'eco-tourism', ['mining', 'over-fishing', 'grazing']]] },
    exams: [
      ['x-g71', 3, ['C7 Natural resources and conservation'], 'Reserves', 'Explain how a marine reserve can help people who fish.', ['Fish breed inside safely (1)', 'Numbers grow (1)', 'Fish move out to where people catch them (1)']],
      ['x-g72', 3, ['C7 Natural resources and conservation'], 'River health', 'Name three things that show a river is healthy.', ['Clear, clean water (1)', 'Many kinds of insects or fish (1)', 'Plants on the banks (1)']],
      ['x-g73', 2, ['C7 Natural resources and conservation'], 'Community', 'Give two benefits of community conservation.', ['Local people gain income (1)', 'They have a reason to protect nature (1)']]
    ]
  }));

  geoLab('transportgr8', 'Transport and trade', { eswatini: 'transport and its importance', caps: 'Grade 8: transport and trade' }, geoUnit('transportgr8', {
    intro: 'Pick the load. Which way should it travel?',
    model: pick('g8-l', 'Load', [['Iron ore to another continent', 'Sea: a bulk ship carries huge heavy loads cheaply.'], ['Cut flowers to Europe', 'Air: fast, but costly.'], ['Parcels to many shops', 'Road: a truck goes door to door.'], ['Coal to a harbour', 'Rail: heavy loads over long land distances.'], ['Fuel inland', 'Pipeline: carries liquids and gas all day.'], ['Workers into a city', 'Public transport: trains, buses and minibus taxis.']]),
    cards: [
      ['Modes', ['Sea, air, road, rail and pipeline. Each differs in cost, speed and weight.', 'Container ships carry steel boxes. Tankers carry oil.', 'Road is flexible. Rail moves heavy loads with less road damage.']],
      ['Harbour case study: Durban', ['Durban is one of the busiest container harbours in Africa.', 'Goods move by road, rail and pipeline to Gauteng.', 'Problems include truck queues and delays.']],
      ['City traffic', ['Too many cars cause traffic congestion.', 'Public transport carries more people in less space. Minibus taxis carry most commuters in South Africa.', 'Bus lanes, bus rapid transit and park and ride help.']]
    ],
    source: 'Durban: Transnet. Commuting: Statistics South Africa household travel surveys.',
    check: [['Which carries gas?', ['pipeline', 'bicycle', 'canoe', 'taxi']], ['Park and ride means', ['leave your car and take a bus or train', 'park on the road', 'drive all the way', 'ride a horse']]],
    lesson: { title: 'Grade 8: transport', notes: ['Choose by load, speed and cost.', 'Public transport eases traffic.'], quiz: [['Fastest for flowers is', 'air', ['sea', 'rail', 'pipeline']], ['Boxes on big ships are', 'containers', ['tankers', 'lanes', 'wagons']], ['Most South African commuters on public transport use', 'minibus taxis', ['ships', 'planes', 'pipelines']]] },
    exams: [
      ['x-g81', 3, ['C8 Transport and trade'], 'Modes', 'Choose a mode for oil, flowers and ore overseas, with reasons implied.', ['Oil: pipeline or tanker (1)', 'Flowers: air (1)', 'Ore: ship (1)']],
      ['x-g82', 3, ['C8 Transport and trade'], 'Road or rail', 'Give two advantages of rail and one of road.', ['Carries heavy loads cheaply (1)', 'Less road damage and congestion (1)', 'Road goes door to door (1)']],
      ['x-g83', 3, ['C8 Transport and trade'], 'Traffic', 'Suggest three ways to cut city traffic.', ['Better public transport (1)', 'Bus lanes (1)', 'Park and ride or car sharing (1)']]
    ]
  }));
})();
// Grade 7: local maps, earthquakes, volcanoes, floods and population.
(function () {
  const { h } = window.GEO;
  const pick = (id, label, items) => body => geoPick(body, id, label, items, ([, t]) => h('p', { text: t }));
  geoLab('earthgr7', 'Maps, earth hazards and people', { eswatini: 'map reading, earth hazards and population', caps: 'Grade 7: local maps, earthquakes, volcanoes, floods, population' }, geoUnit('earthgr7', {
    intro: 'Choose a topic. Read one idea at a time.',
    model: body => {
      pick('g7-s', 'What happens', [['An earthquake', 'Rock breaks deep down. The ground shakes. The point above is the epicentre.'], ['A volcano', 'Hot melted rock is called magma. When it comes out, it is called lava.'], ['A flood', 'Water covers land that is usually dry. Heavy rain can cause it.']])(body);
      body.append(h('h4', { text: 'Population sum' }));
      geoCalc(body, [['g7-b', 'Births in a year', 30, 0, 100000000], ['g7-d', 'Deaths in a year', 10, 0, 100000000]], (b, d) => 'Natural change: ' + (b - d) + '. ' + (b > d ? 'The population grows.' : b < d ? 'The population gets smaller.' : 'It stays the same.'));
    },
    cards: [
      ['Local map skills', ['A street map shows roads and buildings.', 'A symbol stands for a thing. The key tells you which.', 'A grid reference uses letters and numbers.', 'Scale tells you how far it is on the ground.', 'A compass bearing is an angle from north. East is 90 degrees.']],
      ['Earthquakes and volcanoes', ['The crust of the Earth is in big plates.', 'Most earthquakes happen where plates meet.', 'Seismic waves carry the shaking.', 'In an eruption, a volcano throws out lava and ash.', 'Drop, cover and hold on when the ground shakes.']],
      ['Floods', ['Rivers can flood after heavy rain.', 'A warning gives people time to move to high ground.', 'Never walk or drive through flood water.']],
      ['Population', ['Birth rate is births for each 1000 people in a year.', 'Death rate is deaths for each 1000 people in a year.', 'Population growth is fast when births are far more than deaths.', 'Migration is people moving to live somewhere else.', 'Life expectancy is how long people live on average.', 'Family planning helps people choose when to have children.']],
      ['Map skills', ['An atlas index gives a grid for each place.', 'A sketch map is a quick simple drawing.', 'A line scale is a marked bar. A word scale uses words.', 'Use string to measure a road that bends. Then estimate the distance.', 'When places are in the news, find their latitude and longitude.']],
      ['Inside the Earth', ['The Earth has a crust, mantle and core.', 'Effects of earthquakes include fallen buildings and a tsunami.', 'Poor areas can be at higher risk.', 'Prepare with a drill and an emergency bag.', 'South Africa had a bad flood in KwaZulu-Natal in 2022.']],
      ['People through time', ['The world had few people in year 1. Now there are billions.', 'Food production, medicine and sanitation helped numbers grow.', 'Infant mortality is the death of babies.', 'Malaria, HIV and TB raise death rates.', 'Long ago the Black Death and smallpox killed many.', 'China had a one child policy.']]
    ],
    source: 'Source: CAPS Social Sciences Geography, Grade 7. Not checked by a teacher.',
    check: [['The point above where an earthquake starts is the', ['epicentre', 'crater', 'delta', 'equator']], ['Melted rock that comes out of a volcano is', ['lava', 'silt', 'coal', 'hail']]],
    lesson: { title: 'Earth hazards and population', notes: ['An earthquake shakes the ground.', 'Magma that comes out is lava.', 'Floods can follow heavy rain.', 'Population grows when births are more than deaths.'], quiz: [['Melted rock on the surface is', 'lava', ['ash', 'silt', 'coal']], ['People moving to live elsewhere is', 'migration', ['erosion', 'eruption', 'irrigation']], ['A line scale is', 'a marked bar', ['a key', 'a grid', 'a compass']]] },
    exams: [
      ['x-g7a', 2, ['C7 Earthquakes, volcanoes, floods'], 'Staying safe', 'Give two ways to stay safe in an earthquake or flood.', ['Drop, cover and hold on (1)', 'Move to high ground in a flood (1)']],
      ['x-g7b', 2, ['C7 Population growth'], 'Why numbers change', 'Name two things that change the number of people in a place.', ['Births or deaths (1)', 'Migration (1)']],
      ['x-g7c', 2, ['C7 Local maps'], 'Scale', 'Name two kinds of scale.', ['Line scale (1)', 'Word scale (1)']]
    ]
  }));
})();
