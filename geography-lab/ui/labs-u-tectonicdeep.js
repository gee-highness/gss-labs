(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoLab('tectonicdeep', 'Plates, folds, faults, earthquakes and volcanoes', { eswatini: 'plate tectonics, landforms and hazards', caps: 'geomorphology: plate tectonics, folding, faulting, earthquakes and volcanoes' }, geoUnit('tectonicdeep', {
    intro: 'Bend and break rock layers, then compare the size of two earthquakes.',
    model: body => {
      const cv = canvas('td-cv', 400, 200, 'Rock layers'), s = h('select', { id: 'td-s' }, ...['Anticline and syncline', 'Normal fault', 'Reverse fault', 'Strike-slip or tear fault', 'Rift valley', 'Block mountain'].map((t, i) => h('option', { value: i, text: t }))), say = h('p', { role: 'status' });
      const TEXT = ['Squeezed layers fold. An anticline arches up; a syncline dips down.', 'Stretching: the block above the sloping break slides down.', 'Squeezing: the block above the break is pushed up.', 'Seen from above, the two sides slide past each other sideways.', 'The middle block drops between two faults.', 'The middle block stands up between two faults.'];
      const draw = () => { const k = +s.value, x = cv.getContext('2d'), C = ['#c9a36a', '#a8794a', '#8a5a38']; x.fillStyle = '#dbeafe'; x.fillRect(0, 0, 400, 200);
        for (let l = 0; l < 3; l++) { x.fillStyle = C[l]; const y = 80 + l * 35; x.beginPath(); x.moveTo(0, 200);
          for (let a = 0; a <= 400; a += 4) { let d = 0; if (k === 0) d = -30 * Math.sin(a / 40); if (k === 1) d = a > 160 + l * 20 ? 30 : 0; if (k === 2) d = a > 240 - l * 20 ? -30 : 0; if (k === 4) d = a > 130 && a < 270 ? 40 : 0; if (k === 5) d = a > 130 && a < 270 ? -40 : 0; x.lineTo(a, y + d); } x.lineTo(400, 200); x.fill(); }
        if (k === 3) { x.strokeStyle = '#111'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 130); x.lineTo(400, 130); x.stroke(); x.fillStyle = '#111'; x.font = 'bold 20px sans-serif'; x.fillText('← ← ←', 160, 115); x.fillText('→ → →', 160, 158); }
        say.textContent = TEXT[k]; cv.setAttribute('aria-label', s.options[k].text + ': ' + TEXT[k]); };
      s.onchange = draw; body.append(h('label', {}, 'Structure ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
      body.append(h('h4', { text: 'How much bigger?' }));
      geoCalc(body, [['td-a', 'Magnitude of quake A', 7, 0, 10], ['td-b', 'Magnitude of quake B', 5, 0, 10]], (a, b) => { const hi = Math.max(a, b), lo = Math.min(a, b); return [`The larger releases about ${Math.round(M.quakeEnergy(hi, lo)).toLocaleString()} times the energy.`, `It shakes a recording about ${Math.round(M.quakeShaking(hi, lo)).toLocaleString()} times as far.`]; });
    },
    cards: [
      ["Earth’s layers by other names", ["The atmosphere is air; the hydrosphere is water.", "The lithosphere is the rocky outer shell, the mesosphere the lower mantle and the barysphere the core.", "Case study: Haiti 2010 earthquake, with its hazards, rescue and rebuilding."]],
      ['Inside the Earth and plates', ['Crust, mantle, outer core and inner core. The outer core is liquid; the inner core is solid.', 'The lithosphere is the crust and top mantle, broken into plates. Convection, slab pull and ridge push move them.', 'Constructive margin: plates pull apart, with sea-floor spreading. Destructive margin: one plate sinks (subduction) at an ocean trench.', 'Collision of two continents builds fold mountains. Conservative margin: plates slide past.', 'The Ring of Fire is the belt of quakes and volcanoes round the Pacific.']],
      ['Folding and faulting', ['Folding makes anticlines and synclines. Faulting breaks rock.', 'Faults: normal, reverse and strike-slip or tear fault. They can make rift valleys and block mountains.']],
      ['Earthquakes', ['The focus of an earthquake is where rock first breaks. The epicentre is the point on the surface above it.', 'Seismic waves spread out; a seismograph records them.', 'The moment magnitude scale measures energy; the older Richter scale is still named. The Mercalli scale measures shaking and damage.', 'Effects of earthquakes: fallen buildings, fires, landslides, and a tsunami if the sea floor moves.']],
      ['Volcanoes', ['Intrusive rock cools underground; extrusive rock cools on the surface.', 'A magma chamber feeds a vent and crater.', 'Shield volcano: runny lava, gentle sides. Strato or composite volcano: layers of lava and ash, steep, explosive. Cinder cone: small and steep.', 'Active, dormant and extinct describe how likely it is to erupt.', 'Hazards: lava, tephra (ash and rock), pyroclastic flow (a fast hot cloud) and lahar (a mudflow).', 'The volcanic explosivity index runs from 0 to 8.', 'Benefits: fertile soil, geothermal heat, minerals and tourism.']],
      ['Preparing and responding', ['Preparedness: reinforced buildings, land-use rules, warnings and emergency drills.', 'Primary responses: rescue, shelter, water and medical help. Secondary responses: rebuild, resettle and improve rules.']],
      ['Two earthquakes', ['Haiti, January 2010, magnitude 7.0: very many deaths, weak buildings and a crowded capital.', 'Chile, February 2010, magnitude 8.8: far more energy but far fewer deaths, with strict building rules.']]
    ],
    cardsTitle: 'What to know',
    source: 'US Geological Survey for scales and the 2010 earthquakes. Energy rises about 32 times for each whole magnitude.',
    check: [['The epicentre is', ['the surface point above the focus', 'deep inside the Earth', 'a volcano vent', 'the plate edge only']], ['A shield volcano has', ['gentle slopes and runny lava', 'steep ash layers', 'no lava', 'ice only']]],
    lesson: { title: 'Plates and hazards', both: 1, notes: ['Constructive, destructive, conservative and collision margins.', 'Folds bend, faults break.', 'Building quality changes the death toll.'], quiz: [['An upfold is', 'an anticline', ['a syncline', 'a rift', 'a trench']], ['A volcanic mudflow is', 'a lahar', ['tephra', 'a tsunami', 'a sill']], ['Damage is rated on the', 'Mercalli scale', ['explosivity index', 'Beaufort scale', 'pH scale']]] },
    exams: [
      ['x-td1', 4, ['IG 4 Tectonic hazards', 'EG Plates and landforms'], 'Destructive margin', 'Explain how volcanoes form at a destructive margin.', ['A dense ocean plate sinks under another (1)', 'Water released lowers the melting point (1)', 'Magma rises (1)', 'It erupts, often explosively (1)']],
      ['x-td2', 3, ['IG 4 Tectonic hazards'], 'Hazards', 'Describe a pyroclastic flow, a lahar and tephra.', ['Fast hot cloud of gas and ash (1)', 'Mudflow of ash and water (1)', 'Ash and rock thrown out (1)']],
      ['x-td3', 3, ['EG Plates and landforms'], 'Preparing', 'Give three ways to prepare for an earthquake.', ['Reinforced buildings (1)', 'Drills (1)', 'Emergency supplies or plans (1)']],
      ['x-td4', 3, ['EG Plates and landforms', 'C10 Plate tectonics'], 'Spreading', 'Explain sea-floor spreading and give evidence.', ['New crust forms at mid-ocean ridges (1)', 'It moves away on both sides (1)', 'Rocks get older away from the ridge (1)']],
      ['x-td5', 3, ['C10 Plate tectonics'], 'Ring of Fire', 'What is the Ring of Fire and why is it there?', ['A belt round the Pacific (1)', 'Many quakes and volcanoes (1)', 'Plates sink there (1)']],
      ['x-td6', 3, ['C10 Plate tectonics'], 'Collision', 'Explain what happens when two continents collide.', ['Neither sinks easily (1)', 'Rock is squeezed and folded (1)', 'High fold mountains such as the Himalaya form (1)']],
      ['x-td7', 3, ['C10 Folding and faulting'], 'Folds', 'Distinguish anticline and syncline and name the force.', ['Anticline arches up (1)', 'Syncline dips down (1)', 'Compression (1)']],
      ['x-td8', 3, ['C10 Folding and faulting'], 'Faults', 'Describe a normal fault, a reverse fault and a tear fault.', ['Block slides down under tension (1)', 'Block pushed up under compression (1)', 'Sideways movement (1)']],
      ['x-td9', 3, ['C10 Folding and faulting'], 'Block landforms', 'Explain how a rift valley and a block mountain form.', ['Faults in stretched crust (1)', 'Rift: middle block drops (1)', 'Block mountain: a block is left high or raised (1)']],
      ['x-td10', 3, ['C10 Earthquakes', 'C7 Earthquakes, volcanoes, floods'], 'Focus and waves', 'Explain focus, epicentre and seismograph.', ['The focus of a quake: where rupture starts (1)', 'Epicentre: point above (1)', 'Seismograph: records waves (1)']],
      ['x-td11', 3, ['C10 Earthquakes'], 'Tsunami', 'Explain how an earthquake can cause a tsunami.', ['Sea floor moves up or down (1)', 'Water is displaced into waves (1)', 'Waves grow tall in shallow water (1)']],
      ['x-td12', 3, ['C10 Earthquakes', 'IG 4 Tectonic hazards'], 'Two quakes', 'Why did Haiti in 2010 lose more lives than Chile, despite a smaller earthquake?', ['Weak buildings (1)', 'Dense, poor city near the epicentre (1)', 'Chile had strict codes and more readiness (1)']],
      ['x-td13', 3, ['C10 Volcanoes'], 'Types', 'Compare shield and composite volcanoes.', ['Shield: runny lava, gentle (1)', 'Composite: layers of ash and thick lava, steep (1)', 'Composite eruptions are more explosive (1)']],
      ['x-td14', 3, ['C10 Volcanoes'], 'Activity and rock', 'Define dormant, and extrusive and intrusive rock.', ['Dormant: quiet but may erupt (1)', 'Extrusive cools on the surface (1)', 'Intrusive cools underground (1)']],
      ['x-td15', 3, ['C10 Volcanoes', 'C7 Earthquakes, volcanoes, floods'], 'Benefits', 'Give three benefits of volcanoes.', ['Fertile soil (1)', 'Geothermal energy (1)', 'Tourism or minerals (1)']]
    ]
  }));
})();
