'use strict';
/* ============================================================
   رياضياتي – السنة الْأُولَى ابتدائي (مراجعة الفصل الأول)
   تَطْبِيقِ تفاعلي: تمارين الأوراق الأصلية + مُولّد تمارين مماثلة متكيّف
   ============================================================ */

/* ---------- أدوات عامة ---------- */
const R = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: a => a[Math.floor(Math.random() * a.length)],
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sample(a, k) { return R.shuffle(a).slice(0, k); },
  distinct(k, lo, hi) { const s = []; for (let i = lo; i <= hi; i++) s.push(i); return R.sample(s, k); },
  chance: p => Math.random() < p,
};
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const c of kids.flat(9)) { if (c == null || c === false) continue; el.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return el;
}
const E = (e, cls = '') => h('span', { class: 'emo ' + cls }, e);
const svgEl = s => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstChild; };
const later = (fn, ms) => setTimeout(fn, ms);
/* Bundled recordings: on the phone they are played by Android's own media player (reliable); in a browser by <audio>. */
let __clipId = 0; const __clipCb = {};
window.__clipDone = id => { window.__nClip = 0; const f = __clipCb[id]; delete __clipCb[id]; f && f(); };
const nativeClip = (f, rate, fin) => {
  const B = window.AndroidTTS; if (!B || !B.playAsset) return false;
  const id = ++__clipId; __clipCb[id] = fin;
  try { if (B.playAsset('snd/' + f, String(rate), String(id))) { window.__nClip = Date.now(); return true; } } catch (e) { }
  delete __clipCb[id]; return false;
};
const sameSet = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

/* ---------- اللُّغَةِ: الأعداد والترتيب ---------- */
const WORDS = ['صِفْر', 'وَاحِد', 'اثْنَان', 'ثَلَاثَة', 'أَرْبَعَة', 'خَمْسَة', 'سِتَّة', 'سَبْعَة', 'ثَمَانِيَة', 'تِسْعَة', 'عَشَرَة',
  'أَحَدَ عَشَرَ', 'اثْنَا عَشَرَ', 'ثَلَاثَةَ عَشَرَ', 'أَرْبَعَةَ عَشَرَ', 'خَمْسَةَ عَشَرَ', 'سِتَّةَ عَشَرَ', 'سَبْعَةَ عَشَرَ', 'ثَمَانِيَةَ عَشَرَ', 'تِسْعَةَ عَشَرَ', 'عِشْرُون'];
const ORD = ['', 'الْأَوَّل', 'الثَّانِي', 'الثَّالِث', 'الرَّابِع', 'الْخَامِس', 'السَّادِس', 'السَّابِع', 'الثَّامِن', 'التَّاسِع', 'الْعَاشِر'];
const PRAISE = ['أَحْسَنْتَ يَا بَطَلْ!', 'أَنْتَ ذَكِيّ! 🧠', 'أَنْتَ نَجْمْ! ⭐', 'رَائِعْ! 👏', 'مُمْتَازْ!', 'بَارَكَ اللهُ فِيكْ!', 'أَنْتَ بَطَلُ الرِّيَاضِيَّاتْ! 🏆', 'جَوَابٌ صَحِيحْ! 🌟', 'هَكَذَا يَفْعَلُ الْأَذْكِيَاءْ!'];
const FAST = ['أَنْتَ سَرِيعٌ وَذَكِيٌّ مِثْلَ سُونِيكْ! ⚡', 'سَرِيعٌ كَالْبَرْقْ! ⚡ أَنْتَ ذَكِيّ!', 'وَاوْ! سُرْعَةُ سُونِيكْ! ⚡💨'];
const FB_LANG = {
  en: { tryA: ['Try again!', 'Almost! Try again.', 'Think, and try again!'], look: 'Look! The answer is:', fast: ["You're fast and smart like Sonic! ⚡", 'Super fast! ⚡ Like Sonic!'], more: ["You're a star! ⭐", "You're so smart! 🧠", 'Fantastic! 👏'] },
  fr: { tryA: ['Essaie encore !', 'Presque ! Essaie encore.', 'Réfléchis et essaie encore !'], look: 'Regarde ! La bonne réponse est :', fast: ['Tu es rapide et malin comme Sonic ! ⚡', 'Super rapide ! ⚡ Comme Sonic !'], more: ['Tu es une star ! ⭐', 'Tu es très intelligent ! 🧠', 'Génial ! 👏'] },
};
const TRY = ['حَاوِلْ مَرَّةً أُخْرَى 💪', 'اقْتَرَبْت! أَعِدِ الْمُحَاوَلَة', 'لَا بَأْس، فَكِّرْ جَيِّدًا وَحَاوِلْ'];

/* ---------- كتالوج الْأَشْيَاءَ ---------- */
const OBJ = ['🧸', '🐴', '🐶', '🐥', '⭐', '🍎', '🌸', '🍩', '🧁', '🐝', '🦋', '🐟', '🎈', '⚽', '🍓', '🍊', '🚗', '🐞', '🐌', '🍬'];
const NAMED = {
  '🐑': 'الْخَرُوف', '🐈': 'الْقِطّ', '🐕': 'الْكَلْب', '🐇': 'الْأَرْنَب', '🦆': 'الْبَطَّة', '🐢': 'السُّلَحْفَاة', '🐘': 'الْفِيلُ', '🚗': 'السَّيَّارَة', '🐄': 'الْبَقَرَة',
  '🌳': 'الشَّجَرَة', '🏠': 'الْبَيْت', '⚽': 'الْكُرَة', '🎈': 'الْبَالُونُ', '🌼': 'الزَّهْرَة', '🚲': 'الدَّرَّاجَة', '🐱': 'الْقِطّ', '🐶': 'الْكَلْب', '🐞': 'الدُّعْسُوقَة',
  '🏺': 'الْمَزْهَرِيَّة', '🐦': 'الْعُصْفُور', '🧸': 'الدُّبّ', '☂️': 'الْمِظَلَّة', '🌻': 'الزَّهْرَة', '🪑': 'الْكُرْسِيّ', '📦': 'الصُّنْدُوق'
};
const SHAPES = { circle: 'الدَّائِرَة', square: 'الْمُرَبَّع', triangle: 'الْمُثَلَّث', star: 'النَّجْمَة', heart: 'الْقَلْب', moon: 'الْهِلَال' };
const SHAPES_PL = { circle: 'الدَّوَائِر', square: 'الْمُرَبَّعَات', triangle: 'الْمُثَلَّثَات', star: 'النُّجُوم', heart: 'الْقُلُوب', moon: 'الْأَهِلَّة' };
const COLORS = ['#ff7a45', '#3d8bfd', '#22b573', '#ffc531', '#8e6cff', '#ff6fae', '#13b5b1'];
function shapeSVG(type, size = 46, fill = '#ffc531', stroke = '#2b2340') {
  const s = `stroke="${stroke}" stroke-width="5" stroke-linejoin="round" fill="${fill}"`;
  const body = {
    circle: `<circle cx="50" cy="50" r="40" ${s}/>`,
    square: `<rect x="12" y="12" width="76" height="76" rx="6" ${s}/>`,
    triangle: `<polygon points="50,10 92,88 8,88" ${s}/>`,
    star: `<polygon points="${starPts()}" ${s}/>`,
    heart: `<path d="M50 88 C12 62 4 36 22 22 C36 11 48 20 50 30 C52 20 64 11 78 22 C96 36 88 62 50 88Z" ${s}/>`,
    moon: `<path d="M64 10 A42 42 0 1 0 90 74 A34 34 0 1 1 64 10Z" ${s}/>`,
  }[type];
  return svgEl(`<svg viewBox="0 0 100 100" width="${size}" height="${size}">${body}</svg>`);
}
function starPts() { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 44, a = Math.PI / 5 * i - Math.PI / 2; p.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (54 + r * Math.sin(a)).toFixed(1)); } return p.join(' '); }
function handSVG(k) { // k: 0..5 أصابع مرفوعة
  const fx = [24, 38, 52, 66];
  let f = '';
  for (let i = 0; i < 4; i++) { const up = i < k; f += `<rect x="${fx[i]}" y="${up ? 8 : 44}" width="12" height="${up ? 56 : 18}" rx="6" fill="#ffd9b8" stroke="#b97a4e" stroke-width="3"/>`; }
  const th = k >= 5 ? `<rect x="2" y="44" width="13" height="38" rx="6.5" transform="rotate(-32 8 82)" fill="#ffd9b8" stroke="#b97a4e" stroke-width="3"/>`
    : `<rect x="16" y="68" width="30" height="12" rx="6" fill="#ffd9b8" stroke="#b97a4e" stroke-width="3"/>`;
  return `<svg viewBox="0 0 90 120" width="62" height="84">${f}<rect x="18" y="52" width="64" height="60" rx="20" fill="#ffd9b8" stroke="#b97a4e" stroke-width="3"/>${th}</svg>`;
}
function handsFor(n) { const d = h('span', { class: 'ltr', style: 'gap:2px' }); if (n <= 5) d.append(svgEl(handSVG(n))); else { d.append(svgEl(handSVG(5)), svgEl(handSVG(n - 5))); } return d; }

/* ---------- الصَّوْتَ ---------- */
let AC = null;
function tone(freqs, dur = .12, type = 'sine', vol = .15) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    freqs.forEach(f => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur); t += dur * .8; });
  } catch (e) { }
}
const sfx = { ok: () => tone([523, 659, 784, 1046], .13, 'triangle'), bad: () => tone([220, 180], .18, 'square', .06), tap: () => tone([880], .05, 'sine', .07), win: () => tone([523, 659, 784, 1046, 784, 1046, 1318], .14, 'triangle') };
const TTS_LANG = { ar: 'ar-SA', fr: 'fr-FR', en: 'en-US' };
const RATE_DEF = { ar: .85, fr: .7, en: .7 };
const rateOf = lang => { const r = (S.rate || {})[lang] ?? RATE_DEF[lang] ?? .85; return r; };
function ttsStatus() { try { return window.AndroidTTS && AndroidTTS.status ? JSON.parse(AndroidTTS.status()) : null; } catch (e) { return null; } }
let arWarned = false;
function speak(text, lang = 'ar') {
  if (!S.voice || !text) return;
  const t = String(text).replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/[«»"]/g, ' ').replace(/\.{2,}/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return;
  // الكلمة المنفردة تُقرَأ أبطأ قلِيلًا ليسمعها الطفل جِيدًا
  const rate = rateOf(lang) * (t.split(' ').length <= 2 && lang !== 'ar' ? .9 : 1);
  try {
    if (window.AndroidTTS && AndroidTTS.speakRate) {
      try { AndroidTTS.speakRate(t, lang, String(Math.round(rate * 100) / 100)); } catch (e) { AndroidTTS.speakLang(t, lang); }
      if (lang === 'ar' && !arWarned && typeof S !== 'undefined') { const st = ttsStatus(); if (st && st.init && !st.ar) { arWarned = true; later(() => voiceHelp(st), 400); } }
      return;
    }
    if (window.AndroidTTS && AndroidTTS.speakLang) { AndroidTTS.speakLang(t, lang); return; }
    if (window.AndroidTTS && AndroidTTS.speak && lang === 'ar') { AndroidTTS.speak(t); return; }
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = TTS_LANG[lang] || 'ar-SA'; u.rate = rate;
    const vs = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(lang));
    // لَا نَقْرَأُ الْعَرَبِيَّةَ بِصَوْتٍ فَرَنْسِيٍّ أَوْ إِنْجِلِيزِيٍّ: إِنْ لَمْ يُوجَدْ صَوْتٌ عَرَبِيٌّ فِي الْمُتَصَفِّحِ نَصْمُتُ وَنُنَبِّهُ مَرَّةً وَاحِدَةً
    if (!vs.length && speechSynthesis.getVoices().length) { if (!window.__noVoiceWarned) { window.__noVoiceWarned = 1; webVoiceHelp(lang); } return; }
    const v = vs.find(v => /en-GB|fr-FR/i.test(v.lang) && !/compact/i.test(v.name)) || vs[0]; if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { }
}
function webVoiceHelp(lang) {
  const nm = { ar: 'الْعَرَبِيَّة', fr: 'الْفَرَنْسِيَّة', en: 'الْإِنْجِلِيزِيَّة' }[lang] || lang;
  const box = h('div', { class: 'panel', style: 'position:fixed;left:12px;right:12px;bottom:12px;z-index:50;text-align:right;box-shadow:0 6px 24px rgba(0,0,0,.25)' },
    h('b', null, '🔇 لَا يُوجَدُ صَوْتٌ لِـ' + nm + ' فِي هَذَا الْمُتَصَفِّحِ'),
    h('p', { class: 'note', style: 'margin:6px 0' }, 'لِتَسْمَعَ الصَّوْتَ: اسْتَعْمِلِ التَّطْبِيقَ الْمُثَبَّتَ فِي الْهَاتِفِ، أَوِ افْتَحِ الرَّابِطَ فِي Chrome بَعْدَ تَثْبِيتِ صَوْتِ ' + nm + ' مِنْ إِعْدَادَاتِ «تَحْوِيلُ النَّصِّ إِلَى كَلَامٍ».'),
    h('button', { class: 'chip', onclick: () => box.remove() }, 'حَسَنًا'));
  document.body.append(box);
}
/* دليل تَثْبِيتُ الصَّوْتَ العربي عندما لَا يجده التَّطْبِيقُ فِي الْهَاتِفُ */
function voiceHelp(st) {
  st = st || ttsStatus() || {};
  if (document.querySelector('.modal')) return;
  const dlg = h('div', { class: 'modal', style: 'position:fixed;inset:0;background:rgba(43,35,64,.45);display:grid;place-items:center;z-index:40;padding:20px' },
    h('div', { class: 'panel', style: 'max-width:380px;width:100%;text-align:right' },
      h('h3', null, '🔇 لَا يُوجَدُ صَوْتٌ عَرَبِيٌّ فِي هَاتِفِكَ'),
      h('p', { class: 'note' }, 'لِكَيْ يَقْرَأَ التَّطْبِيقُ بِالْعَرَبِيَّةِ يَحْتَاجُ الْهَاتِفُ إِلَى صَوْتٍ عَرَبِيٍّ مَجَّانِيٍّ مِنْ Google:'),
      h('ol', { class: 'goals' },
        h('li', null, st.google ? 'اضْغَطْ «تَثْبِيتُ الْأَصْوَاتِ» ثُمَّ اخْتَرْ «الْعَرَبِيَّةَ» وَحَمِّلْهَا.' : 'اضْغَطْ «تَثْبِيتُ الْأَصْوَاتِ» لِتَثْبِيتِ تَطْبِيقِ «خِدْمَاتِ Google لِلْكَلَامِ» (Speech Services by Google).'),
        h('li', null, 'ثُمَّ اضْغَطْ «إِعْدَادَاتُ النُّطْقِ» وَاخْتَرْ «مُحَرِّكَ Google» مُحَرِّكًا مُفَضَّلًا.'),
        h('li', null, 'ارْجِعْ إِلَى التَّطْبِيقِ وَجَرِّبِ الصَّوْتَ مِنْ ⚙️ الْإِعْدَادَاتِ.')),
      h('div', { class: 'row', style: 'margin-top:12px;flex-wrap:wrap;gap:8px' },
        h('button', { class: 'act', onclick: () => { try { AndroidTTS.installVoices(); } catch (e) { } } }, '⬇️ تَثْبِيتُ الْأَصْوَاتِ'),
        h('button', { class: 'act', onclick: () => { try { AndroidTTS.openSettings(); } catch (e) { } } }, '⚙️ إِعْدَادَاتُ النُّطْقِ'),
        h('button', { class: 'act ghost', onclick: () => dlg.remove() }, 'لَاحِقًا'))));
  document.body.append(dlg);
}

/* ---------- الحفظ ---------- */
const KEY = 'riyadiyati_v1';
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { }
const S = Object.assign({ name: '', voice: true, sound: true, stats: {}, lessons: {}, stars: 0, days: {} }, saved);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const stat = k => (S.stats[k] = S.stats[k] || { a: 0, c: 0, lvl: 1, st: 0, er: 0 });

/* ---------- لوحة المفاتيح والخانات ---------- */
class Cells {
  constructor() { this.list = []; this.active = null; this.onchange = null; }
  add(answer, cls = '') {
    const c = { answer: String(answer), v: '', el: h('button', { class: 'cell ' + cls, type: 'button' }) };
    c.el.addEventListener('click', () => { sfx.tap(); this.focus(c); });
    this.list.push(c); if (!this.active) this.focus(c);
    return c.el;
  }
  focus(c) { this.list.forEach(x => x.el.classList.remove('act-c')); this.active = c; if (c) c.el.classList.add('act-c'); }
  set(c, v) { c.v = v; c.el.textContent = v; c.el.classList.remove('ok', 'bad', 'rev'); this.onchange && this.onchange(); }
  key(d) {
    const c = this.active; if (!c || this.locked) return; sfx.tap();
    if (d === 'del') { this.set(c, c.v.slice(0, -1)); return; }
    let v = (c.v + d).replace(/^0(\d)/, '$1'); if (v.length > 2) v = d;
    this.set(c, v);
    if (v.length >= Math.max(1, c.answer.length)) { const i = this.list.indexOf(c); const nx = this.list.slice(i + 1).concat(this.list.slice(0, i)).find(x => x.v === ''); if (nx) this.focus(nx); }
  }
  check() { let ok = true; this.list.forEach(c => { const g = c.v === c.answer; c.el.classList.toggle('ok', g); c.el.classList.toggle('bad', !g); if (!g) ok = false; }); return ok; }
  reveal() { this.list.forEach(c => { if (c.v !== c.answer) { c.v = c.answer; c.el.textContent = c.answer; c.el.classList.remove('bad'); c.el.classList.add('rev'); } }); this.locked = true; this.focus(null); }
  filled() { return this.list.every(c => c.v !== ''); }
  keypad() {
    const k = h('div', { class: 'keypad' });
    ['1', '2', '3', '4', '5', 'del', '6', '7', '8', '9', '0'].forEach(d => k.append(h('button', { class: 'key' + (d === 'del' ? ' del' : ''), style: d === '0' ? 'grid-column:span 2' : '', onclick: () => this.key(d) }, d === 'del' ? '⌫' : d)));
    return k;
  }
}
function dotsAid(a, op, b, mode = 'calc') { // مساعد بصري بالنقاط
  const d = h('div', { class: 'dots' });
  const add = (cls, n) => { for (let i = 0; i < n; i++) { d.append(h('span', { class: 'dot ' + cls })); } };
  if (op === '+') { add('', a); d.append(h('span', { class: 'gap' })); add(mode === 'missing' ? 'e' : 'b', b); }
  else { add('', a - b); add('x', b); }
  return d;
}

/* ============================================================
   مُولّدَات التمارين  (lvl: 1..3 ،  p: معطيات ثابتة مِنْ الورقة)
   كُلِّ مُولّد يعيد: {prompt, say?, build(area, ui) -> {showAnswer, hint, explain}}
   ============================================================ */
const G = {};

/* ---------- 1) الفضاء والهندسة ---------- */
G.aboveBelow = (lvl, p = {}) => {
  const refs = [{ id: 'table', n: 'الطَّاوِلَة' }, { id: '🌳', n: 'الشَّجَرَة' }, { id: '🌻', n: 'الزَّهْرَة' }, { id: '☂️', n: 'الْمِظَلَّة' }, { id: '🪑', n: 'الْكُرْسِيّ' }];
  const ref = p.ref ? refs.find(r => r.id === p.ref) : R.pick(refs);
  const objs = ['🐱', '🐶', '🐞', '⚽', '🏺', '🐦', '🧸'];
  const two = p.two ?? (lvl >= 2 && R.chance(.65));
  const pos = p.pos || R.pick(['up', 'down']);
  const W = pos === 'up' ? 'فَوْقَ' : 'تَحْتَ';
  if (!two) {
    const o = p.obj || R.pick(objs);
    return {
      prompt: `أَيْنَ ${NAMED[o]}؟`, say: `أَيْنَ ${NAMED[o]}؟ فَوْقَ ${ref.n} أَمْ تَحْتَ ${ref.n}؟`,
      build(area, ui) {
        area.append(scene(ref, pos === 'up' ? o : null, pos === 'down' ? o : null));
        const bs = [['up', `فَوْقَ ${ref.n}`], ['down', `تَحْتَ ${ref.n}`]].map(([v, t]) => h('button', { class: 'choice', onclick: e => { const ok = v === pos; e.currentTarget.classList.add(ok ? 'ok' : 'bad'); if (!ok) e.currentTarget.disabled = true; ui.report(ok); } }, t));
        area.append(h('div', { class: 'row', style: 'margin-top:12px' }, bs));
        return { showAnswer() { bs[pos === 'up' ? 0 : 1].classList.add('ok'); }, explain: `${NAMED[o]} ${W} ${ref.n}.` };
      }
    };
  }
  const [a, b] = p.objs || R.sample(objs, 2);
  return {
    prompt: `اضْغَطْ عَلَى الشَّيْءِ الَّذِي ${W} ${ref.n}`,
    build(area, ui) {
      const sc = scene(ref, a, b); area.append(sc);
      const target = pos === 'up' ? 'up' : 'down';
      sc.querySelectorAll('[data-k]').forEach(t => t.addEventListener('click', () => { const ok = t.dataset.k === target; t.classList.add(ok ? 'tapok' : 'tapbad'); t.style.opacity = ok ? 1 : .4; ui.report(ok); }));
      return { showAnswer() { sc.querySelector(`[data-k=${target}]`).style.filter = 'drop-shadow(0 0 6px #22b573)'; }, explain: `${NAMED[pos === 'up' ? a : b]} ${W} ${ref.n}.` };
    }
  };
  function scene(ref, up, down) {
    let refSvg;
    if (ref.id === 'table') refSvg = `<rect x="30" y="78" width="140" height="12" rx="4" fill="#c98b5a"/><rect x="40" y="90" width="10" height="56" fill="#a96c40"/><rect x="150" y="90" width="10" height="56" fill="#a96c40"/>`;
    else refSvg = `<text x="100" y="${ref.id === '☂️' ? 112 : 128}" font-size="${ref.id === '🪑' ? 64 : 78}" text-anchor="middle" class="emo">${ref.id}</text>`;
    const upY = ref.id === 'table' ? 76 : (ref.id === '☂️' ? 44 : 50), dnY = 146;
    const s = `<svg class="scene" viewBox="0 0 200 156"><rect x="0" y="146" width="200" height="10" fill="#cdebb6"/>${refSvg}
      ${up ? `<text data-k="up" x="100" y="${upY}" font-size="38" text-anchor="middle" class="emo">${up}</text>` : ''}
      ${down ? `<text data-k="down" x="${ref.id === 'table' ? 100 : 100}" y="${dnY}" font-size="36" text-anchor="middle" class="emo">${down}</text>` : ''}</svg>`;
    return svgEl(s);
  }
};

G.frontBehind = (lvl, p = {}) => {
  const pool = ['🐑', '🐈', '🐕', '🐇', '🦆', '🐢', '🐘', '🐄'];
  const items = p.items || R.sample(pool, lvl === 1 ? 3 : 4); // مِنْ الأمام إِلَى الوراء
  const dir = p.dir || R.pick(['left', 'right']);
  const type = p.type || R.pick(['front', 'behind']);
  let ri = p.ref ?? (type === 'front' ? R.int(1, items.length - 1) : R.int(0, items.length - 2));
  const ans = type === 'front' ? ri - 1 : ri + 1;
  const W = type === 'front' ? 'أَمَامَ' : 'وَرَاءَ';
  return {
    prompt: `الْحَيَوَانَاتُ تَسِيرُ نَحْوَ الْعَلَم 🏁. مَنِ الَّذِي ${W} ${NAMED[items[ri]]} مُبَاشَرَةً؟`,
    build(area, ui) {
      const disp = dir === 'left' ? items.map((e, i) => [e, i]) : items.map((e, i) => [e, i]).reverse();
      const line = h('div', { class: 'qline' });
      const flag = h('span', { class: 'emo', style: 'font-size:38px' }, '🏁');
      const arrow = h('span', { class: 'arrow', style: 'font-size:30px;color:#3d8bfd' }, dir === 'left' ? '⬅' : '➡');
      if (dir === 'left') line.append(flag, arrow);
      const btns = [];
      disp.forEach(([e, i]) => {
        const b = h('button', { class: 'obj', style: dir === 'right' ? 'transform:scaleX(-1)' : '' }, E(e));
        if (i === ri) b.style.background = '#fff3c4';
        b.onclick = () => { const ok = i === ans; b.classList.add(ok ? 'tapok' : 'tapbad'); ui.report(ok); };
        btns[i] = b; line.append(b);
      });
      if (dir === 'right') line.append(arrow, flag);
      area.append(h('p', { class: 'note', style: 'text-align:center;margin:0' }, `${NAMED[items[ri]]} دَاخِلَ الْإِطَارِ الْأَصْفَر`), line);
      return { hint() { ui.aid('الْأَمَامُ هُوَ جِهَةُ الْعَلَم 🏁، وَالْوَرَاءُ هُوَ الْجِهَةُ الْأُخْرَى.'); }, showAnswer() { btns[ans].classList.add('tapok'); }, explain: `${NAMED[items[ans]]} ${W} ${NAMED[items[ri]]}.` };
    }
  };
};

G.rightLeft = (lvl, p = {}) => {
  const pool = ['🌳', '🏠', '🚗', '🐑', '🐈', '⚽', '🎈', '🌼', '🚲'];
  const k = p.items ? p.items.length : (lvl === 1 ? 3 : 5);
  const items = p.items || R.sample(pool, k); // مِنْ اليسار إِلَى اليمين عَلَى الشاشة
  const side = p.side || R.pick(['right', 'left']);
  const ri = p.ref ?? (k === 3 ? 1 : (side === 'right' ? R.int(0, k - 2) : R.int(1, k - 1)));
  const ans = side === 'right' ? ri + 1 : ri - 1;
  const W = side === 'right' ? 'يَمِين' : 'يَسَار';
  return {
    prompt: `مَا الَّذِي عَلَى ${W} ${NAMED[items[ri]]} ${k > 3 ? 'مُبَاشَرَةً' : ''}؟`,
    build(area, ui) {
      area.append(h('div', { class: 'sides' }, h('span', null, '⬅ يَسَارُك'), h('span', null, 'يَمِينُك ➡')));
      const line = h('div', { class: 'qline' }); const btns = [];
      items.forEach((e, i) => { const b = h('button', { class: 'obj' }, E(e)); if (i === ri) b.style.background = '#fff3c4'; b.onclick = () => { const ok = i === ans; b.classList.add(ok ? 'tapok' : 'tapbad'); ui.report(ok); }; btns.push(b); line.append(b); });
      area.append(line);
      return { hint() { ui.aid('ارْفَعْ يَدَكَ الْيُمْنَى ✋ : جِهَتُهَا هِيَ الْيَمِين.'); }, showAnswer() { btns[ans].classList.add('tapok'); }, explain: `${NAMED[items[ans]]} عَلَى ${W} ${NAMED[items[ri]]}.` };
    }
  };
};

G.rowsTopBottom = (lvl, p = {}) => {
  const rows = p.rows || (lvl >= 2 ? 3 : 2), cols = p.cols || R.int(5, 8);
  const want = rows === 2 ? ['#ef4b5f', '#22b573'] : ['#ef4b5f', '#3d8bfd', '#22b573'];
  const prompt = rows === 2 ? 'لَوِّنْ أَقْرَاصَ الصَّفِّ الْعُلْوِيِّ بِالْأَحْمَر، وَأَقْرَاصَ الصَّفِّ السُّفْلِيِّ بِالْأَخْضَر' : 'لَوِّنِ الصَّفَّ الْعُلْوِيَّ بِالْأَحْمَر، وَالْأَوْسَطَ بِالْأَزْرَق، وَالسُّفْلِيَّ بِالْأَخْضَر';
  return {
    prompt,
    build(area, ui) {
      let cur = want[0];
      const pals = want.map(c => { const b = h('button', { class: 'pal' + (c === cur ? ' on' : ''), style: `background:${c}` }); b.onclick = () => { cur = c; pals.forEach(x => x.classList.toggle('on', x === b)); }; return b; });
      const grid = h('div', { class: 'discs', style: `grid-template-columns:repeat(${cols},38px)` });
      const discs = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const d = h('button', { class: 'disc' }); d.dataset.r = r; d.onclick = () => { sfx.tap(); d.dataset.c = d.dataset.c === cur ? '' : cur; d.style.background = d.dataset.c || '#fff'; }; discs.push(d); grid.append(d); }
      area.append(h('div', { class: 'palette' }, pals), h('div', { class: 'box' }, grid));
      ui.setCheck(() => discs.every(d => d.dataset.c === want[+d.dataset.r]));
      return {
        hint() { ui.aid('الصَّفُّ الْعُلْوِيُّ ⬆ هُوَ الَّذِي فِي الْأَعْلَى، وَالسُّفْلِيُّ ⬇ فِي الْأَسْفَل.'); },
        showAnswer() { discs.forEach(d => { d.dataset.c = want[+d.dataset.r]; d.style.background = d.dataset.c; }); }, explain: 'الْأَعْلَى = فَوْق ، الْأَسْفَل = تَحْت.'
      };
    }
  };
};

G.orderLengths = (lvl, p = {}) => {
  const type = p.type || R.pick(['pencil', 'palm', 'ribbon']);
  const k = p.h ? p.h.length : lvl + 2;
  const hs = p.h || R.distinct(k, 2, 9).map(x => x * 15);
  const desc = p.desc ?? (lvl === 3 && R.chance(.5));
  const names = { pencil: 'الْأَقْلَام', palm: 'أَشْجَارَ النَّخِيل', ribbon: 'الْأَشْرِطَة' };
  const order = hs.map((x, i) => i).sort((a, b) => desc ? hs[b] - hs[a] : hs[a] - hs[b]);
  return {
    prompt: `رَتِّبْ ${names[type]} مِنَ ${desc ? 'الْأَطْوَلِ إِلَى الْأَقْصَر' : 'الْأَقْصَرِ إِلَى الْأَطْوَل'}: اضْغَطْ عَلَيْهَا بِالتَّرْتِيب 1، 2، 3…`,
    build(area, ui) {
      const wrap = h('div', { class: 'lengths' }); const its = []; let seq = [];
      hs.forEach((H, i) => {
        let pic;
        if (type === 'pencil') pic = svgEl(`<svg width="34" height="${H + 30}" viewBox="0 0 34 ${H + 30}"><polygon points="17,0 31,22 3,22" fill="#ffd9a8" stroke="#2b2340" stroke-width="2"/><polygon points="17,0 22,8 12,8" fill="#2b2340"/><rect x="3" y="22" width="28" height="${H}" fill="${COLORS[i % 7]}" stroke="#2b2340" stroke-width="2"/><rect x="3" y="${H + 22}" width="28" height="8" rx="2" fill="#ff9fb1" stroke="#2b2340" stroke-width="2"/></svg>`);
        else if (type === 'palm') pic = h('span', { class: 'emo', style: `font-size:${H * .75 + 18}px;line-height:.9` }, '🌴');
        else pic = h('div', { style: `width:30px;height:${H}px;border-radius:8px;background:${COLORS[(i + 2) % 7]};border:2px solid #2b2340` });
        const badge = h('span', { class: 'badge' }, ''); const it = h('button', { class: 'it' }, pic, badge);
        it.onclick = () => {
          if (seq.includes(i) || ui.locked) return; sfx.tap(); seq.push(i); it.classList.add('on'); badge.textContent = seq.length;
          if (seq.length === k) { const ok = sameSet(seq, order); ui.report(ok); if (!ok) later(() => { if (!ui.locked) { seq = []; its.forEach(x => { x.classList.remove('on'); x.lastChild.textContent = ''; }); } }, 900); }
        };
        its.push(it); wrap.append(it);
      });
      area.append(wrap);
      return {
        hint() { ui.aid(desc ? 'ابْدَأْ بِالْأَطْوَلِ: الَّذِي يَصِلُ إِلَى أَعْلَى.' : 'ابْدَأْ بِالْأَقْصَرِ: أَصْغَرُهَا طُولًا.'); },
        showAnswer() { order.forEach((i, n) => { its[i].classList.add('on'); its[i].lastChild.textContent = n + 1; }); }, explain: 'نُقَارِنُ الْأَطْوَالَ ثُمَّ نُرَتِّبُهَا.'
      };
    }
  };
};

G.oddShape = (lvl, p = {}) => {
  const types = ['circle', 'square', 'triangle', 'star', 'heart'];
  const [base, odd] = p.row ? [p.row.find((x, i, a) => a.filter(y => y === x).length > 1), p.row.find((x, i, a) => a.filter(y => y === x).length === 1)] : R.sample(types, 2);
  const row = p.row || (() => { const n = lvl + 4; const r = Array(n).fill(base); r[R.int(0, n - 1)] = odd; return r; })();
  return {
    prompt: 'اضْغَطْ عَلَى الشَّكْلِ الْمُخْتَلِف',
    build(area, ui) {
      const col = lvl >= 3 ? null : '#fff';
      const wrap = h('div', { class: 'shapes', style: 'direction:ltr' }); const bs = [];
      row.forEach(t => { const b = h('button', { class: 'shp' }, shapeSVG(t, 50, col || R.pick(COLORS))); b.onclick = () => { const ok = t === odd; b.classList.add(ok ? 'tapok' : 'tapbad'); ui.report(ok); }; bs.push(b); wrap.append(b); });
      area.append(h('div', { class: 'box' }, wrap));
      return { showAnswer() { bs[row.indexOf(odd)].classList.add('tapok'); }, explain: `الشَّكْلُ الْمُخْتَلِفُ هُوَ ${SHAPES[odd]}.` };
    }
  };
};

G.gridPath = (lvl, p = {}) => {
  const rows = lvl === 1 ? 3 : 4, cols = lvl === 1 ? 5 : lvl === 2 ? 6 : 7;
  let obst, start = [0, cols - 1], goal = [rows - 1, 0];
  if (R.chance(.4)) { start = [rows - 1, cols - 1]; goal = [0, 0]; }
  const deco = ['🌳', '☁️', '🌼', '🏀', '🪨', '🌵'];
  for (let tries = 0; tries < 50; tries++) {
    obst = new Map();
    const n = lvl + 2;
    while (obst.size < n) { const r = R.int(0, rows - 1), c = R.int(0, cols - 1); const k = r + ',' + c; if (k !== start + '' && k !== goal + '') obst.set(k, R.pick(deco)); }
    if (bfs(start)) break;
  }
  function bfs(from) {
    const q = [[from, []]], seen = new Set([from + '']);
    while (q.length) { const [[r, c], path] = q.shift(); if (r === goal[0] && c === goal[1]) return path; for (const [dr, dc, d] of [[-1, 0, 'u'], [1, 0, 'd'], [0, 1, 'r'], [0, -1, 'l']]) { const nr = r + dr, nc = c + dc, k = nr + ',' + nc; if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || seen.has(k) || obst.has(k)) continue; seen.add(k); q.push([[nr, nc], path.concat(d)]); } }
    return null;
  }
  return {
    prompt: 'سَاعِدِ الْبِنْتَ 👧 لِتَصِلَ إِلَى الْمَلْعَب 🥅 بِاسْتِعْمَالِ الْأَسْهُم، دُونَ الْمُرُورِ عَلَى الْعَوَائِق.',
    build(area, ui) {
      let pos = start.slice(); let moves = 0;
      const grid = h('div', { class: 'gridp', style: `grid-template-columns:repeat(${cols},52px)` }); const cells = {};
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const d = h('div', { class: 'gc' }); cells[r + ',' + c] = d; grid.append(d); }
      const draw = () => { Object.entries(cells).forEach(([k, d]) => { d.textContent = ''; if (obst.has(k)) d.append(E(obst.get(k))); }); cells[goal + ''].replaceChildren(E('🥅')); cells[pos + ''].replaceChildren(E('👧')); };
      draw();
      const move = (dr, dc) => {
        if (ui.locked) return;
        const nr = pos[0] + dr, nc = pos[1] + dc, k = nr + ',' + nc;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || obst.has(k)) { grid.classList.remove('shake'); void grid.offsetWidth; grid.classList.add('shake'); sfx.bad(); return; }
        sfx.tap(); cells[pos + ''].classList.add('trail'); pos = [nr, nc]; moves++; Object.values(cells).forEach(c => c.classList.remove('hint')); draw();
        if (nr === goal[0] && nc === goal[1]) ui.report(true);
      };
      const btn = (t, f, st) => h('button', { style: st, onclick: f }, t);
      area.append(grid, h('div', { class: 'arrows' },
        h('span'), btn(h('span', null, '⬆', h('br'), 'أَعْلَى'), () => move(-1, 0)), h('span'),
        btn(h('span', null, '⬅', h('br'), 'يَسَار'), () => move(0, -1)), btn(h('span', null, '⬇', h('br'), 'أَسْفَل'), () => move(1, 0)), btn(h('span', null, '➡', h('br'), 'يَمِين'), () => move(0, 1))));
      return {
        hint() { const pth = bfs(pos); if (!pth) return; let [r, c] = pos; const D = { u: [-1, 0], d: [1, 0], l: [0, -1], r: [0, 1] }; pth.slice(0, 2).forEach(s => { r += D[s][0]; c += D[s][1]; cells[r + ',' + c].classList.add('hint'); }); },
        showAnswer() { }, explain: 'وَصَلَتِ الْبِنْتُ إِلَى الْمَلْعَب!'
      };
    }, noCheck: true
  };
};

/* ---------- 2) الأعداد وَالْعدّ ---------- */
function objGrid(e, n, { tapCount = true, perRow = 5, onTap } = {}) {
  const g = h('div', { class: 'objs', style: `grid-template-columns:repeat(${Math.min(perRow, n)},52px);direction:rtl` });
  let counted = 0; const items = [];
  for (let i = 0; i < n; i++) {
    const b = h('button', { class: 'obj' }, E(e)); items.push(b);
    b.onclick = () => { if (onTap) return onTap(b, i); if (!tapCount || b.querySelector('.badge')) return; counted++; b.append(h('span', { class: 'badge' }, counted)); sfx.tap(); speak(WORDS[counted]); };
    g.append(b);
  }
  g.items = items; return g;
}
G.countObjects = (lvl, p = {}) => {
  const n = p.n ?? [R.int(1, 10), R.int(6, 15), R.int(11, 19)][lvl - 1];
  const e = p.e || R.pick(OBJ);
  return {
    prompt: 'عُدَّ الْأَشْيَاءَ وَاكْتُبِ الْعَدَدَ الْمُنَاسِب', say: 'عُدَّ الْأَشْيَاءَ وَاكْتُبِ الْعَدَدَ الْمُنَاسِبَ. يُمْكِنُكَ الضَّغْطُ عَلَى كُلِّ شَيْءٍ لِتَعُدَّهُ.',
    build(area, ui) {
      const cells = new Cells();
      area.append(objGrid(e, n), h('div', { class: 'row' }, h('span', { style: 'font-weight:800' }, 'الْعَدَدُ:'), cells.add(n)), cells.keypad());
      ui.useCells(cells);
      return { hint() { ui.aid('اضْغَطْ عَلَى كُلِّ شَيْءٍ لِتَعُدَّهُ وَاحِدًا وَاحِدًا 👆'); }, showAnswer() { cells.reveal(); }, explain: `الْعَدَدُ هُوَ ${n} (${WORDS[n]}).` };
    }
  };
};
G.crossExtra = (lvl, p = {}) => {
  const t = p.t ?? [R.int(2, 8), R.int(5, 13), R.int(9, 16)][lvl - 1];
  const n = p.n ?? Math.min(20, t + R.int(1, lvl + 2));
  const e = p.e || R.pick(OBJ);
  return {
    prompt: `اشْطُبِ الْأَشْيَاءَ الزَّائِدَةَ حَتَّى يَبْقَى ${t} فَقَط`,
    build(area, ui) {
      let live = null;
      const g = objGrid(e, n, { onTap: (b) => { sfx.tap(); b.classList.toggle('cross'); upd(); } });
      const upd = () => { if (live) live.textContent = 'بَقِيَ: ' + g.items.filter(x => !x.classList.contains('cross')).length; };
      area.append(h('div', { class: 'row' }, h('span', { class: 'tag' }, t)), g);
      ui.setCheck(() => g.items.filter(x => !x.classList.contains('cross')).length === t);
      return {
        hint() { live = h('div', { class: 'aid' }); area.append(live); upd(); ui.aid(`عُدَّ حَتَّى ${t} ثُمَّ اشْطُبْ مَا تَبَقَّى.`); },
        showAnswer() { g.items.forEach((x, i) => x.classList.toggle('cross', i >= t)); upd(); }, explain: `${n} - ${t} = ${n - t} : نَشْطُبُ ${n - t}.`
      };
    }
  };
};
G.compareGroups = (lvl, p = {}) => {
  const style = p.style || 'qty';
  const max = [6, 9, 12][lvl - 1];
  let a = p.a ?? R.int(1, max), b = p.b ?? (R.chance(.3) ? a : R.int(1, max));
  const [e1, e2] = p.e || R.sample(OBJ, 2);
  const L = style === 'qty' ? { gt: 'أَكْثَرُ مِنْ', lt: 'أَقَلُّ مِنْ', eq: 'بِقَدْرِ' } : { gt: 'أَكْبَرُ مِنْ', lt: 'أَصْغَرُ مِنْ', eq: 'يُسَاوِي' };
  const rel = a > b ? 'gt' : a < b ? 'lt' : 'eq';
  return {
    prompt: style === 'qty' ? 'قَارِنِ الْمَجْمُوعَتَيْنِ وَاخْتَرِ الْبِطَاقَةَ الْمُنَاسِبَة' : 'عُدَّ عَنَاصِرَ كُلِّ مَجْمُوعَة، اكْتُبِ الْعَدَد، ثُمَّ اخْتَرِ الْإِجَابَةَ الصَّحِيحَة',
    build(area, ui) {
      const per = Math.min(4, Math.max(a, b));
      const g1 = objGrid(e1, a, { perRow: 3 }), g2 = objGrid(e2, b, { perRow: 3 });
      [g1, g2].forEach(g => g.style.gridTemplateColumns = `repeat(${Math.min(3, per)},46px)`);
      const cells = style === 'num' ? new Cells() : null;
      const col = (g, n) => h('div', { class: 'box col', style: 'flex:1;padding:6px' }, g, cells ? cells.add(n, 'sm') : null);
      area.append(h('div', { class: 'row', style: 'align-items:stretch;flex-wrap:nowrap' }, col(g1, a), h('div', { style: 'width:3px;background:var(--line);border-radius:3px' }), col(g2, b)));
      let chosen = null; const bs = {};
      const sent = h('div', { class: 'row', style: 'margin-top:12px;font-weight:800' });
      Object.entries(L).forEach(([k, t]) => { bs[k] = h('button', { class: 'choice', style: 'font-size:18px;min-width:0;padding:10px 12px' }, t); bs[k].onclick = () => { if (ui.locked) return; sfx.tap(); if (!cells) { const ok = k === rel; bs[k].classList.add(ok ? 'ok' : 'bad'); if (!ok) bs[k].disabled = true; ui.report(ok); } else { chosen = k; Object.values(bs).forEach(x => x.classList.remove('sel')); Object.values(bs).forEach(x => x.style.borderColor = ''); bs[k].style.borderColor = '#3d8bfd'; } }; sent.append(bs[k]); });
      area.append(h('div', { style: 'text-align:center;margin-top:8px;font-weight:700' }, E(e1), ' ...... ', E(e2)), sent);
      if (cells) { area.append(cells.keypad()); ui.useCells(cells, () => { const ok1 = cells.check(); const ok2 = chosen === rel; if (chosen) bs[chosen].classList.add(ok2 ? 'ok' : 'bad'); return ok1 && ok2; }); }
      return {
        hint() { ui.aid(`صِلْ كُلَّ عُنْصُرٍ بِعُنْصُر. الْمَجْمُوعَةُ الْأُولَى فِيهَا ${a} وَالثَّانِيَةُ فِيهَا ${b}.`); },
        showAnswer() { cells && cells.reveal(); bs[rel].classList.add('ok'); }, explain: `${a} ${L[rel]} ${b}`
      };
    }
  };
};
G.ordinal = (lvl, p = {}) => {
  const k = p.k ?? R.int(1, 10);
  const e = p.e || R.pick(['🐌', '🐧', '🐇', '🐥', '🐢']);
  const nm = { '🐌': 'الْحَلَزُون', '🐧': 'الْبِطْرِيق', '🐇': 'الْأَرْنَب', '🐥': 'الْكَتْكُوت', '🐢': 'السُّلَحْفَاة' };
  const ordF = ['', 'الْأُولَى', 'الثَّانِيَة', 'الثَّالِثَة', 'الرَّابِعَة', 'الْخَامِسَة', 'السَّادِسَة', 'السَّابِعَة', 'الثَّامِنَة', 'التَّاسِعَة', 'الْعَاشِرَة'];
  const ordW = e === '🐢' ? ordF[k] : ORD[k];
  const showN = p.nums ?? lvl === 1;
  return {
    prompt: `اضْغَطْ عَلَى ${nm[e]} ${ordW} (نَبْدَأُ الْعَدَّ مِنَ الْيَمِين ➡)`,
    build(area, ui) {
      const row = h('div', { class: 'row', style: 'direction:rtl;gap:2px;flex-wrap:wrap' }); const bs = [];
      for (let i = 1; i <= 10; i++) { const b = h('button', { class: 'col', style: 'gap:0;padding:2px;border-radius:12px' }, h('span', { class: 'emo', style: 'font-size:34px' }, e), showN ? h('b', { style: 'font-size:15px' }, i) : null); b.onclick = () => { const ok = i === k; b.classList.add(ok ? 'tapok' : 'tapbad'); ui.report(ok); }; bs.push(b); row.append(b); }
      area.append(h('div', { class: 'box' }, row));
      return { hint() { bs.forEach((b, i) => { if (!b.querySelector('b')) b.append(h('b', { style: 'font-size:15px' }, i + 1)); }); ui.aid('عُدَّ مِنَ الْيَمِين: الْأَوَّل، الثَّانِي، الثَّالِث...'); }, showAnswer() { bs[k - 1].classList.add('tapok'); }, explain: `${nm[e]} ${ordW} هُوَ رَقْم ${k} مِنَ الْيَمِين.` };
    }
  };
};
G.drawShapes = (lvl, p = {}) => {
  const type = p.shape || R.pick(['square', 'triangle', 'circle', 'star', 'heart', 'moon']);
  const N = p.n ?? [R.int(2, 5), R.int(3, 8), R.int(5, 10)][lvl - 1];
  const have = p.have ?? R.int(1, N - 1);
  const slots = Math.max(N + 2, have + 3);
  return {
    prompt: `أَكْمِلْ رَسْمَ ${SHAPES_PL[type]} حَتَّى يَصِيرَ عَدَدُهَا ${N} (اضْغَطْ عَلَى الْخَانَاتِ الْفَارِغَة)`,
    build(area, ui) {
      const wrap = h('div', { class: 'shapes', style: 'direction:rtl' }); const ss = [];
      for (let i = 0; i < slots; i++) {
        const fixed = i < have; const s = h('button', { class: 'shp' + (fixed ? '' : ' slotempty') }); s.on = fixed;
        if (fixed) s.append(shapeSVG(type, 44, '#fff'));
        s.onclick = () => { if (fixed || ui.locked) return; sfx.tap(); s.on = !s.on; s.replaceChildren(s.on ? shapeSVG(type, 44, '#ffc531') : ''); s.classList.toggle('slotempty', !s.on); };
        ss.push(s); wrap.append(s);
      }
      area.append(h('div', { class: 'row' }, h('span', { class: 'tag' }, N)), h('div', { class: 'box', style: 'margin-top:8px' }, wrap));
      ui.setCheck(() => ss.filter(s => s.on).length === N);
      return { hint() { ui.aid(`يُوجَدُ ${have} ، نَحْتَاجُ ${N}: نَرْسُمُ ${N - have} أَشْكَال.`); }, showAnswer() { ss.forEach((s, i) => { s.on = i < N; s.replaceChildren(s.on ? shapeSVG(type, 44, i < have ? '#fff' : '#ffc531') : ''); s.classList.toggle('slotempty', !s.on); }); }, explain: `${have} + ${N - have} = ${N}` };
    }
  };
};

/* ---------- مطابقة عامة ---------- */
function matching(area, ui, left, right, pairOf) { // left/right: [{key, node}]
  const box = h('div', { class: 'match' }); const colA = h('div', { class: 'col', style: 'align-items:stretch' }), colB = h('div', { class: 'col', style: 'align-items:stretch' });
  let sel = null, done = 0; const pal = ['#ff7a45', '#3d8bfd', '#22b573', '#8e6cff', '#ff6fae', '#13b5b1'];
  const mk = (it, side) => { const b = h('button', { class: 'mitem' }, it.node); b.it = it; b.side = side; b.onclick = () => tap(b); return b; };
  const A = left.map(it => mk(it, 'A')), B = R.shuffle(right).map(it => mk(it, 'B'));
  A.forEach(b => colA.append(b)); B.forEach(b => colB.append(b));
  box.append(colA, colB); area.append(box);
  function tap(b) {
    if (b.classList.contains('done') || ui.locked) return; sfx.tap();
    if (!sel || sel.side === b.side) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    const a = sel.side === 'A' ? sel : b, c = sel.side === 'A' ? b : sel; sel.classList.remove('sel'); sel = null;
    if (pairOf(a.it) === c.it.key) { const col = pal[done % pal.length]; [a, c].forEach(x => { x.classList.add('done'); x.style.background = col; }); done++; if (done === left.length) ui.report(true); }
    else { ui.flagMistake(); sfx.bad(); [a, c].forEach(x => { x.classList.add('tapbad'); later(() => x.classList.remove('tapbad'), 600); }); }
  }
  return { showAnswer() { A.forEach((a, i) => { const c = B.find(x => x.it.key === pairOf(a.it)); [a, c].forEach(x => { x.classList.add('done'); x.style.background = pal[i % pal.length]; }); }); } };
}
G.matchWords = (lvl, p = {}) => {
  const nums = p.nums || [R.distinct(3, 1, 10), R.distinct(4, 11, 19), R.distinct(5, 0, 19)][lvl - 1].sort((a, b) => a - b);
  return {
    prompt: 'صِلْ كُلَّ عَدَدٍ بِكِتَابَتِهِ الْحَرْفِيَّة: اضْغَطْ عَلَى الْعَدَدِ ثُمَّ عَلَى كِتَابَتِه', noCheck: true,
    build(area, ui) {
      const m = matching(area, ui, nums.map(n => ({ key: 'n' + n, node: h('span', { class: 'num' }, n) })), nums.map(n => ({ key: 'w' + n, node: h('span', { style: 'font-size:19px' }, WORDS[n]) })), it => 'w' + it.key.slice(1));
      return { showAnswer: m.showAnswer, explain: nums.map(n => `${n} = ${WORDS[n]}`).join('، ') };
    }
  };
};
G.fingers = (lvl, p = {}) => {
  const nums = p.nums || [R.distinct(3, 1, 5), R.distinct(4, 1, 10), R.distinct(4, 6, 10)][lvl - 1];
  return {
    prompt: 'صِلْ كُلَّ يَدٍ بِالْعَدَدِ الْمُنَاسِبِ لَهَا (عُدَّ الْأَصَابِعَ الْمَرْفُوعَة)', noCheck: true,
    build(area, ui) {
      const m = matching(area, ui, nums.map(n => ({ key: 'h' + n, node: handsFor(n) })), R.shuffle(nums).map(n => ({ key: 'n' + n, node: h('span', { class: 'num' }, n) })), it => 'n' + it.key.slice(1));
      return { showAnswer: m.showAnswer, hint() { ui.aid('الْيَدُ الْمَفْتُوحَةُ كُلُّهَا = 5 أَصَابِع ✋'); }, explain: 'الْيَدُ الْكَامِلَةُ 5، ثُمَّ نُكْمِلُ الْعَدَّ: 6، 7، 8...' };
    }
  };
};

/* ---------- 3) الأعداد إِلَى 19 ---------- */
G.numberStrip = (lvl, p = {}) => {
  let from = p.from, to = p.to, desc = p.desc;
  if (from == null) { if (lvl === 1) { from = 1; to = 10; desc = false; } else { from = R.int(1, 10); to = from + 9; desc = lvl === 3 ? R.chance(.6) : R.chance(.3); } }
  const seq = []; for (let i = from; i <= to; i++) seq.push(i); if (desc) seq.reverse();
  const keep = p.given || seq.filter((x, i) => i === 0 || i === seq.length - 1 || R.chance([.55, .4, .3][lvl - 1]));
  return {
    prompt: `أَكْمِلِ الشَّرِيطَ الْعَدَدِيّ${desc ? ' تَنَازُلِيًّا (مِنَ الْأَكْبَرِ إِلَى الْأَصْغَر)' : ''}`,
    build(area, ui) {
      const cells = new Cells(); const st = h('div', { class: 'strip' });
      seq.forEach(n => st.append(keep.includes(n) ? h('div', { class: 'sc' }, n) : cells.add(n)));
      area.append(h('p', { class: 'note', style: 'text-align:center;margin:0 0 6px' }, 'نَقْرَأُ مِنَ الْيَمِينِ إِلَى الْيَسَار ⬅'), st, cells.keypad()); ui.useCells(cells);
      return { hint() { ui.aid(desc ? 'كُلَّ مَرَّة نَنْقُصُ 1 : 19، 18، 17...' : 'كُلَّ مَرَّة نَزِيدُ 1 : 1، 2، 3...'); }, showAnswer() { cells.reveal(); }, explain: seq.join(' ، ') };
    }
  };
};
G.prevNext = (lvl, p = {}) => {
  const nums = p.nums || (lvl === 1 ? [R.int(2, 9)] : R.distinct(2, 2, 18));
  return {
    prompt: 'اكْتُبِ الْعَدَدَ الَّذِي يَسْبِقُ وَالْعَدَدَ الَّذِي يَلِي',
    build(area, ui) {
      const cells = new Cells(); const t = h('table', { class: 'tb' }, h('tr', null, h('th', null, 'السَّابِق'), h('th', null, 'الْعَدَد'), h('th', null, 'اللَّاحِق')));
      nums.forEach(n => t.append(h('tr', null, h('td', null, cells.add(n - 1, 'sm')), h('td', { style: 'background:#fff3c4;font-size:26px' }, n), h('td', null, cells.add(n + 1, 'sm')))));
      area.append(t, cells.keypad()); ui.useCells(cells);
      return { hint() { ui.aid('السَّابِقُ = الْعَدَدُ نَاقِص 1 ، وَاللَّاحِقُ = الْعَدَدُ زَائِد 1'); }, showAnswer() { cells.reveal(); }, explain: nums.map(n => `${n - 1} ← ${n} ← ${n + 1}`).join(' / ') };
    }
  };
};
G.countToWord = (lvl, p = {}) => {
  const n = p.n ?? [R.int(3, 10), R.int(11, 19), R.int(11, 19)][lvl - 1];
  const e = p.e || R.pick(OBJ);
  const opts = R.shuffle([n, ...R.sample([n - 1, n + 1, n - 2, n + 2, n > 10 ? n - 10 : n + 10].filter(x => x >= 1 && x <= 19 && x !== n), 2)]);
  return {
    prompt: 'عُدَّ الْعَنَاصِر، ثُمَّ اخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ بِالْحُرُوف', say: 'عُدَّ الْعَنَاصِرَ ثُمَّ اخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ بِالْحُرُوفِ',
    build(area, ui) {
      area.append(objGrid(e, n));
      const bs = opts.map(o => h('button', { class: 'choice', style: 'font-size:19px', onclick: ev => { const ok = o === n; ev.currentTarget.classList.add(ok ? 'ok' : 'bad'); if (!ok) ev.currentTarget.disabled = true; ui.report(ok); } }, WORDS[o]));
      area.append(h('div', { class: 'row' }, bs));
      return { hint() { ui.aid('اضْغَطْ عَلَى الْعَنَاصِرِ لِتَعُدَّهَا 👆'); }, showAnswer() { bs[opts.indexOf(n)].classList.add('ok'); }, explain: `${n} = ${WORDS[n]}` };
    }
  };
};

/* ---------- 4) المقارنة والترتيب ---------- */
G.compareSigns = (lvl, p = {}) => {
  const pairs = p.pairs || Array.from({ length: 3 }, () => { const mx = lvl === 1 ? 10 : 19; const a = R.int(0, mx); const b = R.chance(.2) ? a : (lvl === 3 ? Math.max(0, Math.min(19, a + R.pick([-2, -1, 1, 2]))) : R.int(0, mx)); return [a, b]; });
  return {
    prompt: 'أَقْرَأُ وَأَضَعُ الْعَلَامَةَ الْمُنَاسِبَة ( > ، < ، = ) : اضْغَطْ عَلَى الدَّائِرَة لِتَغْيِيرِ الْعَلَامَة',
    build(area, ui) {
      const ls = h('div', { class: 'ops-list' }); const sl = [];
      pairs.forEach(([a, b]) => {
        const ans = a > b ? '>' : a < b ? '<' : '=';
        const btn = h('button', { class: 'opbtn', style: 'border-radius:50%' }, ''); btn.v = ''; btn.ans = ans;
        btn.onclick = () => { if (ui.locked) return; sfx.tap(); const seq = ['>', '<', '=']; btn.v = seq[(seq.indexOf(btn.v) + 1) % 3]; btn.textContent = btn.v; btn.classList.remove('ok', 'bad'); };
        sl.push(btn); ls.append(h('div', { class: 'expr' }, h('span', null, a), btn, h('span', null, b)));
      });
      area.append(ls);
      ui.setCheck(() => { let ok = true; sl.forEach(b => { const g = b.v === b.ans; b.classList.toggle('ok', g); b.classList.toggle('bad', !g); ok = ok && g; }); return ok; });
      return { hint() { ui.aid('🐊 فَمُ التِّمْسَاحِ الْمَفْتُوحُ يَتَّجِهُ دَائِمًا نَحْوَ الْعَدَدِ الْأَكْبَر : 9 < 15'); }, showAnswer() { sl.forEach(b => { b.v = b.ans; b.textContent = b.ans; b.classList.remove('bad'); b.classList.add('ok'); }); }, explain: pairs.map(([a, b]) => `${a} ${a > b ? '>' : a < b ? '<' : '='} ${b}`).join('   ') };
    }
  };
};
G.maxMin = (lvl, p = {}) => {
  const nums = p.nums || R.distinct(lvl + 3, 0, lvl === 1 ? 10 : 19);
  const mx = Math.max(...nums), mn = Math.min(...nums);
  return {
    prompt: 'أَحِطْ أَكْبَرَ عَدَدٍ بِالْأَحْمَر، ثُمَّ أَصْغَرَ عَدَدٍ بِالْأَخْضَر', noCheck: true,
    build(area, ui) {
      let step = 0; const info = h('div', { class: 'aid' }, '١) اضْغَطْ عَلَى أَكْبَرِ عَدَد 🔴');
      const bs = nums.map(n => h('button', { class: 'nchip' }, n));
      bs.forEach((b, i) => b.onclick = () => {
        if (ui.locked || b.classList.contains('red') || b.classList.contains('green')) return;
        const target = step === 0 ? mx : mn;
        if (nums[i] === target) { sfx.tap(); b.classList.add(step === 0 ? 'red' : 'green'); step++; if (step === 1) { info.textContent = '٢) الْآنَ اضْغَطْ عَلَى أَصْغَرِ عَدَد 🟢'; speak('الْآنَ اضْغَطْ عَلَى أَصْغَرِ عَدَدٍ'); } else ui.report(true); }
        else { ui.flagMistake(); sfx.bad(); b.classList.add('shake'); later(() => b.classList.remove('shake'), 450); }
      });
      area.append(h('div', { class: 'box row' }, bs), info);
      return { showAnswer() { bs[nums.indexOf(mx)].classList.add('red'); bs[nums.indexOf(mn)].classList.add('green'); }, explain: `الْأَكْبَرُ ${mx} وَالْأَصْغَرُ ${mn}` };
    }
  };
};
G.sortNumbers = (lvl, p = {}) => {
  const nums = p.nums || R.distinct([4, 6, 8][lvl - 1], lvl === 1 ? 0 : 1, lvl === 1 ? 10 : 19);
  const desc = p.desc ?? (lvl > 1 && R.chance(.4));
  const order = nums.slice().sort((a, b) => desc ? b - a : a - b);
  return {
    prompt: desc ? 'رَتِّبِ الْأَعْدَادَ مِنَ الْأَكْبَرِ إِلَى الْأَصْغَر (تَنَازُلِيًّا)' : 'رَتِّبِ الْأَعْدَادَ مِنَ الْأَصْغَرِ إِلَى الْأَكْبَر (تَصَاعُدِيًّا)',
    build(area, ui) {
      let seq = [];
      const slots = order.map(() => h('div', { class: 'slot' }));
      const sl = h('div', { class: 'slots', style: 'direction:rtl' }); slots.forEach((s, i) => { sl.append(s); if (i < slots.length - 1) sl.append(h('span', { class: 'arrow' }, '←')); });
      const chips = nums.map(n => h('button', { class: 'nchip' }, n));
      const reset = () => { seq = []; slots.forEach(s => { s.textContent = ''; s.classList.remove('f'); }); chips.forEach(c => c.classList.remove('used')); };
      chips.forEach((c, i) => c.onclick = () => {
        if (ui.locked) return; sfx.tap(); seq.push(i); c.classList.add('used'); const s = slots[seq.length - 1]; s.textContent = nums[i]; s.classList.add('f');
        if (seq.length === nums.length) { const ok = sameSet(seq.map(j => nums[j]), order); ui.report(ok); if (!ok) later(() => { if (!ui.locked) reset(); }, 1000); }
      });
      const undo = h('button', { class: 'chip', onclick: () => { if (ui.locked || !seq.length) return; const j = seq.pop(); chips[j].classList.remove('used'); slots[seq.length].textContent = ''; slots[seq.length].classList.remove('f'); } }, '↩ تَرَاجُع');
      area.append(h('div', { class: 'box row' }, chips), sl, h('div', { class: 'row' }, undo));
      return { hint() { ui.aid(desc ? 'ابْحَثْ أَوَّلًا عَنْ أَكْبَرِ عَدَد.' : 'ابْحَثْ أَوَّلًا عَنْ أَصْغَرِ عَدَد.'); }, showAnswer() { slots.forEach((s, i) => { s.textContent = order[i]; s.classList.add('f'); }); chips.forEach(c => c.classList.add('used')); }, explain: order.join(desc ? ' > ' : ' < ') };
    }
  };
};

/* ---------- 5) الجمع والطرح ---------- */
function makeOp(lvl, missing = false) {
  let a, b, op = R.pick(['+', '-']);
  if (lvl === 1) { if (op === '+') { a = R.int(0, 9); b = R.int(0, 10 - a); } else { a = R.int(1, 10); b = R.int(0, a); } }
  else if (lvl === 2) { if (op === '+') { if (R.chance(.5)) { a = R.int(10, 15); b = R.int(1, 19 - a); } else { a = R.int(2, 9); b = 10 - a; } } else { a = R.int(11, 19); b = R.chance(.5) ? R.int(1, a % 10 || 1) : a - 10; } }
  else { if (op === '+') { a = R.int(5, 9); b = R.int(11 - a, 9); } else { a = R.int(11, 18); b = R.int(a - 9, 9); } }
  const c = op === '+' ? a + b : a - b;
  const miss = missing ? (op === '+' ? R.pick(['a', 'b']) : 'b') : 'c';
  return { a, op, b, c, miss };
}
function opsExercise(list, prompt) {
  return {
    prompt,
    build(area, ui) {
      const cells = new Cells(); const ls = h('div', { class: 'ops-list' }); const rows = [];
      const cellOf = [];
      list.forEach((o, i) => {
        const part = k => { if (o.miss === k) { const el = cells.add(o[k]); cellOf[i] = cells.list[cells.list.length - 1]; return el; } return h('span', null, o[k]); };
        const row = h('div', { class: 'expr' }, part('a'), h('span', null, o.op === '-' ? '−' : '+'), part('b'), h('span', null, '='), part('c'));
        rows.push(row); ls.append(row);
      });
      area.append(ls, cells.keypad()); ui.useCells(cells);
      return {
        hint() { list.forEach((o, i) => { const c = cellOf[i]; if (!c || c.v === c.answer || rows[i].nextSibling?.classList?.contains('dots')) return; let d; if (o.miss === 'c') d = dotsAid(o.a, o.op, o.b); else if (o.op === '+') { const kn = o.miss === 'a' ? o.b : o.a; d = dotsAid(kn, '+', o.c - kn, 'missing'); } else d = dotsAid(o.a, '-', o.a - o.c); rows[i].after(d); }); ui.aid(list.some(o => o.miss !== 'c') ? 'عُدَّ مِنَ الْعَدَدِ الْمَعْرُوفِ حَتَّى تَصِلَ إِلَى النَّتِيجَة.' : 'اسْتَعِنْ بِالنِّقَاطِ: عُدَّهَا لِتَجِدَ النَّتِيجَة.'); },
        showAnswer() { cells.reveal(); }, explain: list.map(o => `${o.a} ${o.op === '-' ? '−' : '+'} ${o.b} = ${o.c}`).join('   ')
      };
    }
  };
}
const parseOp = s => { const m = s.replace(/\s/g, '').match(/^(\d+|_)([+-])(\d+|_)=(\d+|_)$/); let [, a, op, b, c] = m; const miss = a === '_' ? 'a' : b === '_' ? 'b' : 'c'; a = +a; b = +b; c = +c; if (miss === 'a') a = op === '+' ? c - b : c + b; if (miss === 'b') b = op === '+' ? c - a : a - c; if (miss === 'c') c = op === '+' ? a + b : a - b; return { a, op, b, c, miss }; };
G.addSub = (lvl, p = {}) => opsExercise(p.list ? p.list.map(parseOp) : [0, 1, 2].map(() => makeOp(lvl)), 'أَحْسُبُ مَا يَلِي');
G.missingNumber = (lvl, p = {}) => opsExercise(p.list ? p.list.map(parseOp) : [0, 1, 2].map(() => makeOp(lvl, true)), 'أُكْمِلُ بِالْعَدَدِ الْمُنَاسِب');
G.matchOps = (lvl, p = {}) => {
  let list = p.list ? p.list.map(parseOp) : null;
  if (!list) { list = []; const used = new Set(); let g = 0; while (list.length < (lvl === 1 ? 3 : 4) && g++ < 200) { const o = makeOp(lvl === 1 ? 1 : R.pick([2, 3])); if (!used.has(o.c)) { used.add(o.c); list.push(o); } } }
  const words = p.words ?? (lvl === 3 && list.every(o => o.c <= 19));
  return {
    prompt: words ? 'صِلْ كُلَّ عَمَلِيَّةٍ بِنَتِيجَتِهَا الْمَكْتُوبَةِ بِالْحُرُوف' : 'صِلْ كُلَّ عَمَلِيَّةٍ بِالنَّتِيجَةِ الْمُنَاسِبَةِ لَهَا', noCheck: true,
    build(area, ui) {
      const m = matching(area, ui, list.map((o, i) => ({ key: 'o' + i, node: h('span', { class: 'ltr num', style: 'font-size:22px' }, `${o.a} ${o.op === '-' ? '−' : '+'} ${o.b}`), c: o.c })), list.map(o => ({ key: 'r' + o.c, node: words ? h('span', { style: 'font-size:18px' }, WORDS[o.c]) : h('span', { class: 'num' }, o.c) })), it => 'r' + it.c);
      return { showAnswer: m.showAnswer, explain: list.map(o => `${o.a} ${o.op === '-' ? '−' : '+'} ${o.b} = ${o.c}`).join('   ') };
    }
  };
};

/* ---------- 6) الضعف والنصف وتنظيم المعطيات ---------- */
G.colorHalf = (lvl, p = {}) => {
  const n = p.n ?? 2 * [R.int(1, 4), R.int(2, 6), R.int(3, 9)][lvl - 1];
  const type = p.shape || R.pick(['circle', 'star', 'heart', 'square']);
  return {
    prompt: `لَوِّنْ نِصْفَ عَدَدِ ${SHAPES_PL[type]}، ثُمَّ أَكْمِل: نِصْفُ ${n} هُوَ ...`,
    build(area, ui) {
      const per = lvl === 3 ? Math.min(6, n) : n / 2;
      const wrap = h('div', { class: 'shapes', style: `direction:rtl;display:grid;grid-template-columns:repeat(${per},54px);justify-content:center` }); const ss = [];
      for (let i = 0; i < n; i++) { const s = h('button', { class: 'shp', style: 'width:54px;height:54px' }, shapeSVG(type, 44, '#fff')); s.on = false; s.onclick = () => { if (ui.locked) return; sfx.tap(); s.on = !s.on; s.replaceChildren(shapeSVG(type, 44, s.on ? '#ff7a45' : '#fff')); }; ss.push(s); wrap.append(s); }
      const cells = new Cells();
      area.append(h('div', { class: 'box' }, wrap), h('div', { class: 'row', style: 'margin-top:10px;font-weight:800' }, `نِصْفُ ${n} هُوَ`, cells.add(n / 2)), cells.keypad());
      ui.useCells(cells, () => { const c1 = cells.check(); const c2 = ss.filter(s => s.on).length === n / 2; if (!c2) wrap.parentNode.classList.add('shake'), later(() => wrap.parentNode.classList.remove('shake'), 450); return c1 && c2; });
      return { hint() { ui.aid(`النِّصْفُ: نُقَسِّمُ ${n} إِلَى مَجْمُوعَتَيْنِ مُتَسَاوِيَتَيْن. ${n / 2} + ${n / 2} = ${n}`); }, showAnswer() { cells.reveal(); ss.forEach((s, i) => { s.on = i < n / 2; s.replaceChildren(shapeSVG(type, 44, s.on ? '#ff7a45' : '#fff')); }); }, explain: `نِصْفُ ${n} هُوَ ${n / 2} لِأَنَّ ${n / 2} + ${n / 2} = ${n}` };
    }
  };
};
G.doubleHalfTable = (lvl, p = {}) => {
  const nums = p.nums || [R.sample([2, 4, 6], 3), R.sample([2, 4, 6, 8, 10], 3), R.sample([2, 4, 6, 8, 10], 4)][lvl - 1].sort((a, b) => a - b);
  return {
    prompt: 'أَكْمِلِ الْجَدْوَلَ بِإِيجَادِ الضِّعْفِ وَالنِّصْف',
    build(area, ui) {
      const cells = new Cells();
      const t = h('table', { class: 'tb' },
        h('tr', null, h('th', null, 'الْعَدَد'), nums.map(n => h('td', { style: 'background:#fff3c4' }, n))),
        h('tr', null, h('th', null, 'الضِّعْف'), nums.map(n => h('td', null, cells.add(n * 2, 'sm')))),
        h('tr', null, h('th', null, 'النِّصْف'), nums.map(n => h('td', null, cells.add(n / 2, 'sm')))));
      area.append(h('div', { style: 'overflow-x:auto' }, t), cells.keypad()); ui.useCells(cells);
      return { hint() { ui.aid('الضِّعْف: نَجْمَعُ الْعَدَدَ مَعَ نَفْسِه (4 + 4). النِّصْف: نُقَسِّمُهُ إِلَى جُزْأَيْنِ مُتَسَاوِيَيْن.'); }, showAnswer() { cells.reveal(); }, explain: nums.map(n => `ضِعْفُ ${n} = ${2 * n} ، نِصْفُهُ = ${n / 2}`).join(' | ') };
    }
  };
};
G.doubleOf = (lvl, p = {}) => {
  const items = p.items || [0, 1].map(() => lvl === 3 && R.chance(.5) ? ['h', 2 * R.int(1, 9)] : ['d', R.int(1, lvl === 1 ? 5 : 9)]);
  return {
    prompt: 'أُكْمِلُ: مَا هُوَ الضِّعْفُ أَوِ النِّصْف؟',
    build(area, ui) {
      const cells = new Cells(); const rows = [];
      items.forEach(([k, n]) => { const r = h('div', { class: 'row', style: 'font-weight:800;font-size:22px;background:#fffaf0;border-radius:16px;padding:8px' }, k === 'd' ? `ضِعْفُ ${n} هُوَ` : `نِصْفُ ${n} هُوَ`, cells.add(k === 'd' ? 2 * n : n / 2)); rows.push(r); area.append(r); });
      area.append(cells.keypad()); ui.useCells(cells);
      return { hint() { items.forEach(([k, n], i) => { if (k === 'd') rows[i].after(dotsAid(n, '+', n)); }); ui.aid('الضِّعْف = الْعَدَدُ + الْعَدَدُ نَفْسُه'); }, showAnswer() { cells.reveal(); }, explain: items.map(([k, n]) => k === 'd' ? `${n} + ${n} = ${2 * n}` : `${n / 2} + ${n / 2} = ${n}`).join('   ') };
    }
  };
};
G.countShapes = (lvl, p = {}) => {
  const types = p.counts ? Object.keys(p.counts) : R.sample(['square', 'circle', 'triangle', 'star', 'heart'], lvl + 2);
  const counts = p.counts || Object.fromEntries(types.map(t => [t, R.int(1, [4, 5, 6][lvl - 1])]));
  return {
    prompt: 'أَحْسُبُ عَدَدَ الْأَشْكَالِ الْهَنْدَسِيَّةِ ثُمَّ أَكْتُبُهُ فِي الْجَدْوَل',
    build(area, ui) {
      const all = R.shuffle(types.flatMap(t => Array(counts[t]).fill(t)));
      const wrap = h('div', { class: 'shapes' });
      all.forEach(t => { const s = h('button', { class: 'shp', style: 'width:50px;height:50px' }, shapeSVG(t, 40, R.pick(COLORS))); s.onclick = () => { sfx.tap(); s.classList.toggle('tick'); }; wrap.append(s); });
      const cells = new Cells();
      const t = h('table', { class: 'tb' }, h('tr', null, h('th', null, 'الشَّكْل'), types.map(x => h('td', null, shapeSVG(x, 30, '#fff')))), h('tr', null, h('th', null, 'الْعَدَد'), types.map(x => h('td', null, cells.add(counts[x], 'sm')))));
      area.append(h('div', { class: 'box' }, wrap), h('div', { style: 'overflow-x:auto' }, t), cells.keypad()); ui.useCells(cells);
      return { hint() { ui.aid('اخْتَرْ شَكْلًا وَاحِدًا، وَاضْغَطْ عَلَى كُلِّ شَكْلٍ مِثْلِهِ لِتَضَعَ عَلَامَة ✔ وَأَنْتَ تَعُدّ.'); }, showAnswer() { cells.reveal(); }, explain: types.map(x => `${SHAPES_PL[x]}: ${counts[x]}`).join('، ') };
    }
  };
};

/* ---------- 7) الوضعيات الإدماجية (حل المشكلات) ---------- */
const NAMES = [{ n: 'أَمِين', g: 'm' }, { n: 'خَدِيجَة', g: 'f' }, { n: 'سَارَة', g: 'f' }, { n: 'رَائِد', g: 'm' }, { n: 'مَرْيَم', g: 'f' }, { n: 'سَامِي', g: 'm' }, { n: 'عَلِيّ', g: 'm' }, { n: 'لَيْلَى', g: 'f' }, { n: 'أَمِينَة', g: 'f' }, { n: 'يُوسُف', g: 'm' }, { n: 'نُور', g: 'f' }, { n: 'آدَم', g: 'm' }];
const THINGS = {
  apple: { e: '🍎', s: 'تُفَّاحَة', pl: 'تُفَّاحَات', fruit: 1, food: 1 }, orange: { e: '🍊', s: 'حَبَّة بُرْتُقَال', pl: 'حَبَّات بُرْتُقَال', fruit: 1, food: 1 },
  straw: { e: '🍓', s: 'حَبَّة فَرَاوِلَة', pl: 'حَبَّات فَرَاوِلَة', fruit: 1, food: 1 }, candy: { e: '🍬', s: 'حَبَّة حَلْوَى', pl: 'حَبَّات حَلْوَى', food: 1 },
  ball: { e: '⚽', s: 'كُرَيَّة', pl: 'كُرَيَّات' }, pencil: { e: '✏️', s: 'قَلَمًا', pl: 'أَقْلَام' }, balloon: { e: '🎈', s: 'بَالُونًا', pl: 'بَالُونَاتٌ' }, flower: { e: '🌸', s: 'زَهْرَة', pl: 'زَهْرَات', pick: 1 }, book: { e: '📘', s: 'كِتَابًا', pl: 'كُتُب' }
};
const vb = (m, f, P) => P.g === 'f' ? f : m;
const TPL = {
  box: { op: '+', ok: o => !o.fruit || true, t: (A, B, a, b, o, N) => `وَضَعَ${A.g === 'f' ? 'تْ' : ''} ${A.n} فِي عُلْبَةٍ فَارِغَةٍ ${a} ${N(a)}، ثُمَّ وَضَعَ${B.g === 'f' ? 'تْ' : ''} ${B.n} ${b} ${N(b)} أُخْرَى. كَمْ ${o.s} فِي الْعُلْبَةِ الْآنَ؟`, ans: (c, N) => `تُوجَدُ فِي الْعُلْبَةِ ${c} ${N(c)}.` },
  picked: { op: '+', ok: o => o.fruit || o.pick, t: (A, B, a, b, o, N) => `قَطَفَ${A.g === 'f' ? 'تْ' : ''} ${A.n} ${a} ${N(a)}، وَقَطَفَ${B.g === 'f' ? 'تْ' : ''} ${B.n} ${b} ${N(b)}. كَمْ ${o.s} قَطَفَا مَعًا؟`, ans: (c, N) => `قَطَفَا مَعًا ${c} ${N(c)}.` },
  collected: { op: '+', ok: () => true, t: (A, B, a, b, o, N) => `جَمَعَ${A.g === 'f' ? 'تْ' : ''} ${A.n} ${a} ${N(a)}، وَجَمَعَتْ أُخْتُ${A.g === 'f' ? 'هَا' : 'هُ'} ${B.n} ${b} ${N(b)}. كَمْ ${o.s} جَمَعَا مَعًا؟`, ans: (c, N) => `جَمَعَا مَعًا ${c} ${N(c)}.`, sis: 1 },
  basket: { op: '+', ok: o => o.fruit, t: (A, B, a, b, o, N) => `فِي سَلَّةِ ${A.n} ${a} ${N(a)}، أَضَافَتْ لَ${A.g === 'f' ? 'هَا' : 'هُ'} أُمُّ${A.g === 'f' ? 'هَا' : 'هُ'} ${b} ${N(b)} أُخْرَى. كَمْ ${o.s} صَارَ فِي السَّلَّةِ الْآنَ؟`, ans: (c, N) => `صَارَ فِي السَّلَّةِ ${c} ${N(c)}.` },
  ate: { op: '-', ok: o => o.food, t: (A, B, a, b, o, N) => `كَانَ عِنْدَ ${A.n} ${a} ${N(a)}، ${vb('أَكَلَ', 'أَكَلَتْ', A)} مِنْهَا ${b}. كَمْ ${o.s} بَقِيَ عِنْدَ ${A.n}؟`, ans: (c, N, A) => `بَقِيَ عِنْدَ ${A.n} ${c} ${N(c)}.` },
  gave: { op: '-', ok: () => true, t: (A, B, a, b, o, N) => `${vb('يَمْلِكُ', 'تَمْلِكُ', A)} ${A.n} ${a} ${N(a)}، ${vb('أَعْطَى', 'أَعْطَتْ', A)} لِـ${B.n} ${b} مِنْهَا. كَمْ ${o.s} بَقِيَ مَعَ ${A.n}؟`, ans: (c, N, A) => `بَقِيَ مَعَ ${A.n} ${c} ${N(c)}.` },
  tree: { op: '-', ok: o => o.fruit && o.e !== '🍓', t: (A, B, a, b, o, N) => `عَلَى الشَّجَرَةِ ${a} ${N(a)}، ${vb('قَطَفَ', 'قَطَفَتْ', A)} ${A.n} مِنْهَا ${b}. كَمْ ${o.s} بَقِيَ عَلَى الشَّجَرَة؟`, ans: (c, N) => `بَقِيَ عَلَى الشَّجَرَةِ ${c} ${N(c)}.` },
};
G.wordProblem = (lvl, p = {}) => {
  const tplK = p.tpl || R.pick(Object.keys(TPL)); const T = TPL[tplK];
  const thingK = p.thing || R.pick(Object.keys(THINGS).filter(k => T.ok(THINGS[k]))); const o = THINGS[thingK];
  let A = p.A ? NAMES.find(x => x.n === p.A) : R.pick(NAMES), B = p.B ? NAMES.find(x => x.n === p.B) : R.pick(NAMES.filter(x => x !== A && (!T.sis || x.g === 'f')));
  const max = [10, 15, 19][lvl - 1];
  let a = p.a, b = p.b;
  if (a == null) { if (T.op === '+') { a = R.int(3, max - 3); b = R.int(3, Math.min(9, max - a)); } else { a = R.int(6, max); b = R.int(2, a - 3); } }
  const c = T.op === '+' ? a + b : a - b;
  const N = n => n <= 10 ? o.pl : o.s;
  const story = T.t(A, B, a, b, o, N);
  return {
    prompt: 'وَضْعِيَّةٌ إِدْمَاجِيَّة: اقْرَأْ ثُمَّ اكْتُبِ الْعَمَلِيَّةَ وَالنَّتِيجَة', say: story,
    build(area, ui) {
      const pic = h('div', { class: 'row', style: 'gap:2px;margin:10px 0;direction:rtl' });
      for (let i = 0; i < a; i++) pic.append(h('span', { class: 'emo', style: `font-size:26px;${T.op === '-' && i >= a - b ? 'opacity:.3;text-decoration:line-through' : ''}` }, o.e));
      if (T.op === '+') { pic.append(h('b', { style: 'font-size:26px;margin:0 6px;color:var(--purple)' }, '+')); for (let i = 0; i < b; i++) pic.append(h('span', { class: 'emo', style: 'font-size:26px;filter:hue-rotate(40deg)' }, o.e)); }
      const cells = new Cells();
      const cA = cells.add(a), opB = h('button', { class: 'opbtn' }, '؟'), cB = cells.add(b), cC = cells.add(c);
      opB.v = ''; opB.onclick = () => { if (ui.locked) return; sfx.tap(); opB.v = opB.v === '+' ? '−' : '+'; opB.textContent = opB.v; opB.classList.remove('ok', 'bad'); };
      area.append(h('div', { class: 'story' }, story), lvl < 3 ? pic : null,
        h('div', { class: 'row', style: 'margin-top:10px' }, h('b', null, 'الْعَمَلِيَّة:')), h('div', { class: 'expr' }, cA, opB, cB, h('span', null, '='), cC),
        h('p', { class: 'note', style: 'text-align:center;margin:0' }, 'اضْغَطْ عَلَى ؟ لِاخْتِيَارِ + أَوْ −'), cells.keypad());
      const ansLine = h('div', { class: 'ans-line' });
      ui.useCells(cells, () => {
        const [x, y] = cells.list;
        if (T.op === '+' && x.v === String(b) && y.v === String(a)) { x.answer = String(b); y.answer = String(a); } else { x.answer = String(a); y.answer = String(b); }
        const okOp = (opB.v === '+') === (T.op === '+') && opB.v !== '';
        opB.classList.toggle('ok', okOp); opB.classList.toggle('bad', !okOp);
        const ok = cells.check() && okOp; if (ok) { ansLine.textContent = '✅ ' + T.ans(c, N, A); area.append(ansLine); speak(T.ans(c, N, A)); } return ok;
      });
      return {
        hint() { if (lvl === 3) area.insertBefore(pic, area.children[1]); ui.aid(T.op === '+' ? 'الْكَمِّيَّةُ زَادَتْ ⬆ : نَسْتَعْمِلُ الْجَمْعَ +' : 'الْكَمِّيَّةُ نَقَصَتْ ⬇ : نَسْتَعْمِلُ الطَّرْحَ −'); },
        showAnswer() { cells.list[0].answer = String(a); cells.list[1].answer = String(b); cells.reveal(); opB.v = T.op === '+' ? '+' : '−'; opB.textContent = opB.v; opB.classList.remove('bad'); opB.classList.add('ok'); ansLine.textContent = T.ans(c, N, A); area.append(ansLine); },
        explain: `${a} ${T.op === '+' ? '+' : '−'} ${b} = ${c}`
      };
    }
  };
};

/* ============================================================
   الدروس (أوراق المراجعة) + تمارين الورقة الأصلية
   ============================================================ */
const SKILL_NAMES = {
  aboveBelow: 'فَوْق / تَحْت', frontBehind: 'أَمَام / وَرَاء', rightLeft: 'يَمِين / يَسَار', rowsTopBottom: 'الْأَعْلَى وَالْأَسْفَل', orderLengths: 'تَرْتِيبُ الْأَطْوَال', oddShape: 'الشَّكْلُ الْمُخْتَلِف', gridPath: 'الْمَسَارُ عَلَى الْمَرْصُوفَة',
  countObjects: 'الْعَدّ', crossExtra: 'شَطْبُ الزَّائِد', compareGroups: 'مُقَارَنَةُ مَجْمُوعَات', ordinal: 'الْأَعْدَادُ التَّرْتِيبِيَّة', drawShapes: 'إِكْمَالُ الرَّسْم', fingers: 'الْعَدُّ بِالْأَصَابِعِ',
  matchWords: 'الْكِتَابَةُ بِالْحُرُوف', numberStrip: 'الشَّرِيطُ الْعَدَدِيّ', prevNext: 'السَّابِقُ وَاللَّاحِق', countToWord: 'الْعَدُّ وَالْكِتَابَة',
  compareSigns: 'الْعَلَامَات > < =', maxMin: 'الْأَكْبَرُ وَالْأَصْغَر', sortNumbers: 'تَرْتِيبُ الْأَعْدَاد',
  addSub: 'الْجَمْعُ وَالطَّرْح', missingNumber: 'الْعَدَدُ النَّاقِص', matchOps: 'عَمَلِيَّة وَنَتِيجَتُهَا',
  colorHalf: 'تَلْوِينُ النِّصْف', doubleHalfTable: 'جَدْوَلُ الضِّعْفِ وَالنِّصْف', doubleOf: 'الضِّعْفُ وَالنِّصْف', countShapes: 'تَنْظِيمُ مُعْطَيَات', wordProblem: 'وَضْعِيَّاتٌ إِدْمَاجِيَّة'
};
const LESSONS = [
  { id: 1, t: 'الْفَضَاءُ وَالْهَنْدَسَةُ وَالْقِيَاس', ic: '📐', c: '#13b5b1', goals: ['يُحَدِّدُ مَوْقِعَ شَيْء: فَوْق / تَحْت، أَمَام / وَرَاء، يَمِين / يَسَار', 'يُمَيِّزُ الْأَعْلَى وَالْأَسْفَل', 'يُقَارِنُ الْأَطْوَالَ وَيُرَتِّبُهَا'],
    kinds: ['aboveBelow', 'frontBehind', 'rightLeft', 'rowsTopBottom', 'orderLengths', 'gridPath'],
    sheet: [['aboveBelow', { ref: 'table', obj: '🏺', pos: 'up' }], ['aboveBelow', { ref: 'table', obj: '🐱', pos: 'down' }], ['aboveBelow', { ref: '🌻', two: true, objs: ['🐞', '🐞'], pos: 'up' }], ['frontBehind', { items: ['🐑', '🚗', '🐈'], dir: 'left', type: 'front', ref: 1 }], ['frontBehind', { items: ['🐑', '🚗', '🐈'], dir: 'left', type: 'behind', ref: 1 }], ['rowsTopBottom', { rows: 2, cols: 7 }], ['orderLengths', { type: 'palm', h: [120, 95, 75, 45] }]] },
  { id: 2, t: 'الْأَعْدَادُ مِنْ 1 إِلَى 10 (الْعَدُّ وَالتَّمْثِيل)', ic: '🔢', c: '#ff7a45', goals: ['يَعُدُّ أَشْيَاءَ وَيَكْتُبُ الْعَدَد', 'يُمَثِّلُ عَدَدًا بِشَطْبِ الزَّائِد', 'يُقَارِنُ مَجْمُوعَتَيْن: أَكْثَر، أَقَلّ، بِقَدْر', 'يَسْتَعْمِلُ الْعَدَدَ التَّرْتِيبِيّ'],
    kinds: ['countObjects', 'crossExtra', 'compareGroups', 'ordinal'],
    sheet: [['countObjects', { n: 8, e: '🧸' }], ['countObjects', { n: 9, e: '🐴' }], ['countObjects', { n: 8, e: '🐶' }], ['countObjects', { n: 5, e: '🐥' }], ['crossExtra', { e: '⭐', n: 11, t: 8 }], ['crossExtra', { e: '⚽', n: 12, t: 10 }], ['crossExtra', { e: '🍊', n: 20, t: 15 }], ['crossExtra', { e: '🎈', n: 14, t: 13 }], ['compareGroups', { a: 6, b: 6, e: ['🍩', '🧁'] }], ['compareGroups', { a: 6, b: 5, e: ['🐝', '🦋'] }], ['ordinal', { k: 4, e: '🐌', nums: true }], ['ordinal', { k: 9, e: '🐌', nums: true }]] },
  { id: 3, t: 'الْأَعْدَادُ إِلَى 19 (الْكِتَابَةُ وَالشَّرِيطُ الْعَدَدِيّ)', ic: '📝', c: '#8e6cff', goals: ['يَقْرَأُ وَيَكْتُبُ الْأَعْدَادَ إِلَى 19 بِالْأَرْقَامِ وَالْحُرُوف', 'يُكْمِلُ الشَّرِيطَ الْعَدَدِيّ', 'يَجِدُ السَّابِقَ وَاللَّاحِق'],
    kinds: ['matchWords', 'numberStrip', 'prevNext', 'countToWord'],
    sheet: [['matchWords', { nums: [13, 14, 16, 17, 19] }], ['numberStrip', { from: 1, to: 19, desc: false, given: [1, 6, 11, 16, 19] }], ['prevNext', { nums: [4, 6, 10] }], ['prevNext', { nums: [15, 18] }]] },
  { id: 4, t: 'مُقَارَنَةُ وَتَرْتِيبُ الْأَعْدَاد', ic: '⚖️', c: '#3d8bfd', goals: ['يُقَارِنُ عَدَدَيْن: أَكْبَر مِن، أَصْغَر مِن، يُسَاوِي', 'يَسْتَعْمِلُ الْعَلَامَات > < =', 'يُرَتِّبُ الْأَعْدَادَ تَصَاعُدِيًّا وَتَنَازُلِيًّا'],
    kinds: ['compareGroups:num', 'maxMin', 'sortNumbers', 'compareSigns'],
    sheet: [['compareGroups', { style: 'num', a: 3, b: 5, e: ['🍎', '🍎'] }], ['compareGroups', { style: 'num', a: 6, b: 5, e: ['⭐', '⭐'] }], ['compareGroups', { style: 'num', a: 4, b: 5, e: ['🐟', '🐟'] }], ['maxMin', { nums: [10, 3, 5, 2] }], ['maxMin', { nums: [12, 10, 18, 1] }], ['maxMin', { nums: [15, 9, 4, 19] }], ['sortNumbers', { nums: [6, 11, 18, 9, 3, 7, 12, 14, 10, 13], desc: false }], ['sortNumbers', { nums: [9, 5, 8, 4], desc: true }], ['sortNumbers', { nums: [10, 2, 1, 8], desc: true }], ['sortNumbers', { nums: [1, 7, 4, 9], desc: true }]] },
  { id: 5, t: 'الْجَمْعُ وَالطَّرْح (الْحِسَابُ الذِّهْنِيُّ وَالْمُتَمِّم)', ic: '➕', c: '#22b573', goals: ['يَحْسُبُ مَجَامِيعَ وَفُرُوقًا ذِهْنِيًّا', 'يَجِدُ الْمُتَمِّم (الْعَدَدَ النَّاقِص)', 'يَرْبِطُ الْعَمَلِيَّةَ بِنَتِيجَتِهَا وَكِتَابَتِهَا'],
    kinds: ['addSub', 'missingNumber', 'matchOps'],
    sheet: [['addSub', { list: ['9+0=_', '6+3=_', '9+1=_', '5+4=_'] }], ['addSub', { list: ['7-7=_', '9-5=_', '10-6=_', '8-3=_'] }], ['missingNumber', { list: ['6+_=9', '3+_=10', '_+2=8', '_+3=6'] }], ['missingNumber', { list: ['4+_=9', '7+_=10', '9+_=13', '10+_=15'] }], ['matchOps', { list: ['10+4=_', '11+5=_', '12+7=_'], words: false }], ['matchOps', { list: ['10+4=_', '11+5=_', '12+7=_'], words: true }]] },
  { id: 6, t: 'الضِّعْفُ وَالنِّصْفُ وَتَنْظِيمُ مُعْطَيَات', ic: '✌️', c: '#ff6fae', goals: ['يَجِدُ ضِعْفَ عَدَدٍ وَنِصْفَه', 'يَعُدُّ وَيُنَظِّمُ مُعْطَيَاتٍ فِي جَدْوَل', 'يَحُلُّ وَضْعِيَّةً بِالْجَمْع'],
    kinds: ['colorHalf', 'doubleHalfTable', 'doubleOf', 'countShapes', 'wordProblem'],
    sheet: [['colorHalf', { n: 8, shape: 'circle' }], ['colorHalf', { n: 4, shape: 'circle' }], ['colorHalf', { n: 6, shape: 'circle' }], ['doubleHalfTable', { nums: [2, 4, 6, 8, 10] }], ['doubleOf', { items: [['d', 7], ['d', 9]] }], ['countShapes', { counts: { square: 3, circle: 4, triangle: 4, star: 3, heart: 3 } }], ['wordProblem', { tpl: 'box', thing: 'ball', A: 'أَمِين', B: 'خَدِيجَة', a: 5, b: 3 }]] },
  { id: 7, t: 'تَمَارِينُ إِثْرَائِيَّةٌ وَوَضْعِيَّاتٌ إِدْمَاجِيَّة', ic: '🧩', c: '#ffc531', goals: ['يَتَنَقَّلُ عَلَى مَرْصُوفَةٍ وَيَصِفُ مَسَارًا', 'يُمَثِّلُ عَدَدًا بِالرَّسْمِ وَبِالْأَصَابِعِ', 'يَحُلُّ وَضْعِيَّةً بِالطَّرْح'],
    kinds: ['gridPath', 'drawShapes', 'fingers', 'wordProblem'],
    sheet: [['gridPath', {}], ['drawShapes', { shape: 'moon', n: 3, have: 1 }], ['drawShapes', { shape: 'triangle', n: 5, have: 2 }], ['drawShapes', { shape: 'square', n: 4, have: 2 }], ['fingers', { nums: [9, 7, 6, 8] }], ['wordProblem', { tpl: 'ate', thing: 'candy', A: 'سَارَة', a: 9, b: 4 }]] },
  { id: 8, t: 'اخْتِبَارٌ شَامِلٌ لِلْفَصْلِ الْأَوَّل', ic: '📋', c: '#ef4b5f', goals: ['يَكْتُبُ الْعَدَدَ بِالْأَرْقَامِ وَالْحُرُوف', 'يُقَارِنُ بِالْعَلَامَات', 'يَحْسُبُ وَيَحُلُّ وَضْعِيَّة'],
    kinds: ['countToWord', 'compareSigns', 'addSub', 'wordProblem'],
    sheet: [['countToWord', { n: 12, e: '🍎' }], ['countToWord', { n: 13, e: '🌸' }], ['countToWord', { n: 15, e: '⭐' }], ['compareSigns', { pairs: [[16, 13], [9, 15], [10, 10]] }], ['compareSigns', { pairs: [[7, 14], [18, 11], [19, 19]] }], ['addSub', { list: ['6+4=_', '10-5=_', '5+5=_'] }], ['addSub', { list: ['9-3=_', '12+4=_', '15-2=_'] }], ['wordProblem', { tpl: 'picked', thing: 'apple', A: 'رَائِد', B: 'مَرْيَم', a: 6, b: 4 }]] },
  { id: 9, t: 'تَمَارِينُ إِثْرَائِيَّةٌ وَمُرَاجَعَةٌ شَامِلَة', ic: '🌟', c: '#13b5b1', goals: ['يُكْمِلُ الشَّرِيطَ تَنَازُلِيًّا', 'يَرْبِطُ عَمَلِيَّةً بِنَتِيجَتِهَا', 'يَجِدُ النِّصْف وَيَحُلُّ وَضْعِيَّة'],
    kinds: ['numberStrip', 'matchOps', 'colorHalf', 'wordProblem'],
    sheet: [['numberStrip', { from: 10, to: 19, desc: true, given: [19, 17, 15, 12, 10] }], ['matchOps', { list: ['10+8=_', '16-4=_', '9+6=_', '19-5=_'], words: false }], ['colorHalf', { n: 10, shape: 'star' }], ['colorHalf', { n: 6, shape: 'heart' }], ['wordProblem', { tpl: 'collected', thing: 'orange', A: 'عَلِيّ', B: 'لَيْلَى', a: 8, b: 6 }]] },
  { id: 10, t: 'تَقْوِيمٌ خِتَامِيٌّ شَامِل', ic: '🏆', c: '#8e6cff', goals: ['يُرَتِّبُ الْأَعْدَاد', 'يُكْمِلُ عَمَلِيَّات', 'يُمَيِّزُ الشَّكْلَ الْمُخْتَلِف', 'يَحُلُّ وَضْعِيَّةً بِالطَّرْح'],
    kinds: ['sortNumbers', 'missingNumber', 'addSub', 'oddShape', 'wordProblem'],
    sheet: [['sortNumbers', { nums: [17, 5, 13, 9, 19, 11], desc: false }], ['missingNumber', { list: ['14-4=_', '10+7=_', '8+_=10'] }], ['missingNumber', { list: ['_+5=15', '18-3=_', '6+_=12'] }], ['oddShape', { row: ['circle', 'circle', 'triangle', 'circle', 'circle'] }], ['oddShape', { row: ['square', 'square', 'square', 'star', 'square'] }], ['wordProblem', { tpl: 'gave', thing: 'candy', A: 'سَامِي', B: 'نُور', a: 12, b: 5 }]] },
  { id: 11, t: 'تَقْوِيمٌ شَامِلٌ لِجَمِيعِ الدُّرُوس', ic: '🎓', c: '#ff7a45', goals: ['مُرَاجَعَةٌ خِتَامِيَّةٌ شَامِلَةٌ لِكُلِّ كَفَاءاتِ الْفَصْلِ الْأَوَّل'],
    kinds: ['countObjects', 'sortNumbers', 'doubleHalfTable', 'addSub', 'missingNumber', 'aboveBelow', 'orderLengths', 'wordProblem', 'compareSigns', 'colorHalf'],
    sheet: [['countObjects', { n: 10, e: '🍎' }], ['countObjects', { n: 7, e: '⭐' }], ['countObjects', { n: 11, e: '🌸' }], ['sortNumbers', { nums: [10, 7, 11], desc: false }], ['doubleHalfTable', { nums: [4, 6, 8] }], ['missingNumber', { list: ['9+6=_', '14-4=_', '7+_=10', '18-5=_'] }], ['aboveBelow', { ref: 'table', obj: '🐱', pos: 'down' }], ['orderLengths', { type: 'pencil', h: [60, 40, 105] }], ['wordProblem', { tpl: 'basket', thing: 'straw', A: 'أَمِينَة', a: 10, b: 5 }]] },
];
const ALL_KINDS = Object.keys(SKILL_NAMES);
const genFor = (kindSpec, lvl, p) => { const [k, style] = kindSpec.split(':'); return { kind: k, ex: G[k](lvl, style ? Object.assign({ style }, p) : p) }; };

/* ============================================================
   الواجهة
   ============================================================ */
const app = document.getElementById('app');
let session = null;
function screen(...kids) { window.scrollTo(0, 0); app.replaceChildren(...kids.flat().filter(Boolean)); document.querySelector('.actions')?.remove(); }
function topBar(title, back, extra) { window.__back = back || null; return h('div', { class: 'top' }, back ? h('button', { class: 'icon-btn', onclick: back, 'aria-label': 'رُجُوعٌ' }, '→') : null, h('div', { class: 'ttl' }, title), extra || h('span', { class: 'pill' }, '⭐ ', S.stars)); }
const starsTxt = n => '★'.repeat(n) + '☆'.repeat(3 - n);

function MathHome() {
  const done = Object.values(S.lessons).filter(x => x.best).length;
  const hello = S.name ? `مَرْحَبًا يَا ${S.name}!` : 'مَرْحَبًا يَا بَطَلْ!';
  const cards = LESSONS.map(L => h('button', { class: 'lcard', style: `--c:${L.c}`, onclick: () => Lesson(L) },
    h('span', { class: 'num' }, 'الْوَرَقَة ' + L.id), h('span', { class: 'ic emo' }, L.ic), h('b', null, L.t), h('span', { class: 'st', style: `color:${L.c}` }, starsTxt(S.lessons[L.id]?.best || 0))));
  screen(
    topBar('الرِّيَاضِيَّات 🧮', Home),
    h('div', { class: 'hero' }, h('span', { class: 'mascot emo' }, '🦉'), h('h1', null, hello), h('p', null, 'مُرَاجَعَةُ الْفَصْلِ الْأَوَّلِ فِي الرِّيَاضِيَّات – السَّنَةُ الْأُولَى ابْتِدَائِي'),
      h('div', { class: 'stats' }, h('span', null, '⭐ ' + S.stars + ' نَجْمَة'), h('span', null, '📚 ' + done + ' / ' + LESSONS.length + ' أَوْرَاق'))),
    h('div', { class: 'grid' },
      h('button', { class: 'lcard wide', style: '--c:#22b573;background:linear-gradient(135deg,#eafff3,#fff)', onclick: () => startSession({ mode: 'mix' }) }, h('span', { class: 'ic emo' }, '🎲'), h('div', null, h('b', null, 'تَدْرِيبٌ ذَكِيّ'), h('br'), h('small', null, 'تَمَارِينُ جَدِيدَةٌ تَتَكَيَّفُ مَعَ مُسْتَوَاك، وَتُرَكِّزُ عَلَى مَا تَحْتَاجُ إِلَيْه'))),
      typeof LabHome === 'function' ? h('button', { class: 'lcard wide', style: '--c:#8e6cff;background:linear-gradient(135deg,#fff1e8,#f1ebff)', onclick: () => LabHome() }, h('span', { class: 'ic emo' }, '🧪'), h('div', null, h('b', null, 'مُخْتَبَرُ الرِّيَاضِيَّات'), h('br'), h('small', null, 'خُشَيْبَات، ضِعْفٌ وَنِصْف، مِيزَان، نُقُود، أَشْكَال، مَنْطِق'))) : null,
      cards,
      typeof packUnitCards === 'function' ? packUnitCards('math') : null,
      h('button', { class: 'lcard wide', style: '--c:#6b6385', onclick: Parents }, h('span', { class: 'ic emo' }, '👨‍👩‍👧'), h('div', null, h('b', null, 'رُكْنُ الْأَوْلِيَاءِ وَالْمُعَلِّم'), h('br'), h('small', null, 'تَتَبُّعُ التَّقَدُّمِ وَنِقَاطِ الْقُوَّةِ وَالضَّعْف')))));
}
function askName() {
  const inp = h('input', { class: 'name', placeholder: 'اكْتُبِ اسْمَك', maxlength: 20 });
  const dlg = h('div', { class: 'modal', style: 'position:fixed;inset:0;background:rgba(43,35,64,.45);display:grid;place-items:center;z-index:40;padding:20px' },
    h('div', { class: 'panel', style: 'max-width:380px;width:100%;text-align:center' }, h('div', { class: 'emo', style: 'font-size:60px' }, '🦉'), h('h2', null, 'مَا اسْمُك؟'), inp,
      h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'act green', onclick: () => { S.name = inp.value.trim(); save(); dlg.remove(); Home(); } }, 'هَيَّا نَبْدَأ'), h('button', { class: 'act ghost', onclick: () => dlg.remove() }, 'لَاحِقًا'))));
  document.body.append(dlg); inp.focus();
}
function Lesson(L) {
  const chips = L.kinds.map(k => { const kk = k.split(':')[0]; const st = stat(kk); return h('button', { class: 'chip', onclick: () => startSession({ mode: 'skill', kind: k, lesson: L }) }, SKILL_NAMES[kk], h('i', null, 'م' + st.lvl)); });
  screen(topBar(L.t, MathHome),
    h('div', { class: 'panel', style: `border-top:7px solid ${L.c}` }, h('div', { style: 'display:flex;gap:10px;align-items:center' }, h('span', { class: 'emo', style: 'font-size:44px' }, L.ic), h('div', null, h('b', null, 'الْوَرَقَة ' + L.id), h('div', { class: 'note' }, 'أَفْضَلُ نَتِيجَة: ' + starsTxt(S.lessons[L.id]?.best || 0)))),
      h('b', { style: 'display:block;margin-top:8px' }, '🎯 الْأَهْدَافُ التَّعْلِيمِيَّة:'), h('ul', { class: 'goals' }, L.goals.map(g => h('li', null, g)))),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ff9a5a,#ff6f61)', onclick: () => startSession({ mode: 'sheet', lesson: L }) }, h('span', { class: 'ic emo' }, '📄'), h('span', null, 'تَمَارِينُ الْوَرَقَة', h('small', null, 'التَّمَارِينُ نَفْسُهَا كَمَا فِي وَرَقَةِ الْمُرَاجَعَة، بِشَكْلٍ تَفَاعُلِيّ'))),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: () => startSession({ mode: 'practice', lesson: L }) }, h('span', { class: 'ic emo' }, '🔁'), h('span', null, 'تَمَارِينُ مُمَاثِلَة', h('small', null, 'تَمَارِينُ جَدِيدَةٌ فِي كُلِّ مَرَّة، تَصْعُبُ تَدْرِيجِيًّا حَسَبَ مُسْتَوَى الطِّفْل'))),
    h('div', { class: 'panel' }, h('b', null, '🎯 تَدَرَّبْ عَلَى مَهَارَةٍ وَاحِدَة:'), h('p', { class: 'note', style: 'margin:4px 0 10px' }, 'م = الْمُسْتَوَى الْحَالِيّ (1 سَهْل ← 3 صَعْب)'), h('div', { class: 'chips' }, chips)));
}

function pickWeighted(kinds) { // يركّز عَلَى المهارات الأضعف
  const w = kinds.map(k => { const s = stat(k.split(':')[0]); const rate = s.a ? s.c / s.a : .5; return 1 + (1 - rate) * 3 + (s.a < 3 ? 1 : 0); });
  let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < kinds.length; i++) { r -= w[i]; if (r <= 0) return kinds[i]; } return kinds[0];
}
function startSession(opt) {
  let queue;
  if (opt.mode === 'sheet') queue = opt.lesson.sheet.map(([k, p]) => ({ k, p, fixed: true }));
  else if (opt.mode === 'skill') queue = Array.from({ length: 6 }, () => ({ k: opt.kind, p: opt.p }));
  else if (opt.mode === 'practice' && opt.lesson.genQueue) queue = opt.lesson.genQueue();
  else if (opt.mode === 'practice') { const ks = opt.lesson.kinds; queue = R.shuffle(ks.concat(Array.from({ length: Math.max(0, 8 - ks.length) }, () => pickWeighted(ks)))).slice(0, 8).map(k => ({ k })); }
  else { const all = [...new Set(LESSONS.flatMap(L => L.kinds))]; queue = Array.from({ length: 10 }, () => ({ k: pickWeighted(all) })); }
  session = { opt, queue, i: 0, good: 0, results: [] };
  nextEx();
}
function nextEx() {
  if (session.i >= session.queue.length) return Results();
  const q = session.queue[session.i];
  const base = q.k.split(':')[0];
  const lvl = q.fixed ? 1 : stat(base).lvl;
  const { kind, ex } = q.fixed ? { kind: q.k, ex: G[q.k](1, q.p) } : genFor(q.k, lvl, q.p);
  runEx(kind, ex, lvl, q.fixed);
}
function runEx(kind, ex, lvl, fixed) {
  const title = session.opt.mode === 'sheet' ? (session.opt.lesson.sheetLabel || 'الْوَرَقَة ' + session.opt.lesson.id) : session.opt.mode === 'mix' ? 'تَدْرِيبٌ ذَكِيّ' : (session.opt.lesson ? session.opt.lesson.t : '');
  const area = h('div', { class: 'area', dir: ex.lang && ex.lang !== 'ar' ? 'ltr' : 'rtl' });
  const fb = h('div', { class: 'feedback' });
  const checkBtn = h('button', { class: 'act' }, 'تَحَقَّقْ ✔');
  const nextBtn = h('button', { class: 'act green', style: 'display:none' }, session.i + 1 >= session.queue.length ? 'النَّتِيجَة 🏁' : 'التَّالِي ⬅');
  const hintBtn = h('button', { class: 'act ghost', title: 'مُسَاعَدَة' }, '💡');
  const sayTxt = ex.say || ex.prompt;
  let attempts = 0, mistake = false, api = {}, checkFn = null;
  const ui = {
    locked: false,
    report(ok) {
      if (ui.locked) return;
      if (ok) { ui.locked = true; finish(true); }
      else {
        attempts++; sfx.bad();
        if (attempts >= 2) { ui.locked = true; finish(false); }
        else { const TL = FB_LANG[ex.lang]; if (TL) { const m = R.pick(TL.tryA); show('bad', '🤔', m); api.hint && api.hint(); speak(m, ex.lang); } else { show('bad', '🤔', R.pick(TRY)); api.hint && api.hint(); speak('حَاوِلْ مَرَّةً أُخْرَى'); } }
      }
    },
    flagMistake() { mistake = true; },
    setCheck(fn) { checkFn = fn; },
    useCells(cells, fn) { checkFn = fn || (() => cells.check()); cells.onchange = () => fb.classList.remove('show'); },
    aid(t) { const old = area.querySelector(':scope > .aid.hintmsg'); if (old) old.remove(); area.append(h('div', { class: 'aid hintmsg' }, '💡 ', t)); },
  };
  function show(type, fx, msg, sub) { later(() => fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); fb.className = 'feedback show ' + type; fb.replaceChildren(h('span', { class: 'fx emo' }, fx), h('div', null, msg, sub ? h('small', null, sub) : null)); }
  function finish(ok) {
    const first = ok && attempts === 0 && !mistake;
    const st = stat(kind); st.a++; if (first) st.c++;
    if (!fixed) { if (first) { st.st++; st.er = 0; if (st.st >= 3 && st.lvl < 3) { st.lvl++; st.st = 0; later(() => show('info', '🚀', 'أَحْسَنْت! انْتَقَلْتَ إِلَى مُسْتَوَى أَصْعَب: ' + st.lvl), 1300); } } else { st.st = 0; if (!ok) { st.er++; if (st.lvl > 1) { st.lvl--; st.er = 0; } } } }
    if (first) { S.stars++; session.good++; }
    const dd = new Date(), today = dd.getFullYear() + '-' + String(dd.getMonth() + 1).padStart(2, '0') + '-' + String(dd.getDate()).padStart(2, '0'); S.days[today] = (S.days[today] || 0) + 1;
    save(); session.results.push({ kind, first });
    checkBtn.style.display = 'none'; hintBtn.style.display = 'none'; nextBtn.style.display = '';
    area.querySelectorAll('.keypad').forEach(k => k.remove()); later(() => fb.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
    if (ok) { sfx.ok(); const PL = { fr: ['Bravo !', 'Très bien !', 'Super !', 'Excellent !'], en: ['Great job!', 'Well done!', 'Super!', 'Excellent!'] }[ex.lang]; const fast = first && (Date.now() - t0) < 9000; const pr = PL ? (fast && FB_LANG[ex.lang] ? R.pick(FB_LANG[ex.lang].fast) : S.name && R.chance(.3) ? R.pick(PL).replace(/[!.]?$/, ', ' + S.name + '!').replace(/ ,/, ',') : R.pick(PL.concat(FB_LANG[ex.lang]?.more || []))) : fast ? R.pick(FAST) : (S.name && R.chance(.3) ? `أَحْسَنْتَ يَا ${S.name}! 🌟` : R.pick(PRAISE)); show('ok', first ? '🌟' : '👍', pr, first ? '+1 ⭐' : (api.explain || '')); later(() => speak(PL ? pr.replace(/[👏🌟⚡💨🧠⭐🏆]/gu, '').replace(/\s+/g, ' ') : pr.replace(/[!👏🌟⚡💨🧠⭐🏆]/g, ''), PL ? ex.lang : 'ar'), 350); if (first) confetti(); }
    else { api.showAnswer && api.showAnswer(); const TL = FB_LANG[ex.lang]; if (TL) { show('info', '📘', TL.look, api.explain); speak(TL.look + ' ' + String(api.explain || '').replace(/[←=]/g, ',').replace(/،/g, ',').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200d]/gu, ''), ex.lang); } else { show('info', '📘', 'لَاحِظِ الْجَوَابَ الصَّحِيح:', api.explain); speak('لَاحِظِ الْجَوَابَ الصَّحِيحَ'); } }
    session.i++;
  }
  checkBtn.onclick = () => { if (ui.locked || !checkFn) return; ui.report(!!checkFn()); };
  hintBtn.onclick = () => { if (api.hint) { api.hint(); mistake = true; } else ui.aid('اقْرَأِ التَّعْلِيمَةَ مَرَّةً أُخْرَى بِتَمَهُّل 🔊'); speak(sayTxt, ex.sayLang || 'ar'); };
  nextBtn.onclick = nextEx;
  const progress = h('div', { class: 'prog' }, h('div', { style: `width:${session.i / session.queue.length * 100}%` }));
  screen(topBar(title, () => askYes('هَلْ تُرِيدُ الْخُرُوجَ مِنَ التَّمْرِين؟', Home), h('span', { class: 'pill' }, (session.i + 1) + ' / ' + session.queue.length)), progress,
    h('div', { class: 'prompt' }, h('div', { class: 'tx' }, ex.prompt, h('div', { class: 'lvl' }, SKILL_NAMES[kind] + (fixed ? (session.opt.lesson?.back ? ' · مِنَ الْكِتَاب' : ' · مِنَ الْوَرَقَة') : ' · الْمُسْتَوَى ' + lvl))), h('button', { class: 'say', onclick: () => speak(sayTxt, ex.sayLang || 'ar'), 'aria-label': 'اسْتَمِعْ' }, '🔊')),
    area, fb);
  var t0 = Date.now();
  api = ex.build(area, ui) || {};
  if (!checkFn) checkBtn.style.display = 'none';
  document.body.append(h('div', { class: 'actions' }, h('div', { class: 'in' }, hintBtn, checkBtn, nextBtn)));
  later(() => speak(sayTxt, ex.sayLang || 'ar'), 250);
}
function askYes(msg, yes) {
  const dlg = h('div', { class: 'modal', style: 'position:fixed;inset:0;background:rgba(43,35,64,.45);display:grid;place-items:center;z-index:40;padding:20px' },
    h('div', { class: 'panel', style: 'max-width:360px;width:100%;text-align:center' }, h('h3', null, msg),
      h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'act', onclick: () => { dlg.remove(); yes(); } }, 'نَعَم'), h('button', { class: 'act ghost', onclick: () => dlg.remove() }, 'لَا'))));
  document.body.append(dlg);
}
function confetti() { for (let i = 0; i < 14; i++) { const c = h('span', { class: 'confetti emo', style: `left:${Math.random() * 100}vw;animation-delay:${Math.random() * .4}s;animation-duration:${1.2 + Math.random()}s` }, R.pick(['⭐', '🎉', '✨', '🌟', '🎈'])); document.body.append(c); later(() => c.remove(), 2600); } }
function Results() {
  const n = session.queue.length, g = session.good, pc = g / n;
  const stars = pc >= .9 ? 3 : pc >= .6 ? 2 : 1;
  const L = session.opt.lesson;
  if (L && session.opt.mode !== 'skill') { const r = S.lessons[L.id] = S.lessons[L.id] || {}; r.best = Math.max(r.best || 0, stars); r.last = Date.now(); save(); }
  const weak = [...new Set(session.results.filter(r => !r.first).map(r => r.kind))];
  sfx.win(); confetti();
  const msg = stars === 3 ? 'مُمْتَاز! أَنْتَ بَطَلُ الرِّيَاضِيَّات 🏆' : stars === 2 ? 'جَيِّدٌ جِدًّا! وَاصِلِ التَّدَرُّب 💪' : 'بِدَايَاتٌ جَيِّدَة! التَّدَرُّبُ يَجْعَلُكَ أَقْوَى 🌱';
  speak(msg);
  screen(topBar('النَّتِيجَة', Home),
    h('div', { class: 'panel result' }, h('div', { class: 'big emo' }, stars === 3 ? '🏆' : stars === 2 ? '🥈' : '🌱'), h('div', { class: 'stars', style: 'color:#ffc531' }, starsTxt(stars)),
      h('h2', null, msg), h('p', { class: 'note' }, `أَجَبْتَ صَحِيحًا مِنَ الْمُحَاوَلَةِ الْأُولَى عَلَى ${g} مِنْ ${n}`),
      weak.length ? h('div', { class: 'aid', style: 'text-align:right' }, '📌 نَنْصَحُ بِالتَّدَرُّبِ عَلَى: ', weak.map(k => SKILL_NAMES[k]).join('، ')) : null),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: () => startSession(session.opt.mode === 'sheet' ? { mode: 'practice', lesson: L } : session.opt) }, h('span', { class: 'ic emo' }, '🔁'), h('span', null, 'تَمَارِينُ مُمَاثِلَةٌ جَدِيدَة', h('small', null, 'تَوْلِيدُ تَمَارِينَ أُخْرَى لِلتَّثْبِيت'))),
    weak.length && !(L && L.genQueue) ? h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#8e6cff,#3d8bfd)', onclick: () => startSession({ mode: 'skill', kind: weak[0], lesson: L }) }, h('span', { class: 'ic emo' }, '🎯'), h('span', null, 'عِلَاج: ' + SKILL_NAMES[weak[0]], h('small', null, '6 تَمَارِينَ تَبْدَأُ مِنَ السَّهْل'))) : null,
    h('button', { class: 'big-btn', style: 'background:#6b6385', onclick: () => L && L.back ? L.back() : L ? Lesson(L) : Home() }, h('span', { class: 'ic emo' }, '🏠'), h('span', null, 'رُجُوع')));
}
function Parents() {
  const rows = Object.keys(SKILL_NAMES).map(k => { const s = stat(k); const pc = s.a ? Math.round(s.c / s.a * 100) : null; return { k, s, pc }; });
  const tried = rows.filter(r => r.s.a > 0);
  const weak = tried.filter(r => r.pc < 60).sort((a, b) => a.pc - b.pc);
  const total = tried.reduce((a, r) => a + r.s.a, 0);
  const days = Object.entries(S.days).sort().slice(-7);
  screen(topBar('رُكْنُ الْأَوْلِيَاءِ وَالْمُعَلِّم', Home),
    h('div', { class: 'panel' }, h('b', null, '📊 مُلَخَّص'), h('p', { style: 'margin:6px 0' }, `تَمَارِينُ مُنْجَزَة: ${total} · نُجُوم: ${S.stars}`),
      days.length ? h('div', { class: 'row', style: 'justify-content:flex-start;gap:6px;align-items:flex-end;height:80px' }, days.map(([d, n]) => h('div', { class: 'col', style: 'gap:2px' }, h('div', { style: `width:26px;height:${Math.min(60, 6 + n * 3)}px;background:var(--teal);border-radius:6px` }), h('small', { class: 'note', style: 'font-size:11px' }, d.slice(5))))) : null),
    weak.length ? h('div', { class: 'panel', style: 'border-right:6px solid var(--bad)' }, h('b', null, '📌 مَهَارَاتٌ تَحْتَاجُ إِلَى دَعْم'), h('div', { class: 'chips', style: 'margin-top:8px' }, weak.map(r => h('button', { class: 'chip', onclick: () => startSession({ mode: 'skill', kind: r.k }) }, '🎯 ' + SKILL_NAMES[r.k], h('i', null, r.pc + '%'))))) : null,
    h('div', { class: 'panel' }, h('b', null, '🧭 التَّحَكُّمُ فِي الْمَهَارَات'), h('p', { class: 'note', style: 'margin:4px 0' }, 'النِّسْبَة = إِجَابَاتٌ صَحِيحَةٌ مِنَ الْمُحَاوَلَةِ الْأُولَى. الْمُسْتَوَى يَتَغَيَّرُ تِلْقَائِيًّا: 3 إِجَابَاتٍ صَحِيحَةٍ مُتَتَالِيَة ⬆، خَطَأٌ ⬇.'),
      rows.map(({ k, s, pc }) => h('div', { class: 'skill' }, h('span', { class: 'nm' }, SKILL_NAMES[k]), h('div', { class: 'bar' }, h('div', { style: `width:${pc ?? 0}%;background:${pc == null ? '#ddd' : pc >= 80 ? 'var(--ok)' : pc >= 60 ? 'var(--yellow)' : 'var(--bad)'}` })), h('span', { class: 'pc' }, pc == null ? '—' : pc + '%'), h('span', { class: 'chip', style: 'padding:2px 8px;font-size:13px' }, 'م' + s.lvl)))),
    h('div', { class: 'panel' }, h('b', null, '👩‍🏫 نَصَائِحُ تَرْبَوِيَّة'), h('ul', { class: 'goals' },
      h('li', null, 'جَلَسَاتٌ قَصِيرَة (10 – 15 دَقِيقَة) يَوْمِيًّا أَفْضَلُ مِنْ جَلْسَةٍ طَوِيلَة.'),
      h('li', null, 'شَجِّعِ الطِّفْلَ عَلَى الْعَدِّ بِالضَّغْطِ عَلَى الْأَشْيَاءِ، وَبِأَصَابِعِه، وَبِأَشْيَاءَ حَقِيقِيَّةٍ فِي الْبَيْت.'),
      h('li', null, 'فِي الْوَضْعِيَّاتِ الْإِدْمَاجِيَّة: اطْلُبْ مِنْهُ إِعَادَةَ الْقِصَّةِ بِكَلِمَاتِه قَبْلَ الْحِسَاب.'),
      h('li', null, 'زِرُّ 💡 يُقَدِّمُ مُسَاعَدَةً بَصَرِيَّة؛ وَالْخَطَأُ فُرْصَةٌ لِلتَّعَلُّم، فَلَا تُعَاقِبْ عَلَيْه.'),
      h('li', null, 'اسْتَعْمِلْ "تَمَارِينَ مُمَاثِلَة" بَعْدَ الْوَرَقَةِ الْأَصْلِيَّةِ لِلتَّأَكُّدِ مِنَ الْفَهْمِ لَا الْحِفْظ.'))),
    h('button', { class: 'act ghost', style: 'width:100%;color:var(--bad)', onclick: () => askYes('مَسْحُ كُلِّ التَّقَدُّم؟', () => { try { localStorage.removeItem(KEY); } catch (e) { } location.reload(); }) }, '🗑️ مَسْحُ التَّقَدُّم'));
}
function voicePanel() {
  const st = ttsStatus();
  const SP = [['🐢 بَطِيءٌ جِدًّا', .55], ['🚶 بَطِيء', .7], ['🏃 عَادِيّ', .9]];
  const row = (lang, label, sample) => {
    const chips = SP.map(([t, r]) => { const c = h('button', { class: 'chip' + (Math.abs(rateOf(lang) - r) < .01 ? ' on' : ''), style: Math.abs(rateOf(lang) - r) < .01 ? 'background:var(--teal);color:#fff' : '' }, t);
      c.onclick = () => { S.rate = Object.assign({}, S.rate, { [lang]: r }); save(); speak(sample, lang); Settings(); }; return c; });
    const ok = !st || st[lang];
    return h('div', { style: 'margin:10px 0' }, h('div', { class: 'row', style: 'justify-content:space-between' }, h('b', null, label + (ok ? '' : ' ⚠️')),
      h('button', { class: 'chip', onclick: () => speak(sample, lang) }, '▶')), h('div', { class: 'chips', style: 'margin-top:6px' }, chips));
  };
  return h('div', { class: 'panel' }, h('b', null, '🗣️ سُرْعَةُ الْقِرَاءَةِ لِكُلِّ لُغَة'),
    row('ar', 'الْعَرَبِيَّة', 'أَرْنَبٌ. بَابٌ. قَرَأَ أَحْمَدُ الْكِتَاب.'), row('fr', 'Français', 'Bonjour ! Le chat. La pomme rouge.'), row('en', 'English', 'Hello! A cat. A red apple.'),
    st ? h('p', { class: 'note', style: 'direction:ltr;font-size:11px;margin:4px 0' }, 'TTS: ' + (st.init ? 'OK' : 'NON') + ' · ar:' + (st.ar ? '✔' : '✘') + ' fr:' + (st.fr ? '✔' : '✘') + ' en:' + (st.en ? '✔' : '✘') + ' · ' + (st.eng || '')) : null,
    st && !st.ar ? h('div', { class: 'aid', style: 'text-align:right' }, '⚠️ لَا يُوجَدُ صَوْتٌ عَرَبِيٌّ فِي هَاتِفِك. ', h('button', { class: 'chip', onclick: () => voiceHelp(st) }, 'كَيْفَ أُصْلِحُ ذَلِك؟')) : null,
    window.AndroidTTS && AndroidTTS.openSettings ? h('div', { class: 'row', style: 'gap:8px;margin-top:8px;flex-wrap:wrap' },
      h('button', { class: 'chip', onclick: () => AndroidTTS.installVoices() }, '⬇️ تَثْبِيتُ الْأَصْوَات'), h('button', { class: 'chip', onclick: () => AndroidTTS.openSettings() }, '⚙️ إِعْدَادَاتُ النُّطْق')) : null);
}
function Settings() {
  const tg = (key, label) => { const t = h('button', { class: 'tgl' + (S[key] ? ' on' : '') }); t.onclick = () => { S[key] = !S[key]; t.classList.toggle('on', S[key]); save(); }; return h('div', { class: 'switch' }, h('span', null, label), t); };
  const inp = h('input', { class: 'name', value: S.name || '', placeholder: 'اسْمُ الطِّفْل' }); inp.onchange = () => { S.name = inp.value.trim(); save(); };
  screen(topBar('الْإِعْدَادَات', Home), h('div', { class: 'panel' }, h('b', null, 'اسْمُ الطِّفْل'), inp, tg('voice', '🔊 قِرَاءَةُ التَّعْلِيمَاتِ بِالصَّوْت'), tg('sound', '🎵 الْمُؤَثِّرَاتُ الصَّوْتِيَّة'),
    h('button', { class: 'chip', onclick: () => speak('مَرْحَبًا، أَنَا صَدِيقُكَ فِي الرِّيَاضِيَّاتِ. ثَلَاثَةٌ زَائِدُ أَرْبَعَةٍ يُسَاوِي سَبْعَةً') }, '▶ تَجْرِبَةُ الصَّوْت')),
    voicePanel(),
    h('div', { class: 'panel note' }, 'رِيَاضِيَّاتِي – مُرَاجَعَةُ الْفَصْلِ الْأَوَّل، السَّنَةُ الْأُولَى ابْتِدَائِي. يَعْمَلُ دُونَ إِنْتَرْنِت. التَّقَدُّمُ مَحْفُوظٌ عَلَى هَذَا الْجِهَاز.'));
}

window.speechSynthesis && speechSynthesis.getVoices && speechSynthesis.getVoices();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
window.androidBack = () => { const m = document.querySelector('.modal'); if (m) { m.remove(); return true; } if (window.__back) { window.__back(); return true; } return false; };
