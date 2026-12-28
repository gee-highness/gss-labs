// Longer exam-style questions and practice papers. All original. Mark totals, times and topic weights follow each syllabus.
(function () {
  const extra = ML.extra = [];
  // part: 'question|answer|step;step'  (marks = steps + 1)
  // numbers as a learner writes them: groups of three and a true minus sign
  const neat = s => s.replace(/(?<![\d.])\d{4,}(\.\d+)?/g, m => { const [w, p] = m.split('.'); return w.replace(/\B(?=(\d{3})+$)/g, ' ') + (p ? '.' + p : ''); }).replace(/(?<![\d\w])-(?=\d)/g, '−');
  const X = (grade, topic, title, intro0, ...parts0) => { const intro = neat(intro0), parts = parts0.map(neat); const id = 'p' + (extra.length + 1); const q = { id, grade: 'Grade ' + grade, level: 'Grade ' + grade, grades: [grade], topic, title: title + ' (Grade ' + grade + ')', intro, parts: parts.map((s, i) => { const [t, a, st] = s.split('|'); return ML.part({ id: id + '.' + (i + 1), q: t, a, steps: st.split(';') }, i + 1); }) }; extra.push(q); GL_NSC.push(q); };

  X('10', 'Number patterns', WORDS['math.2138'], WORDS['math.2139'], WORDS['math.2140'], WORDS['math.2141'], WORDS['math.2142']);
  X('10', 'Functions', WORDS['math.2143'], 'f(x) = x² − 9 and g(x) = 2x − 6.', WORDS['math.2144'], WORDS['math.2145'], WORDS['math.2146'], WORDS['math.2147'], 'Find g(f(2)).|−16|f(2) = −5;g(−5) = 2(−5) − 6', WORDS['math.2148']);
  X('10', 'Probability', 'Clubs', WORDS['math.2149'], WORDS['math.2150'], WORDS['math.2151'], WORDS['math.2152']);
  X('10', 'Finance, growth and decay', 'A deposit', WORDS['math.2153'], WORDS['math.2154']);
  X('10', 'Statistics', WORDS['math.2155'], WORDS['math.2156'], WORDS['math.2157'], WORDS['math.2158'], WORDS['math.2159']);
  X('10', 'Analytical geometry', WORDS['math.2160'], 'A(1 ; 1), B(7 ; 1) and C(4 ; 5).', WORDS['math.2161'], WORDS['math.2162'], WORDS['math.2163']);
  X('10', 'Trigonometry', WORDS['math.2164'], WORDS['math.2165'], WORDS['math.2166'], WORDS['math.2167'], WORDS['math.2168'], WORDS['math.2169']);
  X('10', 'Trigonometry', 'A tower', WORDS['math.2170'], WORDS['math.2171'], WORDS['math.2172']);
  X('10', 'Euclidean geometry and measurement', 'A parallelogram', WORDS['math.2173'], WORDS['math.2174'], WORDS['math.2175']);

  X('11', 'Algebra', 'A rectangle', WORDS['math.2176'], WORDS['math.2177'], WORDS['math.2178']);
  X('11', 'Number patterns', WORDS['math.2179'], WORDS['math.2180'], WORDS['math.2181'], WORDS['math.2182'], WORDS['math.2183']);
  X('11', 'Number patterns', WORDS['math.2184'], WORDS['math.2185'], WORDS['math.2186'], WORDS['math.2187'], WORDS['math.2188']);
  X('11', 'Finance, growth and decay', 'A car', WORDS['math.2189'], WORDS['math.2190'], WORDS['math.2191']);
  X('11', 'Functions', 'Hyperbola', 'f(x) = 4/(x − 2) + 1.', WORDS['math.2192'], WORDS['math.2193'], WORDS['math.2194'], 'Find f(6).|2|x − 2 = 4;4 ÷ 4 + 1', WORDS['math.2195']);
  X('11', 'Functions', 'Parabola', 'g(x) = −2(x − 1)² + 8.', WORDS['math.2196'], WORDS['math.2197'], WORDS['math.2198'], WORDS['math.2199']);
  X('11', 'Probability', 'A survey', WORDS['math.2200'], WORDS['math.2201'], WORDS['math.2202'], WORDS['math.2203']);
  X('11', 'Statistics', 'Spread', WORDS['math.2204'], WORDS['math.2205']);
  X('11', 'Analytical geometry', WORDS['math.2206'], 'P(−2 ; 1) and Q(4 ; 4).', WORDS['math.2207'], WORDS['math.2208'], WORDS['math.2209'], WORDS['math.2210'], WORDS['math.2211']);
  X('11', 'Analytical geometry', 'A rhombus', 'K(0 ; 0), L(3 ; 4), M(8 ; 4) and N(5 ; 0).', WORDS['math.2212'], WORDS['math.2213'], WORDS['math.2214']);
  X('11', 'Trigonometry', WORDS['math.2215'], WORDS['math.2216'], WORDS['math.2217'], WORDS['math.2218'], WORDS['math.2219']);
  X('11', 'Trigonometry', 'A field', WORDS['math.2220'], WORDS['math.2221'], WORDS['math.2222']);
  X('11', 'Euclidean geometry and measurement', 'A circle', WORDS['math.2223'], WORDS['math.2224'], WORDS['math.2225'], WORDS['math.2226'], WORDS['math.2227']);
  X('11', 'Euclidean geometry and measurement', WORDS['math.2228'], WORDS['math.2229'], WORDS['math.2230'], WORDS['math.2231'], WORDS['math.2232']);
  X('11', 'Euclidean geometry and measurement', WORDS['math.2233'], WORDS['math.2234'], WORDS['math.2235'], WORDS['math.2236'], WORDS['math.2237']);

  X('12', 'Algebra', WORDS['math.2238'], 'f(x) = x³ − 4x² + x + 6.', WORDS['math.2239'], WORDS['math.2240'], WORDS['math.2241']);
  X('12', 'Sequences and series', WORDS['math.2242'], WORDS['math.2243'], WORDS['math.2244']);
  X('12', 'Functions', WORDS['math.2245'], 'f(x) = 3ˣ.', WORDS['math.2246'], WORDS['math.2247'], WORDS['math.2248'], WORDS['math.2249'], WORDS['math.2250']);
  X('12', 'Differential calculus', WORDS['math.2251'], 'f(x) = x³ − 12x.', WORDS['math.2252'], WORDS['math.2253']);
  X('12', 'Probability', 'Letters', WORDS['math.2254'], WORDS['math.2255']);
  X('12', 'Trigonometry', WORDS['math.2256'], WORDS['math.2257'], WORDS['math.2258'], WORDS['math.2259'], WORDS['math.2260'], WORDS['math.2261'], WORDS['math.2262']);
  X('12', 'Trigonometry', WORDS['math.2263'], WORDS['math.2264'], WORDS['math.2265'], WORDS['math.2266'], WORDS['math.2267']);
  X('12', 'Analytical geometry', WORDS['math.2268'], 'x² + y² − 4x − 6y − 12 = 0.', WORDS['math.2269'], WORDS['math.2270'], WORDS['math.2271'], WORDS['math.2272'], WORDS['math.2273'], WORDS['math.2274']);
  X('12', 'Analytical geometry', WORDS['math.2275'], WORDS['math.2276'], WORDS['math.2277'], WORDS['math.2278'], WORDS['math.2279']);
  X('12', 'Euclidean geometry and measurement', WORDS['math.2280'], WORDS['math.2281'], WORDS['math.2282'], WORDS['math.2283'], WORDS['math.2284'], WORDS['math.2285'], WORDS['math.2286']);
  X('12', 'Euclidean geometry and measurement', WORDS['math.2287'], WORDS['math.2288'], WORDS['math.2289'], WORDS['math.2290'], WORDS['math.2291'], WORDS['math.2292']);
  X('12', 'Statistics', WORDS['math.2293'], WORDS['math.2294'], WORDS['math.2295'], WORDS['math.2296'], WORDS['math.2297'], WORDS['math.2298']);

  X('10', 'Statistics', WORDS['math.2299'], WORDS['math.2300'], WORDS['math.2301'], WORDS['math.2302'], WORDS['math.2303']);
  X('11', 'Functions', WORDS['math.2304'], 'h(x) = 2ˣ − 4.', WORDS['math.2305'], WORDS['math.2306'], 'Find h(−1).|−3.5|2⁻¹ = 0.5;0.5 − 4');
  X('11', 'Probability', WORDS['math.2307'], WORDS['math.2308'], WORDS['math.2309'], WORDS['math.2310']);
  X('11', 'Statistics', WORDS['math.2311'], WORDS['math.2312'], WORDS['math.2313'], WORDS['math.2314']);
  X('11', 'Trigonometry', WORDS['math.2315'], WORDS['math.2316'], WORDS['math.2317'], WORDS['math.2318'], WORDS['math.2319']);
  X('12', 'Algebra', 'Logarithms', WORDS['math.2320'], WORDS['math.2321'], WORDS['math.2322'], WORDS['math.2323']);
  X('12', 'Functions', WORDS['math.2324'], 'p(x) = (x − 1)(x + 2)².', WORDS['math.2325'], WORDS['math.2326'], WORDS['math.2327']);
  X('12', 'Functions', WORDS['math.2328'], 'f(x) = 2x² for x ≥ 0.', WORDS['math.2329'], 'Find f⁻¹(18).|3|√9', WORDS['math.2330']);
  X('12', 'Differential calculus', 'Motion', WORDS['math.2331'], WORDS['math.2332'], WORDS['math.2333'], WORDS['math.2334']);
  X('12', 'Statistics', 'Reading r', WORDS['math.2335'], WORDS['math.2336'], WORDS['math.2337'], WORDS['math.2338']);
  X('12', 'Euclidean geometry and measurement', WORDS['math.2339'], WORDS['math.2340'], WORDS['math.2341'], WORDS['math.2342'], WORDS['math.2343'], WORDS['math.2344']);
  X('12', 'Euclidean geometry and measurement', WORDS['math.2345'], WORDS['math.2346'], 'Find x.|6|x ÷ 4 = 9 ÷ 6;x = 4 × 1.5', WORDS['math.2347']);

  // ---------- the same skills with other numbers, so a paper has more than one version ----------
  const g3 = x => +x.toFixed(2);
  // [a, b, c, d]: small whole numbers chosen so every answer stays tidy
  for (const [a, b, c, d] of [[2, 3, 5, 4], [3, 5, 7, 6]]) {
    X('10', 'Algebra', WORDS['math.2348'], WORDS['math.2349'], `Solve ${a}x + ${b} = ${a * c + b}.|x = ${c}|${a}x = ${a * c}`, `Solve x² − ${a + b}x + ${a * b} = 0.|x = ${a} or x = ${b}|(x − ${a})(x − ${b}) = 0`, `Expand (x + ${a})(x² − x + ${b}).|x³ + ${a === 2 ? '' : a - 1}x² + ${b - a === 1 ? '' : b - a}x + ${a * b}|x times the trinomial;${a} times the trinomial;Collect like terms`, `Factorise x² − ${c * c}.|(x − ${c})(x + ${c})|Difference of two squares`, `Solve ${a}ˣ = ${a ** 3}.|x = 3|${a ** 3} = ${a}³`);
    X('10', 'Number patterns', WORDS['math.2350'], `A pattern is ${a + b}, ${2 * a + b}, ${3 * a + b}.`, `Find the nth term.|${a}n + ${b}|The difference is ${a}`, `Find term ${c * 10}.|${a * c * 10 + b}|Put n = ${c * 10}`, `Which term equals ${a * d * 5 + b}?|${d * 5}|${a}n = ${a * d * 5}`);
    X('10', 'Functions', 'A parabola', `f(x) = x² − ${c * c}.`, `Write the x-intercepts.|x = −${c} and x = ${c}|x² = ${c * c};Take both roots`, `Write the turning point.|(0 ; −${c * c})|There is no x term`, `Find f(${d}).|${d * d - c * c}|${d}² − ${c}²`, `Write the range.|y ≥ −${c * c}|The graph opens upwards`);
    X('10', 'Finance, growth and decay', 'Saving', `R${a * 1000} is saved for 3 years.`, `Find the amount at ${b + c}% simple interest a year.|R${a * 1000 + a * 30 * (b + c)}|A = P(1 + in)`, `Find the amount at ${d}% compound interest a year.|R${g3(a * 1000 * (1 + d / 100) ** 3)}|A = P(1 + i)ⁿ`);
    X('10', 'Probability', 'A bag', `A bag has ${a} red, ${b} blue and ${c} green balls.`, `Find P(red).|${a}/${a + b + c}|${a + b + c} balls in all`, `Find P(not green).|${a + b}/${a + b + c}|Red or blue`);
    X('10', 'Statistics', 'A list', `The values are ${a}, ${a + b}, ${a + 2 * b}, ${a + 3 * b}, ${a + 9 * b}.`, `Find the mean.|${a + 3 * b}|Add and divide by 5`, `Find the median.|${a + 2 * b}|The middle value`, `Find the range.|${9 * b}|Largest minus smallest`);
    X('10', 'Analytical geometry', WORDS['math.2351'], `P(1 ; 2) and Q(${1 + 3 * a} ; ${2 + 4 * a}).`, `Find the length of PQ.|${5 * a}|√((${3 * a})² + (${4 * a})²);Take the root`, `Find the gradient of PQ.|4/3|${4 * a} ÷ ${3 * a}`, `Find the mid-point.|(${1 + 1.5 * a} ; ${2 + 2 * a})|Average the x values;Average the y values`);
    X('10', 'Trigonometry', 'A ramp', `A ramp is ${c * 2} m long and makes ${d * 5}° with level ground.`, `Find how high it rises, to 2 decimals.|${g3(c * 2 * Math.sin(d * 5 * Math.PI / 180))} m|sin = opposite ÷ hypotenuse`, `Find the level distance, to 2 decimals.|${g3(c * 2 * Math.cos(d * 5 * Math.PI / 180))} m|cos = adjacent ÷ hypotenuse`, `A second ramp rises ${a} m over ${c} m of level ground. Find its angle, to 1 decimal.|${(Math.atan(a / c) * 180 / Math.PI).toFixed(1)}°|tan θ = ${a} ÷ ${c};Use the inverse tangent`, `Find the length of that second ramp, to 2 decimals.|${g3(Math.hypot(a, c))} m|Pythagoras;√(${a * a} + ${c * c})`);
    X('10', 'Euclidean geometry and measurement', 'Solids', `A cylinder and a cone have radius ${a} cm and height ${c} cm.`, `Find the volume of the cylinder, to 2 decimals.|${g3(Math.PI * a * a * c)} cm³|V = πr²h`, `Find the volume of the cone, to 2 decimals.|${g3(Math.PI * a * a * c / 3)} cm³|One third of the cylinder`, `Find the curved surface area of the cylinder, to 2 decimals.|${g3(2 * Math.PI * a * c)} cm²|2πrh`, `A line joins the mid-points of two sides of a triangle. It is ${b} cm. How long is the third side?|${2 * b} cm|Mid-point theorem`);
    X('11', 'Algebra', WORDS['math.2352'], WORDS['math.2353'], `Simplify √${a * a * 2} + √${b * b * 2}.|${a + b}√2|√${a * a * 2} = ${a}√2;√${b * b * 2} = ${b}√2`, `Solve x² − ${2 * c}x + ${c * c - d * d} = 0.|x = ${c - d} or x = ${c + d}|(x − ${c - d})(x − ${c + d}) = 0`, `Solve x² < ${d * d}.|−${d} < x < ${d}|Roots at −${d} and ${d};Below the axis between them`);
    X('11', 'Number patterns', WORDS['math.2354'], `A pattern is ${1 + a + b}, ${4 + 2 * a + b}, ${9 + 3 * a + b}, ${16 + 4 * a + b}.`, `Find the nth term.|n² + ${a}n + ${b}|The second difference is 2;Take n² away`, `Find term ${d * 2}.|${4 * d * d + 2 * a * d + b}|Put n = ${d * 2}`, `Which term equals ${c * c + a * c + b}?|${c}|n² + ${a}n + ${b} = ${c * c + a * c + b}`);
    X('11', 'Functions', 'A hyperbola', `f(x) = ${a * c}/(x − ${a}) + ${b}.`, `Write the asymptotes.|x = ${a} and y = ${b}|The bottom is 0 at x = ${a};The curve nears y = ${b}`, `Find f(${a + c}).|${a + b}|${a * c} ÷ ${c} + ${b}`, `Find the y-intercept.|${b - c}|Put x = 0`);
    X('11', 'Finance, growth and decay', 'Depreciation', `A machine costs R${a * 20000}.`, `Find its value after 4 years at ${b + c}% a year on a reducing balance.|R${g3(a * 20000 * (1 - (b + c) / 100) ** 4)}|A = P(1 − i)ⁿ`, `Find its value after 4 years on a straight line at ${b + c}% a year.|R${a * 20000 - a * 800 * (b + c)}|A = P(1 − in)`);
    X('11', 'Probability', WORDS['math.2355'], `P(A) = 0.${a} and P(B) = 0.${b}. A and B are independent.`, `Find P(A and B).|${g3(a * b / 100)}|Multiply`, `Find P(A or B).|${g3((a + b) / 10 - a * b / 100)}|Add, then take away both`);
    X('11', 'Statistics', 'Spread', `The values are ${c - 2 * a}, ${c - a}, ${c}, ${c + a}, ${c + 2 * a}.`, `Find the variance.|${2 * a * a}|The mean is ${c};Square each gap;Divide by 5`, `Find the standard deviation, to 2 decimals.|${g3(a * Math.SQRT2)}|Square root of the variance`);
    X('11', 'Analytical geometry', 'A line', `A line passes through (0 ; ${b}) and (${c} ; ${b + a * c}).`, `Find its equation.|y = ${a}x + ${b}|Gradient ${a};It cuts the y-axis at ${b}`, `Find its inclination, to 1 decimal.|${(Math.atan(a) * 180 / Math.PI).toFixed(1)}°|tan θ = ${a}`, `Write the gradient of a perpendicular line.|−1/${a}|The product is −1`, `Where does the line cut the x-axis?|x = −${g3(b / a)}|Put y = 0`);
    X('11', 'Trigonometry', 'A triangle', `Two sides of a triangle are ${c} cm and ${d} cm with ${a * 30}° between them.`, `Find the area, to 2 decimals.|${g3(c * d * Math.sin(a * 30 * Math.PI / 180) / 2)} cm²|Area = ½ab sin C`, `Find the third side, to 2 decimals.|${g3(Math.sqrt(c * c + d * d - 2 * c * d * Math.cos(a * 30 * Math.PI / 180)))} cm|Cosine rule;Take the root`);
    X('11', 'Euclidean geometry and measurement', WORDS['math.2356'], WORDS['math.2357'], `An angle at the centre is ${a * 40}°. Find the angle at the circle on the same arc.|${a * 20}°|Half of it`, `A cyclic quadrilateral has an angle of ${b * 25}°. Find the opposite angle.|${180 - b * 25}°|They add to 180°`, `A tangent is ${4 * a} cm long and the radius is ${3 * a} cm. How far is the outer point from O?|${5 * a} cm|The angle is 90°;Use Pythagoras`);
    X('12', 'Algebra', WORDS['math.2358'], `f(x) = x³ − ${a + 1}x² + ${a}x.`, `Find f(1).|0|1 − ${a + 1} + ${a}`, `Factorise f(x) fully.|x(x − 1)(x − ${a})|Take out x;Factorise the quadratic`, `Find log₂ ${2 ** c}.|${c}|2 to the power ${c}`);
    X('12', 'Sequences and series', WORDS['math.2359'], `An arithmetic series starts ${a} + ${a + b} + ${a + 2 * b}.`, `Find term ${c * 5}.|${a + (c * 5 - 1) * b}|a + (n − 1)d`, `Find the sum of ${c * 5} terms.|${c * 5 * (2 * a + (c * 5 - 1) * b) / 2}|n/2 (2a + (n − 1)d)`, `A geometric series starts ${b * 8} + ${b * 4} + ${b * 2}. Find its sum to infinity.|${b * 16}|r = 0.5;a ÷ (1 − r)`);
    X('12', 'Functions', WORDS['math.2360'], `f(x) = ${a}x − ${b}.`, `Find f⁻¹(x).|(x + ${b})/${a}|Swap x and y;Solve for y`, `Find f⁻¹(${a * c - b}).|${c}|Use the inverse`, `g(x) = ${a}ˣ. Write g⁻¹(x).|log base ${a} of x|Swap x and y;Take logs`);
    X('12', 'Finance, growth and decay', WORDS['math.2361'], `R${a * 100} is saved at the end of each month at ${b * 3}% a year, compounded monthly.`, `Find the value after ${c} years.|R${g3(a * 100 * ((1 + b / 400) ** (12 * c) - 1) / (b / 400))}|i = ${b * 3 / 100} ÷ 12 and n = ${12 * c};F = x((1 + i)ⁿ − 1) ÷ i`);
    X('12', 'Differential calculus', 'A cubic', `f(x) = x³ − ${3 * a * a}x.`, `Find f′(x).|3x² − ${3 * a * a}|Power rule`, `Find the x values of the turning points.|x = −${a} and x = ${a}|3x² = ${3 * a * a}`, `Find f(${a}).|−${2 * a ** 3}|${a ** 3} − ${3 * a ** 3}`, `Find the gradient at x = ${c}.|${3 * c * c - 3 * a * a}|Put x = ${c} into f′(x)`);
    X('12', 'Probability', 'A code', `A code uses ${c} different letters.`, `How many ${a}-letter codes are there with no repeats?|${Array.from({ length: a }, (_, i) => c - i).reduce((x, y) => x * y, 1)}|Choices fall by one each time`, `How many with repeats?|${c ** a}|${c} choices each time`);
    X('12', 'Trigonometry', WORDS['math.2362'], `sin x = ${b === 3 ? '3/5' : '5/13'} and x is acute.`, `Find cos x as a fraction.|${b === 3 ? '4/5' : '12/13'}|cos²x = 1 − sin²x`, `Find sin 2x as a fraction.|${b === 3 ? '24/25' : '120/169'}|2 sin x cos x`, `A box is ${a} by ${2 * a} by ${2 * a}. Find its space diagonal.|${3 * a}|√(${a * a} + ${4 * a * a} + ${4 * a * a})`);
    X('12', 'Euclidean geometry and measurement', 'Proportion', `In a triangle, DE is parallel to BC. AD = ${a * 2}, DB = ${a} and AE = ${b * 2}.`, `Find EC.|${b}|AD : DB = AE : EC`, `BC = ${c * 3}. Find DE.|${c * 2}|Similar triangles;DE ÷ BC = 2 ÷ 3`, WORDS['math.2363']);
    X('12', 'Analytical geometry', 'A circle', `(x − ${a})² + (y − ${b})² = ${c * c}.`, `Write the centre.|(${a} ; ${b})|Change the signs`, `Write the radius.|${c}|√${c * c}`, `How far is (${a + 3 * d} ; ${b + 4 * d}) from the centre?|${5 * d}|Distance formula`, `A radius has gradient ${a}. Find the gradient of the tangent at its end.|−1/${a}|The tangent is perpendicular to the radius`);
    X('12', 'Statistics', WORDS['math.2364'], `The line of best fit is y = ${b * 10} + ${a}x.`, `Predict y when x = ${c}.|${b * 10 + a * c}|Put x = ${c}`, `By how much does y change when x goes up by ${d}?|${a * d}|${a} × ${d}`);
  }

  // ---------- papers ----------
  const P2 = ['Statistics', 'Analytical geometry', 'Trigonometry', 'Euclidean geometry and measurement'];
  const W = { '10': [{ Algebra: 30, 'Number patterns': 15, 'Finance, growth and decay': 10, Functions: 30, Probability: 15 }, { Statistics: 15, 'Analytical geometry': 15, Trigonometry: 40, 'Euclidean geometry and measurement': 30 }, 100, 120],
    '11': [{ Algebra: 45, 'Number patterns': 25, 'Finance, growth and decay': 15, Functions: 45, Probability: 20 }, { Statistics: 20, 'Analytical geometry': 30, Trigonometry: 50, 'Euclidean geometry and measurement': 50 }, 150, 180],
    '12': [{ Algebra: 25, 'Sequences and series': 25, 'Finance, growth and decay': 15, Functions: 35, 'Differential calculus': 35, Probability: 15 }, { Statistics: 20, 'Analytical geometry': 40, Trigonometry: 40, 'Euclidean geometry and measurement': 50 }, 150, 180] };
  window.GL_PAPERS = [];
  for (const g in W) for (const n of [1, 2]) GL_PAPERS.push({ id: 'g' + g + 'p' + n, grade: g, name: 'Grade ' + g + ' Paper ' + n + WORDS['math.2365'], marks: W[g][2], minutes: W[g][3], split: W[g][n - 1] });
  for (const [g, code, list] of [['E', 'EGCSE 6880', [['1', 'Core', 60, 60], ['2', 'Core', 90, 120], ['3', 'Extended', 80, 90], ['4', 'Extended', 120, 150]]], ['I', 'IGCSE 0580', [['1', 'Core', 80, 90], ['3', 'Core', 80, 90], ['2', 'Extended', 100, 120], ['4', 'Extended', 100, 120]]]])
    for (const [n, tier, marks, minutes] of list) GL_PAPERS.push({ id: g + n, grade: g, tier, n, name: code + ' Paper ' + n + ' (' + tier + ')', marks, minutes });
  // Questions that only the Extended tier examines, judged one by one against the Core columns of each syllabus. A teacher should confirm.
  const EXT = {
    I: WORDS['math.2366'],
    E: WORDS['math.2367'] };
  const extended = {}; for (const g in EXT) extended[g] = new Set(EXT[g].split(' ').flatMap(s => { const [lab, n] = s.split(':'); return n.split(',').map(i => lab + '-' + i); }));
  ML.extended = extended;
  const skillOf = src => { const [lab, i] = src.split(/-(?=\d+$)/); const l = ML.labs.find(x => x.id === lab); return l && l.q[i - 1].skill; };
  // pick parts that add up to the target exactly (or as near below as they can)
  function pick(pool, target) {
    const best = [[]]; pool.forEach(x => { for (let s = target; s >= x.p.m; s--) if (!best[s] && best[s - x.p.m]) best[s] = [...best[s - x.p.m], x]; });
    for (let s = target; s >= 0; s--) if (best[s]) return best[s];
  }
  const group = chosen => { const out = []; for (const x of chosen) { let q = out.find(o => o.id === x.q.id); if (!q) out.push(q = Object.assign({}, x.q, { parts: [] })); q.parts.push(x.p); } out.forEach(q => q.parts = q.parts.map((p, i) => Object.assign({}, p, { n: 'Question ' + (out.indexOf(q) + 1) + '.' + (i + 1) }))); return out; };
  // a fixed shuffle: the same paper is the same every time, and two papers differ
  const mix = (list, seed) => list.map((x, i) => [((i + 1) * 2654435761 + seed * 40503) % 4294967291, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  window.GL_COMPOSE = (p, version) => {
    const V = version || 1;
    const all = GL_NSC.flatMap(q => q.parts.map(part => ({ q, p: part, skill: skillOf(part.src) })));
    if (p.split) {
      const skills = {}; for (const [topic, , ids] of window.GSS_TOPICS.caps[p.grade]) skills[topic] = ML.topicSkills[p.grade + '|' + topic] || [];
      const taken = new Set(), short0 = [];
      return group(Object.entries(p.split).flatMap(([topic, marks]) => {
        const long = all.filter(x => x.q.grades[0] === p.grade && x.q.topic === topic && !x.skill), short = all.filter(x => x.skill && x.q.grades.includes(p.grade) && skills[topic].includes(x.skill) && ML.labs.find(l => l.q.some(z => z.id === x.p.src)).q.find(z => z.id === x.p.src).grades.includes(p.grade));
        const got = pick([...mix(long, 2 * V - 1), ...mix(short, 2 * V)].filter(x => !taken.has(x.p.src)), marks); got.forEach(x => taken.add(x.p.src)); if (got.reduce((a, x) => a + x.p.m, 0) !== marks) short0.push(topic + ' ' + marks + ' got ' + got.reduce((a, x) => a + x.p.m, 0)); window.GL_SHORT = short0; return got;
      }));
    }
    // EGCSE and IGCSE: two papers of a tier share one pool, so no question repeats between them
    const pool = mix(all.filter(x => x.skill && x.p.src && ML.labs.some(l => l.q.some(z => z.id === x.p.src && z.grades.includes(p.grade))) && (p.tier !== 'Core' || !extended[p.grade].has(x.p.src))), (p.tier === 'Core' ? 3 : 4) + 10 * (V - 1));
    const first = GL_PAPERS.find(o => o.grade === p.grade && o.tier === p.tier), a = pick(pool, first.marks);
    return group(p === first ? a : pick(pool.filter(x => !a.includes(x)), p.marks));
  };
})();
