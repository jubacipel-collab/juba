'use strict';
/* ============================================================
   « My English ABC » – starter English for 1st grade
   Follows the order of a starter syllabus: one letter + one expression per lesson
   (letters, phonics, greetings, toys, numbers, colors, shapes, body, actions).
   Words and sentences are original; pictures are emoji.
   ============================================================ */
(() => {
RATE_DEF.en = .6;
document.head.append(h('style', null, `
.enp{direction:ltr;text-align:left}.enp .ar{direction:rtl;text-align:right;font-weight:600;color:#6b6385;font-size:15px;margin-top:2px}
.sent{direction:ltr;text-align:left;font-size:27px;line-height:1.7;font-weight:700;display:flex;flex-wrap:wrap;gap:4px 8px;justify-content:center;margin:8px 0}
.sent .w{padding:0 4px;border-radius:8px;cursor:pointer;border:0;background:none;font:inherit;color:inherit}
.sent .w.on{background:#ffe27a}.sent .w.ok{background:#bff0d6}.sent .w.bad{background:#ffd6dc}
.txt{direction:ltr;text-align:left;font-size:21px;line-height:1.75;background:#fffaf0;border:3px solid #f0e3cf;border-radius:18px;padding:12px 14px}
.txt p{margin:4px 0;display:flex;gap:8px;align-items:flex-start}.txt p span{flex:1}.txt .say{flex:none;width:38px;height:38px;font-size:18px}
.rd-sec{margin:12px 0 4px;font-weight:800;color:#6b6385}
.rd-grid{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr}
.rd-grid button{font-size:24px;font-weight:800;padding:8px 12px;min-width:62px;border-radius:14px;border:3px solid var(--line);background:#fff;box-shadow:0 3px 0 var(--line)}
.rd-grid button .emo{font-size:34px;display:block}.rd-grid button small{display:block;font-size:15px}
.rd-grid button:active{transform:translateY(3px);box-shadow:none}
.hl{color:#ef4b5f}
.duo{display:flex;gap:10px;align-items:flex-start;direction:ltr;margin:8px 0}
.duo .who{font-size:40px}.duo .bub{background:#fff;border:3px solid #8e6cff;border-radius:18px 18px 18px 4px;padding:8px 14px;font-weight:800;font-size:22px;text-align:left}
.duo.r{flex-direction:row-reverse}.duo.r .bub{border-color:#22b573;border-radius:18px 18px 4px 18px}
.speedbar{display:flex;gap:6px;justify-content:center;margin:6px 0}.speedbar button{font-size:15px}
.dots{font-size:44px;text-align:center;letter-spacing:6px;line-height:1.3;direction:ltr}
.swatch{width:110px;height:110px;border-radius:50%;margin:8px auto;border:4px solid #fff;box-shadow:0 4px 12px #0002}
`));

/* ---------- helpers ---------- */
const enP = (en, ar) => h('div', { class: 'enp' }, en, ar ? h('div', { class: 'ar' }, ar) : null);
// British English: every phrase of the app is recorded (en-GB voice); unknown pieces (a child's name…) use the phone's voice.
const ESND = window.EN_SND || {}; let eA = null, eSeq = 0;
const enKey0 = x => String(x).replace(/[0-9#*]\uFE0F?\u20e3/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF\u3030\uFE0F\u200d\u20e3]/gu, '').replace(/[«»"]/g, ' ').replace(/\s+/g, ' ').trim().replace(/[.!]+$/, '').trim().toLowerCase();
const enKey = x => { let k = enKey0(x); let m; if ((m = k.match(/^([a-z])\1$/))) k = m[1]; else if ((m = k.match(/^\d+ ([a-z]+)$/))) k = m[1]; return k; };
const enPieces = t => String(t).replace(/[←=]/g, ',').replace(/[0-9#*]\uFE0F?\u20e3/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF\u3030\uFE0F\u200d\u20e3]/gu, '').replace(/[←=]/g, ',').replace(/،/g, ',').replace(/[—–]/g, ',').split(/\s*[,:;]\s*|(?<=[.!?])\s+/).map(x => x.trim()).flatMap(x => /^([a-z]\s+)+[a-z]$/i.test(x) ? x.split(/\s+/) : [x]).filter(x => /[a-z0-9]/i.test(x));
function enClip(k, then) {
  const f = ESND[k]; if (!f || !S.voice) return false;
  { const r = Math.max(.8, Math.min(1.25, rateOf('en') / .6)); let done = false; const fin = () => { if (done) return; done = true; then && then(); };
    if (nativeClip(f, r, () => later(fin, 120))) { later(fin, 7000); return true; } }
  try { if (eA) { eA.onended = null; eA.pause(); } const a = eA = new Audio((window.EN_SNDDATA && EN_SNDDATA[f]) || 'snd/' + f); a.playbackRate = Math.max(.8, Math.min(1.25, rateOf('en') / .6));
    let done = false; const fin = () => { if (done) return; done = true; then && then(); }; a.onended = () => later(fin, 120); later(fin, 6000);
    const pr = a.play(); if (pr && pr.catch) pr.catch(() => { done = true; _enTts(k, then); }); return true; } catch (e) { return false; }
}
const _enSpeak0 = speak;
function _enTts(x, then) { _enSpeak0(x, 'en'); if (then) later(then, (350 + x.length * 75) / Math.max(.5, rateOf('en') / .6)); }
speak = (t, lang) => {
  if (lang !== 'en') return _enSpeak0(t, lang);
  const my = ++eSeq; const whole = enKey(t);
  if (!S.voice || !whole) return;
  if (ESND[whole]) { enClip(whole); return; }
  const parts = enPieces(t); let i = 0;
  const next = () => { if (my !== eSeq || i >= parts.length) return; const x = parts[i++]; const k = enKey(x); if (ESND[k] && enClip(k, next)) return; _enTts(x, next); };
  next();
};
window.enKey = enKey; window.enPieces = enPieces;
const enSay = t => speak(t, 'en');
const wordsOf = s => String(s).split(/\s+/).filter(Boolean);
const clean = w => w.replace(/[.,!?;:"]/g, '');
const emoBig = e => h('div', { class: 'emo', style: 'font-size:84px;text-align:center;line-height:1.2' }, e);
const bigSay = (t, label = '🔊') => h('button', { class: 'act', style: 'flex:none;width:130px;font-size:40px;margin:6px auto;display:block', onclick: () => enSay(t) }, label);
function choiceEx({ en, ar, say, top, opts, ans, explain, size = 22 }) {
  const order = R.shuffle([...new Set(opts.map(String))].map(o => ({ o, ok: o === String(ans) })));
  return {
    lang: 'en', sayLang: 'en', prompt: enP(en, ar), say: say || en, noCheck: true,
    build(area, ui) {
      top && top(area, ui);
      const bs = order.map(({ o, ok }) => { const em = isEmoji(o); const b = h('button', { class: 'choice', dir: 'ltr', style: em ? 'min-width:84px' : `font-size:${size}px` }, em ? h('span', { class: 'emo', style: 'font-size:42px' }, o) : o);
        b.onclick = () => { if (ui.locked) return; b.classList.add(ok ? 'ok' : 'bad'); if (!ok) b.disabled = true; if (!em) enSay(o); ui.report(ok); }; return b; });
      area.append(h('div', { class: 'row', style: 'margin-top:12px', dir: 'ltr' }, bs));
      return { showAnswer() { bs[order.findIndex(x => x.ok)]?.classList.add('ok'); }, explain: explain || String(ans) };
    }
  };
}
function karaoke(el, text) {
  enSay(text); const ws = [...el.querySelectorAll('.w')]; const rate = rateOf('en'); let t = 0;
  ws.forEach(w => { const d = (220 + clean(w.textContent).length * 85) / rate; later(() => { ws.forEach(x => x.classList.remove('on')); w.classList.add('on'); }, t); t += d; });
  later(() => ws.forEach(x => x.classList.remove('on')), t + 300);
}
function sentNode(s, onWord) { const box = h('div', { class: 'sent' }); wordsOf(s).forEach(w => { const b = h('button', { class: 'w' }, w); b.onclick = () => onWord ? onWord(b, w) : enSay(clean(w)); box.append(b); }); return box; }
function textBox(lines) { return h('div', { class: 'txt' }, lines.map(l => h('p', null, h('span', null, l), h('button', { class: 'say', onclick: () => enSay(l) }, '🔊')))); }
const art = w => /^[aeiou]/i.test(w) ? 'an' : 'a';

/* ---------- data ---------- */
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const COLORS = [['red', '#ef3b3b'], ['blue', '#2f7bff'], ['yellow', '#ffd21f'], ['green', '#25b45a'], ['orange', '#ff8a1f'], ['purple', '#8e4ad8'], ['pink', '#ff7fbf'], ['brown', '#8b5a2b'], ['black', '#222'], ['white', '#fff']];
const SHAPES = [['circle', '<circle cx="50" cy="50" r="40"/>'], ['square', '<rect x="12" y="12" width="76" height="76"/>'], ['triangle', '<polygon points="50,8 92,88 8,88"/>'], ['rectangle', '<rect x="4" y="26" width="92" height="48"/>'], ['star', '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>'], ['heart', '<path d="M50 88 L12 50 A20 20 0 0 1 50 22 A20 20 0 0 1 88 50 Z"/>'], ['diamond', '<polygon points="50,4 92,50 50,96 8,50"/>'], ['oval', '<ellipse cx="50" cy="50" rx="44" ry="30"/>']];
const shapeSvg = (d, c = '#8e6cff') => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 100 100'); s.setAttribute('width', '120'); s.setAttribute('height', '120'); s.innerHTML = `<g fill="${c}" stroke="#2b2340" stroke-width="3">${d}</g>`; s.style.display = 'block'; s.style.margin = '6px auto'; return s; };
const TOYS = [['book', '📕'], ['balloon', '🎈'], ['ball', '⚽'], ['car', '🚗'], ['bicycle', '🚲'], ['kite', '🎏'], ['teddy bear', '🧸'], ['train', '🚆'], ['robot', '🤖'], ['drum', '🥁']].filter((x, i, a) => a.findIndex(y => y[1] === x[1]) === i);
const ANIMALS = [['dog', '🐶'], ['cat', '🐱'], ['cow', '🐄'], ['duck', '🦆'], ['pig', '🐷'], ['bird', '🐦'], ['rabbit', '🐰'], ['horse', '🐴'], ['monkey', '🐒'], ['lion', '🦁'], ['fish', '🐟'], ['frog', '🐸']];
const BODY1 = [['head', '🙂'], ['nose', '👃'], ['mouth', '👄'], ['face', '😀'], ['hand', '✋'], ['foot', '🦶'], ['knee', '🦵'], ['finger', '☝️'], ['elbow', '💪'], ['tooth', '🦷']];
const BODY2 = [['eyes', '👀'], ['ears', '👂👂'], ['arms', '💪💪'], ['legs', '🦵🦵'], ['hands', '🙌'], ['feet', '🦶🦶'], ['toes', '👣'], ['shoulders', '🤷']];
const CAN = [['walk', '🚶'], ['run', '🏃'], ['jump', '🤸'], ['swim', '🏊'], ['sing', '🎤'], ['dance', '💃'], ['hop', '🐇'], ['climb', '🧗'], ['read', '📖'], ['draw', '🎨'], ['ride a bike', '🚴'], ['clap', '👏']];
const DIRS = [['Up!', '⬆️'], ['Down!', '⬇️'], ['In!', '📥'], ['Out!', '📤'], ['Turn around!', '🔄'], ['Stop!', '🛑'], ['Go!', '🚦']];

// 29 lessons: [letter, words [word, emoji], expression id, dialogue pairs]
const LESSONS = [
  ['A', [['ant', '🐜'], ['apple', '🍎'], ['alligator', '🐊'], ['airplane', '✈️']], 'greet', 'Hi! Hello!', [['Hi!', 'Hello!'], ['Hello!', 'Hi!']]],
  ['E', [['egg', '🥚'], ['elephant', '🐘'], ['elbow', '💪'], ['envelope', '✉️']], 'name', "What's your name?", [["What's your name?", "I'm Sam."], ["What's your name?", "I'm Youba."], ["What's your name?", "I'm Lina."]]],
  ['I', [['ink', '🖋️'], ['ill', '🤒'], ['insect', '🐞'], ['iguana', '🦎']], 'fine', 'How are you?', [['How are you?', "I'm fine, thank you."], ['Hi! How are you?', "I'm fine."]]],
  ['O', [['octopus', '🐙'], ['orange', '🍊'], ['omelet', '🍳'], ['ox', '🐂']], 'whatIs', 'What is it? It’s a book.', [['What is it?', "It's a book."], ['What is it?', "It's a ball."]]],
  ['U', [['umbrella', '☂️'], ['uncle', '👨'], ['up', '⬆️'], ['upside-down', '🙃']], 'whatIs', 'What is it? It’s a balloon.', [['What is it?', "It's a balloon."], ['What is it?', "It's a car."]]],
  ['B', [['bag', '👜'], ['bird', '🐦'], ['boy', '👦'], ['banana', '🍌']], 'count5', "Let's count! 1 – 5", [["Let's count!", 'OK! One, two, three, four, five.']]],
  ['C', [['cat', '🐱'], ['car', '🚗'], ['candy', '🍬'], ['cake', '🎂']], 'count10', "Let's count! 6 – 10", [["Let's count!", 'OK! Six, seven, eight, nine, ten.']]],
  ['D', [['dog', '🐶'], ['duck', '🦆'], ['dinosaur', '🦕'], ['door', '🚪']], 'howMany', 'How many?', [['How many?', 'Three!'], ['How many cats?', 'Five!']]],
  ['G', [['girl', '👧'], ['gorilla', '🦍'], ['game', '🎲'], ['goat', '🐐']], 'age', 'How old are you?', [['How old are you?', "I'm six."], ['How old are you?', "I'm seven."]]],
  ['P', [['pig', '🐷'], ['pencil', '✏️'], ['peach', '🍑'], ['pizza', '🍕']], 'plural', 'What are they? They’re dogs.', [['What are they?', "They're dogs."], ['What are they?', "They're cats."]]],
  ['T', [['telephone', '☎️'], ['taxi', '🚕'], ['train', '🚆'], ['truck', '🚚']], 'plural2', 'What are they? They’re cars.', [['What are they?', "They're cars."], ['What are they?', "They're balls."]]],
  ['V', [['violin', '🎻'], ['van', '🚐'], ['vase', '🏺'], ['volcano', '🌋']], 'color', 'What color is it? It’s blue.', [['What color is it?', "It's blue."], ['What color is it?', "It's red."]]],
  ['Z', [['zebra', '🦓'], ['zipper', '🤐'], ['zero', '0️⃣'], ['zigzag', '〰️']], 'color2', 'What color is it? It’s pink.', [['What color is it?', "It's pink."], ['What color is it?', "It's purple."]]],
  ['F', [['fox', '🦊'], ['fish', '🐟'], ['foot', '🦶'], ['frog', '🐸']], 'shape', 'What shape is it? It’s a circle.', [['What shape is it?', "It's a circle."], ['What shape is it?', "It's a square."]]],
  ['L', [['lion', '🦁'], ['lemon', '🍋'], ['lamb', '🐑'], ['leaf', '🍃']], 'shape2', 'What shape is it? It’s a star.', [['What shape is it?', "It's a star."], ['What shape is it?', "It's a heart."]]],
  ['M', [['monkey', '🐒'], ['moon', '🌙'], ['man', '👨'], ['milk', '🥛']], 'morning', 'Good morning! Good night!', [['Good morning!', 'Good morning!'], ['Good night!', 'Good night!']]],
  ['N', [['nurse', '👩‍⚕️'], ['nose', '👃'], ['nut', '🥜'], ['notebook', '📓']], 'thanks', 'Thank you! You’re welcome.', [['Thank you!', "You're welcome."], ['Here you are.', 'Thank you!']]],
  ['S', [['sun', '☀️'], ['sandwich', '🥪'], ['star', '⭐'], ['snake', '🐍']], 'body1', 'This is my head.', [['What is this?', 'This is my head.'], ['What is this?', 'This is my nose.']]],
  ['X', [['box', '📦'], ['fox', '🦊'], ['six', '6️⃣'], ['taxi', '🚕']], 'body2', 'These are my eyes.', [['What are these?', 'These are my eyes.'], ['What are these?', 'These are my ears.']]],
  ['J', [['jam', '🍯'], ['jet', '✈️'], ['juice', '🥤'], ['jeans', '👖']], 'body3', 'These are my arms.', [['What are these?', 'These are my arms.'], ['What are these?', 'These are my legs.']]],
  ['K', [['kangaroo', '🦘'], ['king', '🤴'], ['kitten', '🐱'], ['key', '🔑']], 'leftRight', 'This is my left hand.', [['Which hand?', 'This is my left hand.'], ['Which hand?', 'This is my right hand.']]],
  ['H', [['hat', '🎩'], ['horse', '🐴'], ['house', '🏠'], ['heart', '❤️']], 'touch', 'Touch your shoulders.', [['Touch your head.', 'OK!'], ['Touch your nose.', 'OK!']]],
  ['Q', [['queen', '👸'], ['question', '❓'], ['quilt', '🛏️'], ['quiet', '🤫']], 'ouch', 'Ouch! I hurt my knee!', [['Ouch!', 'What’s wrong?'], ['What’s wrong?', 'I hurt my knee!']]],
  ['R', [['rabbit', '🐰'], ['radio', '📻'], ['rocket', '🚀'], ['rainbow', '🌈']], 'letsgo', "Let's go! Up! Down!", [["Let's go! Up!", 'OK!'], ["Let's go! Down!", 'OK!']]],
  ['W', [['watch', '⌚'], ['water', '💧'], ['woman', '👩'], ['whale', '🐋']], 'can1', 'I can walk.', [['What can you do?', 'I can walk.'], ['What can you do?', 'I can run.']]],
  ['Y', [['yak', '🐃'], ['yarn', '🧶'], ['yes', '👍'], ['yellow', '💛']], 'can2', 'I can swim.', [['What can you do?', 'I can swim.'], ['Can you sing?', 'Yes, I can!']]],
];
const ALLW = LESSONS.flatMap(l => l[1].map(([w, e]) => [w, e, l[0]]));
const LETTER_SOUND = { A: 'a, a, ant', E: 'e, e, egg', I: 'i, i, ink', O: 'o, o, octopus', U: 'u, u, umbrella' };

/* ---------- generators ---------- */
G.enLetter = (lvl, p = {}) => {
  const it = R.pick(p.items || ALLW); const L = it[2] || it[0][0].toUpperCase();
  if (lvl === 1) { const opts = [L, ...R.sample([...new Set(ALLW.map(x => x[2]))].filter(x => x !== L), 2)]; return choiceEx({ en: 'Listen. Find the letter.', ar: 'اسْتَمِعْ وَابْحَثْ عَنِ الْحَرْف', say: `Find the letter ${L}. ${L} is for ${it[0]}.`, top: a => a.append(emoBig(it[1]), bigSay(`${L}. ${L} is for ${it[0]}.`)), opts: opts.map(x => x + x.toLowerCase()), ans: L + L.toLowerCase(), size: 32, explain: `${L} is for ${it[0]} ${it[1]}` }); }
  const others = R.sample(ALLW.filter(x => x[2] !== L && x[1] !== it[1]), lvl === 2 ? 2 : 3);
  return choiceEx({ en: `Which picture starts with « ${L}${L.toLowerCase()} »?`, ar: `أَيُّ صُورَةٍ تَبْدَأُ بِالْحَرْف ${L}؟`, say: `Which picture starts with the letter ${L}?`, top: a => a.append(h('div', { class: 'bignum', dir: 'ltr' }, L + L.toLowerCase())), opts: [it[1], ...others.map(x => x[1])], ans: it[1], explain: `${L} is for ${it[0]} ${it[1]}` });
};
G.enCase = (lvl, p = {}) => { const set = R.sample(p.letters || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), lvl === 1 ? 3 : 4); return Object.assign(G.matchPairs(lvl, { lang: 'en', pairs: set.map(x => [x, x.toLowerCase()]) }), { prompt: enP('Match the big letter and the small letter.', 'صِلِ الْحَرْفَ الْكَبِيرَ بِالصَّغِير'), say: 'Match the big letter and the small letter.' }); };
G.enOrder = (lvl, p = {}) => {
  const ab = 'abcdefghijklmnopqrstuvwxyz'; const i = R.int(1, 24); const cap = p.cap; const f = x => cap ? x.toUpperCase() : x;
  const k = R.int(0, 2); const seq = [ab[i - 1], ab[i], ab[i + 1]]; const ans = seq[k];
  return choiceEx({ en: 'Which letter is missing?', ar: 'مَا الْحَرْفُ النَّاقِص؟', say: 'Which letter is missing? ' + seq.map((x, j) => j === k ? 'hmm' : x).join(', '), size: 32, top: a => a.append(h('div', { class: 'bignum', dir: 'ltr' }, seq.map((x, j) => j === k ? '?' : f(x)).join(' '))), opts: [ans, ...R.sample(ab.split('').filter(x => !seq.includes(x)), 2)].map(f), ans: f(ans), explain: seq.map(f).join(' ') });
};
G.enQA = (lvl, p = {}) => { const [q, a] = R.pick(p.d); const others = R.sample(ALLQA.filter(x => x[1] !== a && x[0] !== q).map(x => x[1]), lvl === 1 ? 1 : 2);
  return choiceEx({ en: 'Listen to the question. Choose the answer.', ar: 'اسْتَمِعْ إِلَى السُّؤَالِ وَاخْتَرِ الْجَوَاب', say: q, size: 20, top: ar => ar.append(h('div', { class: 'duo' }, h('span', { class: 'who emo' }, '👧'), h('div', { class: 'bub' }, q, ' ', h('button', { class: 'chip', onclick: () => enSay(q) }, '🔊'))), h('div', { class: 'duo r' }, h('span', { class: 'who emo' }, '👦'), h('div', { class: 'bub' }, '…'))), opts: [a, ...others], ans: a, explain: `— ${q}  — ${a}` }); };
const pick3 = (pool, it, n) => [it, ...R.sample(pool.filter(x => x !== it && x[0] !== it[0]), n)];
G.enTopic = (lvl, p = {}) => {
  const t = p.t; const n2 = 2;
  if (t === 'count5' || t === 'count10' || t === 'howMany') {
    const max = t === 'count5' ? 5 : 10, min = t === 'count10' ? 6 : 1; const n = R.int(min, max); const e = R.pick(['🍎', '⭐', '🐱', '🎈', '🐶', '🚗', '🦆']);
    const ops = [n, ...R.sample(Array.from({ length: max }, (_, i) => i + 1).filter(x => x !== n), n2 + 1)];
    return choiceEx({ en: 'How many?', ar: 'كَمْ عَدَدُهَا؟ عُدَّ بِالْإِنْجِلِيزِيَّة', say: "Let's count! How many?", top: a => a.append(h('div', { class: 'dots' }, h('span', { class: 'emo' }, e.repeat(n)))), opts: ops.map(x => lvl === 3 ? NUM[x] : x + ' ' + NUM[x]), ans: lvl === 3 ? NUM[n] : n + ' ' + NUM[n], explain: Array.from({ length: n }, (_, i) => NUM[i + 1]).join(', ') });
  }
  if (t === 'age') { const n = R.int(3, 9); return choiceEx({ en: 'How old are you?', ar: 'كَمْ عُمْرُك؟ (عُدَّ الشُّمُوع)', say: 'How old are you?', top: a => a.append(h('div', { class: 'dots' }, '🎂'), h('div', { class: 'dots' }, '🕯️'.repeat(n))), opts: [n, ...R.sample([3, 4, 5, 6, 7, 8, 9].filter(x => x !== n), n2)].map(x => `I'm ${NUM[x]}.`), ans: `I'm ${NUM[n]}.`, explain: `I'm ${NUM[n]}. 🎂` }); }
  if (t === 'whatIs') { const pool = TOYS.concat(ANIMALS); const it = R.pick(TOYS); const o = pick3(pool, it, n2); return choiceEx({ en: 'What is it?', ar: 'مَا هَذَا؟', say: 'What is it?', top: a => a.append(emoBig(it[1])), opts: o.map(x => `It's ${art(x[0])} ${x[0]}.`), ans: `It's ${art(it[0])} ${it[0]}.`, explain: `It's ${art(it[0])} ${it[0]}.` }); }
  if (t === 'plural' || t === 'plural2') {
    const pool = t === 'plural' ? ANIMALS : TOYS.filter(x => !/ /.test(x[0]) && x[0] !== 'yo-yo'); const it = R.pick(pool); const many = lvl > 1 ? R.chance(.6) : true;
    const pl = w => w === 'fish' ? 'fish' : w + 's'; const ans = many ? `They're ${pl(it[0])}.` : `It's ${art(it[0])} ${it[0]}.`; const o = pick3(pool, it, n2).map(x => `They're ${pl(x[0])}.`);
    if (lvl > 1) o.push(many ? `It's ${art(it[0])} ${it[0]}.` : `They're ${pl(it[0])}.`); if (!o.includes(ans)) o[0] = ans;
    return choiceEx({ en: many ? 'What are they?' : 'What is it?', ar: 'وَاحِدٌ: It\'s a… / أَكْثَرُ مِنْ وَاحِد: They\'re…s', say: many ? 'What are they?' : 'What is it?', top: a => a.append(h('div', { class: 'dots' }, h('span', { class: 'emo' }, many ? it[1].repeat(3) : it[1]))), opts: o, ans, explain: ans });
  }
  if (t === 'color' || t === 'color2') { const it = R.pick(COLORS); const o = pick3(COLORS, it, n2 + (lvl === 3 ? 1 : 0)); return choiceEx({ en: 'What color is it?', ar: 'مَا لَوْنُه؟', say: 'What color is it?', top: a => a.append(h('div', { class: 'swatch', style: 'background:' + it[1] })), opts: o.map(x => `It's ${x[0]}.`), ans: `It's ${it[0]}.`, explain: `It's ${it[0]}.` }); }
  if (t === 'shape' || t === 'shape2') { const it = R.pick(SHAPES); const o = pick3(SHAPES, it, n2 + (lvl === 3 ? 1 : 0)); const col = R.pick(COLORS.slice(0, 7))[1]; return choiceEx({ en: 'What shape is it?', ar: 'مَا هَذَا الشَّكْل؟', say: 'What shape is it?', top: a => a.append(shapeSvg(it[1], col)), opts: o.map(x => `It's ${art(x[0])} ${x[0]}.`), ans: `It's ${art(it[0])} ${it[0]}.`, explain: `It's ${art(it[0])} ${it[0]}.` }); }
  if (t === 'body1' || t === 'body2' || t === 'body3') {
    const one = t === 'body1' || (t === 'body2' && lvl > 1 && R.chance(.4)); const pool = one ? BODY1 : (t === 'body3' ? BODY2.filter(x => ['arms', 'legs', 'hands', 'feet', 'toes', 'shoulders'].includes(x[0])) : BODY2); const it = R.pick(pool);
    const say = one ? `This is my ${it[0]}.` : `These are my ${it[0]}.`; const o = pick3(pool, it, n2).map(x => one ? `This is my ${x[0]}.` : `These are my ${x[0]}.`);
    return choiceEx({ en: one ? 'What is this?' : 'What are these?', ar: 'This is my… لِوَاحِد، These are my… لِأَكْثَرَ مِنْ وَاحِد', say: one ? 'What is this?' : 'What are these?', top: a => a.append(emoBig(it[1])), opts: o, ans: say, explain: say });
  }
  if (t === 'leftRight') { const left = R.chance(.5); return choiceEx({ en: 'Which hand is it?', ar: 'أَيُّ يَدٍ هَذِه؟ left يُسْرَى، right يُمْنَى', say: 'Which hand is it?', top: a => a.append(h('div', { class: 'dots', style: 'font-size:70px' }, left ? '👈 ⬅️' : '➡️ 👉')), opts: ['This is my left hand.', 'This is my right hand.'], ans: `This is my ${left ? 'left' : 'right'} hand.`, explain: left ? 'left ⬅️' : 'right ➡️' }); }
  if (t === 'touch') { const pool = BODY1.concat(BODY2).filter(x => x[0] !== 'toes'); const it = R.pick(pool); const o = pick3(pool, it, n2 + 1); return choiceEx({ en: `Touch your ${it[0]}!`, ar: 'اسْتَمِعْ وَالْمِسِ الصُّورَةَ الْمُنَاسِبَة', say: `Touch your ${it[0]}!`, top: a => a.append(bigSay(`Touch your ${it[0]}!`)), opts: o.map(x => x[1]), ans: it[1], explain: `Touch your ${it[0]}! ${it[1]}` }); }
  if (t === 'ouch') { const pool = BODY1.filter(x => !['face', 'mouth'].includes(x[0])); const it = R.pick(pool); const o = pick3(pool, it, n2); return choiceEx({ en: 'Ouch! What’s wrong?', ar: 'آه! أَيْنَ يُؤْلِمُك؟', say: "Ouch! What's wrong?", top: a => a.append(emoBig('😣 ' + it[1])), opts: o.map(x => `I hurt my ${x[0]}!`), ans: `I hurt my ${it[0]}!`, explain: `I hurt my ${it[0]}!` }); }
  if (t === 'letsgo') { const it = R.pick(DIRS); const o = pick3(DIRS, it, n2); return choiceEx({ en: "Let's go!", ar: 'مَا هَذَا الِاتِّجَاه؟', say: "Let's go! " + it[0], top: a => a.append(emoBig(it[1])), opts: lvl === 3 ? o.map(x => x[0]) : o.map(x => x[1]), ans: lvl === 3 ? it[0] : it[1], explain: `${it[0]} ${it[1]}` }); }
  if (t === 'can1' || t === 'can2') { const pool = t === 'can1' ? CAN.slice(0, 6) : CAN; const it = R.pick(pool); const o = pick3(pool, it, n2); return choiceEx({ en: 'What can you do?', ar: 'مَاذَا تَسْتَطِيعُ أَنْ تَفْعَل؟ I can…', say: 'What can you do?', top: a => a.append(emoBig(it[1])), opts: o.map(x => `I can ${x[0]}.`), ans: `I can ${it[0]}.`, explain: `I can ${it[0]}. ${it[1]}` }); }
  if (t === 'morning') { const m = R.chance(.5); return choiceEx({ en: 'What do you say?', ar: 'مَاذَا تَقُول؟ (صَبَاحًا أَوْ لَيْلًا)', say: 'What do you say?', top: a => a.append(emoBig(m ? '🌅 ☕' : '🌙 🛏️')), opts: ['Good morning!', 'Good night!', ...(lvl > 1 ? ['Good-bye!'] : [])], ans: m ? 'Good morning!' : 'Good night!', explain: m ? 'Good morning! 🌅' : 'Good night! 🌙' }); }
  if (t === 'thanks') { const s = R.pick([['🎁', 'Here you are.', 'Thank you!'], ['🙏', 'Thank you!', "You're welcome."], ['🍎', 'Here is an apple.', 'Thank you!']]); return choiceEx({ en: s[1], ar: 'مَاذَا تَرُدّ؟', say: s[1], top: a => a.append(emoBig(s[0])), opts: ['Thank you!', "You're welcome.", ...(lvl > 1 ? ['Good night!'] : [])], ans: s[2], explain: `— ${s[1]}  — ${s[2]}` }); }
  // greet, name, fine
  return G.enQA(lvl, { d: p.d });
};
G.enWordHunt = (lvl, p = {}) => {
  const s = R.pick(p.sentences); const ws = wordsOf(s).map(clean).filter(w => w.length > 2); const target = R.pick(ws.length ? ws : wordsOf(s).map(clean));
  return { lang: 'en', sayLang: 'en', prompt: enP('Read. Listen to the word and touch it.', 'اقْرَأْ، اسْتَمِعْ إِلَى الْكَلِمَةِ ثُمَّ اضْغَطْ عَلَيْهَا'), say: 'Touch the word: ' + target, noCheck: true,
    build(area, ui) { const node = sentNode(s, (b, w) => { if (ui.locked) return; const ok = clean(w).toLowerCase() === target.toLowerCase(); b.classList.add(ok ? 'ok' : 'bad'); enSay(clean(w)); ui.report(ok); });
      area.append(bigSay(target, '🔊 word'), node, h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => karaoke(node, s) }, '📖 Listen'))); return { hint: () => ui.aid(`It starts with « ${target[0]} ».`), showAnswer() { node.querySelectorAll('.w').forEach(b => { if (clean(b.textContent).toLowerCase() === target.toLowerCase()) b.classList.add('ok'); }); }, explain: s }; } };
};
G.enRead = (lvl, p = {}) => choiceEx({ en: p.q, ar: 'اقْرَأِ الْقِصَّةَ ثُمَّ أَجِب', say: p.q, size: 20, top: a => { a.append(h('div', { class: 'emo', style: 'font-size:56px;text-align:center' }, p.e)); a.append(textBox(p.lines)); }, opts: p.opts, ans: p.opts[0], explain: p.opts[0] });
G.enDictee = (lvl, p = {}) => { const [w, e] = R.pick(p.words.filter(x => !/[ -]/.test(x[0]))); return G.spellWord(lvl, { lang: 'en', w, e: lvl === 3 ? null : e }); };
Object.assign(SKILL_NAMES, { enLetter: 'letters', enCase: 'ABC – abc', enOrder: 'the alphabet', enQA: 'questions & answers', enTopic: 'words & sentences', enWordHunt: 'reading', enRead: 'stories', enDictee: 'spelling' });

/* ---------- stories (original) ---------- */
const STORIES = [
  { id: 'st1', e: '👦', t: 'Hello, Sam!', lines: ['Hello! I\'m Sam.', 'I\'m six.', 'I have a red ball.', 'I can run and jump.', 'Good-bye!'], q: [['How old is Sam?', ['six', 'five', 'ten']], ['What color is the ball?', ['red', 'blue', 'green']], ['What can Sam do?', ['run and jump', 'swim and sing', 'fly']]] },
  { id: 'st2', e: '🐱', t: 'My cat', lines: ['I have a cat.', 'My cat is black.', 'It has two eyes and two ears.', 'My cat can jump.', 'My cat can not swim!'], q: [['What color is the cat?', ['black', 'white', 'pink']], ['How many ears?', ['two', 'three', 'one']], ['Can the cat swim?', ['No, it can not.', 'Yes, it can.']]] },
  { id: 'st3', e: '🎈', t: 'Lina’s balloons', lines: ['Lina has balloons.', 'One, two, three, four, five!', 'They\'re red, blue and yellow.', 'Oh no! One balloon goes up!', 'Now Lina has four balloons.'], q: [['What does Lina have?', ['balloons', 'cars', 'dogs']], ['How many balloons at the end?', ['four', 'five', 'three']], ['Where does the balloon go?', ['up', 'down', 'in the box']]] },
  { id: 'st4', e: '🌙', t: 'Good night, Youba', lines: ['Good morning, Youba!', 'Youba goes to school.', 'He reads a book and draws a star.', 'At night, Youba is tired.', 'Good night, Youba!'], q: [['What does Youba draw?', ['a star', 'a circle', 'a cat']], ['Where does Youba go?', ['to school', 'to the zoo', 'to the sea']], ['What do you say at night?', ['Good night!', 'Good morning!', 'Hello!']]] },
  { id: 'st5', e: '🦁', t: 'At the zoo', lines: ['We are at the zoo.', 'Look! A lion. It is yellow.', 'Look! Zebras. They\'re black and white.', 'The monkey can climb.', 'I like the zoo!'], q: [['Where are they?', ['at the zoo', 'at home', 'at school']], ['What color are the zebras?', ['black and white', 'pink', 'green']], ['What can the monkey do?', ['climb', 'swim', 'sing']]] },
];
const ALLQA = LESSONS.flatMap(l => l[4]).concat([['Good-bye!', 'See you later!'], ['See you later!', 'Good-bye!']]);

/* ---------- units ---------- */
const gE = (kind, p) => ({ kind, p: Object.assign({ lang: 'en' }, p || {}) });
const X = (type, p) => Object.assign({ type, lang: 'en' }, p || {});
const SECTIONS = [];
const pack = (id, ic, title, ar, c, units) => { const pk = { id: 'en-' + id, subject: 'en', lang: 'en', grade: 1, short: title, title, ar, ic, c, units, enApp: true }; SECTIONS.push(pk); window.BOOK_PACKS.push(pk); return pk; };
const lessonU = ([L, ws, t, expr, d], i) => {
  const items = ws.map(([w, e]) => [w, e, L]);
  const lines = d.flat().filter(x => x !== 'OK!');
  return { id: 'l' + (i + 1), ic: ws[0][1], title: `Lesson ${i + 1}: ${L}${L.toLowerCase()} – ${expr}`, ar: 'حَرْفٌ وَكَلِمَاتٌ وَعِبَارَة',
    read: { big: L + ' ' + L.toLowerCase(), sound: LETTER_SOUND[L] || `${L}. ${L} is for ${ws[0][0]}.`, pic: ws, dialog: d },
    vocab: ws.map(([w, e]) => ({ e, en: w })), modes: ['listen', 'wordToPic', 'picToWord', 'first', 'spell'],
    gen: [gE('enLetter', { items }), gE('enTopic', { t, d }), gE('enTopic', { t, d }), gE('enTopic', { t, d }), gE('enDictee', { words: ws })],
    exercises: [X('enLetter', { items }), ...ws.slice(0, 3).map(([w, e]) => X('listenPick', { w, e, others: ws.filter(x => x[0] !== w).map(x => x[1]) })), X('enTopic', { t, d }), X('enTopic', { t, d }), X('enQA', { d })] };
};
pack('lessons', '🔤', 'Lessons 1 – 26: letters and sentences', 'الدُّرُوس: حَرْفٌ وَعِبَارَة', '#ff6b4a', LESSONS.map(lessonU).concat([
  { id: 'l27', ic: '🔠', title: 'Lesson 27: ABC – capital letters', ar: 'الْحُرُوفُ الْكَبِيرَة', read: { abc: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' }, gen: [gE('enOrder', { cap: true }), gE('enCase'), gE('enLetter')] },
  { id: 'l28', ic: '🔡', title: 'Lesson 28: abc – small letters', ar: 'الْحُرُوفُ الصَّغِيرَة', read: { abc: 'abcdefghijklmnopqrstuvwxyz' }, gen: [gE('enOrder'), gE('enCase'), gE('enLetter')] },
  { id: 'l29', ic: '👋', title: 'Lesson 29: Good-bye! See you later!', ar: 'الْوَدَاع', read: { dialog: [['Good-bye!', 'See you later!'], ['See you later!', 'Good-bye!'], ['Bye, Sam!', 'Bye, Lina!']] }, gen: [gE('enQA', { d: [['Good-bye!', 'See you later!'], ['See you later!', 'Good-bye!']] }), gE('enTopic', { t: 'morning' })] },
]));
pack('phonics', '🔊', 'Phonics: letter sounds', 'أَصْوَاتُ الْحُرُوف', '#a65cf0', [['A', 'E', 'I', 'O', 'U'], ['B', 'C', 'D', 'G', 'P'], ['T', 'V', 'Z', 'F', 'L'], ['M', 'N', 'S', 'X', 'J'], ['K', 'H', 'Q', 'R', 'W', 'Y']].map((g, i) => {
  const items = ALLW.filter(x => g.includes(x[2])); return { id: 'ph' + i, ic: items[0][1], title: 'Sounds: ' + g.join(' '), ar: 'أَسْمَعُ الصَّوْتَ وَأَجِدُ الصُّورَة', read: { pic: items.map(x => [x[0], x[1]]), hl1: true },
    vocab: items.map(([w, e]) => ({ e, en: w })), modes: ['first', 'listen', 'missing'], gen: [gE('enLetter', { items }), gE('enLetter', { items }), gE('phonics', { letter: g[0].toLowerCase(), words: items.map(([w, e]) => ({ w, e })) }), gE('enDictee', { words: items })] }; }));
pack('words', '🖼️', 'My words', 'كَلِمَاتِي', '#13b5b1', [
  ['nums', '🔢', 'Numbers 1 – 10', 'الْأَعْدَاد', NUM.slice(1).map((w, i) => [w, ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'][i]]), 'howMany'],
  ['cols', '🎨', 'Colors', 'الْأَلْوَان', [['red', '🔴'], ['blue', '🔵'], ['yellow', '💛'], ['green', '💚'], ['orange', '🧡'], ['purple', '💜'], ['brown', '🍫'], ['black', '⚫'], ['white', '⚪']], 'color2'],
  ['toys', '🧸', 'Toys', 'الْأَلْعَاب', TOYS, 'whatIs'],
  ['anim', '🐶', 'Animals', 'الْحَيَوَانَات', ANIMALS, 'plural'],
  ['body', '🙋', 'My body', 'جِسْمِي', BODY1.concat(BODY2.filter(x => x[1].length < 3)), 'touch'],
  ['acts', '🏃', 'I can…', 'أَسْتَطِيعُ أَنْ…', CAN, 'can2'],
].map(([id, ic, title, ar, ws, t]) => ({ id: 'w-' + id, ic, title, ar, read: { pic: ws }, vocab: ws.map(([w, e]) => ({ e, en: w })), modes: ['listen', 'wordToPic', 'picToWord', 'spell', 'matchPic'], gen: [gE('enTopic', { t }), gE('enTopic', { t }), gE('enDictee', { words: ws })] })));
pack('stories', '📚', 'Little stories', 'قِصَصٌ قَصِيرَة', '#e07b39', STORIES.map(s => ({ id: s.id, ic: s.e, title: s.t, ar: 'أَقْرَأُ وَأَفْهَم', read: { big: s.e, text: s.lines }, sentences: s.lines,
  gen: [gE('enWordHunt', { sentences: s.lines }), gE('enRead', { q: s.q[0][0], opts: s.q[0][1], lines: s.lines, e: s.e }), gE('enRead', { q: s.q[1][0], opts: s.q[1][1], lines: s.lines, e: s.e }), gE('enRead', { q: s.q[2][0], opts: s.q[2][1], lines: s.lines, e: s.e })],
  exercises: s.q.map(([q, opts]) => X('enRead', { q, opts, lines: s.lines, e: s.e })).concat(s.lines.slice(0, 2).map(l => X('orderWords', { sentence: l.replace(/[.!]$/, '') }))) })));

/* ---------- screens ---------- */
const enStars = (pk, u) => starsTxt(S.lessons[unitLesson(pk, u).id]?.best || 0);
function speedBar(after) { const cur = rateOf('en'); return h('div', { class: 'speedbar', dir: 'ltr' }, [['🐢 very slow', .45], ['🚶 slow', .6], ['🏃 normal', .8]].map(([t, r]) => h('button', { class: 'chip', style: Math.abs(cur - r) < .03 ? 'background:var(--ink);color:#fff' : '', onclick: () => { S.rate = Object.assign({}, S.rate, { en: r }); save(); enSay('Hello!'); after && after(); } }, t))); }
function EnHome() {
  screen(topBar('My English ABC 🇬🇧', null, h('button', { class: 'icon-btn', onclick: Settings, 'aria-label': 'Settings' }, '⚙️')),
    h('div', { class: 'hero', style: 'background:linear-gradient(135deg,#2f7bff,#22b573)' }, h('span', { class: 'mascot emo' }, '🦉'), h('h1', { dir: 'ltr', style: 'padding-left:70px;text-align:left' }, S.name ? `Hello, ${S.name}!` : 'Hello!'),
      h('p', { style: 'padding-left:70px' }, 'أَتَعَلَّمُ الْإِنْجِلِيزِيَّةَ: حُرُوفٌ، أَصْوَاتٌ، كَلِمَاتٌ وَعِبَارَات'), h('p', { dir: 'ltr', style: 'padding-left:70px;text-align:left;margin-top:0' }, 'Listen, speak, read and write'), h('div', { class: 'stats' }, h('span', null, '⭐ ' + S.stars))),
    speedBar(EnHome),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: enMix }, h('span', { class: 'ic emo' }, '🎲'), h('span', null, 'Surprise practice', h('small', null, 'تَمَارِينُ مُتَنَوِّعَةٌ مِنْ كُلِّ الدُّرُوس'))),
    ...SECTIONS.flatMap(pk => [h('h3', { style: 'margin:16px 4px 6px', dir: 'ltr' }, pk.ic + ' ' + pk.title, h('small', { style: 'color:#6b6385;font-weight:600' }, '  · ' + pk.ar)),
      h('div', { class: 'grid', dir: 'ltr' }, pk.units.map(u => h('button', { class: 'lcard', style: '--c:' + pk.c, onclick: () => Unit(pk, u) }, h('span', { class: 'ic emo' }, u.ic), h('b', { dir: 'ltr' }, u.title), h('span', { class: 'st', style: 'color:' + pk.c }, enStars(pk, u)))))]),
    h('div', { class: 'grid', style: 'margin-top:14px' }, h('button', { class: 'lcard wide', style: '--c:#6b6385', onclick: Parents }, h('span', { class: 'ic emo' }, '👨‍👩‍👧'), h('div', null, h('b', null, 'رُكْنُ الْأَوْلِيَاء'), h('br'), h('small', null, 'نِسْبَةُ النَّجَاحِ فِي كُلِّ مَهَارَة')))),
    h('div', { class: 'panel note' }, '👩‍🏫 نَصِيحَة: فِي كُلِّ دَرْسٍ ابْدَؤُوا بِـ «📖 Listen and read»، وَرَدِّدُوا الْعِبَارَةَ مَعَ الطِّفْلِ بِصَوْتٍ عَالٍ، ثُمَّ مَثِّلُوا الْحِوَارَ مَعًا.'));
  if (!S.name && !S.asked) { S.asked = 1; save(); later(askName, 400); }
}
function enMix() { const pool = SECTIONS.flatMap(pk => pk.units.flatMap(u => (u.gen || []).map(g => ({ k: g.kind, p: g.p })))); startSession({ mode: 'practice', lesson: { id: 'en-mix', t: 'Surprise practice', back: EnHome, genQueue: () => R.sample(pool, 10) } }); }
function EnUnit(pk, u) {
  const L = unitLesson(pk, u);
  screen(topBar('\u200E' + u.title + '\u200E', EnHome),
    h('div', { class: 'panel', style: `border-top:7px solid ${pk.c}` }, h('div', { style: 'display:flex;gap:10px;align-items:center' }, h('span', { class: 'emo', style: 'font-size:46px' }, u.ic), h('div', null, h('b', { dir: 'ltr' }, u.title), h('div', { class: 'note' }, pk.title + ' · ' + (u.ar || pk.ar))))),
    u.read ? h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ffc531,#ff9a3c)', onclick: () => EnRead(pk, u) }, h('span', { class: 'ic emo' }, '📖'), h('span', null, 'Listen and read', h('small', null, 'أَسْتَمِعُ وَأَقْرَأُ قَبْلَ التَّمَارِين'))) : null,
    L.sheet.length ? h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ff9a5a,#ff6f61)', onclick: () => startSession({ mode: 'sheet', lesson: L }) }, h('span', { class: 'ic emo' }, '📘'), h('span', null, 'Lesson exercises', h('small', null, L.sheet.length + ' تَمَارِينُ الدَّرْس'))) : null,
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: () => startSession({ mode: 'practice', lesson: L }) }, h('span', { class: 'ic emo' }, '🔁'), h('span', null, 'More practice', h('small', null, 'تَمَارِينُ جَدِيدَةٌ فِي كُلِّ مَرَّة'))),
    h('div', { class: 'note', style: 'text-align:center;margin-top:8px' }, enStars(pk, u)));
}
function EnRead(pk, u) {
  const r = u.read; const sec = (t, ar) => h('div', { class: 'rd-sec', dir: 'ltr' }, t, h('small', { style: 'font-weight:600' }, '  · ' + ar));
  const grid = (items, mk) => h('div', { class: 'rd-grid' }, items.map(mk)); const nodes = [];
  if (r.big) nodes.push(h('div', { class: 'bignum', style: 'color:#ef4b5f;font-size:64px', dir: 'ltr', onclick: () => r.sound && enSay(r.sound) }, r.big), r.sound ? bigSay(r.sound) : null);
  if (r.abc) nodes.push(sec('🔤 Touch a letter', 'اضْغَطْ عَلَى الْحَرْف'), grid(r.abc.split(''), L => h('button', { onclick: () => enSay(L) }, L)), h('div', { class: 'row' }, h('button', { class: 'act', onclick: () => r.abc.split('').forEach((L, i) => later(() => enSay(L), i * 700)) }, '🎵 A B C …')));
  if (r.pic) nodes.push(sec('🖼️ Words', 'الْكَلِمَات'), grid(r.pic, ([w, e]) => h('button', { onclick: () => enSay(r.hl1 ? `${w[0]}, ${w[0]}, ${w}` : w) }, h('span', { class: 'emo' }, e), r.hl1 ? h('span', null, h('span', { class: 'hl' }, w[0]), w.slice(1)) : w)));
  if (r.text) nodes.push(sec('📖 Read the story', 'اقْرَأِ الْقِصَّة'), ...r.text.map(s => { const n = sentNode(s); return h('div', { class: 'panel', style: 'padding:6px' }, n, h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => karaoke(n, s) }, '▶ Read'))); }));
  if (r.dialog) nodes.push(sec('💬 Say it!', 'قُلْهَا!'), ...r.dialog.flatMap(([q, a]) => [h('div', { class: 'duo' }, h('span', { class: 'who emo' }, '👧'), h('button', { class: 'bub', onclick: () => enSay(q) }, q, ' 🔊')), h('div', { class: 'duo r' }, h('span', { class: 'who emo' }, '👦'), h('button', { class: 'bub', onclick: () => enSay(a) }, a, ' 🔊'))]));
  screen(topBar('\u200E📖 ' + u.title + '\u200E', () => Unit(pk, u)), speedBar(() => EnRead(pk, u)), h('div', { class: 'area' }, nodes),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1);margin-top:12px', onclick: () => Unit(pk, u) }, h('span', { class: 'ic emo' }, '✅'), h('span', null, 'Now practice!', h('small', null, 'أَتَدَرَّبُ الْآن'))));
}
Unit = EnUnit;
window.Home = EnHome; window.MathHome = EnHome; window.LabHome = EnHome;
window.EnHome = EnHome; window.EnRead = EnRead;
EnHome();
})();
