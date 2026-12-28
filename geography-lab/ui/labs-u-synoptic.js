(function () {
  const { h, canvas } = window.GEO;
  geoLab('synoptic', WORDS['geography.3469'], { eswatini: WORDS['geography.3470'], caps: WORDS['geography.3471'] }, geoUnit('synoptic', {
    intro: WORDS['geography.3472'],
    model: body => {
      const cv = canvas('sy-cv', 420, 320, WORDS['geography.3473']), say = h('p', { role: 'status' }), s = h('select', { id: 'sy-m' }, ...['Summer', 'Winter', WORDS['geography.3474']].map((t, i) => h('option', { value: i, text: t })));
      const TEXT = [WORDS['geography.3475'], WORDS['geography.3476'], WORDS['geography.3477']];
      const draw = () => { const k = +s.value, x = cv.getContext('2d'); x.fillStyle = '#eaf3fb'; x.fillRect(0, 0, 420, 320); x.fillStyle = '#e9e2c4'; x.beginPath(); [[90, 0], [330, 0], [340, 90], [300, 190], [240, 235], [170, 240], [135, 200], [95, 80]].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.fill();
        const cell = (cx, cy, t, p) => { x.strokeStyle = '#334'; x.lineWidth = 1.2; [28, 52].forEach(r => { x.beginPath(); x.ellipse(cx, cy, r * 1.3, r, 0, 0, 7); x.stroke(); }); x.fillStyle = '#111'; x.font = WORDS['geography.3478']; x.fillText(t, cx - 6, cy + 6); x.font = '11px sans-serif'; x.fillText(p, cx - 14, cy + 22); };
        if (k === 0) { cell(200, 90, 'L', '1008'); cell(55, 230, 'H', '1020'); cell(365, 230, 'H', '1022'); }
        if (k === 1) { cell(210, 100, 'H', '1028'); cell(40, 210, 'H', '1022'); cell(380, 210, 'H', '1022'); }
        if (k === 2) { cell(230, 300, 'L', '992'); cell(45, 190, 'H', '1024'); x.strokeStyle = '#1d4ed8'; x.lineWidth = 3; x.beginPath(); x.moveTo(230, 290); x.quadraticCurveTo(140, 270, 105, 180); x.stroke(); x.fillStyle = '#1d4ed8'; [[196, 278], [158, 257], [128, 224]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a + 14, b - 4); x.lineTo(a + 14, b + 12); x.fill(); }); x.strokeStyle = '#c0392b'; x.beginPath(); x.moveTo(230, 290); x.quadraticCurveTo(310, 270, 345, 235); x.stroke(); }
        say.textContent = TEXT[k]; cv.setAttribute('aria-label', WORDS['geography.3479'] + TEXT[k]); };
      s.onchange = draw; body.append(h('label', {}, 'Map ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
    },
    cards: [
      [WORDS['geography.3480'], [WORDS['geography.3481'], WORDS['geography.3482'], WORDS['geography.3483'], WORDS['geography.3484']]],
      [WORDS['geography.3485'], [WORDS['geography.3486'], WORDS['geography.3487'], WORDS['geography.3488'], WORDS['geography.3489'], WORDS['geography.3490']]],
      [WORDS['geography.3491'], [WORDS['geography.3492'], WORDS['geography.3493'], WORDS['geography.3494'], WORDS['geography.3495']]],
      [WORDS['geography.3496'], [WORDS['geography.3497'], WORDS['geography.3498'], WORDS['geography.3499'], WORDS['geography.3500']]]
    ],
    source: WORDS['geography.3501'],
    check: [[WORDS['geography.3502'], ['clockwise', 'anticlockwise', WORDS['geography.3503'], WORDS['geography.1129']]], [WORDS['geography.3504'], [WORDS['geography.3505'], WORDS['geography.3506'], 'fog', WORDS['geography.3507']]]],
    lesson: { title: WORDS['geography.3469'], both: 1, notes: [WORDS['geography.3508'], WORDS['geography.3509'], WORDS['geography.3510']], quiz: [[WORDS['geography.3511'], WORDS['geography.3512'], [WORDS['geography.3513'], 'snowy', WORDS['geography.3514']]], [WORDS['geography.3515'], WORDS['geography.3516'], [WORDS['geography.2299'], WORDS['geography.3517'], 'ITCZ']], [WORDS['geography.3518'], 'occluded', ['ridging', WORDS['geography.3519'], 'anabatic']]] },
    exams: [
      ['x-sy1', 4, [WORDS['geography.3520']], WORDS['geography.3521'], WORDS['geography.3522'], [WORDS['geography.3523'], WORDS['geography.3524'], WORDS['geography.3525'], WORDS['geography.3526']]],
      ['x-sy2', 3, [WORDS['geography.3520']], 'Isobars', WORDS['geography.3527'], [WORDS['geography.3528'], WORDS['geography.3529'], WORDS['geography.3530']]],
      ['x-sy3', 3, [WORDS['geography.3520']], 'Thunderstorm', WORDS['geography.3531'], [WORDS['geography.3532'], WORDS['geography.3533'], WORDS['geography.3534']]],
      ['x-sy4', 4, [WORDS['geography.3535'], WORDS['geography.3536']], WORDS['geography.3537'], WORDS['geography.3538'], [WORDS['geography.3539'], WORDS['geography.3540'], WORDS['geography.3541'], WORDS['geography.3542']]],
      ['x-sy5', 3, [WORDS['geography.3535']], WORDS['geography.3543'], WORDS['geography.3544'], [WORDS['geography.3545'], WORDS['geography.3546'], WORDS['geography.3547']]],
      ['x-sy6', 3, [WORDS['geography.3535']], WORDS['geography.3548'], WORDS['geography.3549'], [WORDS['geography.3550'], WORDS['geography.3551'], WORDS['geography.3552']]],
      ['x-sy7', 4, [WORDS['geography.3553']], WORDS['geography.3554'], WORDS['geography.3555'], [WORDS['geography.3556'], WORDS['geography.3557'], WORDS['geography.3558'], WORDS['geography.3559']]],
      ['x-sy8', 3, [WORDS['geography.3553']], 'Stages', WORDS['geography.3560'], [WORDS['geography.3561'], WORDS['geography.3562'], WORDS['geography.3563']]],
      ['x-sy9', 3, [WORDS['geography.3553']], 'Movement', WORDS['geography.3564'], [WORDS['geography.3565'], WORDS['geography.3566'], WORDS['geography.3567']]],
      ['x-sy10', 3, [WORDS['geography.3536']], WORDS['geography.3568'], WORDS['geography.3569'], [WORDS['geography.3570'], WORDS['geography.3571'], WORDS['geography.3572']]],
      ['x-sy11', 3, [WORDS['geography.3536']], WORDS['geography.3573'], WORDS['geography.3574'], [WORDS['geography.3575'], WORDS['geography.3576'], WORDS['geography.3577']]]
    ]
  }));
})();
