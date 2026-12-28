// Three exam-style questions for every biology topic. Written fresh for Genome Lab, not past papers.
// One line a question: title | what you are told | part = marking points (split by ;) ... A part starting * is multiple choice: right/wrong/wrong/wrong. {2} means any 2 marks.
(function () {
  const N = window.GL_NSC, count = {};
  let turn = 1;
  function part(s) {
    const at = s.indexOf('='), q = s.slice(0, at), a = s.slice(at + 1);
    if (a[0] === '*') { const [right, ...rest] = a.slice(1).split('/'), k = (turn++ * 3) % (rest.length + 1); rest.splice(k, 0, right); return { t: 'mc', q, o: rest, a: k, m: 1, g: [right[0].toUpperCase() + right.slice(1) + '.'] }; }
    const any = a.match(/\{(\d)\}$/), g = a.replace(/\{\d\}$/, '').split(';');
    return { t: g.length === 1 && a.split(' ').length <= 3 ? 'term' : 'w', q, g, m: any ? +any[1] : g.length };
  }
  function topic(grade, name, lines) {
    for (const line of lines) { const [title, intro, ...parts] = line.split('|'), key = grade + name; count[key] = (count[key] || 0) + 1;
      const [told, fig] = intro.split('#'); N.push({ id: 't' + grade + '-' + name.replace(/\W/g, '').toLowerCase() + count[key], grade, topic: name, title, intro: told, fig, parts: parts.map(part) }); }
  }
  topic('ig', WORDS['genome.3540'], [
    WORDS['genome.3541'],
    WORDS['genome.3542'],
    WORDS['genome.3543']]);
  topic('ig', WORDS['genome.3544'], [
    WORDS['genome.3545'],
    WORDS['genome.3546'],
    WORDS['genome.3547']]);
  topic('ig', WORDS['genome.2998'], [
    WORDS['genome.3548'],
    WORDS['genome.3549']]);
  topic('ig', WORDS['genome.2914'], [
    WORDS['genome.3550'],
    WORDS['genome.3551']]);
  topic('ig', '5 Enzymes', [
    WORDS['genome.3552'],
    WORDS['genome.3553']]);
  topic('ig', WORDS['genome.3030'], [
    WORDS['genome.3554'],
    WORDS['genome.3555']]);
  topic('ig', WORDS['genome.2321'], [
    WORDS['genome.3556'],
    WORDS['genome.3557']]);
  topic('ig', WORDS['genome.3059'], [
    WORDS['genome.3558'],
    WORDS['genome.3559']]);
  topic('ig', WORDS['genome.2411'], [
    WORDS['genome.3560'],
    WORDS['genome.3561']]);
  topic('ig', WORDS['genome.2456'], [
    WORDS['genome.3562'],
    WORDS['genome.3563']]);
  topic('ig', WORDS['genome.2508'], [
    WORDS['genome.3564'],
    WORDS['genome.3565']]);
  topic('ig', '12 Respiration', [
    WORDS['genome.3566'],
    WORDS['genome.3567'],
    WORDS['genome.3568']]);
  topic('ig', WORDS['genome.2579'], [
    WORDS['genome.3569'],
    WORDS['genome.3570']]);
  topic('ig', WORDS['genome.2626'], [
    WORDS['genome.3571']]);
  topic('ig', '15 Drugs', [
    WORDS['genome.3572'],
    WORDS['genome.3573']]);
  topic('ig', '16 Reproduction', [
    WORDS['genome.3574']]);
  topic('ig', '17 Inheritance', [
    WORDS['genome.3575'],
    WORDS['genome.3576'],
    WORDS['genome.3577']]);
  topic('ig', WORDS['genome.3470'], [
    WORDS['genome.3578'],
    WORDS['genome.3579']]);
  topic('ig', WORDS['genome.3167'], [
    WORDS['genome.3580']]);
  topic('ig', WORDS['genome.3289'], [
    WORDS['genome.3581'],
    WORDS['genome.3582']]);
  topic('ig', WORDS['genome.2872'], [
    WORDS['genome.3583'],
    WORDS['genome.3584']]);
  topic('45', WORDS['genome.3585'], [
    WORDS['genome.3586'],
    WORDS['genome.3587'],
    WORDS['genome.3588']]);
  topic('45', 'Classification', [
    WORDS['genome.3589'],
    WORDS['genome.3590']]);
  topic('45', WORDS['genome.2973'], [
    WORDS['genome.3591'],
    WORDS['genome.3592']]);
  topic('45', WORDS['genome.3593'], [
    WORDS['genome.3594'],
    WORDS['genome.3595'],
    WORDS['genome.3596']]);
  topic('45', WORDS['genome.896'], [
    WORDS['genome.3597'],
    WORDS['genome.3598'],
    WORDS['genome.3599']]);
  topic('45', WORDS['genome.3600'], [
    WORDS['genome.3601'],
    WORDS['genome.3602'],
    WORDS['genome.3603']]);
  topic('45', 'Enzymes', [
    WORDS['genome.3604'],
    WORDS['genome.3605']]);
  topic('45', WORDS['genome.2427'], [
    WORDS['genome.3606']]);
  topic('45', WORDS['genome.879'], [
    WORDS['genome.3607'],
    WORDS['genome.3608']]);
  topic('45', 'Excretion', [
    WORDS['genome.3609'],
    WORDS['genome.3610']]);
  topic('45', WORDS['genome.2763'], [
    WORDS['genome.3611']]);
  topic('45', WORDS['genome.3504'], [
    WORDS['genome.3612'],
    WORDS['genome.3613']]);
  topic('45', WORDS['genome.1226'], [
    WORDS['genome.3614'],
    WORDS['genome.3615'],
    WORDS['genome.3616']]);
  topic('45', 'Biodiversity', [
    WORDS['genome.3617'],
    WORDS['genome.3618']]);
  topic('45', WORDS['genome.3177'], [
    WORDS['genome.3619'],
    WORDS['genome.3620']]);
  topic('45', 'Pollution', [
    WORDS['genome.3621'],
    WORDS['genome.3622']]);
  topic('45', 'Conservation', [
    WORDS['genome.3623'],
    WORDS['genome.3624']]);
  topic('4', WORDS['genome.550'], [
    WORDS['genome.3625'],
    WORDS['genome.3626'],
    WORDS['genome.3627']]);
  topic('4', WORDS['genome.3380'], [
    WORDS['genome.3628']]);
  topic('4', WORDS['genome.568'], [
    WORDS['genome.3629'],
    WORDS['genome.3630'],
    WORDS['genome.3631']]);
  topic('4', 'Habitats', [
    WORDS['genome.3632'],
    WORDS['genome.3633'],
    WORDS['genome.3634']]);
  topic('5', WORDS['genome.3372'], [
    WORDS['genome.3635'],
    WORDS['genome.3636']]);
  topic('5', 'Skeletons', [
    WORDS['genome.3637'],
    WORDS['genome.3638']]);
  topic('5', WORDS['genome.519'], [
    WORDS['genome.3639'],
    WORDS['genome.3640']]);
  topic('5', WORDS['genome.582'], [
    WORDS['genome.3641'],
    WORDS['genome.3642'],
    WORDS['genome.3643']]);
  topic('6', 'Photosynthesis', [
    WORDS['genome.3644'],
    WORDS['genome.3645'],
    WORDS['genome.3646']]);
  topic('6', WORDS['genome.2374'], [
    WORDS['genome.3647'],
    WORDS['genome.3648']]);
  topic('6', WORDS['genome.591'], [
    WORDS['genome.3649'],
    WORDS['genome.3650']]);
  topic('6', WORDS['genome.3202'], [
    WORDS['genome.3651'],
    WORDS['genome.3652']]);
  topic('7', 'Biosphere', [
    WORDS['genome.3653'],
    WORDS['genome.3654']]);
  topic('7', 'Biodiversity', [
    WORDS['genome.3655'],
    WORDS['genome.3656']]);
  topic('7', WORDS['genome.3107'], [
    WORDS['genome.3657'],
    WORDS['genome.3658']]);
  topic('7', 'Variation', [
    WORDS['genome.3659'],
    WORDS['genome.3660'],
    WORDS['genome.3661']]);
  topic('8', WORDS['genome.2545'], [
    WORDS['genome.3662'],
    WORDS['genome.3663']]);
  topic('8', 'Ecosystems', [
    WORDS['genome.3664'],
    WORDS['genome.3665']]);
  topic('8', 'Micro-organisms', [
    WORDS['genome.3666'],
    WORDS['genome.3667']]);
  topic('9', 'Cells', [
    WORDS['genome.3668'],
    WORDS['genome.3669']]);
  topic('9', WORDS['genome.2818'], [
    WORDS['genome.3670']]);
  topic('9', WORDS['genome.1902'], [
    WORDS['genome.3671'],
    WORDS['genome.3672']]);
  topic('9', WORDS['genome.3673'], [
    WORDS['genome.3674'],
    WORDS['genome.3675'],
    WORDS['genome.3676']]);
  topic('9', 'Digestion', [
    WORDS['genome.3677'],
    WORDS['genome.3678']]);
  topic('10', WORDS['genome.598'], [WORDS['genome.3679']]);
  topic('10', 'Cells', [WORDS['genome.3680']]);
  topic('10', 'Mitosis', [WORDS['genome.3681']]);
  topic('10', WORDS['genome.1699'], [WORDS['genome.3682']]);
  topic('10', 'Leaf', [WORDS['genome.3683'],
    WORDS['genome.3684']]);
  topic('10', WORDS['genome.1719'], [WORDS['genome.3685']]);
  topic('10', WORDS['genome.1729'], [WORDS['genome.3686']]);
  topic('10', WORDS['genome.1739'], [WORDS['genome.3687']]);
  topic('10', WORDS['genome.1759'], [WORDS['genome.3688'],
    WORDS['genome.3689']]);
  topic('10', WORDS['genome.487'], [WORDS['genome.3690']]);
  topic('11', 'Photosynthesis', [WORDS['genome.3691']]);
  topic('11', 'Respiration', [WORDS['genome.3692']]);
  topic('11', WORDS['genome.1806'], [WORDS['genome.3693']]);
  topic('11', 'Excretion', [WORDS['genome.3694']]);
  topic('11', WORDS['genome.669'], [WORDS['genome.3695']]);
  topic('11', 'Micro-organisms', [WORDS['genome.3696']]);
  topic('11', WORDS['genome.1843'], [WORDS['genome.3697']]);
  topic('11', WORDS['genome.658'], [WORDS['genome.3698']]);
  topic('11', WORDS['genome.1861'], [WORDS['genome.3699']]);
  topic('12', WORDS['genome.1920'], [WORDS['genome.3700']]);
  topic('12', WORDS['genome.1902'], [WORDS['genome.3701']]);
  topic('12', WORDS['genome.1889'], [WORDS['genome.3702'],
    WORDS['genome.3703']]);
  topic('12', 'Homeostasis', [WORDS['genome.3704'],
    WORDS['genome.3705']]);
  topic('12', WORDS['genome.781'], [WORDS['genome.3706']]);
  topic('12', WORDS['genome.3308'], [WORDS['genome.3707'],
    WORDS['genome.3708']]);
  topic('4', WORDS['genome.3380'], [WORDS['genome.3709']]);
  topic('12', 'Homeostasis', [WORDS['genome.3710']]);
  topic('12', WORDS['genome.1874'], [WORDS['genome.3711']]);
  topic('12', WORDS['genome.1902'], [WORDS['genome.3712']]);
  topic('12', WORDS['genome.781'], [WORDS['genome.3713']]);
  topic('10', WORDS['genome.598'], [WORDS['genome.3714']]);
  topic('10', 'Cells', [WORDS['genome.3715']]);
  topic('10', 'Mitosis', [WORDS['genome.3716']]);
  topic('10', WORDS['genome.1699'], [WORDS['genome.3717']]);
  topic('10', 'Leaf', [WORDS['genome.3718']]);
  topic('10', WORDS['genome.1719'], [WORDS['genome.3719']]);
  topic('10', WORDS['genome.1729'], [WORDS['genome.3720']]);
  topic('10', WORDS['genome.1739'], [WORDS['genome.3721']]);
  topic('10', WORDS['genome.1752'], [WORDS['genome.3722']]);
  topic('10', WORDS['genome.1759'], [WORDS['genome.3723']]);
  topic('10', WORDS['genome.487'], [WORDS['genome.3724']]);
  topic('11', 'Photosynthesis', [WORDS['genome.3725']]);
  topic('11', WORDS['genome.1788'], [WORDS['genome.3726']]);
  topic('11', 'Respiration', ['Energy release|Yeast and muscle cells are compared.|Name the stages of aerobic respiration.=glycolysis;Krebs cycle;oxidative phosphorylation|State where each happens.=cytoplasm;matrix;inner membrane|Compare the products of anaerobic respiration.=muscle: lactic acid;yeast: alcohol and carbon dioxide|Explain the oxygen debt.=oxygen needed after exercise;to remove lactic acid']);
  topic('11', WORDS['genome.1806'], [WORDS['genome.3727']]);
  topic('11', 'Excretion', [WORDS['genome.3728']]);
  topic('11', WORDS['genome.669'], ['Growth|Rabbits are released on an island.|Name the phases of logistic growth.=lag;exponential;stationary|Explain what carrying capacity means.=largest number the area can support;for a long time|Distinguish intraspecific from interspecific competition.=within one species;between species|Give ONE argument for and ONE against culling.=for: protects habitat;against: kills healthy animals|Describe primary succession.=pioneers on bare rock;soil forms;climax community']);
  topic('11', 'Micro-organisms', [WORDS['genome.3729']]);
  topic('11', WORDS['genome.1843'], ['Four plants|Moss, fern, pine and sunflower.|State which have true roots.=fern, pine, sunflower|State which make spores and which seeds.=spores: moss and fern;seeds: pine and sunflower|Describe TWO features of bird-pollinated flowers.=strong tube;bright colour;much nectar{2}|Explain why seeds help plants on dry land.=protect the embryo;food store;can wait for water']);
  topic('11', WORDS['genome.658'], ['Body plans|Six phyla are compared.|Define bilateral symmetry.=two matching halves along one line|Explain the advantage of cephalisation.=sense organs at the front;meets the surroundings first|Compare the guts of a flatworm and an earthworm.=flatworm: one opening;earthworm: mouth and anus|State TWO features of arthropods.=exoskeleton;jointed legs;segments{2}']);
  topic('11', WORDS['genome.1861'], [WORDS['genome.3730']]);
  // practical-style questions (IGCSE Paper 6 and EGCSE Paper 4)
  const PRACTICAL = [
    WORDS['genome.3731'],
    WORDS['genome.3732'],
    WORDS['genome.3733'],
    WORDS['genome.3734'],
    WORDS['genome.3735']];
  topic('45', 'Investigations (skills)', PRACTICAL);
  topic('ig', 'Investigations (skills)', PRACTICAL);
  // extra multiple choice for the IGCSE multiple choice paper
  topic('ig', 'Multiple choice', [WORDS['genome.3736'],
    WORDS['genome.3737']]);
  // ---------- practice papers in the current formats: marks and minutes as the exam boards set them ----------
  // Grade 10 to 12: the topics and marks of each paper, from CAPS Life Sciences section 4.5
  const CAPS = {
    g10p1: [WORDS['genome.598'], 23, 'Cells', 25, 'Mitosis', 18, WORDS['genome.1699'], 29, 'Leaf', 5, WORDS['genome.1719'], 25, WORDS['genome.1729'], 25],
    g10p2: [WORDS['genome.1739'], 30, WORDS['genome.1752'], 60, WORDS['genome.1759'], 10, WORDS['genome.487'], 50],
    g11p1: ['Photosynthesis', 27, WORDS['genome.1788'], 27, 'Respiration', 15, WORDS['genome.1806'], 22, 'Excretion', 23, WORDS['genome.669'], 36],
    g11p2: ['Micro-organisms', 30, WORDS['genome.1843'], 30, WORDS['genome.658'], 20, WORDS['genome.1861'], 70],
    g12p1: ['Meiosis', 11, WORDS['genome.1920'], 6, WORDS['genome.1902'], 31, WORDS['genome.1874'], 40, WORDS['genome.1889'], 15, 'Homeostasis', 11, WORDS['genome.781'], 11, WORDS['genome.3308'], 25],
    g12p2: [WORDS['genome.1963'], 27, 'Meiosis', 12, WORDS['genome.2018'], 45, 'Natural selection', 23, WORDS['genome.690'], 43] };
  const sat = q => q.topic !== 'Investigations (skills)' && q.topic !== 'Multiple choice';
  const P = (id, grade, name, marks, minutes, pick) => ({ id, grade, name, marks, minutes, pick });
  const of = (grade, list) => q => q.grade === grade && list.includes(q.topic);
  const caps = (id, grade, n) => Object.assign(P(id, grade, 'Grade ' + grade + ' Paper ' + n, 150, 150, null), { split: CAPS[id] });
  window.GL_PAPERS = [caps('g10p1', '10', 1), caps('g10p2', '10', 2), caps('g11p1', '11', 1), caps('g11p2', '11', 2), caps('g12p1', '12', 1), caps('g12p2', '12', 2),
    P('ig2', 'ig', WORDS['genome.3738'], 40, 45, null), P('ig4', 'ig', WORDS['genome.3739'], 80, 75, q => q.grade === 'ig' && sat(q)), P('ig6', 'ig', WORDS['genome.3740'], 40, 60, q => q.grade === 'ig' && !sat(q) && q.topic !== 'Multiple choice'),
    P('eg1', '45', WORDS['genome.3741'], 40, 60, q => q.grade === '45' && sat(q) && q.parts.every(x => x.t !== 'mc')), P('eg2', '45', WORDS['genome.3742'], 80, 75, q => q.grade === '45' && sat(q)), P('eg4', '45', WORDS['genome.3743'], 40, 60, q => q.grade === '45' && !sat(q))];
  const total = q => q.parts.reduce((a, x) => a + x.m, 0);
  // questions that add up to exactly the paper's marks, the longer and later ones first
  // every way to reach a number of marks from a list of questions, up to the limit
  const sums = (pool, limit) => { const reach = new Map([[0, []]]); for (const q of pool) for (const [sum, qs] of [...reach]) { const s = sum + total(q); if (s <= limit && !reach.has(s)) reach.set(s, [...qs, q]); } return reach; };
  const withFigures = (pool, limit) => { const figs = []; let at = 0; for (const q of pool) if (q.fig && at + total(q) <= limit) { figs.push(q); at += total(q); }
    return new Map([...sums(pool.filter(q => !q.fig).sort((a, b) => total(b) - total(a)), limit - at)].map(([s, qs]) => [s + at, [...figs, ...qs]])); };
  // CAPS papers: each topic as near its official marks as possible, the whole paper exactly right
  const split = paper => { const used = new Set(paper.id === 'g12p2' ? split(window.GL_PAPERS.find(p => p.id === 'g12p1')).map(q => q.id) : []); let best = new Map([[0, { off: 0, qs: [] }]]);
    for (let k = 0; k < paper.split.length; k += 2) { const name = paper.split[k], want = paper.split[k + 1], opts = withFigures(N.filter(q => q.grade === paper.grade && !used.has(q.id) && (q.topic === name || (name === 'Natural selection' && q.topic === 'Evolution'))), want + 12), next = new Map();
      for (const [sum, b] of best) for (const [m, qs] of opts) { const s = sum + m, off = b.off + Math.abs(m - want); if (s <= paper.marks && (!next.has(s) || off < next.get(s).off)) next.set(s, { off, qs: [...b.qs, ...qs] }); }
      best = next; }
    return best.get(Math.max(...best.keys())).qs; };
  window.GL_COMPOSE = paper => {
    if (paper.split) return split(paper);
    if (!paper.pick) { const parts = []; for (const q of N) if (q.grade === paper.grade) for (const x of q.parts) if (x.t === 'mc' && parts.length < paper.marks) parts.push(Object.assign({}, x, { n: String(parts.length + 1) }));
      return [{ id: paper.id, grade: paper.grade, topic: 'Multiple choice', title: paper.name, intro: WORDS['genome.3744'], parts }]; }
    const reach = withFigures(N.filter(paper.pick), paper.marks);
    return reach.get(Math.max(...reach.keys()));
  };

  topic('10', WORDS['genome.598'], [WORDS['genome.3745'], WORDS['genome.3746']]);
  topic('10', 'Cells', [WORDS['genome.3747'], WORDS['genome.3748']]);
  topic('10', 'Leaf', [WORDS['genome.3749']]);
  topic('10', WORDS['genome.487'], [WORDS['genome.3750']]);
  topic('10', WORDS['genome.1729'], [WORDS['genome.3751']]);
  topic('11', 'Photosynthesis', [WORDS['genome.3752']]);
  topic('11', 'Respiration', [WORDS['genome.3753']]);
  topic('11', WORDS['genome.669'], [WORDS['genome.3754']]);
  topic('11', 'Micro-organisms', [WORDS['genome.3755']]);
  topic('11', WORDS['genome.1843'], [WORDS['genome.3756']]);
  topic('11', WORDS['genome.658'], [WORDS['genome.3757']]);
  topic('12', 'Homeostasis', [WORDS['genome.3758']]);
  topic('45', 'Investigations (skills)', [WORDS['genome.3759']]);
  topic('ig', 'Investigations (skills)', [WORDS['genome.3760']]);
  topic('10', 'Mitosis', [WORDS['genome.3761']]);
  topic('10', WORDS['genome.1739'], [WORDS['genome.3762']]);
  topic('11', WORDS['genome.1806'], [WORDS['genome.3763']]);
  topic('11', WORDS['genome.658'], [WORDS['genome.3764'], WORDS['genome.3765']]);
  topic('11', WORDS['genome.1861'], [WORDS['genome.3766']]);
  topic('45', 'Investigations (skills)', [WORDS['genome.3767'], WORDS['genome.3768']]);
  topic('11', WORDS['genome.669'], [WORDS['genome.3769']]);
  topic('10', WORDS['genome.1699'], [WORDS['genome.3770']]);
  topic('10', WORDS['genome.1739'], [WORDS['genome.3771']]);
  topic('10', WORDS['genome.1752'], [
    WORDS['genome.3772'],
    WORDS['genome.3773'],
    WORDS['genome.3774'],
    WORDS['genome.3775']]);
  topic('10', WORDS['genome.487'], [
    WORDS['genome.3776'],
    WORDS['genome.3777'],
    WORDS['genome.3778']]);
  topic('11', WORDS['genome.1843'], [WORDS['genome.3779']]);
  topic('11', WORDS['genome.1861'], [
    WORDS['genome.3780'],
    WORDS['genome.3781'],
    WORDS['genome.3782'],
    WORDS['genome.3783']]);
  topic('12', WORDS['genome.1902'], [WORDS['genome.3784']]);
  topic('12', WORDS['genome.1874'], [WORDS['genome.3785']]);
  topic('12', WORDS['genome.1889'], [WORDS['genome.3786']]);
  topic('12', WORDS['genome.3308'], [
    WORDS['genome.3787'],
    WORDS['genome.3788']]);
  topic('12', WORDS['genome.690'], [
    WORDS['genome.3789'],
    WORDS['genome.3790'],
    WORDS['genome.3791'],
    WORDS['genome.3792']]);
  topic('10', WORDS['genome.1752'], [WORDS['genome.3793'], WORDS['genome.3794']]);
  topic('10', WORDS['genome.487'], [WORDS['genome.3795']]);
  topic('10', WORDS['genome.1759'], [WORDS['genome.3796']]);
  topic('11', WORDS['genome.658'], [WORDS['genome.3797']]);
  topic('11', WORDS['genome.1861'], [WORDS['genome.3798'], WORDS['genome.3799'], WORDS['genome.3800']]);
  topic('12', WORDS['genome.690'], [WORDS['genome.3801']]);
  const HEART = WORDS['genome.3802'];
  const NEPHRON = WORDS['genome.3803'];
  const FLOWER = WORDS['genome.3804'];
  const CELL = WORDS['genome.3805'];
  const EYE = WORDS['genome.3806'];
  const GUT = WORDS['genome.3807'];
  const REFLEX = WORDS['genome.3808'];
  const PEDIGREE = WORDS['genome.3809'];
  const GROWTH = WORDS['genome.3810'];
  const ENZ = WORDS['genome.3811'];
  const POTO = WORDS['genome.3812'];
  topic('10', 'Cells', [CELL]); topic('10', WORDS['genome.1739'], [HEART]);
  topic('11', 'Excretion', [NEPHRON]); topic('11', WORDS['genome.1788'], [GUT]); topic('11', WORDS['genome.669'], [GROWTH]); topic('11', WORDS['genome.1843'], [FLOWER]);
  topic('12', WORDS['genome.1874'], [EYE, REFLEX]); topic('12', WORDS['genome.2018'], [PEDIGREE]);
  topic('ig', WORDS['genome.2321'], [GUT]); topic('ig', WORDS['genome.2411'], [HEART]); topic('ig', '5 Enzymes', [ENZ]); topic('ig', '16 Reproduction', [FLOWER]); topic('ig', 'Investigations (skills)', [POTO]);
  topic('45', 'Excretion', [NEPHRON]); topic('45', WORDS['genome.2763'], [FLOWER]); topic('45', WORDS['genome.2973'], [CELL]); topic('45', 'Investigations (skills)', [POTO]);
  // number the parts
  for (const q of N) { q.grade = q.grade || '12'; q.parts.forEach((p, i) => { p.n = (N.indexOf(q) + 1) + '.' + (i + 1); p.m = p.m || 1; }); }
})();
