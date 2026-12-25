'use strict';
/* مُولّدَات إضافية لبرنامج السنة الْأُولَى كَاملًا (الأعداد إِلَى 99، العشرات والآحاد، السَّاعَةُ، أيام الأسبوع، البحث عن الحرف) */
const W99u = ['', 'وَاحِد', 'اثْنَان', 'ثَلَاثَة', 'أَرْبَعَة', 'خَمْسَة', 'سِتَّة', 'سَبْعَة', 'ثَمَانِيَة', 'تِسْعَة'];
const W99t = ['', 'عَشَرَة', 'عِشْرُون', 'ثَلَاثُون', 'أَرْبَعُون', 'خَمْسُون', 'سِتُّون', 'سَبْعُون', 'ثَمَانُون', 'تِسْعُون'];
const word99 = n => n < 20 ? WORDS[n] : (n % 10 ? W99u[n % 10] + ' وَ' + W99t[Math.floor(n / 10)] : W99t[n / 10]);
const maxOf = lvl => [39, 69, 99][lvl - 1];
const numOpts = (n, mx, k = 3) => { const c = new Set([n]); const cand = [n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10), n + 2, n - 2]; for (const x of R.shuffle(cand)) { if (c.size >= k) break; if (x >= 0 && x <= Math.max(mx, 99) && x !== n) c.add(x); } return R.shuffle([...c]); };

/* العشرات والآحاد: حزم مِنْ 10 + وحدات */
G.tensUnits = (lvl, p = {}) => {
  const n = p.n ?? R.int(lvl === 1 ? 11 : 20, maxOf(lvl)); const t = Math.floor(n / 10), u = n % 10;
  const ask = p.ask || R.pick(lvl === 1 ? ['num'] : ['num', 'num', 'tens', 'units']);
  const opts = ask === 'num' ? numOpts(n, 99) : R.shuffle([...new Set([ask === 'tens' ? t : u, ...R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== (ask === 'tens' ? t : u)), 2)])]);
  const ans = ask === 'num' ? n : ask === 'tens' ? t : u;
  const q = { num: 'عُدَّ الْحُزَمَ (كُلُّ حُزْمَةٍ فِيهَا 10) وَالْوَحَدَات، ثُمَّ اخْتَرِ الْعَدَد', tens: 'كَمْ عَشَرَةً فِي هَذَا الْعَدَد؟', units: 'كَمْ وَحْدَةً فِي هَذَا الْعَدَد؟' }[ask];
  return {
    prompt: q, say: q,
    build(area, ui) {
      const box = h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-end;direction:ltr;margin:6px 0' });
      for (let i = 0; i < t; i++) box.append(h('div', { style: 'display:grid;grid-template-rows:repeat(10,9px);gap:2px;padding:3px;border:2px solid #ff7a45;border-radius:6px;background:#fff4ec' }, Array.from({ length: 10 }, () => h('span', { style: 'width:14px;height:9px;border-radius:3px;background:#ff7a45' }))));
      const ub = h('div', { style: 'display:grid;grid-template-columns:repeat(3,16px);gap:4px;margin-inline-start:10px' }, Array.from({ length: u }, () => h('span', { style: 'width:16px;height:16px;border-radius:50%;background:#3d8bfd' })));
      box.append(ub);
      if (ask !== 'num') area.append(h('div', { class: 'num', style: 'text-align:center;font-size:44px;margin:4px' }, n));
      area.append(box, h('div', { class: 'note', style: 'text-align:center' }, '🟧 = 10   🔵 = 1'));
      const bs = opts.map(o => { const b = h('button', { class: 'choice', style: 'font-size:26px;min-width:80px' }, o); b.ok = o === ans; b.onclick = () => { b.classList.add(b.ok ? 'ok' : 'bad'); if (!b.ok) b.disabled = true; ui.report(b.ok); }; return b; });
      area.append(h('div', { class: 'row', style: 'margin-top:12px' }, bs));
      return { hint: () => ui.aid(`عُدَّ الْحُزَمَ بِالْعَشَرَات: 10، 20، 30 ... ثُمَّ أَضِفِ الْوَحَدَات.`), showAnswer() { bs.find(b => b.ok).classList.add('ok'); }, explain: `${t} عَشَرَات وَ ${u} وَحَدَات = ${n} (${word99(n)})` };
    }
  };
};

/* الأعداد إِلَى 99: السابق/اللاحق، المقارنة، القراءة بِالْحُرُوفِ */
G.num99 = (lvl, p = {}) => {
  const mx = p.max || maxOf(lvl); const mode = p.mode || R.pick(['next', 'prev', 'cmp', 'cmp', 'word', 'big']);
  if (mode === 'next' || mode === 'prev') { const n = R.int(10, mx - 1); const a = mode === 'next' ? n + 1 : n - 1; const o = numOpts(a, mx); return G.mcq(lvl, { q: mode === 'next' ? 'مَا هُوَ الْعَدَدُ الَّذِي يَلِي (اللَّاحِق)؟' : 'مَا هُوَ الْعَدَدُ الَّذِي يَسْبِق (السَّابِق)؟', text: String(n), options: o, answer: o.indexOf(a), keep: true, explain: mode === 'next' ? `${n} ← ${a}` : `${a} ← ${n}` }); }
  if (mode === 'word') { const n = R.int(20, mx); const o = numOpts(n, mx).map(word99); return G.mcq(lvl, { q: 'اخْتَرِ الْكِتَابَةَ الصَّحِيحَةَ بِالْحُرُوف', text: String(n), options: o, answer: o.indexOf(word99(n)), keep: true }); }
  if (mode === 'big') { const ns = R.distinct(lvl + 2, 10, mx); const want = R.pick(['big', 'small']); const a = want === 'big' ? Math.max(...ns) : Math.min(...ns); return G.mcq(lvl, { q: want === 'big' ? 'اخْتَرْ أَكْبَرَ عَدَد' : 'اخْتَرْ أَصْغَرَ عَدَد', options: ns, answer: ns.indexOf(a), keep: true, hint: 'قَارِنِ الْعَشَرَاتِ أَوَّلًا، ثُمَّ الْوَحَدَات.' }); }
  const a = R.int(10, mx); let b = R.chance(.15) ? a : (R.chance(.5) ? (a % 10) * 10 + Math.floor(a / 10) : R.int(10, mx)); if (b < 10 || b > 99) b = Math.min(99, a + R.pick([1, 10, -1]));
  const s = a > b ? '>' : a < b ? '<' : '=';
  return G.mcq(lvl, { q: 'ضَعِ الْعَلَامَةَ الْمُنَاسِبَة', text: `${a}  ___  ${b}`, options: ['>', '<', '='], answer: ['>', '<', '='].indexOf(s), keep: true, hint: 'قَارِنِ الْعَشَرَاتِ أَوَّلًا؛ إِذَا تَسَاوَتْ قَارِنِ الْوَحَدَات. فَمُ التِّمْسَاحِ يَأْكُلُ الْأَكْبَر 🐊', explain: `${a} ${s} ${b}` });
};

/* الجمع والطرح إِلَى 99 دون احتفاظ */
G.addSub99 = (lvl, p = {}) => {
  const one = () => { const op = lvl === 1 ? '+' : R.pick(['+', '-']); let a, b;
    if (op === '+') { const ta = R.int(1, 7), ua = R.int(0, 8); const tb = lvl === 1 ? 0 : R.int(0, 8 - ta), ub = R.int(1, 9 - ua); a = ta * 10 + ua; b = tb * 10 + ub; }
    else { const ta = R.int(2, 9), ua = R.int(1, 9); const tb = lvl === 3 ? R.int(1, ta - 1) : 0, ub = R.int(0, ua); a = ta * 10 + ua; b = Math.max(1, tb * 10 + ub); }
    const c = op === '+' ? a + b : a - b; return { a, b, c, op, miss: 'c' }; };
  const list = p.list ? p.list.map(parseOp) : [0, 1, 2].map(one);
  const ex = opsExercise(list, 'أَحْسُبُ (الْوَحَدَاتُ مَعَ الْوَحَدَات، وَالْعَشَرَاتُ مَعَ الْعَشَرَات)');
  const b0 = ex.build; ex.build = (area, ui) => { const r = b0(area, ui); r.hint = () => ui.aid(list.map(o => `${o.a} ${o.op === '-' ? '−' : '+'} ${o.b}: الْوَحَدَات ${o.a % 10} ${o.op === '-' ? '−' : '+'} ${o.b % 10} ، الْعَشَرَات ${Math.floor(o.a / 10)} ${o.op === '-' ? '−' : '+'} ${Math.floor(o.b / 10)}`).join('\n')); return r; };
  return ex;
};

/* السَّاعَةُ: قِرَاءَةٌ السَّاعَةُ الكاملة ونصف السَّاعَةُ */
function clockSVG(hh, mm) {
  let x = '<svg viewBox="0 0 200 200" width="190" height="190" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#ff6fae" stroke-width="8"/>';
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; x += `<text x="${(100 + 72 * Math.sin(a)).toFixed(1)}" y="${(100 - 72 * Math.cos(a) + 8).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="700" fill="#2b2340">${i}</text>`; }
  const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30;
  x += `<line x1="100" y1="100" x2="${(100 + 45 * Math.sin(ha)).toFixed(1)}" y2="${(100 - 45 * Math.cos(ha)).toFixed(1)}" stroke="#2b2340" stroke-width="8" stroke-linecap="round"/>`;
  x += `<line x1="100" y1="100" x2="${(100 + 68 * Math.sin(ma)).toFixed(1)}" y2="${(100 - 68 * Math.cos(ma)).toFixed(1)}" stroke="#ff3b6b" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#2b2340"/></svg>`;
  return svgEl(x);
}
const hhmm = (hh, mm) => String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
G.clock = (lvl, p = {}) => {
  const hh = p.h ?? R.int(1, 12); const mm = p.m ?? (lvl === 3 && R.chance(.5) ? 30 : 0);
  const ans = hhmm(hh, mm); const set = new Set([ans]);
  for (const c of R.shuffle([hhmm(hh % 12 + 1, mm), hhmm((hh + 10) % 12 + 1, mm), hhmm(hh, mm ? 0 : 30), hhmm(mm ? hh : (hh + 5) % 12 + 1, 0)])) { if (set.size >= (lvl === 1 ? 3 : 4)) break; set.add(c); }
  const opts = R.shuffle([...set]);
  return {
    prompt: 'مَا هُوَ التَّوْقِيتُ الَّذِي تُشِيرُ إِلَيْهِ السَّاعَة؟', say: 'مَا هُوَ التَّوْقِيتُ الَّذِي تُشِيرُ إِلَيْهِ السَّاعَةُ',
    build(area, ui) {
      area.append(h('div', { style: 'display:flex;justify-content:center' }, clockSVG(hh, mm)));
      const bs = opts.map(o => { const b = h('button', { class: 'choice', style: 'font-size:24px;direction:ltr' }, o); b.ok = o === ans; b.onclick = () => { b.classList.add(b.ok ? 'ok' : 'bad'); if (!b.ok) b.disabled = true; ui.report(b.ok); }; return b; });
      area.append(h('div', { class: 'row', style: 'margin-top:10px' }, bs));
      return { hint: () => ui.aid('الْعَقْرَبُ الْقَصِيرُ (الْأَسْوَد) يَدُلُّ عَلَى السَّاعَة، وَالطَّوِيلُ (الْأَحْمَر) عَلَى الدَّقَائِق: عِنْدَ 12 = تَمَامًا، عِنْدَ 6 = وَالنِّصْف.'), showAnswer() { bs.find(b => b.ok).classList.add('ok'); }, explain: `السَّاعَة ${ans}` + (mm ? ' (وَالنِّصْف)' : ' (تَمَامًا)') };
    }
  };
};

/* أيام الأسبوع وأوقات اليوم */
const DAYS = ['الْأَحَد', 'الْإِثْنَيْن', 'الثُّلَاثَاء', 'الْأَرْبِعَاء', 'الْخَمِيس', 'الْجُمُعَة', 'السَّبْت'];
G.weekDay = (lvl, p = {}) => {
  const mode = p.mode || R.pick(lvl === 1 ? ['after', 'before'] : ['after', 'before', 'order', 'count']);
  if (mode === 'count') { const o = [7, 5, 6]; return G.mcq(lvl, { q: 'كَمْ يَوْمًا فِي الْأُسْبُوع؟', e: '📅', options: o, answer: 0, explain: 'فِي الْأُسْبُوعِ 7 أَيَّام' }); }
  if (mode === 'order') { return { prompt: 'رَتِّبْ أَيَّامَ الْأُسْبُوعِ بَدْءًا مِنَ الْأَحَد', build: (area, ui) => G.orderWords(lvl, { words: DAYS.slice(0, lvl === 2 ? 4 : 7) }).build(area, ui) }; }
  const i = R.int(0, 6); const a = mode === 'after' ? DAYS[(i + 1) % 7] : DAYS[(i + 6) % 7];
  const o = R.shuffle([a, ...R.sample(DAYS.filter(d => d !== a && d !== DAYS[i]), lvl === 1 ? 2 : 3)]);
  return G.mcq(lvl, { q: mode === 'after' ? `مَا هُوَ الْيَوْمُ الَّذِي يَأْتِي بَعْدَ ${DAYS[i]}؟` : `مَا هُوَ الْيَوْمُ الَّذِي يَأْتِي قَبْلَ ${DAYS[i]}؟`, e: '📅', options: o, answer: o.indexOf(a), keep: true, hint: DAYS.join(' ← '), explain: DAYS.join(' ← ') });
};

/* البحث عن الحرف المدروس: أَيُّ كَلِمَةٍ فِيهَا الْحَرْف؟ */
G.letterHunt = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const L = p.letter; const L0 = strip(L).replace('ـ', '') || L; const has = w => strip(w).includes(L0);
  const pool = (p.words || []).map(x => typeof x === 'string' ? { w: x } : x);
  const yes = pool.filter(x => has(x.w)), no = pool.filter(x => !has(x.w)).concat((p.others || []).map(w => ({ w })).filter(x => !has(x.w)));
  if (!yes.length || no.length < 2) return G.firstLetter(lvl, { lang, w: (yes[0] || pool[0]).w, e: (yes[0] || pool[0]).e });
  const it = R.pick(yes); const o = R.shuffle([it, ...R.sample(no, lvl >= 2 ? 3 : 2)]);
  return G.mcq(lvl, { lang, q: `أَيُّ كَلِمَةٍ فِيهَا حَرْفُ ( ${L} )؟`, audio: L, options: o.map(x => x.w), answer: o.indexOf(it), keep: true, explain: `${it.w} ← فِيهَا حَرْفُ ${L}` });
};
Object.assign(SKILL_NAMES, { tensUnits: 'الْعَشَرَاتُ وَالْوَحَدَات', num99: 'الْأَعْدَادُ إِلَى 99', addSub99: 'الْجَمْعُ وَالطَّرْحُ إِلَى 99', clock: 'قِرَاءَةُ السَّاعَة', weekDay: 'أَيَّامُ الْأُسْبُوع', letterHunt: 'الْبَحْثُ عَنِ الْحَرْف' });

/* الحفظ والاستظهار: الآية/البيت التالي، الكلمة الناقصة، ترتيب الكلمات */
G.recite = (lvl, p = {}) => {
  const vs = p.verses; const title = p.title ? ' (' + p.title + ')' : '';
  const mode = p.mode || R.pick(vs.length > 2 ? (lvl === 1 ? ['next', 'word'] : ['next', 'word', 'order']) : ['word', 'order']);
  const i = mode === 'next' ? R.int(0, vs.length - 2) : R.int(0, vs.length - 1); const v = vs[i];
  if (mode === 'next') { const a = vs[i + 1]; const o = R.shuffle([a, ...R.sample(vs.filter((x, j) => j !== i + 1 && j !== i), Math.min(2, vs.length - 2))]); return G.mcq(lvl, { q: 'مَا الَّذِي يَأْتِي بَعْدَ هَذَا؟' + title, text: v, options: o, answer: o.indexOf(a), keep: true, explain: v + ' ... ' + a }); }
  const ws = v.split(/\s+/);
  if (mode === 'order' && ws.length <= (lvl === 3 ? 8 : 6)) return G.orderWords(lvl, { sentence: v });
  const j = ws.length > 2 ? R.int(1, ws.length - 1) : ws.length - 1; const ans = ws[j];
  const pool = [...new Set(vs.join(' ').split(/\s+/))].filter(x => strip(x) !== strip(ans) && x.length > 1);
  const o = R.shuffle([ans, ...R.sample(pool, 2)]);
  return G.mcq(lvl, { q: 'أَكْمِلْ بِالْكَلِمَةِ النَّاقِصَة' + title, text: ws.map((x, k) => k === j ? '___' : x).join(' '), options: o, answer: o.indexOf(ans), keep: true, explain: v });
};
SKILL_NAMES.recite = 'الْحِفْظُ وَالاسْتِظْهَار';

/* ---------- مُولّدَات كتب اللغات: الْأَصْوَاتِ، المقاطع، الحركات ---------- */
const _T3 = (ar, fr, en) => ({ ar, fr, en });
const HELP3 = { phon: _T3('أَيُّ كَلِمَةٍ تَبْدَأُ بِهَذَا الصَّوْت؟', 'Quel mot commence par ce son ?', 'Which word starts with this sound?'), syl: _T3('رَكِّبِ الْكَلِمَةَ مِنَ الْمَقَاطِع', 'Forme le mot avec les syllabes', 'Build the word') };
G.phonics = (lvl, p = {}) => {
  const lang = p.lang || 'en'; const L = String(p.letter).toLowerCase();
  const pool = p.words.map(x => typeof x === 'string' ? { w: x } : x);
  const starts = x => baseWord(x.w, lang).toLowerCase().replace(/^[àâä]/, 'a').replace(/^[éèêë]/, 'e').replace(/^[îï]/, 'i').startsWith(L);
  const yes = pool.filter(starts), no = pool.filter(x => !starts(x)).concat((p.others || []).map(w => typeof w === 'string' ? { w } : w).filter(x => !starts(x)));
  if (!yes.length || no.length < 2) return G.firstLetter(lvl, { lang, w: pool[0].w, e: pool[0].e });
  const it = R.pick(yes); const o = R.shuffle([it, ...R.sample(no, lvl >= 2 ? 3 : 2)]);
  const pic = lvl === 1 && o.every(x => x.e);
  const q = `${HELP3.phon[lang]}  « ${p.letter} »` + (lang !== 'ar' ? ` – ${HELP3.phon.ar}` : '');
  return G.mcq(lvl, { lang, q, audio: p.sound || p.letter, options: o.map(x => pic ? x.e : x.w), answer: o.indexOf(it), keep: true, explain: `${it.w} ${it.e || ''} ← ${p.letter}` });
};
G.syllables = (lvl, p = {}) => {
  const lang = p.lang || 'ar'; const syl = p.syl || String(p.w).split('-'); const word = syl.join('');
  let mixed = R.shuffle(syl.map((s, i) => ({ s, i }))); let g = 0; while (syl.length > 1 && mixed.map(x => x.s).join('') === word && g++ < 9) mixed = R.shuffle(mixed);
  return {
    lang, sayLang: lang, prompt: HELP3.syl[lang] + (lang !== 'ar' ? ' – ' + HELP3.syl.ar : ''), say: HELP3.syl[lang] + '. ' + word,
    build(area, ui) {
      let seq = []; const out = h('div', { class: 'story', dir: lang === 'ar' ? 'rtl' : 'ltr', style: 'text-align:center;font-size:36px;min-height:70px' });
      const draw = () => out.textContent = seq.map(x => x.x.s).join(lang === 'ar' ? '' : '·') || '…';
      const chips = mixed.map(x => { const b = h('button', { class: 'nchip', style: 'font-size:28px;min-width:70px' }, x.s); b.onclick = () => { if (ui.locked) return; sfx.tap(); speak(x.s, lang); seq.push({ x, b }); b.classList.add('used'); draw(); if (seq.length === syl.length) { const ok = seq.map(s => s.x.s).join('') === word; ui.report(ok); if (ok) speak(word, lang); else later(() => { if (!ui.locked) { seq.forEach(s => s.b.classList.remove('used')); seq = []; draw(); } }, 1100); } }; return b; });
      draw();
      area.append(p.e ? h('div', { class: 'emo', style: 'font-size:80px;text-align:center' }, p.e) : null, sayBtn(p.say || word, lang), out, h('div', { class: 'row', dir: lang === 'ar' ? 'rtl' : 'ltr', style: 'margin-top:10px' }, chips));
      return { hint() { ui.aid((lang === 'ar' ? 'الْمَقْطَعُ الْأَوَّل: ' : 'Première syllabe / First: ') + syl[0]); speak(word, lang); }, showAnswer() { out.textContent = syl.join(lang === 'ar' ? '' : '·'); out.style.color = '#5b3fd1'; }, explain: syl.join(' - ') };
    }
  };
};
const HARAKAT = [['\u064E', 'الْفَتْحَة'], ['\u064F', 'الضَّمَّة'], ['\u0650', 'الْكَسْرَة'], ['\u0652', 'السُّكُون']];
G.harakat = (lvl, p = {}) => {
  const L = p.letter || R.pick(ALPHA.ar); const set = HARAKAT.slice(0, lvl === 3 ? 4 : 3); const [hk, name] = R.pick(set.slice(0, 3));
  const mode = p.mode || R.pick(lvl === 1 ? ['hear'] : ['hear', 'name']);
  const opts = R.shuffle(set.map(([x]) => L + x));
  if (mode === 'name') { const o = R.shuffle(set.map(s => s[1])); return G.mcq(lvl, { q: `مَا اسْمُ الْحَرَكَةِ عَلَى الْحَرْف؟`, text: L + hk, options: o, answer: o.indexOf(name), keep: true, explain: `${L + hk} ← ${name}` }); }
  return G.mcq(lvl, { q: 'اسْتَمِعْ ثُمَّ اخْتَرِ الْمَقْطَعَ الَّذِي سَمِعْتَه', audio: L + hk, options: opts, answer: opts.indexOf(L + hk), keep: true, hint: 'الْفَتْحَةُ «آ» قَصِيرَة، الضَّمَّةُ «أُو» قَصِيرَة، الْكَسْرَةُ «إِي» قَصِيرَة', explain: `${L + hk}: ${name}` });
};
Object.assign(SKILL_NAMES, { phonics: 'الْأَصْوَات (phonics)', syllables: 'الْمَقَاطِع', harakat: 'الْحَرَكَات' });
