# Missions for every lab

First draft, 28 December 2026. Written after opening each lab and reading its controls. **Nothing here is built, and no teacher has checked it.** Strike out or rewrite any line.

- **Do it**: the learner makes this happen in the lab.
- **Predict it**: asked before the result shows. The lab itself shows the answer, so no new fact is added without a source.
- **Explain it**: the third mission is the two checkpoint questions every lab already has.
- A mission joins the app only when a test has reached its goal in the lab and the fact it teaches is in `docs/CHECKS.tsv`.

**Built (28 December 2026):** `dna` `selection` `lines` `equations` `circuits` `projectile` `metalsort` `iontests` `rivers` `southafrica`. Their rows below show what the app asks. `dna` `lines` `equations` `metalsort` `iontests` `southafrica` have their own hands-on part (build, move, next, sort, case, touch). Changed from the draft: `selection` now removes malaria, because the lab opens with the allele already kept; `circuits`, `projectile` and `rivers` use the lab's own controls with a sharper goal. A test (`scripts/check_missions.cjs`) reaches every built goal. No teacher or learner has tried them.

`homesafety` is now Sort it, not Crack the case: a question with a wrong pair could be read as saying that pair is safe.

**Where this stands (28 December 2026):** Chemistry is played the way named here. So is Math. Each built row shows what the app asks.

337 labs: Build it 44, Run a test 30, Turn and watch 90, Crack the case 29, Move the point 65, Sort it 35, Touch the picture 25, Tool 6, Next move 13.

## Genome (82)

| Lab | Way to play | Do it | Predict it |
|---|---|---|---|
| `dna` | Build it | Build the partner strand with every pair right | Which base pairs with G? |
| `meiosis` | Run a test | Make gametes until one has a chromosome too many. Here the chance is 1 in 10, far higher than in life | Each division has the same chance of this mistake. With many more divisions, the share of mistakes is? |
| `variation` | Turn and watch | Change the number of genes until the spread falls into just three groups | Adding more genes makes the groups? |
| `pedigree` | Crack the case | Who in this family must be a carrier? The condition is recessive | Can two unaffected parents have an affected child? |
| `hw` | Run a test | Of 1 000 people, 0.3 of the alleles are A and 0.7 are a. How many are Aa if mating is random? | A population with far fewer Aa people than expected. Does it fit the balanced pattern? |
| `dihybrid` | Build it | Choose two parents whose young can show all four types | The two genes sit close together on one chromosome. What changes? |
| `selection` | Run a test | Take malaria away, then run it again | In a small population, do the separate lines differ more or less? |
| `drift` | Run a test | Lose a colour by luck: breed 10 until one is gone, then breed 100 for 20 generations | Which group loses an allele faster by luck? |
| `course` | Run a test | Clear every microbe. You choose each time: carry on, or stop. A model, not medical advice | Treatment stops while some microbes are left. What can happen? |
| `breeding` | Run a test | Goats average 10 litres. Half of the parents’ extra passes on each time. How much extra must parents give to reach 20 in 5 generations? | Choosing only the very best few parents makes change? |
| `tree` | Build it | Put each species on its tip: the closer its cytochrome c, the nearer to us | Did humans come from chimpanzees? |
| `align` | Move the point | Slide the lower sequence until the fewest letters mismatch | MVHLT and MVLT: does a gap (MV-LT) give more matching letters than sliding? |
| `gel` | Run a test | Cut a straight piece of DNA into exactly three pieces | Which piece travels furthest through the gel? |
| `enzyme` | Turn and watch | Find the temperature where this enzyme works fastest | What happens to most human enzymes at 80 °C? |
| `lac` | Turn and watch | Set the sugars so the gene for using lactose is fully on | Both lactose and glucose are present. The gene is? |
| `zoom` | Turn and watch | Zoom in until you reach something the size of one animal cell, about 20 µm | Which is bigger: an influenza virus or a ribosome? |
| `timeline` | Sort it | Put these five events in order on the line of time | Which came first: land plants or dinosaurs? |
| `biotech` | Build it | Cut the gene and the plasmid so their ends match, then join them | The two cut ends do not match. What happens? |
| `karyotype` | Sort it | Pair up these chromosomes and find which there are three of | This set has two X chromosomes. What can you say? |
| `fix` | Crack the case | One DNA letter changed here. Test the three letters and name the change | One letter is swapped for another, with no stop made. The protein is? |
| `browser` | Touch the picture | INS, the insulin gene, is on a chromosome about 135 million letters long. Tap it | Which of these chromosomes is the longest? |
| `pgx` | Crack the case | Which gene’s enzyme turns codeine into morphine? A teaching model, not medical advice | Why can two people break down one drug at different speeds? |
| `cases` | Crack the case | A made-up family: two healthy parents, a child with cystic fibrosis. What is the chance for the next child? | Their next two children are healthy. The chance for one more child is? |
| `smallgenomes` | Move the point | Find the spike gene, S. It starts near letter 21 600 | Which has more genes: this virus or the bacterium E. coli? |
| `conservation` | Move the point | Find a position in cytochrome c that is the same in every species here | A part a protein cannot do without. Over time it usually changes? |
| `cellmodel` | Turn and watch | This condition is recessive. Give the cell just enough working copies to stay healthy | Both parents carry one non-working copy. The chance a child has no working copy? |
| `whereexpressed` | Touch the picture | Tap the organ that uses the insulin gene most | Do your liver cells also carry the insulin gene? |
| `organisms` | Crack the case | Find a living thing with a bigger genome than ours, about 3 100 million letters | Does a bigger genome always mean more genes? |
| `region` | Touch the picture | HBB sits about 5 million letters along chromosome 11. Tap it, using the scale | Will a longer stretch of a chromosome hold more genes? |
| `popscenarios` | Run a test | Choose a bark, then let the birds hunt until most moths match it | With new luck, would it happen in exactly the same way? |
| `medconcepts` | Crack the case | Every newborn gets a tiny blood test, before any sign of illness. Which idea is this? Not medical advice | A family has a child with a rare illness and doctors test to find the cause. This is? |
| `challenges` | Crack the case | Crack three codons, each with as few clues as you can | How many letters make one codon? |
| `proteinchange` | Crack the case | Which swap changes the protein’s character most? | A swap to a very similar amino acid usually does what? |
| `magnify` | Turn and watch | A cell is 0.1 mm wide. What magnification makes its picture 40 mm wide? | The magnification doubles. The picture becomes? |
| `osmosis` | Turn and watch | Find the sugar solution where the potato neither gains nor loses mass | In osmosis, what moves through the cell membrane? |
| `photosynthesis` | Turn and watch | Give the plant just enough light that light no longer holds it back | In dim light, what holds photosynthesis back? |
| `transpiration` | Turn and watch | Set wind and damp so the plant loses water fastest | On a damp, still day a plant loses water? |
| `diet` | Build it | Build a day of food that gives the body everything it needs | A plate with only pap on it gives mostly? |
| `respiration` | Turn and watch | Push the runner until lactic acid builds up | After the run, when does breathing return to normal? |
| `cellbasics` | Touch the picture | Tap three parts of this plant cell that an animal cell does not have | Which of these cells has no nucleus when mature? |
| `classify` | Sort it | Use the clues to put each animal in its group | By shared ancestors, is a crocodile closer to a frog or a lizard? |
| `heart` | Turn and watch | Pump exactly 10 litres in one minute | Which side of the heart has the thicker wall? |
| `kidney` | Turn and watch | Make this model kidney’s urine as dark as possible | After a long, hot run, urine is usually? |
| `control` | Turn and watch | Bring blood sugar back to 5 after a meal | After a meal, which hormone rises first? |
| `tropism` | Turn and watch | Make the shoot bend left | The tip is covered and light comes from one side. The shoot? |
| `reproduction` | Touch the picture | In this 28-day example, tap the day an egg is usually released. It follows the LH peak | Which hormone peaks just before an egg is released? |
| `foodweb` | Build it | The hawk needs 10 kJ. About a tenth passes up each step, a rough figure. Give the grass just enough | Grass stores 1 000 kJ. About how much reaches the third step? |
| `pollution` | Run a test | Use some fertiliser, and keep enough oxygen for the fish | What does more fertiliser washing in do to a pond? |
| `chemlife` | Crack the case | Which food is in the tubes: bread, egg white or glucose? | Which test changes colour with starch? |
| `mitosis` | Sort it | Put the pictures of a dividing cell in order | A cell has 46 chromosomes. After mitosis each new cell has? |
| `tissues` | Touch the picture | Tap the tissue that does each job | Why do xylem tubes have strong walls? |
| `skeleton` | Turn and watch | The muscle can pull 150 N. Lift 20 N held 35 cm from the elbow: find the nearest place it can join | To hold the weight, the muscle pulls with a force that is? |
| `immunity` | Run a test | Get a fast second response. You may vaccinate first, or meet the germ | The second time the body meets a germ, it responds? |
| `plantrepro` | Run a test | Make the bean seed sprout | Does every seed need light to sprout? |
| `animals` | Sort it | Put each animal with its own kind | Does a jellyfish have a backbone? |
| `population` | Turn and watch | Let the herd grow to its limit without a crash | As a herd gets near what the land can feed, its growth? |
| `vertrepro` | Crack the case | Which parent’s young are each most likely to live? | Which lays more eggs: a fish or a bird? |
| `humanevo` | Touch the picture | Tap three places where the modern skull differs from the older one | Which came first in our family tree? |
| `senses` | Turn and watch | Make this eye focus on something very close | In bright light, the pupil? |
| `living` | Sort it | Living, once living, or never living? | A cotton shirt is? |
| `parts` | Touch the picture | Tap the part of the plant that does each job | A seed falls on wet ground. What grows out first? |
| `plantneeds` | Run a test | Keep the plant healthy for two weeks | A plant is kept with no light. What happens? |
| `habitats` | Sort it | Take each one home | Why do most frogs live near water? |
| `lifecycle` | Build it | Put the butterfly’s life in a circle | Who lays the butterfly’s eggs? |
| `foodprocess` | Sort it | Match each food to the way it was kept | Cooked food is left over. What should you do with it? |
| `lifehistory` | Move the point | Put each marker at its time: life 3 500, animals 600, dinosaurs 230 million years ago | A bone has half of its carbon-14 left. About how old is it? |
| `gasexchange` | Turn and watch | Get the most oxygen into the fish | Why does opposite flow take up more? |
| `bones` | Touch the picture | Tap the bone that does each job | What moves your bones? |
| `foodchain` | Build it | Build the food chain. Start where the energy comes in | In a food chain, which way do the arrows point? |
| `plantfood` | Run a test | Make the leaf produce starch, then test it | A plant sits in the dark for two days. Its starch is? |
| `healthyfood` | Sort it | What is each food mostly for? | What is a good plate of food? |
| `ecosystem` | Run a test | Bring the pond back to life | The frogs disappear from a pond. The insects? |
| `digestion` | Touch the picture | Follow the meal. Tap where it goes, in order | What happens in the small intestine? |
| `nerves` | Build it | A finger touches a thorn. Build the path that pulls the hand away | Does the hand move before or after you feel the pain? |
| `eyeear` | Touch the picture | This eye is short-sighted. Tap the lens that brings far things into focus | What does the coloured ring of the eye, the iris, do? |
| `bodysystems` | Touch the picture | Tap the organ that does each job | Which system carries oxygen round the body? |
| `biomes` | Sort it | Which place does each plant come from? | Which of these gets most of its rain in winter? |
| `healthnews` | Crack the case | A headline says “Risk doubles!” Find out what that means here | A risk goes from 1 in 1 000 to 2 in 1 000. How many more people in 1 000 is that? |
| `planner` | Tool | No mission: not a lesson |  |
| `yourdna` | Tool | No mission: not a lesson |  |
| `packs` | Tool | No mission: not a lesson |  |
| `genetree` | Tool | No mission: not a lesson |  |

## Math (75)

| Lab | Way to play | Do it | Predict it |
|---|---|---|---|
| `places` | Move the point | Drag the digit cards into the largest possible number | What does 4 567 round to, to the nearest 100? |
| `operations` | Build it | Hit 72 using two number tiles and one sign | Without working it out: is 49 × 21 nearer 1 000 or 10 000? |
| `factors` | Build it | Find a number with exactly three factors | Can a highest common factor be bigger than the smaller number? |
| `realnums` | Sort it | Put each number in the smallest set it fits | Is the square root of 16 rational? |
| `integers` | Move the point | Start at −3. Land on the number that is 4 less than 9 | Taking away a negative number: which way do you move? |
| `fractions` | Build it | Make two fractions that fill one whole | Which is bigger: two thirds or three quarters? |
| `fracops` | Build it | Add two fractions to make exactly one half | Divide 3 by one half. Is the answer bigger or smaller than 3? |
| `decimals` | Move the point | Find a number between 0.45 and 0.46 | Which is bigger: 0.45 or 0.5? |
| `percent` | Turn and watch | Turn 150 into 180 with one percentage change | A price goes up 20%, then down 20%. Is it back where it began? |
| `ratio` | Build it | Share 40 counters so that Ana gets 15 | The total doubles and the ratio stays. What happens to each share? |
| `money` | Turn and watch | Set a selling price that makes exactly 40% profit | Cost 200, sold at 250. What is the profit as a percentage of cost? |
| `growth` | Turn and watch | At 7% compound interest, find the first year the money has doubled | After 30 years at 10%, which is more: simple or compound? |
| `annuity` | Turn and watch | Borrow 100 000 at 12%: find the fewest months with payments under 10 000 | Over more months, is the total paid back more or less? |
| `powers` | Build it | Write 64 as a power in three different ways | What is any number (not 0) to the power 0? |
| `surds` | Next move | Simplify √50, one move at a time | Which square number is hidden in 72, the biggest one? |
| `bounds` | Turn and watch | Sides are measured to the nearest 1. Pick two so the true area might be over 100, or under 60 | A length is 7 to the nearest 1. What is the smallest it can be? |
| `sets` | Sort it | Drop each number in the right part of the two circles | With 30 learners, 25 are in at least one of the two sets. How many in neither? |
| `patterns` | Build it | Build a rule whose sixth term is 31 | In 3, 7, 11, 15, what is the tenth number? |
| `sequences` | Move the point | Drag the dots to match the rule n² | In 1, 4, 9, 16, do the second differences stay the same? |
| `series` | Turn and watch | Make a series that creeps up to 20 but never passes it | If the ratio is bigger than 1, can the series stop growing? |
| `expressions` | Next move | Multiply out (x + 3)(x − 5), one tile at a time | In (x − 2)(x − 7), what sign has the last term? |
| `factorising` | Next move | Find the two numbers that factorise x² + 5x + 6 | Which pair multiplies to 12 and adds to 7? |
| `equations` | Next move | Get x alone in four moves | You add 1 to one side only. Does x stay the same? |
| `quadratics` | Move the point | Drag the curve until it touches the x-axis exactly once | A parabola opening upwards floats above the axis. How many real roots? |
| `simultaneous` | Next move | Make one letter disappear, then find both | Two lines are parallel and apart. How many solutions? |
| `inequalities` | Move the point | Move to the best point: make 3x + 2y as big as you can | You divide both sides of an inequality by a negative. What happens to the sign? |
| `lines` | Move the point | Pass the line through both stars | What is the gradient of a flat line? |
| `travel` | Move the point | Shape the speed graph so the car goes exactly 700 m in 40 s | On a speed-time graph, where is the steepest line? |
| `functions` | Move the point | Find the input that makes f(x) = 2x + 3 give 11 | f adds 5 to a number. What does the inverse of f do? |
| `curves` | Move the point | Fit your curve exactly over the dotted one | In y = (x − p)² + q, p grows. Which way does the curve move? |
| `cubics` | Move the point | Make the curve cross the axis three separate times | f(2) = 0 for a cubic f. Which is a factor? |
| `calculus` | Move the point | Slide the tangent along y = x² until it is flat | What is the gradient of y = x² at x = 3? |
| `matrices` | Build it | Build a matrix that leaves A unchanged when multiplied | Is A × B always the same as B × A for matrices? |
| `shapes` | Build it | Turn the square into a rhombus that is not a square | Is every square also a rectangle? |
| `solids` | Build it | Choose six squares that fold up into a cube | How many edges does a cube have? |
| `angles` | Move the point | Open the angle until it is a reflex angle | What do the outside angles of any polygon add up to? |
| `construct` | Move the point | Find the third corner: 4 from A and 5 from B | Can sides of 2, 3 and 6 make a triangle? |
| `similarity` | Move the point | Drag the corner until the area is four times as big | All sides of a shape are doubled. The area is multiplied by? |
| `circles` | Move the point | Move P until the angle at P is 130° | P is on a circle and AB is a diameter. What is the angle at P? |
| `circlegeom` | Move the point | Move the circle so it passes through the star | What angle does a tangent make with the radius where they meet? |
| `transforms` | Move the point | Translate the triangle by (5 ; 2) | Does a reflection change the size of a shape? |
| `position` | Move the point | Put the point exactly halfway between A and B | What is the distance from (0 ; 0) to (3 ; 4)? |
| `vectors` | Move the point | Add the vector b to a. Drag the end to where they finish | What is the length of the vector (6 ; 8)? |
| `units` | Sort it | Sort the lengths: shorter than a metre, or longer | How many square centimetres are in one square metre? |
| `time` | Turn and watch | Make the journey finish on the next day | How many minutes is 2 h 45 min? |
| `area` | Move the point | Stretch the triangle until its area is 12 squares | A square has a perimeter of 20. What is its area? |
| `volume` | Build it | Build a box that holds exactly 24 cubes, with more than one layer | Every side of a box is doubled. The volume is multiplied by? |
| `pythagoras` | Move the point | Make the longest side exactly 10 | The two short sides are 5 and 12. What is the longest? |
| `trigright` | Move the point | Make the angle at the corner 45° | Opposite 3 and hypotenuse 6. What is the angle? |
| `trigfunctions` | Move the point | Drag the first peak: height 3, and repeating every 180° | What is the period of y = cos x? |
| `trigrules` | Move the point | Swing the side of 8 until the third side is 7 | Which rule do you use with two angles and one side? |
| `trigidentities` | Next move | Show why sin²x + cos²x = 1, one step at a time | cos x = 0,6 and x is acute. What is sin x? |
| `datacharts` | Build it | Build the bar chart: 5 red, 2 blue, 4 green | Which chart shows parts of one whole best? |
| `averages` | Move the point | Move the fifth number until the mean is 5 | What is the median of 1, 9, 2? |
| `scatter` | Move the point | Move the two ends until the line runs through every dot | The dots rise from left to right. The correlation is? |
| `probability` | Run a test | Toss the coin 10, 100, then 1 000 times. Watch the share of heads | A fair coin has landed heads 5 times running. The chance of heads next is? |
| `combined` | Run a test | Empty the bag without putting balls back | A ball goes back before the next draw. Are the two draws independent? |
| `counting` | Build it | Choose the letters and digits so there are exactly 60 codes | In how many orders can the letters A, B and C be written? |
| `litdocs` | Crack the case | This till slip is wrong. Find which line | A budget has income 500 and spending 540. This is a? |
| `litbank` | Turn and watch | Set the rate and years so that 1 000 more than doubles | You borrow 1 000 at 10% simple interest for 2 years. You pay back? |
| `littax` | Crack the case | The price before tax was 200. Find what the shop did | With 15% VAT included, you pay 115. The price without VAT is? |
| `litnumbers` | Sort it | Sort these into more than a half, or less | A recipe for 4 needs 2 cups. For 10 people you need? |
| `litgraphs` | Move the point | A taxi costs 20, plus 10 a km. Drag the line to match | A line on a distance graph goes flat. The traveller is? |
| `litmeasure` | Move the point | Measure out 45 mm with the marker | How many millilitres are in 2,5 litres? |
| `litshape` | Turn and watch | Fence 20 m of rope into the biggest floor you can | A tin of paint covers 8 m². A 30 m² wall needs how many tins? |
| `litmaps` | Move the point | The scale is 1 : 50 000. Walk the marker 2 km from home | On a 1 : 100 plan, a wall is 3 cm. How long is it really? |
| `litdata` | Crack the case | The mean mark is 60, yet most got about 50. Find out why | Which average is least upset by one huge value? |
| `litchance` | Run a test | Roll the die until a six has come up three times | A die has not shown a six for 20 rolls. The chance of a six now is? |
| `tmnumbers` | Build it | Switch the bits on to make 13 | What is binary 1010 in ordinary numbers? |
| `tmcircles` | Turn and watch | Turn the wheel until it has rolled more than 3 m | A circle has radius 7 cm and π is 22/7. Its circumference is? |
| `tmcalculus` | Move the point | Slide to where the slope of x² is 6 | What is the derivative of x³? |
| `admodulus` | Next move | Solve |x − 1| = 4: put each dot on one answer | How many solutions has /x/ = −2? |
| `adbinomial` | Next move | Expand (1 + x)³, one step at a time | What is the coefficient of x² in (1 + x)⁴? |
| `adcalculus` | Move the point | Drag the edge until the area under y = x from 0 is 8 | What is the integral of 2x? |
| `adtrig` | Next move | Find sin 150° from sin 30°, one step at a time | What is cos 120°? |

## Physics (55)

| Lab | Way to play | Do it | Predict it |
|---|---|---|---|
| `measure` | Move the point | Read the caliper: put the marker on the length it shows | Why time 10 swings and not one? |
| `vectors` | Move the point | Forces of 6 N east and 8 N north act. Drag a third force to balance them | Can forces of 6 N and 8 N add to 10 N? |
| `motion` | Move the point | A taxi at 10 m/s brakes at 2 m/s². Drag the bus stop to where it will stop | What does a flat line on a speed–time graph mean? |
| `forces` | Move the point | Friction on this box can reach 12 N. Push so it only just moves | Will it move at 10 N if friction can reach 12 N? |
| `field` | Turn and watch | You can lift 150 N. On the Moon (1.62 N/kg), what is the heaviest whole number of kilograms you can lift? | The bag goes to the Moon. Does its mass change? |
| `newton` | Run a test | Carts of 4 kg and 2 kg are tied together. What pull speeds them up at 2 m/s²? | The same pull on twice the mass gives an acceleration that is? |
| `energycons` | Turn and watch | From how high must a ball drop to land at 10 m/s? Ignore air | Without air, which ball lands faster: a heavy one or a light one? |
| `workpower` | Turn and watch | A crate needs 40 N to slide 10 m. Your power is 80 W. How many seconds does it take? | You carry a bag along level ground. What work does your upward force do on it? |
| `ohm` | Turn and watch | Set the voltage that makes a 6 Ω resistor give out 6 W | You double the voltage across a fixed resistor. The current? |
| `circuits` | Build it | Wire the three lamps so that each one gets the full 12 V | Lamps are in parallel. One breaks. What do the others do? |
| `homepower` | Turn and watch | A 2 kW heater, and one unit (kWh) costs 2.50. How long can it run for 30? | Which costs more to run for an hour? |
| `waves` | Turn and watch | These waves travel at 2 m/s. Set the frequency so one wave is 0.4 m long | The speed stays the same and the frequency doubles. The wavelength? |
| `momentum` | Run a test | A 2 kg trolley at 3 m/s hits a still 1 kg trolley and they stick. How fast do they move off? | Right is positive. A 2 kg trolley moves left at 3 m/s. Its momentum? |
| `projectile` | Run a test | Throw the ball straight up so it lands after 5 seconds. Work out the speed | You throw it twice as fast. How high does it go now? |
| `doppler` | Turn and watch | A 400 Hz siren drives towards you. Sound goes at 340 m/s. At what speed does it sound like 425 Hz? | The siren passes and drives away. The note you hear? |
| `internalr` | Turn and watch | A 12 V battery has 1 Ω inside it. Which load gets the most power from it? | Why does the battery’s voltage drop when a load is on? |
| `induction` | Turn and watch | A coil of 100 turns gains 0.02 Wb of flux. In what time, to make 4 V? | A magnet rests inside a coil. Is there a voltage? |
| `motorgen` | Turn and watch | This motor has 50 turns, 0.2 T and 0.1 m². What current gives 3 N·m of turning force? | What does the split ring in a motor do? |
| `photo` | Turn and watch | Zinc holds its electrons with 6.9 × 10⁻¹⁹ J. Find the lowest frequency, to one decimal, that frees one | Will brighter red light free electrons from zinc? |
| `spectra` | Move the point | Hydrogen gives red light, about 656 nm. From which level did the electron drop to level 2? | A bigger energy jump gives light with a wavelength that is? |
| `refract` | Move the point | Trap the light inside the glass: drag the start of the ray | Going from air into glass, light bends which way? |
| `lens` | Move the point | Make a sharp image the same size as the candle | What do you see through the lens when the candle is closer than F? |
| `reflect` | Move the point | Choose where the ray meets the mirror so that it hits the star | How far behind a flat mirror is the image? |
| `spectrum` | Sort it | Match each wave to its use | Which has the shorter wavelength: radio or X-rays? |
| `transformer` | Turn and watch | In this model, turn 60 V into 12 V. The first coil has 500 turns. How many has the second? | Does a transformer work on steady current from a cell? |
| `magnets` | Move the point | Find a place where the compass needle points straight down the page | What does the field do between two like poles? |
| `emfield` | Turn and watch | At 5 cm from this wire the field is 4 × 10⁻⁵ T. How far out is it half as strong? | Which way do the field lines go round a straight wire? |
| `nucleus` | Crack the case | A sealed box in this model sends out radiation. Block it to find out which kind | What stops alpha? |
| `halflife` | Run a test | A sample has 800 atoms and a half-life of 8 days. After how long are 100 left? | Can you tell when one chosen atom will decay? |
| `density` | Turn and watch | This block is 100 cm³. Set its mass so it floats in water but sinks in cooking oil (0.92 g/cm³) | What decides whether something floats in water? |
| `incline` | Move the point | Raise the ramp until the block only just slips | Will a heavier block slip sooner on the same ramp? |
| `gravity` | Turn and watch | A 1 kg mass weighs 9.8 N on the ground. How far from Earth’s centre does it weigh 2.45 N? | You go to the Moon. What happens to your mass? |
| `moments` | Move the point | A 300 N child sits 1.5 m from the pivot. Where must a 450 N adult sit to balance? | Can a small weight balance a large one? |
| `springs` | Turn and watch | This spring needs 200 N for each metre. Hang the weight that stretches it 4 cm | A spring is stretched far past its elastic limit. Does it go back to its old length? |
| `circular` | Turn and watch | The road can give 8 000 N of grip. A 1 000 kg car takes a 50 m bend. What is its top speed? | A stone swung on a string. The string is cut. It flies off? |
| `hydraulics` | Turn and watch | Lift a 5 000 N car with a 100 N push. The small piston is 0.01 m². What is the smallest big piston? | Where is the water pressure greatest against a dam wall? |
| `temperature` | Turn and watch | A blank thermometer: ice reads 2 cm and steam 22 cm. Put a mark at 25 °C | What happens to a steel rail on a hot day? |
| `heatcap` | Turn and watch | 84 000 J warms 1 kg of water by 20 °C. By how much does it warm 1 kg of oil (2 000 J per kg per °C)? | The same heat goes into equal masses of water and oil. Which gets hotter? |
| `statechange` | Run a test | 0.5 kg of ice at 0 °C gets 1 000 W. It takes 334 000 J per kg to melt. How many whole seconds to melt it all? | What does the temperature do while the ice melts? |
| `heatflow` | Turn and watch | A 10 m² wall holds in 15 °C. Find the thinnest glass wool (k = 0.04) that loses no more than 200 W | Which keeps heat in better: glass or glass wool? |
| `gaslaws` | Turn and watch | A gas is at 100 kPa, 3 L and 27 °C. Warmed to 127 °C, what volume gives 200 kPa? | You squeeze a gas to half its volume at the same temperature. The pressure? |
| `pulses` | Move the point | Shape the second pulse so that the two cancel when they meet | What happens to the two pulses after they pass? |
| `sound` | Turn and watch | You clap and the echo comes back after 0.6 s. Sound goes at 340 m/s. How far is the wall? | A bell rings in empty space. Can you hear it? |
| `diffraction` | Turn and watch | Light of 650 nm passes a slit. How wide is the slit if the first dark band is at 30°? | A narrower gap spreads the wave? |
| `charge` | Sort it | Sort the pairs: do they push apart or pull together? | You rub a plastic ruler with wool and it becomes negative. Which way did electrons move? |
| `coulomb` | Turn and watch | Two charges 0.3 m apart push on each other. How far apart for a push 4 times as strong? | One of the two charges changes sign. The push becomes? |
| `energyforms` | Sort it | Sort these: energy that is stored, or energy on the move | When a torch runs, is energy used up? |
| `fuelpower` | Run a test | Hydro gives 500 MW and the sun up to 800 MW. What is the least coal power that keeps the lights on all day? | When is the demand highest in this model? |
| `conductors` | Sort it | Test each thing in the gap, then sort it | Which is the better conductor? |
| `cells` | Build it | One cell is in backwards, so this battery gives only 3 V. Find it and turn it round | In a lemon cell, where does the energy come from? |
| `machines` | Build it | With no friction, lift a 400 N load by pulling only 100 N. Use as few ropes as you can | Does a machine save you work? |
| `engines` | Turn and watch | An engine takes 1 000 J at 600 °C and dumps heat at 30 °C. What is the most work it can do, to the nearest 10 J below? | Can an engine turn all its heat into work? |
| `capacitor` | Turn and watch | How many volts put 2.4 mC of charge on a 100 μF capacitor? | The two plates move closer. What happens to the capacitance? |
| `semicon` | Build it | Light this 2 V LED from 5 V with no more than 20 mA | An LED is connected backwards. What happens? |
| `logic` | Build it | Pick the gate whose lamp goes off only when both switches are on | A NOT gate is given 1. What comes out? |

## Chemistry (52)

| Lab | Way to play | Do it | Predict it |
|---|---|---|---|
| `atom` | Build it | Build a neutral atom of carbon-14 | You add one more electron. What do you get? |
| `electrons` | Build it | Put all of calcium’s 20 electrons in their shells | How many electrons are in potassium’s outer shell? |
| `periodic` | Move the point | Move to the element that grips electrons hardest | Across a period, do atoms get bigger or smaller? |
| `classify` | Sort it | Sort six samples by looking only at their particles | Is brass, a mix of copper and zinc, a compound? |
| `diffusion` | Move the point | Mark where the two gases will meet, before the ring shows | Two new gases enter a tube. Which one gets further, the light one or the heavy one? |
| `materials` | Sort it | Choose the right material for each job | Would you make a bendy bridge from glass? |
| `states` | Turn and watch | Heat iron until it is a liquid | Is bromine a solid, liquid or gas at 25 °C? |
| `groups` | Sort it | Drop three metals in water, then rank how hard they react | Rubidium is below potassium in group 1. How will it react? |
| `separate` | Run a test | Get the salt out of salt water | Will a filter catch dissolved salt? |
| `purity` | Crack the case | Which pen wrote the note? Run inks and compare | A solid melts anywhere from 76 to 80 °C. Is it pure? |
| `solutions` | Turn and watch | Make a solution of exactly 0.4 mol/dm³ salt | Does stirring dissolve more salt, or only faster? |
| `water` | Build it | Build a line that makes river water clear and safe | Sea water is boiled. Is it still salty? |
| `ionic` | Build it | Give away magnesium’s outer electrons until every atom is full | How many sodium atoms does one oxygen atom need? |
| `covalent` | Build it | Share electrons until water is built | Chlorine has 7 outer electrons. How many pairs join two chlorine atoms? |
| `metallic` | Turn and watch | Make copper harder by adding other atoms | Why do layers slide in a pure metal? |
| `structures` | Sort it | Test each solid, then sort it by what holds it together | A solid melts at 90 °C and does not conduct. What is it likely to be? |
| `shapes` | Build it | Three electron pairs push apart. Place them as far apart as they go | Two pairs push apart. What angle is between them? |
| `imf` | Sort it | Rank four elements by boiling point, using only molecule size | Butane is a longer molecule than methane. Which boils higher? |
| `idealgas` | Turn and watch | Fill 24 dm³ with one mole of gas, near 101 kPa | You cool the gas and keep its volume. What happens to the pressure? |
| `formulas` | Build it | Build aluminium oxide with no charge left over | How many chloride ions go with one calcium ion? |
| `balance` | Next move | Balance methane burning, one move at a time | When methane burns, is any mass lost? |
| `mole` | Next move | Count the particles in 36 g of water, move by move | Which has more molecules: 18 g of water or 44 g of carbon dioxide? |
| `reactions` | Sort it | Look closely at each change: is anything new made? | Water boils into steam. Is a new substance made? |
| `limiting` | Next move | Find which gas runs out, and how much water you get | N₂ + 3H₂ → 2NH₃. With 1 mol N₂ and 6 mol H₂, which runs out? |
| `energychange` | Turn and watch | Find a reaction that gives out heat | Does breaking a bond take in energy or give it out? |
| `acids` | Crack the case | Name the mystery liquid from the colours it makes | A liquid turns universal indicator red. What is it? |
| `rate` | Turn and watch | Finish the reaction in 15 seconds or less | You use big lumps in place of powder. Faster or slower? |
| `equilibrium` | Turn and watch | Make more SO₃ by pushing the balance right | What does a catalyst do to the balance point? |
| `kc` | Move the point | Mark where the HI line will level off | Kc is very large. At the end, is there mostly product or reactant? |
| `ph` | Turn and watch | Dilute a strong acid to raise its pH to 3 | To raise a strong acid’s pH by 1, how much do you dilute it? |
| `titration` | Run a test | Stop exactly at the end point | Before the end point, is the flask still acidic? |
| `redox` | Next move | Move the electrons from zinc to copper, step by step | Magnesium burns to Mg²⁺. Is magnesium oxidised or reduced? |
| `oxides` | Sort it | Burn each element, test its oxide, then sort it | Calcium is a metal. What kind of oxide does it make? |
| `salts` | Crack the case | A salt will not dissolve. Choose how to make it, after testing | Sodium chloride dissolves and comes from an acid and an alkali. Method? |
| `iontests` | Crack the case | Name unknown E with as few tests as you can | Sodium hydroxide gives a blue solid. Which ion is it? |
| `carbonates` | Crack the case | Which gas makes limewater milky? Test the clues | Limestone is heated strongly. What is left behind? |
| `electrolysis` | Turn and watch | Make chlorine from strong salt water | Molten sodium chloride: which electrode gets the sodium? |
| `galvanic` | Build it | Build a cell with more than 3 volts | In a zinc and copper cell, which metal dissolves? |
| `fuelcell` | Turn and watch | Make exactly 72 g of water in the fuel cell | Which two gases feed a hydrogen fuel cell? |
| `organicnames` | Build it | Build butan-2-ol: four carbons, with OH on the second | Three carbons with OH on the end one. What is its name? |
| `organicprops` | Sort it | Rank three C₅H₁₂ liquids by boiling point, from their shapes | Which boils higher: methane or octane? |
| `organicreact` | Crack the case | Find what turns ethene into ethanol | Ethane reacts with chlorine. What does it need? |
| `alcohols` | Build it | Join an alcohol and an acid: what splits off? | Glucose is fermented. Which two substances form? |
| `polymers` | Build it | Open each double bond and join five units into a chain | Is a small molecule lost when ethene makes poly(ethene)? |
| `fuels` | Sort it | Send each part of crude oil to its level in the tower | Paraffin boils between petrol and diesel. Where does it come off? |
| `air` | Run a test | 200 cm³ of air passes over hot copper. What will the syringe read? | Which gas makes up most of the air? |
| `fertiliser` | Turn and watch | Find the bag size that holds 22 kg of nitrogen | At a much higher temperature, does the Haber process give more or less ammonia? |
| `metalsort` | Sort it | Test each sample below, then sort it | A new element is shiny, bends and conducts. Metal or not? |
| `reactivity` | Sort it | Drop each metal in acid, then put them in order | Will copper push zinc out of its solution? |
| `corrosion` | Crack the case | What two things does iron need to rust? Test the tubes | Salty water and air. Is rusting faster or slower? |
| `extraction` | Crack the case | How should aluminium be taken from its ore? Test the clues | Iron is below carbon in reactivity. How is it taken from its ore? |
| `homesafety` | Sort it | Sort each action: safe, or never? | A cleaner is left where a small child can reach it. What do you do? |

## Geography (73)

| Lab | Way to play | Do it | Predict it |
|---|---|---|---|
| `coords` | Move the point | Land on Mbabane using numbers only: 26° S, 31° E | Is 26° south above or below the equator on a north-up map? |
| `scale` | Move the point | A road is 4 cm long on a 1 : 50 000 map. Walk the marker that far in real kilometres | Which map shows more detail? |
| `gridref` | Move the point | On this made-up map, find the school at grid reference 324 657 | In a grid reference, which do you read first? |
| `contours` | Move the point | Drag the walker to where the climb to the top is gentlest | What do contour lines that are close together mean? |
| `gis` | Build it | For a dam the river counts five times as much as flat land or a road. Pick the best made-up site | If flat land mattered most, what would happen to the best site? |
| `imagery` | Touch the picture | Seen from straight above: tap the road, the river and a field | Which view hides the sides of buildings? |
| `climate` | Crack the case | Name the mystery place from its rain | Most of southern Africa gets its summer rain around which month? |
| `greenhouse` | Turn and watch | With no greenhouse gases this model Earth is at −18 °C. Add gases until it is 15 °C | Without any greenhouse gases, the Earth would be? |
| `wind` | Turn and watch | Make the wind bend to the right on its way from high to low pressure | Air moves from… |
| `rainshadow` | Move the point | The wind blows from the east, off the sea. Move the town to the driest place | Which side of a mountain gets the rain? |
| `cyclone` | Turn and watch | Give this model storm what it needs to form | Can a cyclone form right on the equator? |
| `warming` | Turn and watch | Set the carbon dioxide so this model warms by less than 2 °C, with as much as that allows | Doubling carbon dioxide again adds about… |
| `biomes` | Sort it | Match each climate to what grows there | What grows where it is warm and dry for most of the year? |
| `quakes` | Touch the picture | Large earthquakes from 2000 to 2025 are dots. Tap the two places where plates meet | Where are there almost no large earthquakes? |
| `rivers` | Turn and watch | Stop the flood: get the peak flow to 60 m³/s or less | You pave more land. Does the flood peak come sooner or later? |
| `tectonics` | Turn and watch | Move the two sides until the layers of rock fold | Pulling rock apart makes… |
| `slope` | Turn and watch | Change this model slope until it holds | Heavy rain makes a slope… |
| `coasts` | Turn and watch | Choose the wave direction that builds a spit towards the east | Which way does sand travel along a beach? |
| `soil` | Turn and watch | Cut the soil loss from this sloping field as low as you can | What holds soil best on a slope? |
| `population` | Move the point | From 2000 to 2020, find a country that grew faster than Eswatini | A country with many children now will probably… |
| `development` | Touch the picture | Figures for 2020. Of the countries earning under 10 000 dollars a person, tap the one with the longest lives | Do countries with more money always have longer lives? |
| `migration` | Move the point | Two made-up towns: A has 100 000 people, 100 km away. B has 50 000, 50 km away. Choose where more people move from here | The same town is twice as far away. Its pull becomes about… |
| `settlement` | Build it | Open as few shops as you can so that every home is within reach of one | Which needs more people living near it to stay open? |
| `energy` | Touch the picture | Which country earns the most money for each unit of energy it uses? Tap it. Figures for 2023 | Does a country with more money always use more energy for each person? |
| `food` | Turn and watch | At Manzini, pick the month to plant so the next four months bring the most rain | Which month at Manzini is too dry to plant maize? |
| `risk` | Turn and watch | The storm will come either way. Cut the risk for this town | The same storm hits two towns. Is the risk the same? |
| `eswatini` | Touch the picture | Travel across Eswatini from west to east. Tap each region in turn | Which region of Eswatini is usually the hottest? |
| `southafrica` | Touch the picture | Find the driest place on the map | Which side of southern Africa is wetter? |
| `myplace` | Move the point | Put your own place, or the nearest place to you, on the land of this map. Nothing about it leaves this device | Is Upington wetter or drier than Mbabane? |
| `fieldwork` | Build it | Plan a fair and safe survey of a river | Will 3 places or 30 give a truer answer? |
| `graphs` | Sort it | Match each set of data to the graph that shows it best | Which graph shows change over time? |
| `gamecapitals` | Sort it | Ten capitals. Beat your own best | How many capital cities does South Africa have? |
| `gamecoords` | Move the point | Ten places. Tap the right quarter of the world and beat your best | Which line splits north from south? |
| `gamesymbols` | Sort it | Ten map signs and colours. Beat your own best | Before you trust a colour on a map, what do you read? |
| `globe` | Turn and watch | It is noon at home (UTC+2). Find the time zone where it is midnight | Which month has the longest day south of the equator? |
| `mapread` | Touch the picture | The school has a flag. Find it in all four views | Which view shows how tall things are? |
| `riverland` | Touch the picture | Follow the river from the mountain to the sea. Tap each landform | Where does a river drop what it carries? |
| `ruralsettle` | Touch the picture | Three made-up villages. Tap each settlement pattern | Why do farms often line up along a road? |
| `weatherstation` | Crack the case | Use the instruments to forecast tomorrow | What does falling pressure often bring? |
| `farming` | Turn and watch | Get 9 baskets of harvest using no more than 3 drums of water | Which farm sells most of what it grows? |
| `industry` | Move the point | Put each factory where carrying costs least | Heavy raw material that loses weight: where should the factory be? |
| `tourism` | Turn and watch | Keep at least R60 of every R100 a visitor spends in the town | What happens to profit when the lodge is owned far away? |
| `townmodels` | Build it | Build the simple ring model: shops in the centre, factories next, homes outside | Who usually pays most to be in the centre? |
| `water` | Run a test | Use as much water a month as you can and still have some left after six dry months | On a hot, windy day, does a dam lose more water or less? |
| `climateregions` | Crack the case | Name the mystery city from its climate | Which city has its rain in winter? |
| `pandemics` | Run a test | Stop a made-up illness, the Zib sniffles: each sick person must pass it to fewer than one other | Can you get HIV by sharing food? |
| `popdeep` | Turn and watch | Hold this made-up town steady: 30 born and 18 die each year | If 30 are born, 18 die and nobody moves, what happens? |
| `tectonicdeep` | Turn and watch | Make a rift valley: move the two plates | How much more energy has a magnitude 7 quake than a 6? |
| `thermal` | Turn and watch | Make 100 units of electricity from 250 units of coal or less | Where does most of the heat in a coal station go? |
| `cyclonedeep` | Touch the picture | Find the calm place in the storm, then the worst wind | Which storm has an eye? |
| `economy` | Turn and watch | Make R1 spent in town cause at least R3 of spending | If people save more, what happens to the multiplier? |
| `localclimate` | Turn and watch | A still, clear night. Put the house in the warmest part of this valley | South of the equator, which slope gets more sun? |
| `mining` | Turn and watch | Find the lowest price at which this ore is worth digging, repairs included | What if the price halves? |
| `synoptic` | Touch the picture | Read a South African weather map: find the cold front and the two winds | After a cold front passes in South Africa, the wind is usually |
| `atmosphere` | Move the point | Send the sensor to the coldest place on this chart | Does it always get colder as you go up? |
| `circulation` | Turn and watch | Move the rain belt as far south as it goes | Which month brings most rain to southern Africa’s summer-rain areas? |
| `drought` | Run a test | Keep the soil wet enough for eight weeks, adding at most 3 units of water a week | What does straw on the soil slow down? |
| `rocks` | Turn and watch | Make a cuesta: tilt the layers gently, with hard rock on top | Which layer wears away first? |
| `slopes` | Sort it | Sort these slope movements from slowest to fastest | Which one is too slow to see? |
| `climatechange` | Crack the case | Test each suspect for today’s warming | Did the Sun cause today’s warming? |
| `coastmanage` | Build it | Save your beach without harming the next one | With groynes, what happens further along the coast? |
| `developmentdeep` | Turn and watch | This made-up country can make one change. Raise its index the most | Can more money alone lift it all the way? |
| `pyramids` | Move the point | Shape the pyramid for an ageing country | What does a wide base tell you? |
| `trade` | Turn and watch | Earn at least 30, and keep earning if one buyer stops | What happens if imports cost more? |
| `placesgr4` | Move the point | Find the clinic in block C3 | Which do you say first? |
| `sagr5` | Touch the picture | Find Africa’s highest mountain, then its great desert | Which is bigger? |
| `worldgr6` | Move the point | Move the cocoa to where it is made into chocolate | How much of the shop price does a cocoa farmer get? |
| `resourcesgr7` | Run a test | Catch as many fish as you can each year and never run out | What happens if you catch twice as many? |
| `transportgr8` | Sort it | Send each load the best way | Which way for fresh flowers going far? |
| `earthgr7` | Touch the picture | Find where the earthquake starts, then the place right above it | What is the point on the ground above the focus called? |
| `sustain` | Crack the case | Choose a plan that works for people, money and nature | Which plan fails one of the three? |
| `packs` | Tool | No mission: not a lesson |  |
| `teacher` | Tool | No mission: not a lesson |  |
