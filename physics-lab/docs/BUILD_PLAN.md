# Build plan: Physics Lab

**Goal:** a learner can do every physics experiment and calculation in their syllabus on a phone, with no network and no equipment.
**State:** all 55 labs built on 27 December 2026; no teacher has checked them. Built the way `math-lab/` is; the ten gates are in the main `docs/BUILD_PLAN.md`.
**Who:** Grades 4 to 12 and Forms 1 to 5 first. University topics are in "Later".

## Official documents

| Key | Syllabus | Years | Where |
|---|---|---|---|
| `nst` | CAPS Natural Sciences and Technology, Grades 4-6: Energy and Change | 2011, current | education.gov.za, CAPS Intermediate Phase |
| `ns` | CAPS Natural Sciences, Grades 7-9: Energy and Change | 2011, current | education.gov.za, CAPS Senior Phase |
| `caps` | CAPS Physical Sciences, Grades 10-12: physics | 2011, current | education.gov.za, CAPS FET |
| `tech` | CAPS Technical Sciences, Grades 10-12: physics | current | education.gov.za, CAPS FET |
| `eg` | Eswatini EGCSE Physical Science 6888: P1 to P15 | 2027-2029 | https://www.examscouncil.org.sz/upload-centre/syllabus/EGCSE%20Physical%20Science%202027-2029%20Syllabus.pdf |
| `ig` | Cambridge IGCSE Physics 0625, topics 1 to 5 (topic 6 is in Earth and Space Lab) | 2026-2028 | https://www.cambridgeinternational.org/Images/697209-2026-2028-syllabus.pdf |

Watch: the first page of the 2027-2029 EGCSE paper prints code 6884. That is Biology's code; the rest of the paper says 6888.
The 2020 CAPS amendments and yearly teaching plans can move or drop topics: check them at gate 1.

## The labs

### Movement and forces

**`measure` Measuring and uncertainty**
- Does: reads a ruler, vernier, micrometer and stopwatch; repeats a reading; draws a best line; writes the report of a prescribed practical.
- Teaches: measure.method measure.practical measure.tools
- Model: mean and range; percentage uncertainty; period = time ÷ swings.
- Check: `18.4/20` = 0.92
- Traps: zero error is taken off every reading; a graph line need not touch every point.

**`density` Density, floating and sinking**
- Does: weighs a block, finds its volume by displacement, predicts whether it floats.
- Teaches: density.calc density.float
- Model: density = mass ÷ volume.
- Check: `54/20` = 2.7
- Traps: 1 g/cm³ is 1000 kg/m³; a hollow ship floats because its average density counts.

**`vectors` Vectors: adding and splitting**
- Does: drags forces or displacements head to tail; splits one into two parts at right angles.
- Teaches: vectors.add vectors.comp
- Model: components F cos θ and F sin θ; resultant by Pythagoras.
- Check: `hypot(6,8)` = 10 and `50*cos(30*PI/180)` = 43.3
- Traps: give the direction as well as the size; distance is not displacement.

**`motion` Speed, velocity and acceleration**
- Does: moves a taxi on a track with a ticker tape; sees position, velocity and acceleration graphs draw together.
- Teaches: motion.calc motion.define motion.fall motion.graphs
- Model: v = u + at; s = ut + ½at²; v² = u² + 2as.
- Check: `5*4+0.5*2*4**2` = 36
- Traps: the gradient of a position graph is velocity, the area under a velocity graph is displacement; slowing down is not always negative acceleration.

**`forces` Forces: balanced and unbalanced**
- Does: adds pushes, friction and weight to a box; draws the free-body diagram; sees it speed up, slow down or stay.
- Teaches: forces.kinds forces.resultant
- Model: net force; air resistance grows with speed, so there is a top speed.
- Check: `20-12` = 8
- Traps: balanced forces also mean steady speed, not only rest; a normal force is not always equal to weight.

**`field` Mass, weight and field strength**
- Does: weighs the same bag on Earth, the Moon and Mars.
- Teaches: field.weight
- Model: W = mg.
- Check: `60*9.8` = 588
- Traps: use the value of g each syllabus gives (9.8 in CAPS and IGCSE; read EGCSE's own); mass does not change.

**`newton` Newton's three laws**
- Does: pulls joined trolleys; changes mass and force; pairs each force with its partner.
- Teaches: newton.first newton.second newton.third
- Model: F = ma for each body, tension shared.
- Check: `12/(2+4)` = 2 and `4*2` = 8
- Traps: the two forces of a third-law pair act on different bodies, so they never cancel.

**`incline` Friction and slopes**
- Does: tilts a ramp until a block slips; compares static and kinetic friction.
- Teaches: incline.friction incline.slope
- Model: weight parts mg sin θ and mg cos θ; f = μN.
- Check: `10*9.8*sin(30*PI/180)` = 49 and `0.5*10*9.8*cos(30*PI/180)` = 42.4
- Traps: static friction only matches the push up to its maximum; friction does not depend on contact area in this model.

**`gravity` Universal gravitation**
- Does: changes masses and distance; sees the pull fall with the square of distance.
- Teaches: gravity.law
- Model: F = Gm₁m₂/r².
- Check: `6.67e-11*5.97e24/(6.371e6)**2` = 9.81
- Traps: r is measured between centres; doubling r makes the pull a quarter.

**`momentum` Momentum, impulse and collisions**
- Does: crashes two trolleys that bounce or stick; adds an airbag and sees force fall as time grows.
- Teaches: momentum.conserve momentum.define momentum.impulse
- Model: total mv kept in a closed system; FΔt = Δp.
- Check: `(2*3+1*0)/(2+1)` = 2 and `1000*20/0.1` = 200000
- Traps: choose a positive direction first; momentum is kept in every collision, kinetic energy only in elastic ones.

**`projectile` Up and down: vertical projectiles**
- Does: throws a ball up from a cliff; reads its height, time and speed; turns air resistance on to compare.
- Teaches: projectile.motion
- Model: constant g downwards; same speed on the way down at the same height.
- Check: `20**2/(2*9.8)` = 20.4
- Traps: acceleration at the top is still 9.8 down, although velocity is zero.

**`moments` Turning forces and balance**
- Does: hangs weights on a beam; finds the centre of gravity of a card; tips a loaded bus.
- Teaches: moments.calc moments.stability
- Model: moment = force × distance at right angles; clockwise = anticlockwise at balance.
- Check: `300*1.5/1` = 450
- Traps: use the perpendicular distance; a wide base and a low centre of gravity make a thing stable.

**`machines` Simple machines**
- Does: lifts a load with a lever, pulley, ramp or gears.
- Teaches: machines.levers
- Model: mechanical advantage = load ÷ effort; efficiency = useful work ÷ work put in.
- Check: `400/100` = 4
- Traps: a machine never gives more energy out than in: less force means more distance.

**`springs` Springs, stretching and stiffness**
- Does: hangs weights, plots stretch, passes the limit; compares a wire's stress and strain.
- Teaches: springs.elastic springs.hooke
- Model: F = kx up to the limit; stress = F/A; strain = ΔL/L.
- Check: `10/0.05` = 200
- Traps: x is the extension, not the length.

**`circular` Moving in a circle**
- Does: swings a stone, a car on a bend; cuts the string.
- Teaches: circular.motion
- Model: the force points to the centre; for older learners F = mv²/r.
- Check: `1000*10**2/50` = 2000
- Traps: there is no outward force on the stone; when the string is cut it leaves along the tangent.

**`hydraulics` Pressure and hydraulics**
- Does: stands on snow in boots or skis; dives in a dam; lifts a car with a small piston; compares thick and thin oils.
- Teaches: hydraulics.pressure hydraulics.viscosity
- Model: p = F/A; p = ρgh; equal pressure in both pistons.
- Check: `1000*9.8*10` = 98000 and `100*0.5/0.01` = 5000
- Traps: liquid pressure depends on depth, not on the width of the tank; add air pressure for total pressure.

### Energy and heat

**`energyforms` Kinds of energy**
- Does: follows energy through a torch, a drum, a wind-up toy and a cooking fire.
- Teaches: energyforms.chain energyforms.kinds
- Model: an energy chain; the total stays the same.
- Check: `100-90` = 10
- Traps: energy is transferred, not used up; food and wood store energy.

**`energycons` Potential and kinetic energy**
- Does: drops a ball and rides a ramp; watches the two bars swap; adds friction and sees the heat.
- Teaches: energycons.conserve energycons.energy
- Model: Ep = mgh, Ek = ½mv², total kept when there is no friction.
- Check: `sqrt(2*9.8*5)` = 9.9
- Traps: speed at the bottom does not depend on mass; with friction the missing energy is heat.

**`workpower` Work, energy and power**
- Does: pushes a crate, climbs stairs, drives up a hill; reads net work and power.
- Teaches: workpower.efficiency workpower.power workpower.work
- Model: W = FΔx cos θ; net work = ΔEk; P = W/t = Fv.
- Check: `60*9.8*3/6` = 294
- Traps: a force at right angles to the movement does no work; friction does negative work.

**`fuelpower` Where electricity comes from**
- Does: runs coal, hydro, solar, wind and nuclear stations; matches supply to a day's demand; sees load-shedding when it falls short.
- Teaches: fuelpower.grid fuelpower.sources fuelpower.station
- Model: efficiency = useful output ÷ input; hydro power = efficiency × ρgQh.
- Check: `0.9*1000*9.8*50*100/1e6` = 44.1
- Confirm: today's share of each source for South Africa (Eskom) and Eswatini (EEC), with the year.
- Traps: renewable is not the same as free of harm; figures change, so show the year.

**`temperature` Temperature and expansion**
- Does: marks a thermometer from ice and steam; heats a bar and a bridge gap; converts to kelvin.
- Teaches: temperature.expansion temperature.scales
- Model: linear scale between two fixed points; T(K) = t + 273.
- Check: `27+273` = 300
- Traps: heat and temperature are different; water boils below 100 °C on the Highveld.

**`heatcap` Specific heat**
- Does: heats equal masses of water, oil and copper; mixes hot and cold water.
- Teaches: heatcap.calc
- Model: Q = mcΔT; heat lost = heat gained.
- Check: `2*4200*30` = 252000
- Traps: real results are higher because heat escapes.

**`statechange` Melting, boiling and evaporation**
- Does: draws a heating curve; compares boiling with evaporation.
- Teaches: statechange.change
- Model: temperature stays the same while the state changes.
- Check: `0.5*334000` = 167000
- Traps: evaporation happens at any temperature, only at the surface, and cools what is left.

**`heatflow` Conduction, convection and radiation**
- Does: insulates a house and a hot box; compares black and shiny tins; watches a sea breeze.
- Teaches: heatflow.insulate heatflow.modes heatflow.radiation
- Model: rate falls with thickness; dark dull surfaces absorb and emit best.
- Check: `0.6*10*15/0.2` = 450
- Traps: heat does not rise, warm air does; trapped air is the insulator in a blanket.

**`gaslaws` Particles and gas laws**
- Does: squeezes and heats a gas; sees particles hit the walls.
- Teaches: gaslaws.laws gaslaws.particles
- Model: pV/T constant, T in kelvin. Chemistry Lab uses the same function for `idealgas`.
- Check: `100*3/1.5` = 200
- Traps: always kelvin; particles move faster, they do not grow.

**`engines` Heat engines and fridges**
- Does: runs an engine between hot and cold; reads the work and the waste heat.
- Teaches: 
- Teaches: engines.thermo
- Model: ΔU = Q − W; efficiency = W ÷ Q in.
- Check: `300/1000*100` = 30
- Traps: some heat must go to the cold side; a fridge warms the kitchen.

### Waves, sound and light

**`pulses` Pulses that meet**
- Does: sends two pulses along a rope and adds them.
- Teaches: pulses.super
- Model: heights add while they overlap.
- Check: `3+(-2)` = 1
- Traps: after meeting, each pulse carries on unchanged.

**`waves` Waves: length, frequency and speed**
- Does: makes transverse and longitudinal waves; freezes them to measure.
- Teaches: waves.basic waves.calc waves.longitudinal
- Model: v = fλ; f = 1/T.
- Check: `5*0.4` = 2
- Traps: the wave moves, the water or rope only moves about its place; a displacement-time graph gives period, not wavelength.

**`sound` Sound**
- Does: changes pitch and loudness; times an echo; uses ultrasound to look inside a body.
- Teaches: sound.basic sound.echo sound.ultrasound
- Model: distance = speed × time ÷ 2 for an echo.
- Check: `340*0.6/2` = 102
- Traps: pitch is frequency, loudness is amplitude; no sound in a vacuum; faster in solids.

**`doppler` The Doppler effect**
- Does: drives past with a siren; measures blood flow; sees a galaxy's light redden.
- Teaches: doppler.effect
- Model: f_L = f_s (v ± v_L)/(v ∓ v_s).
- Check: `400*340/(340-20)` = 425
- Traps: frequency is steady while the source approaches at steady speed; it does not climb as it gets nearer.

**`reflect` Reflection and mirrors**
- Does: aims a ray at a mirror; finds the image.
- Teaches: reflect.law
- Model: angle in = angle out, from the normal.
- Check: `90-35` = 55
- Traps: measure from the normal; a plane mirror image is virtual and as far behind as the object is in front.

**`refract` Refraction and total internal reflection**
- Does: sends light into glass and water; finds the critical angle; follows an optic fibre.
- Teaches: refract.dispersion refract.snell refract.tir
- Model: n₁ sin θ₁ = n₂ sin θ₂; sin c = n₂/n₁.
- Check: `asin(sin(30*PI/180)/1.5)*180/PI` = 19.5 and `asin(1/1.5)*180/PI` = 41.8
- Traps: total internal reflection only from the slower to the faster medium.

**`lens` Lenses, eye and camera**
- Does: moves a candle in front of a lens; fixes long and short sight.
- Teaches: lens.images
- Model: 1/f = 1/u + 1/v; ray diagrams.
- Check: `1/(1/10-1/30)` = 15
- Traps: real images can be shown on a screen, virtual ones cannot; inside the focal length the image is virtual.

**`diffraction` Diffraction**
- Does: narrows a gap and sees the wave spread.
- Teaches: diffraction.gap
- Model: spread grows with wavelength ÷ gap width.
- Check: `asin(650e-9/2e-6)*180/PI` = 19
- Traps: diffraction does not change wavelength or speed.

**`spectrum` The electromagnetic spectrum**
- Does: orders the waves; matches each to its use and its danger; splits white light.
- Teaches: spectrum.colour spectrum.order spectrum.photon spectrum.uses
- Model: c = fλ; E = hf.
- Check: `3e8/100e6` = 3 and `6.63e-34*5e14` = 3.315e-19
- Traps: all travel at the same speed in a vacuum; higher frequency means more energy per photon. Cell-phone waves are not ionising.

**`photo` The photoelectric effect**
- Does: shines colours on metals; sees when electrons leave.
- Teaches: photo.effect
- Model: hf = W₀ + Ek max.
- Check: `(6.63e-34*1.2e15-6.9e-19)/1e-19` = 1.056
- Traps: brighter light below the threshold frees nothing; brighter light above it frees more electrons, not faster ones.

**`spectra` Emission and absorption spectra**
- Does: heats gases, sees their lines, names a gas in a star.
- Teaches: spectra.lines
- Model: photon energy = gap between levels.
- Check: `(3.4-1.51)*1.6e-19/6.63e-34/1e14` = 4.56
- Traps: emission lines are bright, absorption lines dark, at the same colours.

### Electricity and magnets

**`charge` Static charge**
- Does: rubs a ruler, picks up paper, earths a tanker.
- Teaches: charge.quant charge.static
- Model: electrons move; charge comes in steps of 1.6 × 10⁻¹⁹ C and is shared by touching.
- Check: `(6-2)/2` = 2
- Traps: only electrons move in a solid; a neutral thing can be pulled because its charge shifts.

**`coulomb` Coulomb's law and electric fields**
- Does: places charges, draws field lines, measures force.
- Teaches: coulomb.field coulomb.force
- Model: F = kQ₁Q₂/r²; E = kQ/r².
- Check: `9e9*2e-6*3e-6/0.3**2` = 0.6
- Traps: leave signs out of the sum and use them for direction; field lines point the way a positive charge is pushed.

**`conductors` Conductors and insulators**
- Does: tests a nail, coin, pencil lead, plastic and water in a circuit.
- Teaches: conductors.test
- Model: lights or does not light.
- Check: `3/6` = 0.5 (a 3 V cell, a 6 Ω lamp and a metal in the gap, in amperes)
- Confirm: each result on a real circuit before release.
- Traps: tap water conducts, so never touch switches with wet hands.

**`cells` Making a cell**
- Does: puts zinc and copper in a lemon; joins cells. The chemistry is in Chemistry Lab `galvanic`.
- Teaches: cells.series
- Model: cells in series add their voltages.
- Check: `3*1.5` = 4.5
- Traps: the fruit is not the energy source: the zinc is used up.

**`ohm` Current, voltage and resistance**
- Does: changes voltage and wire; plots V against I for a resistor, a lamp and a diode.
- Teaches: ohm.current ohm.graph ohm.resistance
- Model: R = V/I; Q = It.
- Check: `12/4` = 3 and `3*60` = 180
- Traps: the resistor must stay at one temperature; a voltmeter goes across, an ammeter goes in line.

**`circuits` Series and parallel circuits**
- Does: builds any circuit from parts; reads meters; finds a fault.
- Teaches: circuits.basic circuits.parallel circuits.series
- Model: a full circuit solver (nodal analysis).
- Check: `1/(1/6+1/3)` = 2
- Traps: current is not used up; adding a branch in parallel lowers the total resistance; warn on a short circuit.

**`internalr` Internal resistance**
- Does: loads a battery until its voltage drops; reads emf from a graph.
- Teaches: internalr.emf
- Model: ε = I(R + r).
- Check: `12/(5+1)` = 2 and `2*5` = 10
- Traps: the terminal voltage equals the emf only when no current flows.

**`homepower` Electricity at home**
- Does: adds up a home's bill; wires a plug; trips the breaker.
- Teaches: homepower.cost homepower.power homepower.safety
- Model: P = VI = I²R = V²/R; cost = kW × h × tariff.
- Check: `2*3*2.5` = 15 and `2000/230` = 8.7
- Confirm: this year's tariffs from Eskom or the municipality and from EEC, with the date.
- Traps: kWh is energy, not power; the fuse goes in the live wire; the learner can type their own tariff.

**`magnets` Magnets and the Earth's field**
- Does: draws field lines with a compass; compares true and magnetic north.
- Teaches: magnets.basic magnets.earth magnets.field
- Model: field of a bar magnet.
- Check: `360-20` = 340
- Traps: field lines run from N to S outside the magnet; the Earth's magnetic pole in the north behaves as a south pole.

**`emfield` The field around a current**
- Does: builds an electromagnet; uses the right-hand rule.
- Teaches: emfield.current
- Model: B = μ₀I/2πr for a wire; more turns, more pull.
- Check: `4e-7*PI*10/(2*PI*0.05)/1e-5` = 4
- Traps: soft iron loses its magnetism when switched off, steel keeps it.

**`induction` Making a voltage with a magnet**
- Does: pushes a magnet through a coil at different speeds.
- Teaches: induction.faraday
- Model: ε = −NΔΦ/Δt; Φ = BA cos θ.
- Check: `100*0.02/0.1` = 20
- Traps: no change, no voltage; the angle is measured from the normal to the coil; the minus sign means it opposes the change.

**`motorgen` Motors and generators**
- Does: turns a coil to make current; feeds it current to turn; swaps slip rings for a split ring.
- Teaches: motorgen.ac motorgen.generator motorgen.motor
- Model: ε = ε_max sin ωt; rms = max ÷ √2.
- Check: `325/sqrt(2)` = 230
- Traps: slip rings give alternating current, a split ring gives direct current; a motor uses the left-hand rule.

**`transformer` Transformers and the grid**
- Does: steps voltage up for the long line and down for the home; compares the loss.
- Teaches: transformer.grid transformer.ratio
- Model: Vs/Vp = Ns/Np; loss = I²R.
- Check: `230*50/1000` = 11.5 and `(100e3/11e3)**2*5` = 413
- Traps: only alternating current works; high voltage means low current and less loss.

**`capacitor` Capacitors**
- Does: charges plates; changes area and gap.
- Teaches: capacitor.calc
- Model: C = Q/V.
- Check: `100e-6*12/1e-3` = 1.2
- Traps: a capacitor can hold charge after the power is off.

**`semicon` Semiconductors, diodes and LEDs**
- Does: joins p and n material; turns a diode round; builds a rectifier; lights an LED screen pixel.
- Teaches: semicon.diode semicon.led
- Model: a diode conducts one way above about 0.7 V (silicon).
- Check: `(5-2)/0.02` = 150
- Traps: an LED needs a resistor in series; doping adds electrons or holes, the material stays neutral.

**`logic` Logic gates**
- Does: joins gates to make an alarm; fills truth tables. Code Lab and Make Lab use the same lab.
- Teaches: logic.gates
- Model: Boolean functions.
- Check: `Number(!(1&&1))` = 0
- Traps: NAND is NOT after AND; list every row of the table.

### The atom

**`nucleus` Inside the atom and radiation**
- Does: fires alpha particles at gold foil; blocks alpha, beta and gamma; balances a decay.
- Teaches: nucleus.atom nucleus.radiation
- Model: alpha: mass −4, number −2; beta: number +1.
- Check: `238-4` = 234 and `92-2` = 90
- Traps: a thing that has been irradiated is not radioactive; gamma changes neither number.

**`halflife` Half-life**
- Does: throws dice as atoms; draws the curve; dates a bone; subtracts background counts.
- Teaches: halflife.calc
- Model: N = N₀ × ½^(t/T).
- Check: `800*0.5**(24/8)` = 100
- Traps: which atom goes next is chance; take the background away first.

## Order of work

- **Wave 1, most examined**: `measure` `vectors` `motion` `forces` `field` `newton` `energycons` `workpower` `ohm` `circuits` `homepower` `waves`
- **Wave 2, finish Grade 12 and EGCSE**: `momentum` `projectile` `doppler` `internalr` `induction` `motorgen` `photo` `spectra` `refract` `lens` `reflect` `spectrum` `transformer` `magnets` `emfield` `nucleus` `halflife`
- **Wave 3, finish Grades 10 and 11 and IGCSE**: `density` `incline` `gravity` `moments` `springs` `circular` `hydraulics` `temperature` `heatcap` `statechange` `heatflow` `gaslaws` `pulses` `sound` `diffraction` `charge` `coulomb`
- **Wave 4, Grades 4 to 9 and technical schools**: `energyforms` `fuelpower` `conductors` `cells` `machines` `engines` `capacitor` `semicon` `logic`

## Engine and data

Reuse Math Lab's `engine.js` graphs. New, each a pure function with its own tests: fixed-step movement, circuit solver, ray tracer.
Data: physical constants from NIST (https://physics.nist.gov/cuu/Constants), current tariffs and energy mix with their year. No downloads needed to run.

## Safety and honesty

Mains electricity, radiation and lasers carry a safety line. Every screen says what the model leaves out (air, friction, heat loss).

## Later (not needed for a school release)

A level, then first-year university: projectiles at an angle, simple harmonic motion, electromagnetic theory, relativity, quantum wells.
