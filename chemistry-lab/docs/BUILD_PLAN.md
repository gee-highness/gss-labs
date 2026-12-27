# Build plan: Chemistry Lab

**Goal:** every school experiment, safely, on a phone: what a school cannot afford or should not risk.
**State:** started 27 December 2026. Built the way `physics-lab/` is; the ten gates are in the main `docs/BUILD_PLAN.md`.
**Who:** Grades 4 to 12 and Forms 1 to 5 first.

## Official documents

| Key | Syllabus | Years | Where |
|---|---|---|---|
| `nst` | CAPS Natural Sciences and Technology, Grades 4-6: Matter and Materials | 2011, current | education.gov.za, CAPS Intermediate Phase |
| `ns` | CAPS Natural Sciences, Grades 7-9: Matter and Materials | 2011, current | education.gov.za, CAPS Senior Phase |
| `caps` | CAPS Physical Sciences, Grades 10-12: chemistry | 2011, current | education.gov.za, CAPS FET |
| `tech` | CAPS Technical Sciences, Grades 10-12: chemistry | current | education.gov.za, CAPS FET |
| `eg` | Eswatini EGCSE Physical Science 6888: C1 to C13 | 2027-2029 | https://www.examscouncil.org.sz/upload-centre/syllabus/EGCSE%20Physical%20Science%202027-2029%20Syllabus.pdf |
| `ig` | Cambridge IGCSE Chemistry 0620 | 2026-2028 | https://www.cambridgeinternational.org/Images/697205-2026-2028-syllabus.pdf |

The CAPS Grade 11 lithosphere and Grade 10 hydrosphere topics and the fertiliser topic have been moved or cut in some yearly plans: check at gate 1.

## The labs

### Matter

**`materials` Materials and what they are for**
- Does: tests strength, bending, heat and waterproofing; picks a material for a job.
- Model: a table of properties.
- Check: `7.87/2.7` = 2.915
- Traps: a property belongs to the material, not the object's shape.

**`states` Solids, liquids and gases**
- Does: heats and cools particles; reads the state from melting and boiling points.
- Model: particle spacing and speed; state from two temperatures.
- Check: `Number(25>-7 && 25<59)` = 1
- Traps: particles do not melt or grow; bromine is a liquid at room temperature.

**`diffusion` Diffusion**
- Does: lets two gases meet in a tube; compares light and heavy ones.
- Model: rate falls with the square root of molecular mass.
- Check: `sqrt(36.5/17)` = 1.465
- Traps: ammonia travels further than hydrogen chloride, so the ring forms nearer the acid end.

**`classify` Elements, compounds and mixtures**
- Does: sorts particle pictures and real things.
- Model: one kind of atom, joined kinds, or not joined.
- Confirm: ten substances sorted by a chemistry teacher.
- Traps: a molecule can be an element (O₂); air is a mixture.

**`separate` Separating mixtures**
- Does: picks filtering, evaporation, distillation, a magnet or a funnel, and sees what each leaves behind.
- Model: which property differs.
- Check: `100-78` = 22
- Traps: a filter does not remove salt; the vapour that comes over first has the lowest boiling point.

**`purity` Chromatography and purity**
- Does: runs dyes up paper; measures Rf; checks a melting point.
- Model: Rf = spot distance ÷ solvent distance.
- Check: `4.2/7` = 0.6
- Traps: draw the start line in pencil; a pure substance melts at one sharp temperature.

**`solutions` Dissolving and concentration**
- Does: stirs, warms and crushes; draws a solubility curve; mixes a given strength.
- Model: c = n/V; saturated at a limit that depends on temperature.
- Check: `(5.85/58.5)/0.5` = 0.2
- Traps: V in dm³; dissolving is not melting.

**`water` Clean water**
- Does: takes river water through settling, filtering and chlorine; tests hardness.
- Model: what each step removes.
- Confirm: household treatment advice from the World Health Organization (https://www.who.int).
- Traps: clear water can still carry germs; distilling removes salt, filtering does not.

### Atoms and bonding

**`atom` Build an atom**
- Does: adds protons, neutrons and electrons; makes isotopes and ions.
- Model: Z, A, charge; average atomic mass from abundance.
- Check: `0.75*35+0.25*37` = 35.5
- Traps: the number of protons alone names the element.

**`electrons` Electron arrangement**
- Does: fills shells, then orbitals for Grade 10 up.
- Model: 2, 8, 8 for early grades; 1s 2s 2p 3s 3p 4s for CAPS.
- Check: `2+2+6+2+6+2` = 20
- Traps: 4s fills before 3d; one electron in each p orbital before pairing.

**`periodic` The Periodic Table**
- Does: colours the table by size, ionisation energy, electronegativity or state.
- Model: group and period from the arrangement.
- Confirm: atomic masses against IUPAC (https://iupac.org).
- Traps: hydrogen is in group 1's place but is not a metal; each syllabus prints its own rounded masses.

**`groups` Groups 1, 7, noble gases and transition metals**
- Does: drops lithium, sodium and potassium in water; swaps halogens.
- Model: group 1 more reactive going down, group 7 less.
- Confirm: colours and observations in the board's own wording.
- Traps: chlorine pushes out bromide; bromine does not push out chloride.

**`ionic` Ionic bonds**
- Does: moves electrons from metal to non-metal; builds the lattice.
- Model: charges must cancel.
- Check: `2*3-3*2` = 0
- Traps: solid salt does not conduct, molten or dissolved salt does; there is no molecule of salt.

**`covalent` Covalent bonds**
- Does: shares pairs; draws dot-and-cross diagrams with double and triple bonds.
- Model: full outer shells, with hydrogen at 2.
- Check: `(8-6)/2+(8-6)/2` = 2
- Traps: count lone pairs too; bonds inside a molecule are strong, forces between molecules are weak.

**`metallic` Metallic bonding and alloys**
- Does: bends a pure metal and an alloy.
- Model: positive ions in a sea of electrons; other atoms stop layers sliding.
- Check: `100-70` = 30
- Traps: electrons, not ions, carry the current in a metal.

**`structures` Giant and simple structures**
- Does: compares diamond, graphite, silica, ice and iodine.
- Model: melting point and conduction from the structure.
- Confirm: melting points in the NIST Chemistry WebBook (https://webbook.nist.gov).
- Traps: graphite conducts along its layers; melting a simple molecule breaks forces, not bonds.

**`shapes` Shapes and polar molecules**
- Does: turns 3D molecules; adds lone pairs; compares electronegativity.
- Model: electron pairs keep apart; polar if the bond pulls do not cancel.
- Check: `3.5-2.1` = 1.4
- Traps: CO₂ has polar bonds but is not a polar molecule; use the table of values the exam gives.

**`imf` Forces between molecules**
- Does: ranks boiling points; swaps London, dipole and hydrogen bonds.
- Model: stronger forces, higher boiling point, lower vapour pressure.
- Check: `100-(-60)` = 160
- Traps: hydrogen bonds need H joined to N, O or F.

**`idealgas` Gases that behave**
- Does: uses all four gas quantities together; finds when real gases stray.
- Model: pV = nRT.
- Check: `1*8.31*273/101300*1000` = 22.4
- Traps: Pa, m³ and K; real gases stray at high pressure and low temperature.

### Amounts and equations

**`formulas` Names and formulas**
- Does: builds formulas from ions; names compounds.
- Model: valencies cross and simplify.
- Check: `40+2*(16+1)` = 74
- Traps: brackets multiply everything inside; -ide, -ite and -ate differ.

**`reactions` Physical or chemical change?**
- Does: watches ten changes and decides; names the signs.
- Model: new substance or not; mass kept.
- Check: `24+16` = 40
- Traps: dissolving is physical here; a gas leaving an open flask only seems to lose mass.

**`balance` Balancing equations**
- Does: adds molecules until both sides match.
- Model: atoms and charge counted by the app for any typed equation.
- Check: `2*2+2*1` = 6
- Traps: change the numbers in front, never the small numbers.

**`mole` The mole**
- Does: turns mass, particles and gas volume into moles.
- Model: n = m/M; N = nN_A; V = n × molar volume.
- Check: `9/18` = 0.5 and `0.5*6.02e23/1e23` = 3.01
- Traps: 22.4 dm³ at standard temperature and pressure (CAPS), 24 dm³ at room conditions (IGCSE; read EGCSE's own).

**`limiting` Limiting reagents, yield and empirical formula**
- Does: runs out of one reactant; works out yield and purity.
- Model: divide moles by the number in the equation; smallest wins.
- Check: `min(10/2,3/1)` = 3 and `40/50*100` = 80
- Traps: the smaller mass is not always the limiting one.

### How reactions go

**`energychange` Heat in, heat out**
- Does: draws the energy hill; adds up bond energies; adds a catalyst.
- Model: ΔH = bonds broken − bonds made.
- Check: `436+242-2*431` = -184
- Traps: breaking bonds takes energy; a catalyst lowers the hill, not ΔH.

**`rate` Speed of reactions**
- Does: changes heat, strength, surface and catalyst; collects gas and draws the curve.
- Model: collision theory; rate = change ÷ time.
- Check: `(60-0)/30` = 2
- Traps: steeper means faster; the same amounts give the same final volume.

**`equilibrium` Reversible reactions**
- Does: disturbs a balanced reaction and predicts the shift.
- Model: Le Chatelier's principle.
- Confirm: four disturbances of 2SO2 + O2 = 2SO3 worked by hand.
- Traps: only temperature changes Kc; a catalyst gets there sooner and shifts nothing.

**`kc` The equilibrium constant**
- Does: fills in the start, change and end table.
- Model: products over reactants, each to its power.
- Check: `0.4**2/(0.2*0.2)` = 4
- Traps: concentrations, not moles; leave out solids and pure liquids.

**`redox` Oxidation and reduction**
- Does: gives oxidation numbers; joins half-reactions.
- Model: numbers add to the charge.
- Check: `-1-4*-2` = 7
- Traps: the oxidising agent is itself reduced.

### Acids

**`acids` Acids and bases**
- Does: adds indicators to kitchen liquids; reacts acids with metals, oxides and carbonates.
- Model: the four general reactions; proton given or taken for Grade 11 up.
- Confirm: indicator colours in the board's wording.
- Traps: strong is not the same as concentrated; copper does not react with dilute acid.

**`ph` The pH scale**
- Does: dilutes an acid ten times and again; predicts a salt's pH.
- Model: pH = −log[H₃O⁺]; Kw = 10⁻¹⁴ at 25 °C.
- Check: `-log10(0.01)` = 2 and `14-(-log10(0.001))` = 11
- Traps: one step is ten times; a salt solution is not always neutral.

**`titration` Titration**
- Does: opens a burette drop by drop; picks an indicator; reads the curve.
- Model: moles at the end point.
- Check: `0.1*25/20` = 0.125
- Traps: read the bottom of the curve at eye level; use the ratio in the equation; leave out the rough run.

**`oxides` Oxides**
- Does: burns metals and non-metals and tests the result.
- Model: metal oxides basic, non-metal oxides acidic, a few neutral or both.
- Check: `24+16` = 40
- Traps: carbon monoxide is neutral and poisonous; aluminium and zinc oxides act both ways.

**`salts` Making salts**
- Does: picks the method for a salt: excess solid, titration or precipitate.
- Model: solubility rules.
- Check: `207+32+4*16` = 303
- Traps: an insoluble salt is made from two solutions; do not boil dry if you want crystals.

**`iontests` Tests for ions and gases**
- Does: gets an unknown and works out what it is.
- Model: result table for each ion and gas.
- Confirm: every result in the board's own table (6888 C9.4 and C9.5; 0620 12.5).
- Traps: zinc and aluminium need ammonia to tell apart; colours are marked on exact words.

**`carbonates` Limestone and carbonates**
- Does: heats limestone, adds water, makes lime for a field.
- Model: CaCO₃ → CaO + CO₂.
- Check: `56/100*50` = 28
- Traps: quicklime and slaked lime are different and both burn skin.

### Metals and electricity

**`metalsort` Metals and non-metals**
- Does: tests shine, bending, sound and conduction; picks the metal for a pot, wire or aeroplane.
- Model: property table.
- Check: `8.96/2.7` = 3.32
- Traps: graphite conducts but is not a metal; mercury is a liquid metal.

**`reactivity` The reactivity series**
- Does: drops metals in water, acid and other metals' solutions.
- Model: the higher metal pushes out the lower.
- Confirm: ten metal and salt pairs against the series in 6888 C10 and 0620.
- Traps: aluminium looks unreactive because of its oxide coat.

**`corrosion` Rust and how to stop it**
- Does: leaves nails in five tubes; paints, oils and galvanises.
- Model: iron needs both water and oxygen.
- Check: `4+3*2-2*2` = 6
- Traps: only iron and steel rust; zinc protects even when scratched.

**`extraction` From ore to metal**
- Does: runs a blast furnace and an aluminium cell; follows gold from the reef.
- Model: carbon for metals below it, electrolysis for metals above.
- Check: `112/160*1000` = 700
- Traps: cyanide is named as a hazard, with no procedure; show harm to land and water as well as jobs.

**`electrolysis` Electrolysis**
- Does: splits molten salt, brine and copper sulfate; plates a spoon.
- Model: which ion is discharged; for Grade 12 the standard potentials.
- Check: `2*96500/96500` = 2
- Traps: oxidation at the anode in every cell; with copper electrodes the anode dissolves.

**`galvanic` Cells and batteries**
- Does: joins two half-cells; adds a salt bridge; predicts the voltage.
- Model: E = E(cathode) − E(anode) at standard conditions.
- Check: `0.34-(-0.76)` = 1.1
- Traps: do not multiply E by the numbers in the equation; the voltage falls to zero as the cell runs down.

**`fuelcell` Fuel cells and solar cells**
- Does: feeds hydrogen and oxygen in; compares with a petrol engine.
- Model: 2H₂ + O₂ → 2H₂O.
- Check: `2*2+32` = 36
- Traps: most hydrogen today is made from fossil fuel: confirm the share and its year.

### Carbon

**`organicnames` Naming carbon compounds**
- Does: draws a molecule and gets its name; types a name and gets the drawing; finds isomers.
- Model: longest chain, lowest numbers, group ending.
- Check: `2*6+2` = 14
- Traps: number from the end nearest the main group; two drawings can be one molecule.

**`organicprops` Boiling points and chains**
- Does: compares chain length, branches and groups.
- Model: more contact, stronger forces.
- Confirm: each boiling point in the NIST WebBook.
- Traps: change only one thing in a fair comparison.

**`organicreact` Reactions of carbon compounds**
- Does: picks reactants and conditions; follows a map from alkane to ester.
- Model: substitution, addition, elimination, cracking.
- Check: `10-8` = 2
- Traps: bromine water loses colour with alkenes at once; alkanes need light.

**`alcohols` Alcohols, acids and esters**
- Does: ferments sugar; makes a fruit smell.
- Model: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.
- Check: `180-2*46` = 88
- Traps: methanol is a poison: no drink-making steps; the acid catalyst is named in the answer.

**`polymers` Plastics**
- Does: joins units by addition and by condensation; sorts plastic for recycling.
- Model: chain mass = number × unit mass.
- Check: `28000/28` = 1000
- Traps: the repeat unit has no double bond; condensation gives off a small molecule.

**`fuels` Fuels**
- Does: splits crude oil by boiling point; burns with much and little air; makes biodiesel on paper.
- Model: complete and incomplete burning.
- Check: `3+4/2` = 5
- Traps: a heater in a closed room makes carbon monoxide; small molecules come off at the top.

### Air, soil and industry

**`air` Air and pollution**
- Does: measures the oxygen in air; traces acid rain and the greenhouse effect.
- Model: share by volume.
- Check: `(100-79)/100` = 0.21
- Confirm: carbon dioxide level from NOAA (https://gml.noaa.gov), with its date.
- Traps: the ozone hole and climate change are two problems.

**`fertiliser` Fertilisers and the big processes**
- Does: runs Haber, contact and Ostwald plants; reads N:P:K on a bag.
- Model: yield against pressure and temperature; share of nutrient.
- Check: `28/80*100` = 35 and `0.22*3/9*50` = 3.667
- Traps: 450 °C is a compromise between speed and yield; run-off feeds algae; ammonium nitrate is taught as a fertiliser only.

## Order of work

- **Wave 1, the base of everything**: `atom` `electrons` `periodic` `formulas` `balance` `mole` `states` `classify` `ionic` `covalent` `reactions` `acids`
- **Wave 2, finish Grade 12 and EGCSE**: `rate` `equilibrium` `kc` `ph` `titration` `redox` `galvanic` `electrolysis` `organicnames` `organicprops` `organicreact` `alcohols` `polymers` `fertiliser` `iontests` `salts` `reactivity` `extraction`
- **Wave 3, finish Grades 10 and 11 and IGCSE**: `limiting` `energychange` `shapes` `imf` `idealgas` `metallic` `structures` `groups` `oxides` `carbonates` `solutions` `purity` `diffusion` `corrosion` `fuels` `air` `fuelcell`
- **Wave 4, Grades 4 to 9**: `materials` `separate` `water` `metalsort`

## Engine and data

New pure functions: formula reader and mass, equation balancer, titration curve, equilibrium solver, name builder. Small 3D ball-and-stick drawing; no Mol*.
Data: element table (IUPAC masses, Pauling electronegativity), standard potentials and solubility rules as printed in each board's data sheet.

## Safety and honesty

Every experiment shows its hazard signs (GHS, https://unece.org/ghs) and says what a real one needs. No steps for explosives, poisons, drugs, drink or gases that harm.

## Later

A level and first year: orbitals, entropy, buffers, spectroscopy, mechanisms.
