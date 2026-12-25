'use strict';
/* ============================================================
   المواد واللغات والقصص وحزم المحتوى (الكتب الْمَدْرَسِيَّةِ)
   حزمة المحتوى = ملف JSON يُولّده Claude مِنْ صَفَحَات الكتاب المدرسي
   ============================================================ */

const strip = s => String(s).replace(/[\u064B-\u0652\u0670\u0640]/g, '');
const baseWord = (w, lang) => { let x = lang === 'ar' ? strip(w) : String(w).split(/\s+/).pop().replace(/^[ld]['’]/i, '').replace(/[^\p{L}-]/gu, ''); if (lang === 'ar' && x.startsWith('ال') && x.length > 3) x = x.slice(2); return x; };
const ALPHA = { ar: 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split(''), fr: 'abcdefghijklmnopqrstuvwxyz'.split(''), en: 'abcdefghijklmnopqrstuvwxyz'.split('') };
const T3 = (ar, fr, en) => ({ ar, fr, en });
const UI = {
  what: T3('مَا اسْمُ هَذِهِ الصُّورَة؟', "Qu'est-ce que c'est ?", 'What is this?'),
  where: T3('أَيْنَ صُورَةُ:', 'Où est :', 'Where is:'),
  listen: T3('اسْتَمِعْ ثُمَّ اخْتَرِ الصُّورَة', "Écoute et choisis l'image", 'Listen and choose the picture'),
  first: T3('مَا هُوَ الْحَرْفُ الْأَوَّلُ فِي الْكَلِمَة؟', 'Quelle est la première lettre ?', 'What is the first letter?'),
  missing: T3('أَكْمِلِ الْكَلِمَةَ بِالْحَرْفِ النَّاقِص', 'Complète le mot avec la lettre qui manque', 'Complete the word with the missing letter'),
  spell: T3('رَكِّبِ الْكَلِمَةَ مِنَ الْحُرُوف', 'Écris le mot avec les lettres', 'Build the word with the letters'),
  order: T3('رَتِّبِ الْكَلِمَاتِ لِتُكَوِّنَ جُمْلَةً صَحِيحَة', 'Remets les mots dans l’ordre', 'Put the words in order'),
  fill: T3('اخْتَرِ الْكَلِمَةَ الْمُنَاسِبَة', 'Choisis le bon mot', 'Choose the right word'),
  match: T3('صِلْ كُلَّ كَلِمَةٍ بِتَرْجَمَتِهَا', 'Relie chaque mot à sa traduction', 'Match each word with its translation'),
  matchPic: T3('صِلْ كُلَّ كَلِمَةٍ بِصُورَتِهَا', 'Relie chaque mot à son image', 'Match each word with its picture'),
  tf: T3('صَحِيح أَمْ خَطَأ؟', 'Vrai ou faux ?', 'True or false?'),
  yes: T3('صَحِيح ✔', 'Vrai ✔', 'True ✔'), no: T3('خَطَأ ✘', 'Faux ✘', 'False ✘'),
};
const AR_HELP = { what: 'مَا اسْمُ هَذِهِ الصُّورَة؟', where: 'أَيْنَ صُورَة', listen: 'اسْتَمِعْ وَاخْتَرِ الصُّورَة', first: 'مَا الْحَرْفُ الْأَوَّل؟', missing: 'مَا الْحَرْفُ النَّاقِص؟', spell: 'رَكِّبِ الْكَلِمَة', order: 'رَتِّبِ الْكَلِمَات', fill: 'اخْتَرِ الْكَلِمَة', match: 'صِلْ بِالتَّرْجَمَة', matchPic: 'صِلْ بِالصُّورَة', tf: 'صَحِيح أَمْ خَطَأ؟' };
function promptNode(key, lang, extra) {
  const txt = (typeof key === 'string' && UI[key]) ? UI[key][lang] : key;
  return h('div', { dir: lang === 'ar' ? 'rtl' : 'ltr', style: lang === 'ar' ? '' : 'text-align:left' }, txt, extra ? h('b', { style: 'color:var(--blue)' }, ' ', extra) : null,
    lang !== 'ar' && UI[key] ? h('div', { class: 'note', dir: 'rtl', style: 'text-align:right;font-weight:600' }, AR_HELP[key]) : null);
}
const isEmoji = s => /^[\p{Extended_Pictographic}\u200d\uFE0F\s\d️⃣]+$/u.test(String(s)) && !/^\d+$/.test(String(s));
const optNode = s => isEmoji(s) ? h('span', { class: 'emo', style: 'font-size:40px' }, s) : String(s);
const sayBtn = (t, lang, big) => h('button', { class: big ? 'act' : 'say', style: big ? 'flex:none;width:120px;font-size:44px;margin:6px auto;display:block' : '', onclick: () => speak(t, lang) }, '🔊');

/* ---------- أنواع تمارين عَامّة (تُستعمل فِي حزم الكتب) ---------- */
G.mcq = (lvl, p = {}) => {
  const lang = p.lang || 'ar';
  const opts = p.options.map((o, i) => ({ o, ok: i === (p.answer ?? 0) }));
  const order = p.keep ? opts : R.shuffle(opts);
  const head = p.q ? (UI[p.q] ? promptNode(p.q, lang, p.qx) : p.q) : promptNode('fill', lang);
  return {
    lang, sayLang: lang, prompt: head, say: [UI[p.q] ? UI[p.q][lang] + (p.qx ? ' ' + p.qx : '') : (p.q || UI.fill[lang]), p.text ? p.text.replace(/_{2,}/g, '...') : ''].join('. '),
    build(area, ui) {
      if (p.e) area.append(h('div', { class: 'emo', style: 'font-size:90px;text-align:center;line-height:1.2' }, p.e));
      if (p.audio) area.append(sayBtn(p.audio, lang, true));
      if (p.text) area.append(h('div', { class: 'story', style: 'text-align:center;font-size:24px', dir: lang === 'ar' ? 'rtl' : 'ltr' }, ...String(p.text).split(/(_{2,})/).map(x => /_{2,}/.test(x) ? h('span', { style: 'display:inline-block;min-width:70px;border-bottom:3px dashed var(--blue)' }, ' ') : x)));
      const bs = order.map(({ o, ok }) => { const b = h('button', { class: 'choice', style: isEmoji(o) ? 'min-width:84px' : 'font-size:20px' }, optNode(o)); b.ok = ok; b.onclick = () => { b.classList.add(ok ? 'ok' : 'bad'); if (!ok) b.disabled = true; else if (!isEmoji(o)) speak(o, lang); ui.report(ok); }; return b; });
      area.append(h('div', { class: 'row', style: 'margin-top:14px' }, bs));
      return { showAnswer() { bs.find(b => b.ok).classList.add('ok'); }, hint: p.hint ? () => ui.aid(p.hint) : null, explain: p.explain || String(p.options[p.answer ?? 0]) };
    }
  };
};
G.tf = (lvl, p = {}) => { const lang = p.lang || 'ar'; return G.mcq(lvl, { lang, q: 'tf', text: p.text, e: p.e, options: [UI.yes[lang], UI.no[lang]], answer: p.answer ? 0 : 1, keep: true, explain: p.explain }); };
G.matchPairs = (lvl, p = {}) => {
  const lang = p.lang || 'ar';
  return {
    lang, sayLang: lang, prompt: p.q ? p.q : promptNode(p.pic ? 'matchPic' : 'match', lang), say: p.q || UI[p.pic ? 'matchPic' : 'match'][lang], noCheck: true,
    build(area, ui) {
      const m = matching(area, ui, p.pairs.map(([a], i) => ({ key: 'a' + i, node: optNode(a) })), p.pairs.map(([, b], i) => ({ key: 'b' + i, node: optNode(b) })), it => 'b' + it.key.slice(1));
      return { showAnswer: m.showAnswer, explain: p.pairs.map(([a, b]) => `${a} = ${b}`).join(' ، ') };
    }
  };
};
G.orderWords = (lvl, p = {}) => {
  const lang = p.lang || 'ar';
  const words = p.words || String(p.sentence).trim().split(/\s+/);
  let mixed = R.shuffle(words.map((w, i) => ({ w, i }))); let g = 0; while (words.length > 1 && mixed.every((x, j) => x.w === words[j]) && g++ < 9) mixed = R.shuffle(mixed);
  return {
    lang, sayLang: lang, prompt: promptNode('order', lang), say: UI.order[lang],
    build(area, ui) {
      let seq = []; const line = h('div', { class: 'story', dir: lang === 'ar' ? 'rtl' : 'ltr', style: 'min-height:62px;text-align:center;font-size:24px' });
      const chips = mixed.map(x => { const b = h('button', { class: 'nchip', style: 'font-size:22px' }, x.w); b.onclick = () => { if (ui.locked) return; sfx.tap(); speak(x.w, lang); seq.push({ x, b }); b.classList.add('used'); draw(); if (seq.length === words.length) { const ok = seq.map(s => s.x.w).join(' ') === words.join(' '); ui.report(ok); if (ok) speak(words.join(' '), lang); else later(() => { if (!ui.locked) { seq.forEach(s => s.b.classList.remove('used')); seq = []; draw(); } }, 1100); } }; return b; });
      const draw = () => line.textContent = seq.map(s => s.x.w).join(' ') || '…';
      draw();
      const undo = h('button', { class: 'chip', onclick: () => { if (ui.locked || !seq.length) return; seq.pop().b.classList.remove('used'); draw(); } }, '↩');
      area.append(line, h('div', { class: 'row', dir: lang === 'ar' ? 'rtl' : 'ltr', style: 'margin-top:12px' }, chips), h('div', { class: 'row', style: 'margin-top:8px' }, undo));
      return { hint() { ui.aid((lang === 'ar' ? 'الْكَلِمَةُ الْأُولَى: ' : 'Premier mot / First word: ') + words[0]); }, showAnswer() { line.textContent = words.join(' '); line.style.color = '#5b3fd1'; }, explain: words.join(' ') };
    }
  };
};
G.spellWord = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const word = baseWord(p.w, lang); const letters = [...word];
  let mixed = R.shuffle(letters.map((l, i) => ({ l, i }))); let g = 0; while (letters.length > 1 && mixed.map(x => x.l).join('') === word && g++ < 9) mixed = R.shuffle(mixed);
  return {
    lang, sayLang: lang, prompt: promptNode('spell', lang), say: UI.spell[lang] + '. ' + p.w,
    build(area, ui) {
      let seq = []; const out = h('div', { class: 'story', dir: lang === 'ar' ? 'rtl' : 'ltr', style: 'text-align:center;font-size:36px;min-height:70px' });
      const draw = () => out.textContent = seq.map(s => s.x.l).join('') || '…';
      const chips = mixed.map(x => { const b = h('button', { class: 'nchip', style: 'font-size:28px' }, x.l); b.onclick = () => { if (ui.locked) return; sfx.tap(); seq.push({ x, b }); b.classList.add('used'); draw(); if (seq.length === letters.length) { const ok = seq.map(s => s.x.l).join('') === word; ui.report(ok); if (ok) speak(p.w, lang); else later(() => { if (!ui.locked) { seq.forEach(s => s.b.classList.remove('used')); seq = []; draw(); } }, 1100); } }; return b; });
      draw();
      area.append(p.e ? h('div', { class: 'emo', style: 'font-size:80px;text-align:center' }, p.e) : null, sayBtn(p.w, lang), out, h('div', { class: 'row', dir: 'ltr', style: 'margin-top:10px' }, chips), h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'chip', onclick: () => { if (ui.locked || !seq.length) return; seq.pop().b.classList.remove('used'); draw(); } }, '↩')));
      return { hint() { ui.aid((lang === 'ar' ? 'الْحَرْفُ الْأَوَّل: ' : 'Première lettre / First letter: ') + letters[0]); speak(p.w, lang); }, showAnswer() { out.textContent = word; out.style.color = '#5b3fd1'; }, explain: word };
    }
  };
};
function letterChoices(correct, lang, n = 3) { const pool = ALPHA[lang].filter(l => l !== correct.toLowerCase()); return R.shuffle([correct, ...R.sample(pool, n - 1)]); }
G.firstLetter = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const word = baseWord(p.w, lang); const L0 = lang === 'ar' ? word[0].replace(/[أإآ]/, 'ا') : word[0].toLowerCase();
  const opts = letterChoices(L0, lang, lvl >= 2 ? 4 : 3);
  return G.mcq(lvl, { lang, q: 'first', qx: p.w, e: p.e, audio: p.w, options: opts, answer: opts.indexOf(L0), keep: true, explain: `${p.w} ← ${L0}` });
};
G.missingLetter = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const word = baseWord(p.w, lang); const i = p.idx ?? R.int(0, word.length - 1); const L = word[i];
  const shown = [...word].map((c, j) => j === i ? '❓' : c).join(lang === 'ar' ? '' : ' ');
  const opts = letterChoices(L, lang, lvl >= 2 ? 4 : 3);
  return G.mcq(lvl, { lang, q: 'missing', e: p.e, audio: p.w, text: shown, options: opts, answer: opts.indexOf(L), keep: true, explain: word });
};
G.listenPick = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const opts = R.shuffle([p.e, ...p.others.slice(0, lvl >= 2 ? 3 : 2)]);
  return G.mcq(lvl, { lang, q: 'listen', audio: p.w, options: opts, answer: opts.indexOf(p.e), keep: true, explain: `${p.w} ${p.e}` });
};

/* ---------- مُولّدَات «تمارين مماثلة» للغات ---------- */
G.vocab = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const items = p.items.filter(x => x[lang]);
  const it = R.pick(items); const w = it[lang];
  const others = R.shuffle(items.filter(x => x !== it));
  let modes = p.modes || ['picToWord', 'wordToPic', 'listen'].concat(lvl >= 2 ? ['first', 'missing', 'matchPic'] : []).concat(lvl >= 3 ? ['spell', 'spell', 'translate'] : []);
  if (items.length < 3) modes = ['spell'];
  const m = R.pick(modes);
  const k = lvl >= 2 ? 4 : 3;
  if (m === 'picToWord') { const o = R.shuffle([w, ...others.slice(0, k - 1).map(x => x[lang])]); return G.mcq(lvl, { lang, q: 'what', e: it.e, options: o, answer: o.indexOf(w), keep: true }); }
  if (m === 'wordToPic') { const o = R.shuffle([it.e, ...others.slice(0, k - 1).map(x => x.e)]); return G.mcq(lvl, { lang, q: 'where', qx: w, audio: w, options: o, answer: o.indexOf(it.e), keep: true, explain: `${w} ${it.e}` }); }
  if (m === 'listen') return G.listenPick(lvl, { lang, w, e: it.e, others: others.map(x => x.e) });
  if (m === 'first') return G.firstLetter(lvl, { lang, w, e: it.e });
  if (m === 'missing') return G.missingLetter(lvl, { lang, w, e: it.e });
  if (m === 'spell') return G.spellWord(lvl, { lang, w, e: it.e });
  if (m === 'matchPic') return G.matchPairs(lvl, { lang, pic: 1, pairs: R.sample(items, Math.min(4, items.length)).map(x => [x[lang], x.e]) });
  const other = lang === 'ar' ? R.pick(['fr', 'en']) : 'ar';
  const set = R.sample(items.filter(x => x[other]), Math.min(4, items.length));
  if (set.length < 2) return G.spellWord(lvl, { lang, w, e: it.e });
  return G.matchPairs(lvl, { lang, pairs: set.map(x => [x[lang], x[other]]) });
};
G.sentences = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const list = p.list.map(s => s.trim()).filter(Boolean);
  const short = list.filter(s => s.split(/\s+/).length <= (lvl === 1 ? 4 : 6));
  const s = R.pick(short.length ? short : list);
  if (lvl >= 2 && R.chance(.45)) {
    const ws = s.split(/\s+/); const i = R.int(0, ws.length - 1); const ans = ws[i];
    const pool = [...new Set(list.join(' ').split(/\s+/))].filter(x => x !== ans && x.length > 1);
    const opts = R.shuffle([ans, ...R.sample(pool, 2)]);
    return G.mcq(lvl, { lang, q: 'fill', text: ws.map((x, j) => j === i ? '___' : x).join(' '), options: opts, answer: opts.indexOf(ans), keep: true, explain: s });
  }
  return G.orderWords(lvl, { lang, sentence: s });
};
Object.assign(SKILL_NAMES, { mcq: 'سُؤَالُ اخْتِيَار', tf: 'صَحِيح / خَطَأ', matchPairs: 'رَبْط', orderWords: 'تَرْتِيبُ جُمْلَة', spellWord: 'تَرْكِيبُ كَلِمَة', firstLetter: 'الْحَرْفُ الْأَوَّل', missingLetter: 'الْحَرْفُ النَّاقِص', listenPick: 'اسْتِمَاع', vocab: 'الْمُفْرَدَات', sentences: 'الْجُمَل' });

/* ============================================================
   الحزم (المحتوى): مدمجة + مستوردة مِنْ ملفات الكتب
   ============================================================ */
const PKEY = 'riyadiyati_packs';
let IMPORTED = []; try { IMPORTED = JSON.parse(localStorage.getItem(PKEY) || '[]'); } catch (e) { }
const savePacks = () => { try { localStorage.setItem(PKEY, JSON.stringify(IMPORTED)); return true; } catch (e) { return false; } };
const allPacks = () => { const all = [...(window.BUILTIN_PACKS || []), ...(window.BOOK_PACKS || [])].filter(b => !IMPORTED.some(i => i.id === b.id)).concat(IMPORTED); return all.filter(p => !(p.demo && p.units?.length && all.some(q => q !== p && !q.demo && q.subject === p.subject && q.units?.length))); };
const SUBJ = {
  math: { n: 'الرِّيَاضِيَّات', ic: '🧮', c: '#ff7a45', lang: 'ar' }, ar: { n: 'اللُّغَةُ الْعَرَبِيَّة', ic: '📖', c: '#22b573', lang: 'ar' },
  fr: { n: 'Français', sub: 'اللُّغَةُ الْفَرَنْسِيَّة', ic: '🇫🇷', c: '#3d8bfd', lang: 'fr' }, en: { n: 'English', sub: 'اللُّغَةُ الْإِنْجْلِيزِيَّة', ic: '🇬🇧', c: '#8e6cff', lang: 'en' },
  sci: { n: 'التَّرْبِيَةُ الْعِلْمِيَّة', ic: '🔬', c: '#13b5b1', lang: 'ar' }, isl: { n: 'التَّرْبِيَةُ الْإِسْلَامِيَّة', ic: '🕌', c: '#2fa36b', lang: 'ar' },
  civ: { n: 'التَّرْبِيَةُ الْمَدَنِيَّة', ic: '🤝', c: '#ff6fae', lang: 'ar' }, hist: { n: 'التَّارِيخ وَالْجُغْرَافِيَا', ic: '🗺️', c: '#c98b5a', lang: 'ar' },
};
function unitLesson(pk, u) {
  const lang = u.lang || pk.lang || SUBJ[pk.subject]?.lang || 'ar';
  const L = { id: 'pk:' + pk.id + ':' + u.id, t: u.title, sheetLabel: pk.short || pk.title, back: () => Unit(pk, u), c: SUBJ[pk.subject]?.c };
  L.sheet = (u.exercises || []).map(({ type, ...x }) => [type, Object.assign({ lang }, x)]).filter(([k]) => G[k]);
  L.genQueue = () => {
    const pool = [];
    if (u.vocab?.length >= 3) pool.push({ k: 'vocab', p: { lang, items: u.vocab, modes: u.modes } }, { k: 'vocab', p: { lang, items: u.vocab, modes: u.modes } }, { k: 'vocab', p: { lang, items: u.vocab, modes: u.modes } });
    if (u.sentences?.length) pool.push({ k: 'sentences', p: { lang, list: u.sentences } }, { k: 'sentences', p: { lang, list: u.sentences } });
    (u.gen || []).forEach(g => pool.push({ k: g.kind, p: g.p }));
    L.sheet.forEach(([k, p]) => { if (['mcq', 'tf', 'matchPairs', 'orderWords', 'spellWord'].includes(k)) pool.push({ k, p, fixed: true }); });
    if (!pool.length) return L.sheet.map(([k, p]) => ({ k, p, fixed: true }));
    return Array.from({ length: 8 }, (_, i) => pool[i < pool.length ? i : R.int(0, pool.length - 1)]).sort(() => Math.random() - .5);
  };
  return L;
}
function packUnitCards(subject) {
  const ps = allPacks().filter(p => p.subject === subject && !p.hub);
  return ps.flatMap(pk => (pk.units || []).map((u, i) => h('button', { class: 'lcard', style: `--c:${SUBJ[subject]?.c || '#888'}`, onclick: () => Unit(pk, u) },
    h('span', { class: 'num' }, (pk.short || 'الْوَحْدَةُ') + ' ' + (i + 1)), h('span', { class: 'ic emo' }, u.ic || SUBJ[subject]?.ic || '📘'), h('b', { dir: 'auto' }, u.title),
    h('span', { class: 'st', style: `color:${SUBJ[subject]?.c}` }, starsTxt(S.lessons[unitLesson(pk, u).id]?.best || 0)))));
}
function Subject(id) {
  const m = SUBJ[id]; const ps = allPacks().filter(p => p.subject === id);
  screen(topBar(m.n, Home),
    h('div', { class: 'hero', style: `background:linear-gradient(135deg,${m.c},#2b2340)` }, h('span', { class: 'mascot emo' }, m.ic), h('h1', null, m.n), h('p', null, m.sub || 'السَّنَةُ الْأُولَى ابْتِدَائِي'),
      h('div', { class: 'stats' }, ps.map(p => h('span', null, '📘 ' + p.title)))),
    ps.some(p => p.demo) ? h('div', { class: 'aid', style: 'text-align:right;margin-bottom:12px' }, '📌 هَذَا مُحْتَوًى تَمْهِيدِيّ. أَرْسِلْ صَفَحَاتِ الْكِتَابِ الْمَدْرَسِيِّ إِلَى Claude لِيُوَلِّدَ تَمَارِينَ الْكِتَابِ نَفْسِهَا ثُمَّ اسْتَوْرِدْهَا.') : null,
    h('div', { class: 'grid' }, packUnitCards(id),
      storiesOf(id).length ? h('button', { class: 'lcard wide', style: '--c:#ffc531', onclick: () => Stories(id) }, h('span', { class: 'ic emo' }, '📚'), h('div', null, h('b', null, 'قِصَص'), h('br'), h('small', null, storiesOf(id).length + ' قِصَص بِثَلَاثِ لُغَات'))) : null));
}
function Unit(pk, u) {
  const L = unitLesson(pk, u); const c = SUBJ[pk.subject]?.c || '#888';
  const sts = (pk.stories || []).filter(s => !s.unit || s.unit === u.id);
  screen(topBar(u.title, () => pk.hub ? LabHome() : pk.subject === 'math' ? MathHome() : Subject(pk.subject)),
    h('div', { class: 'panel', style: `border-top:7px solid ${c}` }, h('div', { style: 'display:flex;gap:10px;align-items:center' }, h('span', { class: 'emo', style: 'font-size:44px' }, u.ic || '📘'), h('div', null, h('b', { dir: 'auto' }, u.title), h('div', { class: 'note' }, pk.title + (u.pages ? ' · ص ' + u.pages : '')), u.link ? h('div', { class: 'note' }, '🔗 يَرْتَبِطُ بِدَرْسِ: ' + u.link) : null)),
      u.goals?.length ? [h('b', { style: 'display:block;margin-top:8px' }, '🎯 الْأَهْدَافُ التَّعْلِيمِيَّة:'), h('ul', { class: 'goals' }, u.goals.map(g => h('li', { dir: 'auto' }, g)))] : null,
      u.vocab?.length ? h('div', { class: 'chips', style: 'margin-top:8px' }, u.vocab.slice(0, 12).map(v => h('button', { class: 'chip', onclick: () => speak(v[L.sheet[0]?.[1].lang || pk.lang || 'ar'] || v.ar, pk.lang || 'ar') }, h('span', { class: 'emo' }, v.e), ' ', v[pk.lang || 'ar']))) : null),
    ...[].concat(u.demo || []).filter(d => typeof DEMOS !== 'undefined' && DEMOS[d]).map(d => h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ffc531,#ff9a3c)', onclick: () => Demo(d, () => Unit(pk, u)) }, h('span', { class: 'ic emo' }, '👀'), h('span', null, 'مِثَالٌ مَحْلُولٌ خُطْوَةً بِخُطْوَة', h('small', null, 'شَاهِدْ وَاسْمَعْ قَبْلَ أَنْ تَتَدَرَّب')))),
    L.sheet.length ? h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ff9a5a,#ff6f61)', onclick: () => startSession({ mode: 'sheet', lesson: L }) }, h('span', { class: 'ic emo' }, '📘'), h('span', null, 'تَمَارِينُ الْكِتَاب', h('small', null, L.sheet.length + ' تَمَارِين كَمَا فِي الْكِتَابِ الْمَدْرَسِيّ'))) : null,
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: () => startSession({ mode: 'practice', lesson: L }) }, h('span', { class: 'ic emo' }, '🔁'), h('span', null, 'تَمَارِينُ مُمَاثِلَة', h('small', null, 'تَوْلِيدٌ تِلْقَائِيٌّ لَا يَنْتَهِي، يَتَكَيَّفُ مَعَ مُسْتَوَى الطِّفْل'))),
    sts.length ? h('div', { class: 'panel' }, h('b', null, '📚 قِصَصُ الْوَحْدَة'), sts.map(s => storyRow(s, () => Unit(pk, u)))) : null);
}

/* ============================================================
   القصص بثلاث لغات + مُولّد قصص مماثلة
   ============================================================ */
const storiesOf = subj => allPacks().filter(p => !subj || p.subject === subj || subj === 'all').flatMap(p => p.stories || []);
function storyRow(s, back) { return h('button', { class: 'skill', style: 'width:100%;text-align:right', onclick: () => Story(s, back) }, h('span', { class: 'emo', style: 'font-size:36px' }, s.cover || '📖'), h('div', { style: 'flex:1' }, h('b', null, s.title.ar), h('div', { class: 'note', dir: 'ltr', style: 'text-align:right' }, [s.title.fr, s.title.en].filter(Boolean).join(' · '))), h('span', { class: 'pill' }, S.lessons['story:' + s.id]?.best ? starsTxt(S.lessons['story:' + s.id].best) : '▶')); }
function Stories(subj) {
  const list = storiesOf(subj || 'all');
  screen(topBar('الْقِصَص 📚', Home),
    h('div', { class: 'hero', style: 'background:linear-gradient(135deg,#8e6cff,#ff6fae)' }, h('span', { class: 'mascot emo' }, '📚'), h('h1', null, 'قِصَصٌ بِثَلَاثِ لُغَات'), h('p', null, 'الْعَرَبِيَّة · Français · English — اقْرَأْ، اسْتَمِعْ، ثُمَّ أَجِبْ عَنِ الْأَسْئِلَة')),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ffb23f,#ff7a45)', onclick: () => Story(genStory(), () => Stories(subj)) }, h('span', { class: 'ic emo' }, '🎲'), h('span', null, 'قِصَّةٌ جَدِيدَة', h('small', null, 'قِصَّةٌ مُمَاثِلَةٌ مُوَلَّدَةٌ تِلْقَائِيًّا فِيهَا عَدٌّ وَحِسَاب'))),
    h('div', { class: 'panel' }, list.map(s => storyRow(s, () => Stories(subj)))));
}
function Story(s, back) {
  let pg = 0, lang = S.storyLang || 'ar';
  const avail = ['ar', 'fr', 'en'].filter(l => s.pages.every(p => p[l]));
  if (!avail.includes(lang) && lang !== 'all') lang = avail[0];
  const render = () => {
    const P = s.pages[pg]; const last = pg === s.pages.length - 1;
    const tabs = h('div', { class: 'row', style: 'gap:6px;margin-bottom:10px' }, [...avail.map(l => [l, { ar: 'عَرَبِيّ', fr: 'FR', en: 'EN' }[l]]), ['all', '3 لُغَات']].map(([l, t]) => h('button', { class: 'chip', style: l === lang ? 'background:var(--ink);color:#fff' : '', onclick: () => { lang = l; S.storyLang = l; save(); render(); } }, t)));
    const texts = (lang === 'all' ? avail : [lang]).map(l => h('div', { class: 'story', dir: l === 'ar' ? 'rtl' : 'ltr', style: `display:flex;gap:8px;align-items:flex-start;margin-top:8px;${l === 'ar' ? '' : 'text-align:left'};font-size:${lang === 'all' ? 19 : 23}px` }, h('div', { style: 'flex:1' }, P[l]), h('button', { class: 'say', onclick: () => speak(P[l], l) }, '🔊')));
    screen(topBar(s.title.ar, back, h('span', { class: 'pill' }, (pg + 1) + ' / ' + s.pages.length)), tabs,
      h('div', { class: 'area', style: 'text-align:center' }, h('div', { class: 'emo', style: 'font-size:76px;line-height:1.3;letter-spacing:4px;padding:10px 0' }, P.e || s.cover), texts),
      h('div', { class: 'row', style: 'margin-top:14px;flex-wrap:nowrap' },
        h('button', { class: 'act ghost', disabled: pg === 0 ? '' : null, onclick: () => { pg--; render(); } }, '→'),
        last ? h('button', { class: 'act green', onclick: () => storyQuiz(s, lang === 'all' ? 'ar' : lang, back) }, s.quiz?.length ? 'الْأَسْئِلَة 🧠' : 'النِّهَايَة ⭐') : h('button', { class: 'act', onclick: () => { pg++; render(); } }, 'التَّالِي ⬅')));
    later(() => speak(P[lang === 'all' ? 'ar' : lang], lang === 'all' ? 'ar' : lang), 300);
  };
  render();
}
function storyQuiz(s, lang, back) {
  if (!s.quiz?.length) { S.stars++; save(); confetti(); return back(); }
  const L = { id: 'story:' + s.id, t: s.title[lang] || s.title.ar, sheetLabel: '📚 ' + (s.title[lang] || s.title.ar), back,
    sheet: s.quiz.map(q => ['mcq', { lang, q: q.q[lang] || q.q.ar, options: (q.options[lang] || q.options.ar).map(String), answer: q.answer, e: q.e }]) };
  if (s.gen) L.genQueue = () => { const n = genStory(); return n.quiz.map(q => ({ k: 'mcq', p: { lang, q: q.q[lang], options: q.options[lang].map(String), answer: q.answer }, fixed: true })); };
  startSession({ mode: 'sheet', lesson: L });
}
const SG = {
  chars: [{ e: '🐰', ar: 'أَرْنُوب', fr: 'Lapinou', en: 'Bunny' }, { e: '🐻', ar: 'دُبْدُوب', fr: 'Nounours', en: 'Teddy' }, { e: '🦔', ar: 'قُنْفُذ', fr: 'Hérisson', en: 'Hedgy' }, { e: '🐿️', ar: 'سِنْجَاب', fr: 'Écureuil', en: 'Squirrel' }, { e: '🐭', ar: 'فَأْرُوب', fr: 'Souriceau', en: 'Mousy' }],
  items: [{ e: '🥕', s: 'جَزَرَة', pl: 'جَزَرَات', fr: 'carottes', en: 'carrots', food: 1 }, { e: '🍎', s: 'تُفَّاحَة', pl: 'تُفَّاحَات', fr: 'pommes', en: 'apples', food: 1 }, { e: '🍓', s: 'حَبَّة فَرَاوِلَة', pl: 'حَبَّات فَرَاوِلَة', fr: 'fraises', en: 'strawberries', food: 1 }, { e: '🌸', s: 'زَهْرَة', pl: 'زَهْرَات', fr: 'fleurs', en: 'flowers' }, { e: '🍄', s: 'فِطْرَة', pl: 'فِطْرَات', fr: 'champignons', en: 'mushrooms' }],
  places: [{ e: '🌳', ar: 'الْغَابَة', fr: 'à la forêt', en: 'to the forest' }, { e: '🌻', ar: 'الْحَدِيقَة', fr: 'au jardin', en: 'to the garden' }, { e: '🌾', ar: 'الْحَقْل', fr: 'aux champs', en: 'to the field' }],
};
function genStory() {
  const ch = R.pick(SG.chars), pl = R.pick(SG.places), sub = R.chance(.45);
  const it = R.pick(SG.items.filter(x => !sub || x.food));
  const a = sub ? R.int(6, 10) : R.int(3, 7), b = sub ? R.int(2, a - 3) : R.int(3, 10 - a), c = sub ? a - b : a + b;
  const N = n => n <= 10 ? it.pl : it.s; const rep = n => it.e.repeat(Math.min(n, 10));
  const fem = ['carottes', 'pommes', 'fraises', 'fleurs'].includes(it.fr);
  const pages = [
    { e: ch.e + pl.e, ar: `ذَهَبَ ${ch.ar} إِلَى ${pl.ar}.`, fr: `${ch.fr} va ${pl.fr}.`, en: `${ch.en} goes ${pl.en}.` },
    { e: rep(a), ar: `وَجَدَ ${a} ${N(a)}.`, fr: `Il trouve ${a} ${it.fr}.`, en: `He finds ${a} ${it.en}.` },
    sub ? { e: ch.e + '😋', ar: `فِي الطَّرِيقِ أَكَلَ ${b} مِنْهَا.`, fr: `En chemin, il en mange ${b}.`, en: `On the way, he eats ${b} of them.` }
      : { e: rep(b), ar: `ثُمَّ وَجَدَ ${b} ${N(b)} أُخْرَى.`, fr: `Puis il trouve ${b} autres ${it.fr}.`, en: `Then he finds ${b} more ${it.en}.` },
    { e: ch.e + '🧺🏠', ar: sub ? `رَجَعَ ${ch.ar} إِلَى الْبَيْتِ بِمَا بَقِيَ فِي سَلَّتِهِ.` : `وَضَعَهَا كُلَّهَا فِي سَلَّتِهِ وَرَجَعَ إِلَى الْبَيْتِ سَعِيدًا.`, fr: sub ? `Il rentre à la maison avec le reste.` : `Il met tout dans son panier et rentre content.`, en: sub ? `He goes home with the rest.` : `He puts them all in his basket and goes home happy.` },
  ];
  const nums = R.shuffle([c, c + 1, c - 1]);
  const objs = R.shuffle([it, ...R.sample(SG.items.filter(x => x !== it), 2)]);
  const T = o => ({ ar: o, fr: o, en: o });
  return {
    id: 'gen', gen: 1, cover: ch.e, title: { ar: `${ch.ar} فِي ${pl.ar}`, fr: `${ch.fr} et les ${it.fr}`, en: `${ch.en} and the ${it.en}` }, pages,
    quiz: [
      { q: sub ? { ar: `كَمْ ${it.s} بَقِيَ مَعَ ${ch.ar}؟`, fr: `Combien de ${it.fr} reste-t-il à ${ch.fr} ?`, en: `How many ${it.en} does ${ch.en} have left?` } : { ar: `كَمْ ${it.s} وَجَدَ ${ch.ar} فِي الْمَجْمُوع؟`, fr: `Combien de ${it.fr} ${ch.fr} a-t-il trouvé${fem ? 'es' : 's'} en tout ?`, en: `How many ${it.en} did ${ch.en} find in all?` }, options: T(nums), answer: nums.indexOf(c) },
      { q: { ar: `إِلَى أَيْنَ ذَهَبَ ${ch.ar}؟`, fr: `Où va ${ch.fr} ?`, en: `Where does ${ch.en} go?` }, options: { ar: SG.places.map(x => x.ar), fr: SG.places.map(x => x.fr), en: SG.places.map(x => x.en) }, answer: SG.places.indexOf(pl) },
      { q: { ar: `مَاذَا وَجَدَ ${ch.ar}؟`, fr: `Qu'est-ce que ${ch.fr} trouve ?`, en: `What does ${ch.en} find?` }, options: T(objs.map(x => x.e)), answer: objs.indexOf(it) },
    ]
  };
}

/* ============================================================
   استيراد محتوى الكتب
   ============================================================ */
function validPack(p) { return p && typeof p === 'object' && p.id && p.title && p.subject && (Array.isArray(p.units) || Array.isArray(p.stories)); }
function Library() {
  const fileIn = h('input', { type: 'file', accept: '.json,application/json,text/plain,*/*', style: 'display:none', multiple: '' });
  const msg = h('div');
  fileIn.onchange = async () => {
    let ok = 0, bad = 0;
    for (const f of fileIn.files) { try { let d = JSON.parse(await f.text()); (Array.isArray(d) ? d : [d]).forEach(p => { if (validPack(p)) { IMPORTED = IMPORTED.filter(x => x.id !== p.id); IMPORTED.push(p); ok++; } else bad++; }); } catch (e) { bad++; } }
    const stored = savePacks();
    msg.replaceChildren(h('div', { class: 'feedback show ' + (ok && stored ? 'ok' : 'bad') }, h('span', { class: 'fx emo' }, ok && stored ? '✅' : '⚠️'), h('div', null, ok && stored ? `تَمَّ إِضَافَةُ ${ok} كِتَاب/مُحْتَوَى` : 'الْمَلَفُّ غَيْرُ صَالِح', bad ? h('small', null, bad + ' مَلَفّ لَمْ يُقْرَأ') : null)));
    if (ok && stored) { sfx.win(); later(Library, 1400); }
  };
  const list = allPacks();
  screen(topBar('مَكْتَبَةُ الْكُتُب 📥', Home),
    h('div', { class: 'panel' }, h('b', null, '📘 كَيْفَ أُضِيفُ كِتَابًا مَدْرَسِيًّا؟'), h('ol', { class: 'goals' },
      h('li', null, 'صَوِّرِ الْكِتَابَ أَوْ أَرْسِلْ مَلَفَّ PDF إِلَى Claude فِي الْمُحَادَثَة، وَاذْكُرِ الْمَادَّةَ وَالسَّنَة.'),
      h('li', null, 'يُحَوِّلُ Claude الدُّرُوسَ إِلَى مَلَفِّ مُحْتَوَى ‎.json‎: تَمَارِينُ الْكِتَاب + مُفْرَدَات + جُمَل + قِصَص بِثَلَاثِ لُغَات.'),
      h('li', null, 'حَمِّلِ الْمَلَفَّ، ثُمَّ اضْغَطْ «اسْتِيرَاد» هُنَا وَاخْتَرْهُ. لَا حَاجَةَ لِإِعَادَةِ تَثْبِيتِ التَّطْبِيق.')),
      h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#3d8bfd,#8e6cff);margin-top:10px', onclick: () => fileIn.click() }, h('span', { class: 'ic emo' }, '📥'), h('span', null, 'اسْتِيرَادُ مَلَفِّ مُحْتَوَى', h('small', null, 'مَلَفّ ‎.json‎ مِنْ Claude'))), fileIn, msg),
    h('div', { class: 'panel' }, h('b', null, '📚 الْمُحْتَوَى الْمُثَبَّت'), list.map(p => h('div', { class: 'skill' }, h('span', { class: 'emo', style: 'font-size:28px' }, SUBJ[p.subject]?.ic || '📘'), h('div', { style: 'flex:1' }, h('b', { dir: 'auto' }, p.title), h('div', { class: 'note' }, `${(p.units || []).length} وَحَدَات · ${(p.stories || []).length} قِصَص` + (p.demo ? ' · تَمْهِيدِيّ' : ''))),
      IMPORTED.includes(p) ? h('button', { class: 'chip', style: 'color:var(--bad)', onclick: () => askYes('حَذْفُ «' + p.title + '»؟', () => { IMPORTED = IMPORTED.filter(x => x !== p); savePacks(); Library(); }) }, '🗑️') : h('span', { class: 'chip' }, 'مُدْمَج')))));
}

/* ============================================================
   الصفحة الرئيسية الجديدة
   ============================================================ */
function Home() {
  const hello = S.name ? `مَرْحَبًا يَا ${S.name}!` : 'مَرْحَبًا يَا بَطَلْ!';
  const subs = ['math', ...Object.keys(SUBJ).filter(k => k !== 'math' && allPacks().some(p => p.subject === k && p.units?.length))];
  const card = (k) => { const m = SUBJ[k]; const n = k === 'math' ? LESSONS.length + allPacks().filter(p => p.subject === 'math').reduce((a, p) => a + (p.units || []).length, 0) : allPacks().filter(p => p.subject === k).reduce((a, p) => a + (p.units || []).length, 0);
    return h('button', { class: 'lcard', style: `--c:${m.c};min-height:140px`, onclick: () => k === 'math' ? MathHome() : Subject(k) }, h('span', { class: 'ic emo', style: 'font-size:44px' }, m.ic), h('b', { style: 'font-size:20px' }, m.n), h('small', null, (m.sub ? m.sub + ' · ' : '') + n + ' دُرُوس')); };
  screen(
    topBar('رِيَاضِيَّاتِي وَأَكْثَر 🎒', null, h('button', { class: 'icon-btn', onclick: Settings, 'aria-label': 'الْإِعْدَادَاتِ' }, '⚙️')),
    h('div', { class: 'hero' }, h('span', { class: 'mascot emo' }, '🦉'), h('h1', null, hello), h('p', null, 'تَعَلَّمْ وَالْعَبْ: الرِّيَاضِيَّات، الْعَرَبِيَّة، الْفَرَنْسِيَّة، الْإِنْجْلِيزِيَّة وَالْقِصَص'),
      h('div', { class: 'stats' }, h('span', null, '⭐ ' + S.stars + ' نَجْمَة'), h('span', null, '📚 ' + allPacks().length + ' كُتُب'))),
    h('div', { class: 'grid' }, subs.map(card),
      h('button', { class: 'lcard wide', style: '--c:#ff6fae;background:linear-gradient(135deg,#fff0f7,#fff)', onclick: () => Stories() }, h('span', { class: 'ic emo' }, '📚'), h('div', null, h('b', null, 'الْقِصَصُ بِثَلَاثِ لُغَات'), h('br'), h('small', null, 'الْعَرَبِيَّة · Français · English — مَعَ قِصَصٍ جَدِيدَةٍ تُوَلَّدُ تِلْقَائِيًّا'))),
      h('button', { class: 'lcard wide', style: '--c:#3d8bfd', onclick: Library }, h('span', { class: 'ic emo' }, '📥'), h('div', null, h('b', null, 'إِضَافَةُ كِتَابٍ مَدْرَسِيّ'), h('br'), h('small', null, 'اسْتَوْرِدْ تَمَارِينَ الْكُتُبِ الَّتِي يُوَلِّدُهَا Claude'))),
      h('button', { class: 'lcard wide', style: '--c:#6b6385', onclick: Parents }, h('span', { class: 'ic emo' }, '👨‍👩‍👧'), h('div', null, h('b', null, 'رُكْنُ الْأَوْلِيَاءِ وَالْمُعَلِّم'), h('br'), h('small', null, 'تَتَبُّعُ التَّقَدُّمِ وَنِقَاطِ الْقُوَّةِ وَالضَّعْف')))));
  if (!S.name && !S.asked) { S.asked = 1; save(); later(askName, 400); }
}
Home();
