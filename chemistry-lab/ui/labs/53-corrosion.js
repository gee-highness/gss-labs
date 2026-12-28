CL.lab({ id: 'corrosion', area: 'metal', title: 'Rust and how to stop it',
  about: 'Leave nails in five tubes for a week. Then try ways to protect them.',
  safety: 'Rusty metal cuts. Wash your hands after handling it.',
  leaves: 'how fast it goes; salty air',
  in: [['tube', 'Tube', ['water and air', 'boiled water sealed with oil', 'dry air', 'salt water and air', 'water and air']], ['coat', 'Coat on the nail', ['none', 'paint', 'oil', 'zinc (galvanised)', 'zinc, scratched', 'tin, scratched']]],
  run: v => { const water = v.tube !== 'dry air', air = v.tube !== 'boiled water sealed with oil', coat = v.coat;
    const safe = ['paint', 'oil', 'zinc (galvanised)', 'zinc, scratched'].includes(coat), rust = water && air && !safe;
    const why = !water ? 'No water, so no rust.' : !air ? 'No oxygen, so no rust.' : coat === 'paint' || coat === 'oil' ? 'The coat keeps water and air away. A scratch would let rust start.' : coat.startsWith('zinc') ? 'Zinc is more reactive than iron, so it corrodes instead, even when scratched. This is sacrificial protection.' : coat.startsWith('tin') ? 'Scratched tin lets the iron rust faster, because iron is more reactive than tin.' : 'Iron, water and oxygen together make rust.';
    return { say: ['The nail ' + (rust ? 'rusts' + (v.tube.startsWith('salt') ? ', faster because of the salt' : '') : 'does not rust') + '.', why, rust ? CL.chem.balance('Fe + O2 -> Fe2O3').text + '. That is 6 oxygen atoms on each side. Real rust also holds water.' : 'Only iron and steel rust. Other metals corrode in other ways.'] };
  },
  steps: ['Rusting is the corrosion of iron and steel. It needs both water and oxygen.', 'Rust is mainly hydrated iron(III) oxide. Salt speeds it up.', 'Barriers such as paint, oil, grease and plastic keep water and air out.', 'Galvanising coats iron with zinc. The zinc corrodes first: sacrificial protection.', 'Aluminium corrodes too, but its oxide forms a tight coat that protects it.'],
  cp: [['Iron rusts when it has', ['water and oxygen', 'water only', 'oxygen only', 'nitrogen']], ['Coating steel with zinc is called', ['galvanising', 'distilling', 'plating with tin', 'filtering']]],
  qs: ['corrosion.rust|9|What two substances does iron need in order to rust?|water and oxygen|Take one away and it stops',
    'corrosion.rust|9|Which metals rust?|iron and steel|Other metals corrode, but it is not called rust',
    'corrosion.rust|9|Why does a nail in boiled water under oil not rust?|there is no oxygen|Boiling drives air out',
    'corrosion.protect|9 I|Name one barrier that protects iron.|paint|Oil and grease work too',
    'corrosion.protect|9 I|Why does zinc protect iron even when scratched?|zinc is more reactive than iron|It corrodes first',
    'corrosion.protect|9 I|Balance: 4Fe + 3O₂ → ?Fe₂O₃. Give the missing number.|2|4 Fe and 6 O on each side'] });
