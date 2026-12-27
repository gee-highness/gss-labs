PL.lab({ id: 'forces', area: 'mech', title: 'Forces: balanced and unbalanced',
  about: 'Push a box. Friction holds it back. See if it speeds up, slows down or stays.',
  leaves: 'air resistance; tipping of the box; changes in friction while it slides',
  in: [['push', 'Push to the right in N', 20, 0, 500], ['fr', 'Most friction the floor can give in N', 12, 0, 500], ['m', 'Mass of the box in kg', 4, 0.5, 200, 0.5], ['moving', 'The box starts', ['at rest', 'sliding to the right']]],
  run: v => { const { f } = PL.u, slide = v.moving === 'sliding to the right', friction = slide ? v.fr : Math.min(v.push, v.fr), net = v.push - friction, W = v.m * 9.8, a = net / v.m;
    return { say: ['Friction on the box is ' + f(friction, 1) + ' N to the left.', 'Net force = ' + f(v.push, 1) + ' − ' + f(friction, 1) + ' = ' + f(net, 1) + ' N' + (net > 0 ? ' to the right.' : net < 0 ? ' (to the left).' : '.'), net > 0 ? 'The forces are unbalanced. The box speeds up at ' + f(a, 2) + ' m/s².' : net < 0 ? 'The forces are unbalanced. The box slows down at ' + f(-a, 2) + ' m/s² until it stops.' : slide ? 'The forces are balanced. The box keeps the same speed.' : 'The forces are balanced. The box stays at rest.', 'Its weight is ' + f(W, 1) + ' N down and the floor pushes ' + f(W, 1) + ' N up.'],
      svg: { box: [-10, -5, 10, 5], alt: 'Free-body diagram of the box with push, friction, weight and normal force', items: [['rect', -2, -1.5, 4, 3], ['line', 2, 0, 2 + Math.min(7, 1 + v.push / 80), 0, 'a'], ['text', 6, 0.6, 'push ' + f(v.push, 0)], ['line', -2, 0, -2 - Math.min(7, 1 + friction / 80), 0, 'd'], ['text', -6, 0.6, 'friction ' + f(friction, 0)], ['line', 0, 1.5, 0, 4, 'l'], ['text', 2.6, 3.6, 'normal'], ['line', 0, -1.5, 0, -4, 'l'], ['text', 2.6, -4, 'weight']] } };
  },
  steps: ['A force is a push or a pull, measured in newtons. Some need touch (friction, tension, normal). Some act at a distance (weight, magnetic, electric).', 'A free-body diagram shows one object and every force on it as an arrow.', 'Forces along one line add with signs. The sum is the net or resultant force.', 'If the net force is zero, the object stays at rest or keeps a steady velocity.', 'Friction opposes sliding. It only matches your push, up to its largest value.'],
  cp: [['A box moves at a steady speed in a straight line. The net force on it is', ['zero', 'forwards', 'backwards', 'equal to its weight']], ['Which force acts without touching?', ['weight', 'friction', 'tension', 'normal force']]],
  qs: ['forces.kinds|9 10 E I|Name the force that pulls a dropped stone to the ground.|gravity|It acts without touching;It is also called weight',
    'forces.kinds|9 10 E I|Is friction a contact force or a field force?|contact force|The two surfaces must touch',
    'forces.kinds|9 10 E I|Name the force in a rope that pulls a bucket.|tension|It acts along the rope',
    'forces.kinds|9 10 E I|State one way friction is useful.|it lets shoes grip the ground|Name a case;Say what would slip without it',
    'forces.kinds|9 10 E I|Air pushes against a moving cyclist. Name this force.|air resistance|It is a kind of friction',
    'forces.resultant|10 E I|A 20 N push and 12 N of friction act on a box. Find the net force.|8 N|The forces are opposite;20 − 12',
    'forces.resultant|10 E I|Two tugs pull a ship the same way with 3 000 N and 4 500 N. Find the resultant.|7500 N|The same direction, so add',
    'forces.resultant|10 E I|A car pushes 900 N forwards. Drag is 900 N. The car is moving. What happens to its speed?|it stays the same|The net force is zero',
    'forces.resultant|10 E I|A boy pushes a crate with 30 N and it does not move. How large is the friction?|30 N|It is at rest, so the forces balance'] });
