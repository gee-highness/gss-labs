# Build plan: Math Lab

Every skill in `SYLLABUS_POINTS.txt` belongs to exactly one lab below. `node scripts/check_plan.mjs` proves it.
The method is Genome Lab's (`../../docs/BUILD_PLAN.md`). A lab is done when it passes these gates:

1. Points: the official points for its skills, from the syllabus documents below, not from memory.
2. Model: a pure function (`run`) in `ui/labs/`, with its limits.
3. Worked cases in `tests/`, and every question answer re-worked there without calling the lab.
4. Extremes: each field at lowest, highest, zero and nonsense gives an answer or a clear message.
5. Teach: a lesson, two checkpoint questions, exam-style questions with marking guides, grade tags.
6. Plain words for the youngest grade (`check_reading.cjs`).
7. Test every lab and field in a browser, scan accessibility, look at screenshots, then commit with TODO.md.

## Official documents

| Syllabus | Code | Years | Link |
|---|---|---|---|
| South Africa CAPS Mathematics, Grades 4-6 | CAPS | 2011, current | https://www.education.gov.za/Portals/0/CD/National%20Curriculum%20Statements%20and%20Vocational/CAPS%20IP%20%20MATHEMATICS%20GR%204-6%20web.pdf |
| CAPS Mathematics, Grades 7-9 | CAPS | 2011, current | https://www.education.gov.za/Portals/0/CD/National%20Curriculum%20Statements%20and%20Vocational/CAPS%20SP%20%20MATHEMATICS%20GR%207-9.pdf |
| CAPS Mathematics, Grades 10-12 | CAPS | 2011, current | https://www.education.gov.za/Portals/0/CD/National%20Curriculum%20Statements%20and%20Vocational/CAPS%20FET%20_%20MATHEMATICS%20_%20GR%2010-12%20_%20Web_1133.pdf |
| IEB Grades 10-12 | follows CAPS | | the IEB's own assessment guideline was not obtained |
| Eswatini EGCSE Mathematics | 6880 | examinations 2027-2029 | https://www.examscouncil.org.sz/upload-centre/syllabus/EGCSE%20Mathematics%202027-2029%20Syllabus.pdf |
| Cambridge IGCSE Mathematics | 0580 | 2025-2027 | https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf |
| Cambridge IGCSE Mathematics | 0580 | 2028-2030 (version 2, August 2026: "no significant changes which affect teaching") | https://www.cambridgeinternational.org/Images/745681-2028-2030-syllabus.pdf |

| CAPS Mathematical Literacy, Grades 10-12 | CAPS | 2011, current | https://www.education.gov.za/Portals/0/CD/National%20Curriculum%20Statements%20and%20Vocational/CAPS%20FET%20_%20MATHEMATICAL%20LITERACY%20_%20GR%2010-12%20_%20Web_DDA9.pdf |

| CAPS Technical Mathematics, Grades 10-12 | CAPS | current | https://www.education.gov.za/LinkClick.aspx?fileticket=baoY_t3ZgsA%3D&tabid=570&portalid=0&mid=1558 |

Technical Mathematics reuses CAPS questions through `ui/tech.js`, with three labs of its own (`tm...`). | Cambridge IGCSE Additional Mathematics | 0606 | 2025-2027 | https://www.cambridgeinternational.org/Images/662470-2025-2027-syllabus.pdf |

Additional Mathematics reuses questions through `ui/tech.js`, with four labs of its own (`ad...`). Mathematical Literacy is built (labs `lit...`), without its own practice papers yet.

## The labs

**`places` Place value and rounding**
- Teaches: count place round oddeven sigfig
- Model: digits, half-up rounding, significant figures
- Case: 4567 to the nearest 100 is 4600; 0.004567 to 2 significant figures is 0.0046
- Traps: leading zeros are not significant; 5 rounds up; round once, never twice

**`operations` The four operations**
- Teaches: addsub mul div order mental props
- Model: order of operations; quotient and remainder
- Case: 17 ÷ 5 is 3 remainder 2; 2 + 3 × 4 is 14
- Traps: no division by zero; brackets first; × and ÷ have equal rank, left to right

**`factors` Factors, multiples and primes**
- Teaches: multiples factors prime hcf
- Model: trial division; prime powers
- Case: HCF of 24 and 36 is 12, LCM 72
- Traps: 1 is not prime; 2 is the only even prime

**`realnums` Kinds of numbers**
- Teaches: realnums surdrange
- Model: sets of numbers; square root between whole numbers
- Case: √20 lies between 4 and 5
- Traps: 0.333… is rational; √9 is rational; π is not 22/7

**`integers` Negative numbers**
- Teaches: integers intops
- Model: number line
- Case: −3 − 5 = −8
- Traps: minus times minus is plus; −3² is −9 but (−3)² is 9

**`fractions` Understanding fractions**
- Teaches: fraccompare fracequiv fracof
- Model: common denominators
- Case: 3/4 of 20 is 15
- Traps: a bigger denominator means smaller parts; denominator never 0

**`fracops` Calculating with fractions**
- Teaches: fracadd fracmul fracroot
- Model: add over a common denominator; divide by multiplying by the reciprocal
- Case: 1/2 + 1/3 = 5/6
- Traps: never add denominators; turn mixed numbers into improper first

**`decimals` Decimals**
- Teaches: decimals decops power10 recurring
- Model: place value; recurring decimals to fractions
- Case: 0.4 × 0.2 = 0.08
- Traps: 0.5 is bigger than 0.45; line up points

**`percent` Percentages**
- Teaches: percentof percentchange reverse
- Model: multiplier 1 + p/100
- Case: 20 percent off 150 is 120
- Traps: reverse percentage divides by the multiplier; change is compared with the original

**`ratio` Ratio, rate and proportion**
- Teaches: ratio proportion
- Model: unit value; y = kx or y = k/x
- Case: share 40 in 3 : 5 gives 15 and 25
- Traps: keep the order of a ratio; inverse proportion: more workers, less time

**`money` Money, tax and exchange**
- Teaches: money tax
- Model: profit = selling − cost; VAT; simple interest I = P r t / 100
- Case: R500 at 8 percent for 3 years earns R120
- Traps: VAT of 15 percent is 15/115 of the price with VAT; no financial advice

**`growth` Growth and decay**
- Teaches: growth decay effective findn
- Model: A = P(1 + i)ⁿ, A = P(1 − i)ⁿ, effective rate, n by logs
- Case: R1000 at 10 percent for 2 years is R1210
- Traps: months need the monthly rate; straight line is not reducing balance

**`annuity` Annuities and loans**
- Teaches: annuity
- Model: F = x((1+i)ⁿ − 1)/i and P = x(1 − (1+i)⁻ⁿ)/i
- Case: R100 a month for 12 months at 1 percent a month gives R1268.25
- Traps: payments at the end of each period; rate per period

**`powers` Powers, roots and standard form**
- Teaches: indexform roots indexlaws indexneg indexfrac sciform
- Model: laws of exponents
- Case: 2³ × 2⁴ = 2⁷; 8^(2/3) = 4
- Traps: a⁰ = 1 for a not 0; a negative power is not a negative number

**`surds` Surds**
- Teaches: surds
- Model: √(a²b) = a√b
- Case: √50 = 5√2
- Traps: √(a + b) is not √a + √b

**`bounds` Upper and lower bounds**
- Teaches: bounds
- Model: half a unit either side
- Case: 7 cm to the nearest cm lies in 6.5 to 7.5
- Traps: for the biggest quotient divide by the smallest

**`sets` Sets and Venn diagrams**
- Teaches: venn venn3
- Model: union, intersection, complement
- Case: n(A∪B) = n(A) + n(B) − n(A∩B)
- Traps: do not count the overlap twice

**`patterns` Number patterns and flow diagrams**
- Teaches: pattern geopattern flow
- Model: input, rule, output
- Case: 3, 7, 11 goes up by 4
- Traps: test a rule on every term

**`sequences` The nth term**
- Teaches: nthlinear nthquad
- Model: an + b; an² + bn + c from second differences
- Case: 5, 8, 11 is 3n + 2
- Traps: a is half the second difference; n starts at 1

**`series` Arithmetic and geometric series**
- Teaches: arith geom
- Model: Sₙ = n/2(2a + (n−1)d); a(rⁿ−1)/(r−1); a/(1−r)
- Case: 1 + 2 + … + 100 = 5050
- Traps: sum to infinity only when −1 < r < 1

**`expressions` Algebra: letters and brackets**
- Teaches: algebra substitute expand
- Model: like terms; distributive law
- Case: (x + 3)(x − 5) = x² − 2x − 15
- Traps: (x + 3)² is not x² + 9

**`factorising` Factorising and algebraic fractions**
- Teaches: factorise factorcubes square algfrac
- Model: common factor, difference of squares, trinomials, cubes, completing the square
- Case: x² + 5x + 6 = (x + 2)(x + 3)
- Traps: take the common factor first; cancel factors, never terms

**`equations` Solving equations**
- Teaches: sentence linear subject fraceq expeq
- Model: do the same to both sides
- Case: 3x + 2 = 14 gives x = 4
- Traps: check for a zero denominator

**`quadratics` Quadratic equations and inequalities**
- Teaches: quadratic nature quadineq
- Model: formula; discriminant b² − 4ac
- Case: x² − 5x + 6 = 0 gives 2 and 3
- Traps: two roots; a negative discriminant has no real root; reverse signs carefully

**`simultaneous` Simultaneous equations**
- Teaches: simul simulquad
- Model: elimination; substitution
- Case: x + y = 7 and x − y = 1 give 4 and 3
- Traps: parallel lines have no solution; give pairs

**`inequalities` Inequalities and linear programming**
- Teaches: inequality region linprog
- Model: solve like an equation; flip for a negative; best value at a corner
- Case: −2x < 6 means x > −3
- Traps: open dot for < and >; whole-number answers may miss the corner

**`lines` Straight-line graphs**
- Teaches: plot lineq lineeq2 perp distance incline
- Model: y = mx + c; distance; mid-point; tan θ = m
- Case: (1, 2) to (4, 6) is 5 long
- Traps: gradient is rise over run; a vertical line has no gradient

**`travel` Travel and speed graphs**
- Teaches: travel speedtime speed storygraph
- Model: speed = distance ÷ time; area under a speed graph
- Case: 150 km in 2 h is 75 km/h
- Traps: minutes are not decimals of an hour

**`functions` Functions, inverses and logarithms**
- Teaches: fnotation inverse logs
- Model: f(x); swap x and y; logₐ x
- Case: f(x) = 2x + 3 has inverse (x − 3)/2
- Traps: f⁻¹ is not 1/f; log of 0 or a negative is not real

**`curves` Graphs of curves**
- Teaches: parabola hyperbola graphsolve avggrad
- Model: y = a(x − p)² + q; a/(x − p) + q; a·bˣ + q
- Case: y = x² − 4x + 3 turns at (2, −1)
- Traps: shift x − p moves right; asymptotes are not reached

**`cubics` Cubic polynomials**
- Teaches: factorthm cubic
- Model: remainder is f(a)
- Case: x³ − 6x² + 11x − 6 = (x−1)(x−2)(x−3)
- Traps: (x + 1) means test x = −1

**`calculus` Differential calculus**
- Teaches: limits deriv tangentline optimise
- Model: d/dx axⁿ = naxⁿ⁻¹; first principles
- Case: x² has gradient 6 at x = 3
- Traps: a turning point needs a max or min test

**`matrices` Matrices**
- Teaches: matrix inverse2 mattransform
- Model: row by column; 1/det [d −b; −c a]
- Case: det of [2 1; 5 3] is 1
- Traps: AB is not BA; det 0 has no inverse

**`shapes` Flat shapes**
- Teaches: shapes triangles quads circleparts tess
- Model: names and properties
- Case: a square is a rectangle and a rhombus
- Traps: a trapezium here has one pair of parallel sides

**`solids` Solids, nets and views**
- Teaches: solids platonic nets solidsym views
- Model: faces, edges, vertices; V − E + F = 2
- Case: a cube has 6, 12, 8
- Traps: a sphere has no edges; a cylinder is not a prism with polygon ends

**`angles` Angles**
- Teaches: angletype lines parallel polyangles
- Model: 180° on a line, 360° at a point, (n − 2) × 180°
- Case: a hexagon has 720° inside
- Traps: reflex is over 180°; parallel rules need parallel lines

**`construct` Constructions, scale and bearings**
- Teaches: construct scale bearing
- Model: compass steps; scale factor; bearing from north, clockwise
- Case: 1 : 50 000, 3 cm is 1.5 km
- Traps: bearings have three figures; back bearing adds or takes 180°

**`similarity` Similarity, congruence and proportion**
- Teaches: similar congruent proportional midpointthm scalefx
- Model: scale factor k, area k², volume k³
- Case: k = 2 gives area × 4 and volume × 8
- Traps: AAA shows similar, not congruent

**`circles` Circle theorems**
- Teaches: circle tangent
- Model: centre angle twice; cyclic quadrilateral; tan-chord
- Case: centre 100° gives circumference 50°
- Traps: angles must stand on the same arc

**`circlegeom` Equations of circles**
- Teaches: circleeq
- Model: (x − a)² + (y − b)² = r²
- Case: tangent at (3, 4) on x² + y² = 25 is 3x + 4y = 25
- Traps: signs of the centre flip

**`transforms` Transformations and symmetry**
- Teaches: transform enlarge linesym combined
- Model: coordinate rules
- Case: (2, 3) reflected in y = x is (3, 2)
- Traps: negative scale factor goes through the centre; order matters

**`position` Grid references and directions**
- Teaches: gridref
- Model: column then row
- Case: B3 is column B, row 3
- Traps: letter first; left and right depend on the way you face

**`vectors` Vectors**
- Teaches: vector vectorgeo
- Model: add components; magnitude √(x² + y²)
- Case: (3, 4) has length 5
- Traps: AB is b − a; parallel means a multiple

**`units` Units of measurement**
- Teaches: length mass capacity units areaunits volunits temp
- Model: powers of ten
- Case: 1 m² = 10 000 cm²
- Traps: area factors are squared; 1 ml = 1 cm³

**`time` Time, calendars and time zones**
- Teaches: clock interval timezone history
- Model: 60s, 24-hour clock, days in months
- Case: 13:45 to 15:10 is 1 h 25 min
- Traps: no time is base 100; leap years; east is ahead

**`area` Perimeter and area**
- Teaches: perimeter countarea rectarea triarea circlearea arc composite
- Model: standard formulae; arc θ/360
- Case: a circle of radius 7 has area 153.94
- Traps: radius is not diameter; height is at right angles

**`volume` Volume and surface area**
- Teaches: cubes prismvol cylinder solidsvol
- Model: prism, cylinder, cone, pyramid, sphere, frustum
- Case: a 2 × 3 × 4 box holds 24
- Traps: cone and pyramid are one third; slant height is not height

**`pythagoras` Pythagoras**
- Teaches: pyth pythtest
- Model: c² = a² + b²
- Case: 3, 4, 5
- Traps: only right-angled triangles; the longest side is opposite the right angle

**`trigright` Right-angled trigonometry**
- Teaches: trigratio trigspecial elevation trigsolve trig3d
- Model: sin, cos, tan; exact values
- Case: sin 30° = 0.5
- Traps: use degrees; name sides from the angle

**`trigfunctions` Trigonometric graphs and equations**
- Teaches: trigquad trigraph trigeq reduction
- Model: unit circle; a·sin(bx + p) + q
- Case: sin x = 0.5 gives 30° and 150°
- Traps: two answers in one turn; tan repeats every 180°

**`trigrules` Sine, cosine and area rules**
- Teaches: sinecos
- Model: a/sin A = b/sin B; c² = a² + b² − 2ab cos C; ½ab sin C
- Case: sides 3, 4 with 90° give 5
- Traps: the sine rule can give two triangles

**`trigidentities` Identities and compound angles**
- Teaches: trigid compound
- Model: sin² + cos² = 1; sin(A ± B); double angles
- Case: sin 75° = (√6 + √2)/4
- Traps: sin(A + B) is not sin A + sin B

**`datacharts` Collecting data and charts**
- Teaches: tally bargraph pie stemleaf histogram sample bias
- Model: counts, angles, frequency density
- Case: 9 of 36 is a 90° slice
- Traps: histogram area shows frequency; samples must be fair

**`averages` Averages and spread**
- Teaches: mode mean quartiles boxplot stddev groupmean ogive
- Model: mean, median, quartiles as CAPS positions, σ
- Case: 2, 4, 4, 5, 10 has mean 5
- Traps: order first; grouped mean is an estimate; quartile methods differ

**`scatter` Scatter plots and regression**
- Teaches: scatter regression
- Model: least squares; r
- Case: points on y = 2x + 1 give r = 1
- Traps: correlation is not cause; do not extrapolate far

**`probability` Probability**
- Teaches: outcomes probsingle relfreq
- Model: favourable ÷ possible
- Case: a die shows even with 1/2
- Traps: probability is 0 to 1; past throws do not change the next

**`combined` Combined events**
- Teaches: tree independent conditional
- Model: multiply along a branch, add between branches; conditional = both ÷ given
- Case: two heads in two tosses is 1/4
- Traps: without replacement changes the second branch

**`counting` Counting principle**
- Teaches: counting
- Model: product of choices; factorials
- Case: 5 different letters make 120 words
- Traps: repeated letters divide the count

**`litdocs` Bills, budgets and break-even**
- Teaches: litdocs litcost littariff litbreak
- Model: bill = fixed + rate × units; profit = income − expenses; break-even n = fixed costs ÷ (price − cost), rounded up
- Case: R600 fixed, R4 to make, R10 to sell breaks even at 100 items
- Traps: no break-even when the price does not beat the cost; mark-up is on cost price; prices are made up

**`litbank` Saving, loans and inflation**
- Teaches: litinterest litloan litinflation
- Model: simple A = P(1 + rt); compound and inflation A = P(1 + r)ᵗ, whole years
- Case: R1 000 at 10 percent for 3 years: simple R1 300, compound R1 331
- Traps: inflation and break-even are Grades 11 and 12 only; no financial advice

**`littax` VAT, payslips and exchange**
- Teaches: litvat litinctax litexchange
- Model: price with VAT = price × 1.15; an invented three-bracket tax table; units = money ÷ rate
- Case: R200 with 15 percent VAT is R230
- Traps: never present the invented table as the real one; income tax and exchange are Grades 11 and 12

**`litnumbers` Numbers at home and work**
- Teaches: litcalc litratio litrate litpercent
- Model: share by ratio; percentage change; speed = distance ÷ time
- Case: 600 shared 2 : 3 gives 240 and 360
- Traps: round to suit the situation

**`litgraphs` Tables and graphs that tell a story**
- Teaches: litlinear litinverse litcompound littwo
- Model: linear a + bn; compound a(1 + r)ⁿ; inverse total ÷ n
- Case: 50 plus 10 a step is 60 after one step
- Traps: Grade 10 has only fixed and linear relationships

**`litmeasure` Measuring and time**
- Teaches: litconvert litmeasuring littime
- Model: metric factors; F = 9C ÷ 5 + 32; clock arithmetic
- Case: 07:45 plus 95 minutes is 09:20
- Traps: an hour has 60 minutes, not 100

**`litshape` Perimeter, area and volume jobs**
- Teaches: litperimeter litarea litvolume
- Model: rectangle and box formulas; paint = area ÷ cover
- Case: 5 m by 4 m has perimeter 18 m
- Traps: round tins and packs up

**`litmaps` Scale, plans and packing**
- Teaches: litscale litmap litplan litmodel
- Model: real = plan × scale; boxes = product of whole fits
- Case: 4 cm at 1 : 50 000 is 2 km
- Traps: round box fits down; a turned box can change the count

**`litdata` Collect, sum up and show data**
- Teaches: litcollect litsummary litrepresent litanalyse
- Model: mean, median, mode, range of a typed list
- Case: 12 15 11 15 20 17 has mean 15
- Traps: a one-sided sample misleads

**`litchance` Chance in daily life**
- Teaches: litexpress litpredict litoutcomes litevaluate
- Model: wanted ÷ all; expected = tries × chance
- Case: 1 of 6 is about 0.167
- Traps: past tosses do not change the next one; no gambling advice

**`tmnumbers` Binary and complex numbers**
- Teaches: tmbinary tmcomplex
- Model: base 2; (a+bi)(c+di)
- Case: 13 is 1101 in binary
- Traps: i squared is −1

**`tmcircles` Radians, turning speed and mid-ordinates**
- Teaches: tmradian tmarc tmangvel tmmidord
- Model: s = rθ, A = r²θ/2, ω = 2πn, v = ωr, mid-ordinate area
- Case: radius 0.5 and 90 degrees gives an arc of 0.785
- Traps: θ must be in radians

**`tmcalculus` Integrals and ellipses**
- Teaches: tmintegral tmellipse
- Model: F(hi) − F(lo); x²/a² + y²/b² = 1
- Case: x² from 0 to 3 gives 9
- Traps: area below the axis is negative

**`admodulus` Modulus and straight-line form**
- Teaches: admodulus adlinear
- Model: ax + b = ±c; lg y = n lg x + lg k
- Case: |2x − 3| = 7 gives −2 or 5
- Traps: a modulus is never negative

**`adbinomial` The binomial theorem**
- Teaches: adbinomial
- Model: coefficient nCr aⁿ⁻ʳ bʳ
- Case: (1 + 2x)⁴ has 5 terms
- Traps: keep the sign of b with its power

**`adcalculus` More calculus: rules and motion**
- Teaches: adrules adintegrate adkinematics adrates
- Model: s, ds/dt, d²s/dt² of a cubic
- Case: t = 2 gives velocity −3
- Traps: distance is not displacement when the direction changes

**`adtrig` Six trigonometric functions**
- Teaches: adsix
- Model: reciprocal ratios; period 360 ÷ B
- Case: 3 sin 2x has period 180
- Traps: not defined where the denominator is 0

## Mistakes made while building, and what stops each

| What went wrong | Rule |
|---|---|
| A depreciation, a cosine-rule and a correlation answer were wrong by hand | Every answer is re-worked in `tests/` and the build fails if they differ |
| A pattern question had no whole-number answer and its guide said so | The check finds n by searching whole numbers |
| Number boxes out of range were silently blocked by the browser's own form check | Forms use `novalidate`; the UI test types out-of-range values |
| Drawings vanished in dark mode: light ink on the light plate | Ink on a plate is dark in both themes; look at dark screenshots |

## Audit, December 2026

Every question, marking guide, lesson line and checkpoint was reread after the tests passed. That reading found no wrong
answer; it did find a box-plot question missing its quartiles and loose wording, now fixed. It was done by the same author
who wrote the content, so it is not an independent review. A teacher's check is still needed.
