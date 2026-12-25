'use strict';
/* ============================================================
   تطبيق «مختبر الرياضيات» المستقل: الرياضيات وحدها
   (المختبر + دروس دفتر الأنشطة + أوراق مراجعة الفصل الأول)
   ============================================================ */
function MathAppHome() {
  const hello = S.name ? `مَرْحَبًا يَا ${S.name}!` : 'مَرْحَبًا يَا بَطَلْ!';
  const lab = window.BOOK_PACKS.find(p => p.id === 'math1-lab');
  const sec = (t, sub) => h('div', { style: 'margin:16px 4px 6px' }, h('h3', { style: 'margin:0' }, t), sub ? h('div', { class: 'note' }, sub) : null);
  screen(
    topBar('مُخْتَبَرُ الرِّيَاضِيَّات 🧮', null, h('button', { class: 'icon-btn', onclick: Settings, 'aria-label': 'الْإِعْدَادَات' }, '⚙️')),
    h('div', { class: 'hero', style: 'background:linear-gradient(135deg,#8e6cff,#ff7a45)' }, h('span', { class: 'mascot emo' }, '🦉'), h('h1', null, hello), h('p', null, 'الرِّيَاضِيَّاتُ لِلسَّنَةِ الْأُولَى ابْتِدَائِي: أَلْمِسُ، أَرَى، أَفْهَم'),
      h('div', { class: 'stats' }, h('span', null, '⭐ ' + S.stars + ' نَجْمَة'))),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: () => startSession({ mode: 'mix' }) }, h('span', { class: 'ic emo' }, '🎲'), h('span', null, 'تَدْرِيبٌ ذَكِيّ', h('small', null, 'تَمَارِينُ مُتَنَوِّعَةٌ تَتَكَيَّفُ مَعَ مُسْتَوَى الطِّفْل'))),
    sec('🧪 الْمُخْتَبَر', 'خُشَيْبَات، ضِعْفٌ وَنِصْف، مِيزَان، نُقُود، أَشْكَال، مَنْطِقٌ وَذَاكِرَة'),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ffb23f,#ff7a45)', onclick: Sandbox }, h('span', { class: 'ic emo' }, '🎨'), h('span', null, 'الطَّاوِلَةُ الْحُرَّة', h('small', null, 'أَلْعَبُ بِالْخُشَيْبَاتِ وَالْحُزَمِ بِحُرِّيَّة'))),
    ...LAB_GROUPS.flatMap(([g, t]) => [h('b', { style: 'display:block;margin:10px 6px 4px;color:#6b6385' }, t), h('div', { class: 'grid' }, lab.units.filter(u => u.grp === g).map(u => h('button', { class: 'lcard', style: '--c:#8e6cff', onclick: () => Unit(lab, u) }, h('span', { class: 'ic emo' }, u.ic), h('b', null, u.title), h('span', { class: 'st', style: 'color:#8e6cff' }, starsTxt(S.lessons[unitLesson(lab, u).id]?.best || 0)))))]),
    sec('📘 دُرُوسُ دَفْتَرِ الْأَنْشِطَة', 'تَمَارِينُ الْكِتَابِ الْمَدْرَسِيِّ وَتَمَارِينُ مُمَاثِلَة'),
    h('div', { class: 'grid' }, packUnitCards('math')),
    sec('📝 أَوْرَاقُ مُرَاجَعَةِ الْفَصْلِ الْأَوَّل'),
    h('div', { class: 'grid' }, LESSONS.map(L => h('button', { class: 'lcard', style: `--c:${L.c}`, onclick: () => Lesson(L) }, h('span', { class: 'num' }, 'الْوَرَقَة ' + L.id), h('span', { class: 'ic emo' }, L.ic), h('b', null, L.t), h('span', { class: 'st', style: `color:${L.c}` }, starsTxt(S.lessons[L.id]?.best || 0))))),
    h('div', { class: 'grid', style: 'margin-top:14px' }, h('button', { class: 'lcard wide', style: '--c:#6b6385', onclick: Parents }, h('span', { class: 'ic emo' }, '👨‍👩‍👧'), h('div', null, h('b', null, 'رُكْنُ الْأَوْلِيَاءِ وَالْمُعَلِّم'), h('br'), h('small', null, 'نِسْبَةُ النَّجَاحِ فِي كُلِّ مَهَارَة')))));
  if (!S.name && !S.asked) { S.asked = 1; save(); later(askName, 400); }
}
window.Home = MathAppHome; window.MathHome = MathAppHome; window.LabHome = MathAppHome;
MathAppHome();
