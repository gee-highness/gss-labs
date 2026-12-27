ML.lab({ id: 'patterns', area: 'alg', title: 'Number patterns and flow diagrams',
  about: 'Choose a rule. See the numbers it makes and a picture of the pattern.',
  in: [['start', 'First term', 3, -1000, 1000], ['step', 'Step', 4, -100, 100], ['rule', 'Rule', ['add the step each time', 'multiply by the step each time', 'square numbers', 'triangle numbers']]],
  run: v => { const { f } = ML.u, { start, step, rule } = v;
    const t = Array.from({ length: 6 }, (_, i) => rule === 'add the step each time' ? start + step * i : rule === 'multiply by the step each time' ? start * step ** i : rule === 'square numbers' ? (i + 1) ** 2 : (i + 1) * (i + 2) / 2);
    const tri = rule === 'triangle numbers', sq = rule === 'square numbers', dots = [];
    if (tri || sq) { let x = 0; for (let k = 1; k <= 4; k++) { for (let r = 0; r < k; r++) for (let c = 0; c < (sq ? k : r + 1); c++) dots.push(['dot', x + c, sq ? r : k - 1 - r]); x += k + 1.5; } }
    return { say: ['The pattern is ' + t.map(x => f(x)).join(', ') + '.'], table: { head: ['Input n', 'Output'], rows: t.map((x, i) => [i + 1, f(x)]) }, svg: dots.length ? { box: [-1, -1, 15, 5], alt: 'Dot pattern', items: dots } : null };
  },
  steps: ['A pattern follows a rule.', 'Look at how to get from one term to the next.', 'Test your rule on every term.', 'A flow diagram takes an input, applies a rule and gives an output.', 'Square numbers are 1, 4, 9, 16. Triangle numbers are 1, 3, 6, 10.'],
  cp: [['What comes next: 3, 7, 11, 15?', ['19', '18', '20', '22']], ['A flow diagram does × 2 then + 1. The input is 5. What comes out?', ['11', '12', '8', '10']]],
  qs: ['pattern|4|Write the next two numbers: 6, 11, 16, 21.|26, 31|The rule is add 5',
    'pattern|5|Write the next two numbers: 2, 6, 18, 54.|162, 486|The rule is times 3',
    'pattern|6|Write the next two numbers: 1, 4, 9, 16.|25, 36|These are square numbers',
    'pattern|7 E|Write the next two numbers: 80, 40, 20, 10.|5, 2.5|Halve each time',
    'pattern|E|The fourth row of Pascal’s triangle is 1, 3, 3, 1. Write the next row.|1, 4, 6, 4, 1|Add pairs of neighbours',
    'geopattern|4|A square uses 4 sticks. Each new square joined to it uses 3 more. How many sticks for 3 squares?|10|4 + 3 + 3',
    'geopattern|5 6|Triangles in a row use 3, 5, 7 sticks. How many sticks for 10 triangles?|21|Start at 3 and add 2 nine times',
    'geopattern|7|Dots make 1, 3, 6, 10 in triangles. How many dots in the 6th triangle?|21|Add 5, then add 6',
    'flow|4|A flow diagram multiplies by 6. The input is 9. What is the output?|54|9 × 6',
    'flow|5 6|A rule is × 3 then − 2. The output is 19. What was the input?|7|Undo: 19 + 2 = 21;21 ÷ 3',
    'flow|7 8|y = 5x − 3. Find y when x = −2.|−13|5 × (−2) = −10;−10 − 3',
    'geopattern|7|A pattern of squares uses 1, 4, 9 and 16 tiles. How many tiles are in the 7th square?|49|7 × 7',
    'flow|7|A flow diagram adds 8, then divides by 2. The input is 14. What is the output?|11|14 + 8 = 22;22 ÷ 2',
    'flow|7 8|The formula is P = 4s. Find s when P = 36.|9|36 ÷ 4',
    'flow|8|A table gives x = 1, 2, 3 and y = 7, 10, 13. Find y when x = 10.|34|y = 3x + 4;3 × 10 + 4',
    'flow|8|y = x² − 4. Find the two inputs that give an output of 21.|5 and −5|x² = 25'] });
