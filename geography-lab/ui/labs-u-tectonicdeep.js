(function () {
  const { h, canvas } = window.GEO, M = window.GEO_MODEL;
  geoLab('tectonicdeep', WORDS['geography.3578'], { eswatini: WORDS['geography.3579'], caps: WORDS['geography.3580'] }, geoUnit('tectonicdeep', {
    intro: WORDS['geography.3581'],
    model: body => {
      const cv = canvas('td-cv', 400, 200, WORDS['geography.3582']), s = h('select', { id: 'td-s' }, ...[WORDS['geography.3583'], WORDS['geography.3584'], WORDS['geography.3585'], WORDS['geography.3586'], WORDS['geography.3587'], WORDS['geography.3588']].map((t, i) => h('option', { value: i, text: t }))), say = h('p', { role: 'status' });
      const TEXT = [WORDS['geography.3589'], WORDS['geography.3590'], WORDS['geography.3591'], WORDS['geography.3592'], WORDS['geography.3593'], WORDS['geography.3594']];
      const draw = () => { const k = +s.value, x = cv.getContext('2d'), C = ['#c9a36a', '#a8794a', '#8a5a38']; x.fillStyle = '#dbeafe'; x.fillRect(0, 0, 400, 200);
        for (let l = 0; l < 3; l++) { x.fillStyle = C[l]; const y = 80 + l * 35; x.beginPath(); x.moveTo(0, 200);
          for (let a = 0; a <= 400; a += 4) { let d = 0; if (k === 0) d = -30 * Math.sin(a / 40); if (k === 1) d = a > 160 + l * 20 ? 30 : 0; if (k === 2) d = a > 240 - l * 20 ? -30 : 0; if (k === 4) d = a > 130 && a < 270 ? 40 : 0; if (k === 5) d = a > 130 && a < 270 ? -40 : 0; x.lineTo(a, y + d); } x.lineTo(400, 200); x.fill(); }
        if (k === 3) { x.strokeStyle = '#111'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 130); x.lineTo(400, 130); x.stroke(); x.fillStyle = '#111'; x.font = WORDS['geography.3595']; x.fillText('← ← ←', 160, 115); x.fillText('→ → →', 160, 158); }
        say.textContent = TEXT[k]; cv.setAttribute('aria-label', s.options[k].text + ': ' + TEXT[k]); };
      s.onchange = draw; body.append(h('label', {}, 'Structure ', h('br'), s), h('div', { class: 'mapwrap' }, cv), say); draw();
      body.append(h('h4', { text: WORDS['geography.3596'] }));
      geoCalc(body, [['td-a', WORDS['geography.3597'], 7, 0, 10], ['td-b', WORDS['geography.3598'], 5, 0, 10]], (a, b) => { const hi = Math.max(a, b), lo = Math.min(a, b); return [`The larger releases about ${Math.round(M.quakeEnergy(hi, lo)).toLocaleString()} times the energy.`, `It shakes a recording about ${Math.round(M.quakeShaking(hi, lo)).toLocaleString()} times as far.`]; });
    },
    cards: [
      [WORDS['geography.3599'], [WORDS['geography.3600'], WORDS['geography.3601'], WORDS['geography.3602']]],
      [WORDS['geography.3603'], [WORDS['geography.3604'], WORDS['geography.3605'], WORDS['geography.3606'], WORDS['geography.3607'], WORDS['geography.3608']]],
      [WORDS['geography.3609'], [WORDS['geography.3610'], WORDS['geography.3611']]],
      ['Earthquakes', [WORDS['geography.3612'], WORDS['geography.3613'], WORDS['geography.3614'], WORDS['geography.3615']]],
      ['Volcanoes', [WORDS['geography.3616'], WORDS['geography.3617'], WORDS['geography.3618'], WORDS['geography.3619'], WORDS['geography.3620'], WORDS['geography.3621'], WORDS['geography.3622']]],
      [WORDS['geography.3623'], [WORDS['geography.3624'], WORDS['geography.3625']]],
      [WORDS['geography.3626'], [WORDS['geography.3627'], WORDS['geography.3628']]]
    ],
    cardsTitle: WORDS['geography.1255'],
    source: WORDS['geography.3629'],
    check: [[WORDS['geography.3630'], [WORDS['geography.3631'], WORDS['geography.3632'], WORDS['geography.3633'], WORDS['geography.3634']]], [WORDS['geography.3635'], [WORDS['geography.3636'], WORDS['geography.3637'], WORDS['geography.3638'], WORDS['geography.3639']]]],
    lesson: { title: WORDS['geography.3640'], both: 1, notes: [WORDS['geography.3641'], WORDS['geography.3642'], WORDS['geography.3643']], quiz: [[WORDS['geography.3644'], WORDS['geography.3645'], ['a syncline', 'a rift', 'a trench']], [WORDS['geography.3646'], 'a lahar', ['tephra', 'a tsunami', 'a sill']], [WORDS['geography.3647'], WORDS['geography.3648'], [WORDS['geography.3649'], WORDS['geography.3650'], WORDS['geography.3651']]]] },
    exams: [
      ['x-td1', 4, [WORDS['geography.3652'], WORDS['geography.3653']], WORDS['geography.3654'], WORDS['geography.3655'], [WORDS['geography.3656'], WORDS['geography.3657'], WORDS['geography.3658'], WORDS['geography.3659']]],
      ['x-td2', 3, [WORDS['geography.3652']], 'Hazards', WORDS['geography.3660'], [WORDS['geography.3661'], WORDS['geography.3662'], WORDS['geography.3663']]],
      ['x-td3', 3, [WORDS['geography.3653']], 'Preparing', WORDS['geography.3664'], [WORDS['geography.3665'], 'Drills (1)', WORDS['geography.3666']]],
      ['x-td4', 3, [WORDS['geography.3653'], WORDS['geography.3667']], 'Spreading', WORDS['geography.3668'], [WORDS['geography.3669'], WORDS['geography.3670'], WORDS['geography.3671']]],
      ['x-td5', 3, [WORDS['geography.3667']], WORDS['geography.3672'], WORDS['geography.3673'], [WORDS['geography.3674'], WORDS['geography.3675'], WORDS['geography.3676']]],
      ['x-td6', 3, [WORDS['geography.3667']], 'Collision', WORDS['geography.3677'], [WORDS['geography.3678'], WORDS['geography.3679'], WORDS['geography.3680']]],
      ['x-td7', 3, [WORDS['geography.3681']], 'Folds', WORDS['geography.3682'], [WORDS['geography.3683'], WORDS['geography.3684'], 'Compression (1)']],
      ['x-td8', 3, [WORDS['geography.3681']], 'Faults', WORDS['geography.3685'], [WORDS['geography.3686'], WORDS['geography.3687'], WORDS['geography.3688']]],
      ['x-td9', 3, [WORDS['geography.3681']], WORDS['geography.3689'], WORDS['geography.3690'], [WORDS['geography.3691'], WORDS['geography.3692'], WORDS['geography.3693']]],
      ['x-td10', 3, ['C10 Earthquakes', WORDS['geography.3100']], WORDS['geography.3694'], WORDS['geography.3695'], [WORDS['geography.3696'], WORDS['geography.3697'], WORDS['geography.3698']]],
      ['x-td11', 3, ['C10 Earthquakes'], 'Tsunami', WORDS['geography.3699'], [WORDS['geography.3700'], WORDS['geography.3701'], WORDS['geography.3702']]],
      ['x-td12', 3, ['C10 Earthquakes', WORDS['geography.3652']], WORDS['geography.3703'], WORDS['geography.3704'], [WORDS['geography.3705'], WORDS['geography.3706'], WORDS['geography.3707']]],
      ['x-td13', 3, ['C10 Volcanoes'], 'Types', WORDS['geography.3708'], [WORDS['geography.3709'], WORDS['geography.3710'], WORDS['geography.3711']]],
      ['x-td14', 3, ['C10 Volcanoes'], WORDS['geography.3712'], WORDS['geography.3713'], [WORDS['geography.3714'], WORDS['geography.3715'], WORDS['geography.3716']]],
      ['x-td15', 3, ['C10 Volcanoes', WORDS['geography.3100']], 'Benefits', WORDS['geography.3717'], [WORDS['geography.3718'], WORDS['geography.3719'], WORDS['geography.3720']]]
    ]
  }));
})();
