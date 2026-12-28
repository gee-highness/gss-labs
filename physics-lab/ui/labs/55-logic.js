PL.lab({ id: 'logic', area: 'elec', title: 'Logic gates',
  about: 'Set two inputs. Read a gate. Then join gates into an alarm.',
  leaves: 'the time a real gate takes to switch',
  in: [['g', 'Gate', ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'alarm: door open AND (key off OR window broken)']], ['A', 'Input A (door)', ['0', '1']], ['B', 'Input B (key off)', ['0', '1']], ['C', 'Input C (window)', ['0', '1']]],
  only: { B: ['AND', 'OR', 'NAND', 'NOR', 'alarm: door open AND (key off OR window broken)'], C: ['alarm: door open AND (key off OR window broken)'] },
  run: v => { const G = { AND: (a, b) => a && b, OR: (a, b) => a || b, NOT: a => !a, NAND: (a, b) => !(a && b), NOR: (a, b) => !(a || b) }, al = v.g.startsWith('alarm'), a = +v.A, b = +v.B, c = +v.C, out = Number(al ? a && (b || c) : G[v.g](a, b));
    const rows = al ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = i >> 2 & 1, y = i >> 1 & 1, z = i & 1; return [x, y, z, Number(x && (y || z))]; }) : v.g === 'NOT' ? [[0, 1], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]].map(([x, y]) => [x, y, Number(G[v.g](x, y))]);
    return { say: ['Output = ' + out + (out ? ' (on).' : ' (off).'), al ? 'The alarm rings when the door is open and either the key is off or a window is broken.' : v.g + ' gate.'], table: { head: al ? ['A', 'B', 'C', 'Out'] : v.g === 'NOT' ? ['A', 'Out'] : ['A', 'B', 'Out'], rows } };
  },
  steps: ['Digital signals have two states: high (1) and low (0). Analogue signals change smoothly.', 'AND is on only when both inputs are on. OR is on when at least one is.', 'NOT flips its input.', 'NAND is AND followed by NOT. NOR is OR followed by NOT.', 'A truth table lists every input pattern. Gates joined together make useful circuits.'],
  cp: [['A two-input AND gate gives 1 when', ['both inputs are 1', 'one input is 1', 'both are 0', 'the inputs differ']], ['A NOT gate with input 0 gives', ['1', '0', '2', 'nothing']]],
  qs: ['logic.gates|E|A NAND gate has both inputs at 1. What is the output?|0|NAND is NOT after AND',
    'logic.gates|E|A NOR gate has both inputs at 0. What is the output?|1|OR gives 0;NOT gives 1',
    'logic.gates|E|Which gate gives 1 when either input or both are 1?|OR|At least one',
    'logic.gates|E|How many rows has the truth table of a gate with two inputs?|4|2 × 2',
    'logic.gates|E|What is a digital signal?|a signal with only two states, high and low|Two levels;No values between'] });
