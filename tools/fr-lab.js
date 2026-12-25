'use strict';
/* ============================================================
   « Je lis en français » – lecture, compréhension et écriture (1re année)
   Méthode : son → lettre → syllabe → mot → phrase → texte ; voix lente et claire.
   ============================================================ */
const FRD = window.FR_DATA;
RATE_DEF.fr = .6; // lecture lente par défaut (réglable dans les paramètres)
document.head.append(h('style', null, `
.frp{direction:ltr;text-align:left}.frp .ar{direction:rtl;text-align:right;font-weight:600;color:#6b6385;font-size:15px;margin-top:2px}
.fr-tiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr;margin:8px 0}
.fr-tile{min-width:64px;padding:8px 12px;border-radius:14px;border:3px solid var(--line);background:#fff;font-weight:800;font-size:26px;box-shadow:0 3px 0 var(--line)}
.fr-tile.c{color:#ef4b5f}.fr-tile.v{color:#3d8bfd}.fr-tile.sel{border-color:#22b573;background:#dcf7e9}.fr-tile.used{opacity:.35}
.fuse{display:flex;align-items:center;justify-content:center;gap:10px;direction:ltr;font-size:46px;font-weight:900;margin:8px 0}
.fuse .c{color:#ef4b5f}.fuse .v{color:#3d8bfd}.fuse .eq{color:#6b6385;font-size:34px}
.fuse .res{background:#fff3c4;border-radius:16px;padding:0 14px;animation:pop .5s}
@keyframes pop{0%{transform:scale(.3)}70%{transform:scale(1.15)}100%{transform:scale(1)}}
.sent{direction:ltr;text-align:left;font-size:27px;line-height:1.7;font-weight:700;display:flex;flex-wrap:wrap;gap:4px 8px;justify-content:center;margin:8px 0}
.sent .w{padding:0 4px;border-radius:8px;cursor:pointer;border:0;background:none;font:inherit;color:inherit}
.sent .w.on{background:#ffe27a}.sent .w.ok{background:#bff0d6}.sent .w.bad{background:#ffd6dc}
.txt{direction:ltr;text-align:left;font-size:21px;line-height:1.75;background:#fffaf0;border:3px solid #f0e3cf;border-radius:18px;padding:12px 14px}
.txt p{margin:4px 0;display:flex;gap:8px;align-items:flex-start}.txt p span{flex:1}.txt .say{flex:none;width:38px;height:38px;font-size:18px}
.rd-sec{margin:12px 0 4px;font-weight:800;color:#6b6385}
.rd-grid{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr}
.rd-grid button{font-size:24px;font-weight:800;padding:8px 12px;min-width:62px;border-radius:14px;border:3px solid var(--line);background:#fff;box-shadow:0 3px 0 var(--line)}
.rd-grid button .emo{font-size:30px;display:block}.rd-grid button small{display:block;font-size:16px}
.rd-grid button:active{transform:translateY(3px);box-shadow:none}
.hl{color:#ef4b5f}
.scene{position:relative;width:240px;height:200px;margin:6px auto;background:#f3f8ff;border-radius:20px}
.scene .box{position:absolute;left:80px;top:70px;font-size:78px;line-height:1}
.scene .pet{position:absolute;font-size:44px;line-height:1}
.duo{display:flex;gap:10px;align-items:flex-start;direction:ltr;margin:8px 0}
.duo .who{font-size:40px}.duo .bub{background:#fff;border:3px solid #8e6cff;border-radius:18px 18px 18px 4px;padding:8px 14px;font-weight:800;font-size:22px;text-align:left}
.duo.r{flex-direction:row-reverse}.duo.r .bub{border-color:#22b573;border-radius:18px 18px 4px 18px}
.speedbar{display:flex;gap:6px;justify-content:center;margin:6px 0}.speedbar button{font-size:15px}
`));

/* ---------- outils ---------- */
const frP = (fr, ar) => h('div', { class: 'frp' }, fr, ar ? h('div', { class: 'ar' }, ar) : null);
/* Prononciation : le moteur vocal lit mal les lettres et syllabes isolées ; on lui écrit ce qu'il doit dire. */
const LNAME = { a: 'a', b: 'bé', c: 'cé', d: 'dé', e: 'eu', f: 'èf', g: 'jé', h: 'ache', i: 'i', j: 'ji', k: 'ka', l: 'èl', m: 'èm', n: 'ène', o: 'o', p: 'pé', q: 'ku', r: 'èr', s: 'èss', t: 'té', u: 'u', v: 'vé', w: 'double vé', x: 'ix', y: 'i grec', z: 'zèd', 'é': 'é', 'è': 'è', 'ê': 'è' };
const CONS = 'bcdfghjklmnpqrstvwxz';
function frSpoken(tok) {
  const w = tok.toLowerCase(); if (!/^[a-zéèêç]{1,4}$/.test(w)) return tok;
  if (w.length === 1) return LNAME[w] || tok;                                 // une lettre seule : son nom
  if (w.length === 2 && CONS.includes(w[0]) && w[0] === w[1]) return LNAME[w[0]];
  let m;
  if ((m = w.match(/^([bcdfghjklmnpqrstvwxz]{1,2})([aeiouyéè])$/))) {           // consonne(s) + voyelle
    let [, c, v] = m;
    if (v === 'e') v = 'eu'; if (v === 'y') v = 'i';
    if (c === 'g' && /^(eu|i|é|è)$/.test(v)) c = 'j'; if (c === 'c' && !/^(eu|i|é|è)$/.test(v)) c = 'k'; if (c === 'c') c = 's';
    if (c === 'q') c = 'k';
    return c + v;
  }
  if ((m = w.match(/^([bcdfghjklmnpqrstvwxz]{1,2})(oi|ai|au|eau|in)$/))) return m[1] + { oi: 'oua', ai: 'è', au: 'o', eau: 'o', in: 'ain' }[m[2]];
  if (['ou', 'on', 'an', 'in', 'oi', 'un', 'en', 'om', 'am', 'im'].includes(w) && !(w === 'am' || w === 'im')) return w;
  if ((m = w.match(/^([aeiouyé])([bcdfgklmnpqrstvxz])$/))) {                  // syllabe inversée : am, or, il…
    const [, v, c] = m; return (v === 'y' ? 'i' : v) + (c === 's' ? 'sse' : c === 'r' || c === 'l' ? c + 'e' : c + 'e');
  }
  if (w === 'ill') return 'ille'; if (w === 'gn') return 'gne'; if (w === 'ch') return 'che'; if (w === 'eau') return 'o'; if (w === 'ai') return 'è'; if (w === 'au') return 'o'; if (w === 'eu') return 'eu';
  if (w === 'ou' || w === 'on' || w === 'an' || w === 'in' || w === 'oi' || w === 'un') return w;
  return tok;
}
const REALW = new Set(['et', 'es', 'as', 'est', 'en', 'un', 'on', 'ou', 'où', 'au', 'eu', 'ai']);
window.frSpokenPublic = t => frSpoken(t);
const frText = t => { const x = String(t).trim(); if (/\s/.test(x) || REALW.has(x.toLowerCase())) return t; return frSpoken(x); };
// Lettres et syllabes isolées : sons enregistrés (voix française de synthèse fixe, toujours la même prononciation).
const SND = FRD.SND || {}; let sndA = null;
function playClip(tok, then) {
  const f = SND[tok]; if (!f || !S.voice) return false;
  { const r = Math.max(.8, Math.min(1.25, rateOf('fr') / .6)); let done = false; const fin = () => { if (done) return; done = true; then && then(); };
    if (nativeClip(f, r, () => later(fin, 250))) { later(fin, 3000); return true; } }
  try {
    if (sndA) { sndA.onended = null; sndA.pause(); }
    const a = sndA = new Audio('snd/' + f); a.playbackRate = Math.max(.8, Math.min(1.25, rateOf('fr') / .6));
    let done = false; const fin = () => { if (done) return; done = true; then && then(); };
    a.onended = () => later(fin, 250); later(fin, 2600);
    const pr = a.play(); if (pr && pr.catch) pr.catch(() => { _speak0(frText(tok), 'fr'); });
    return true;
  } catch (e) { return false; }
}
const _speak0 = speak; let spSeq = 0;
// Toutes les lectures françaises passent par ici. Le texte est coupé aux « : » et « , » :
// une lettre ou une syllabe seule est jouée depuis son enregistrement, le reste est lu par la voix du téléphone.
const clipBusy = () => (window.__nClip && Date.now() - window.__nClip < 3000) || (sndA && !sndA.paused && !sndA.ended);
const _ttsFr = (t, my) => { const t0 = Date.now(); const go = () => { if (my !== spSeq) return; if (clipBusy() && Date.now() - t0 < 3000) return later(go, 120); _speak0(t, 'fr'); }; go(); };
speak = (t, lang) => {
  if (lang !== 'fr') return _speak0(t, lang);
  const my = ++spSeq;
  const parts = String(t).split(/\s*[:,]\s*/).map(x => x.trim()).filter(x => x && !/^[?!.]+$/.test(x));
  const isClip = x => { const k = x.replace(/[?!.]+$/, '').trim().toLowerCase(); return !/\s/.test(k) && !REALW.has(k) && SND[k] ? k : null; };
  if (parts.length <= 1) { const k = parts[0] && isClip(parts[0]); if (k && playClip(k)) return; return _ttsFr(frText(t), my); }
  if (!parts.some(isClip)) return _ttsFr(t, my);
  let i = 0;
  const next = () => {
    if (my !== spSeq || i >= parts.length) return; const x = parts[i++]; const k = isClip(x);
    if (k && playClip(k, next)) return;
    _ttsFr(frText(x), my); later(next, (350 + x.length * 80) / Math.max(.5, rateOf('fr') / .6));
  };
  next();
};
const frSay = t => speak(t, 'fr');
const wordsOf = s => String(s).split(/\s+/).filter(Boolean).reduce((a, w) => { if (/^[.,!?;:»]+$/.test(w) && a.length) a[a.length - 1] += '\u00a0' + w; else a.push(w); return a; }, []);
const clean = w => w.replace(/[.,!?;:«»"\u00a0]/g, '');
function choiceEx({ fr, ar, say, top, opts, ans, explain, size = 22, kind }) {
  const order = R.shuffle(opts.map(o => ({ o, ok: String(o) === String(ans) })));
  return {
    lang: 'fr', sayLang: 'fr', prompt: frP(fr, ar), say: say || fr, noCheck: true,
    build(area, ui) {
      top && top(area, ui);
      const bs = order.map(({ o, ok }) => { const em = isEmoji(o); const b = h('button', { class: 'choice', dir: 'ltr', style: em ? 'min-width:84px' : `font-size:${size}px` }, em ? h('span', { class: 'emo', style: 'font-size:42px' }, o) : o);
        b.onclick = () => { if (ui.locked) return; b.classList.add(ok ? 'ok' : 'bad'); if (!ok) b.disabled = true; if (!em && !ok) frSay(o); ui.report(ok); }; return b; });
      area.append(h('div', { class: 'row', style: 'margin-top:12px', dir: 'ltr' }, bs));
      return { showAnswer() { bs.find(b => order[bs.indexOf(b)].ok)?.classList.add('ok'); }, explain: explain || String(ans) };
    }
  };
}
const bigSay = (t, label = '🔊') => h('button', { class: 'act', style: 'flex:none;width:130px;font-size:40px;margin:6px auto;display:block', onclick: () => frSay(t) }, label);
const emoBig = e => h('div', { class: 'emo', style: 'font-size:84px;text-align:center;line-height:1.2' }, e);
function karaoke(el, text) { // lit la phrase et surligne les mots un par un
  frSay(text); const ws = [...el.querySelectorAll('.w')]; if (!ws.length) return;
  const rate = rateOf('fr'); let t = 0;
  ws.forEach((w, i) => { const d = (220 + clean(w.textContent).length * 85) / rate; later(() => { ws.forEach(x => x.classList.remove('on')); w.classList.add('on'); }, t); t += d; });
  later(() => ws.forEach(x => x.classList.remove('on')), t + 300);
}
function sentNode(s, onWord) {
  const box = h('div', { class: 'sent' });
  wordsOf(s).forEach(w => { const b = h('button', { class: 'w' }, w); b.onclick = () => { if (onWord) onWord(b, w); else frSay(clean(w)); }; box.append(b); });
  return box;
}

/* ---------- 1) Les lettres ---------- */
G.frLetter = (lvl, p = {}) => {
  const items = p.items || FRD.ALPHA; const it = R.pick(items); const L = it[0];
  if (lvl === 2 && items.length >= 4) {
    const set = R.sample(items, 4);
    return Object.assign(G.matchPairs(lvl, { lang: 'fr', pairs: set.map(x => [x[0], x[0].toLowerCase()]) }), { prompt: frP('Relie la majuscule à la minuscule.', 'صِلِ الْحَرْفَ الْكَبِيرَ بِالْحَرْفِ الصَّغِير'), say: 'Relie la majuscule à la minuscule.' });
  }
  if (lvl === 3) {
    const others = R.sample(items.filter(x => x !== it), 2).map(x => x[2]);
    return choiceEx({ fr: `Quelle image commence par la lettre « ${L} » ?`, ar: `أَيُّ صُورَةٍ تَبْدَأُ بِالْحَرْف ${L}؟`, say: `Quelle image commence par la lettre : ${L.toLowerCase()} ?`, top: a => a.append(h('div', { class: 'bignum' }, L + ' ' + L.toLowerCase())), opts: [it[2], ...others], ans: it[2], explain: `${L} comme ${it[1]} ${it[2]}` });
  }
  const opts = [L, ...R.sample(items.filter(x => x !== it), 2).map(x => x[0])];
  return choiceEx({ fr: 'Écoute et trouve la lettre.', ar: 'اسْتَمِعْ وَابْحَثْ عَنِ الْحَرْف', say: `Écoute et trouve la lettre : ${L.toLowerCase()}, comme ${it[1]}`, top: a => a.append(bigSay(`${L.toLowerCase()}, comme ${it[1]}`)), opts: opts.map(x => x + ' ' + x.toLowerCase()), ans: L + ' ' + L.toLowerCase(), size: 30, explain: `${L} ${L.toLowerCase()} comme ${it[1]} ${it[2]}` });
};

/* ---------- 2) Les syllabes : fusion consonne + voyelle ---------- */
const VOY = ['a', 'e', 'i', 'o', 'u', 'é'];
function sylList(p) { return p.list || (p.c || []).flatMap(c => (p.v || VOY).map(v => c + v)); }
G.syllFuse = (lvl, p = {}) => {
  const list = sylList(p); const s = R.pick(list);
  const cv = !p.list && p.c ? [p.c.find(c => s.startsWith(c)), s.slice(p.c.find(c => s.startsWith(c)).length)] : null;
  const mode = cv && lvl >= 2 && R.chance(.5) ? 'build' : 'pick';
  if (mode === 'pick') {
    const opts = [s, ...R.sample(list.filter(x => x !== s), lvl === 1 ? 2 : 3)];
    return choiceEx({ fr: 'Écoute la syllabe et trouve-la.', ar: 'اسْتَمِعْ إِلَى الْمَقْطَعِ وَابْحَثْ عَنْه', say: 'Écoute la syllabe : ' + frSpoken(s) + '.', size: 30,
      top: a => { a.append(bigSay(s)); if (cv && lvl === 1) a.append(h('div', { class: 'fuse' }, h('span', { class: 'c' }, cv[0]), h('span', { class: 'eq' }, '+'), h('span', { class: 'v' }, cv[1]), h('span', { class: 'eq' }, '='), h('span', { class: 'res' }, '?'))); },
      opts, ans: s, explain: cv ? `${cv[0]} + ${cv[1]} = ${s}` : s });
  }
  const cons = [...new Set([cv[0], ...R.sample(p.c.filter(c => c !== cv[0]), Math.min(2, p.c.length - 1)), ...R.sample(['m', 'p', 'l', 'r', 't', 's', 'n', 'b'].filter(c => c !== cv[0]), 1)])].slice(0, 3);
  const vows = [...new Set([cv[1], ...R.sample(VOY.filter(v => v !== cv[1]), 2)])];
  return {
    lang: 'fr', sayLang: 'fr', prompt: frP('Écoute et fabrique la syllabe : une consonne + une voyelle.', 'اسْتَمِعْ وَرَكِّبِ الْمَقْطَع: حَرْفٌ سَاكِن + حَرْفُ مَدّ'), say: 'Écoute et fabrique la syllabe : ' + frSpoken(s) + '.',
    build(area, ui) {
      let c = null, v = null; const res = h('span', { class: 'res' }, '?');
      const out = h('div', { class: 'fuse' }, h('span', { class: 'c' }, '_'), h('span', { class: 'eq' }, '+'), h('span', { class: 'v' }, '_'), h('span', { class: 'eq' }, '='), res);
      const draw = () => { out.children[0].textContent = c || '_'; out.children[2].textContent = v || '_'; res.textContent = c && v ? c + v : '?'; };
      const row = (arr, cls, set) => h('div', { class: 'fr-tiles' }, R.shuffle(arr).map(x => { const b = h('button', { class: 'fr-tile ' + cls }, x); b.onclick = () => { if (ui.locked) return; sfx.tap(); set(x); b.parentNode.querySelectorAll('.fr-tile').forEach(y => y.classList.toggle('sel', y === b)); draw(); if (c && v) frSay(c + v); else frSay(x); }; return b; }));
      area.append(bigSay(s), out, row(cons, 'c', x => c = x), row(vows, 'v', x => v = x));
      ui.setCheck(() => c + v === s);
      return { hint: () => { ui.aid(`La syllabe commence par « ${cv[0]} ».`); frSay(s); }, showAnswer() { c = cv[0]; v = cv[1]; draw(); }, explain: `${cv[0]} + ${cv[1]} = ${s}` };
    }
  };
};

/* ---------- 3) Mots en syllabes : la syllabe qui manque ---------- */
G.syllMissing = (lvl, p = {}) => {
  const pool = p.words || FRD.SYLW; const [w, e] = R.pick(pool); const syl = w.split('-');
  if (lvl === 3 && syl.length > 1 && R.chance(.5)) return G.syllables(lvl, { lang: 'fr', w, e });
  const i = R.int(0, syl.length - 1); const ans = syl[i];
  const all = [...new Set(pool.flatMap(x => x[0].split('-')))].filter(x => x !== ans);
  const opts = [ans, ...R.sample(all, lvl === 1 ? 2 : 3)];
  return choiceEx({ fr: 'Quelle syllabe manque ?', ar: 'مَا الْمَقْطَعُ النَّاقِص؟', say: 'Quelle syllabe manque ? ' + syl.join(''), size: 28,
    top: a => a.append(emoBig(e), bigSay(syl.join('')), h('div', { class: 'fuse', style: 'font-size:38px' }, syl.map((x, j) => h('span', { class: j === i ? 'res' : (j % 2 ? 'v' : 'c') }, j === i ? '?' : x)))), opts, ans, explain: syl.join(' - ') });
};

/* ---------- 4) Les sons : où entends-tu le son ? ---------- */
G.soundHunt = (lvl, p = {}) => {
  const S0 = p.s; const yes = p.w; const others = FRD.SONS.filter(x => x.s !== S0).flatMap(x => x.w).filter(([w]) => !w.includes(S0.replace('é', 'é')));
  const it = R.pick(yes); const seen = new Set([it[0], it[1]]); const uniq = R.shuffle(others).filter(x => !seen.has(x[0]) && !seen.has(x[1]) && seen.add(x[0]) && seen.add(x[1]));
  const no = uniq.slice(0, lvl === 1 ? 2 : 3);
  const pics = lvl < 3;
  return choiceEx({ fr: `Où entends-tu le son « ${S0} » ?`, ar: `أَيْنَ تَسْمَعُ الصَّوْتَ « ${S0} »؟`, say: `Où entends-tu le son ${frSpoken(S0)} ? ` + (pics ? [it, ...no].map(x => x[0]).join(', ') : ''),
    top: a => { a.append(h('div', { class: 'bignum', style: 'color:#ef4b5f' }, S0)); if (pics) a.append(h('div', { class: 'note', style: 'text-align:center' }, '👆 ', 'Touche 🔊 pour écouter chaque mot – اضْغَطْ لِتَسْمَعَ الْكَلِمَات'), h('div', { class: 'row', dir: 'ltr' }, R.shuffle([it, ...no]).map(x => h('button', { class: 'chip', onclick: () => frSay(x[0]) }, h('span', { class: 'emo' }, x[1]), ' 🔊')))); },
    opts: [it, ...no].map(x => pics ? x[1] : x[0]), ans: pics ? it[1] : it[0], explain: `${it[0]} ${it[1]} : ${it[0].replace(S0, '[' + S0 + ']')}` });
};

/* ---------- 5) Lecture : trouve le mot dans la phrase ---------- */
G.wordHunt = (lvl, p = {}) => {
  const list = p.sentences.filter(s => wordsOf(s).length <= [6, 8, 12][lvl - 1]); const s = R.pick(list.length ? list : p.sentences);
  const ws = wordsOf(s).map(clean).filter(w => w.length > 2); const target = R.pick(ws.length ? ws : wordsOf(s).map(clean));
  return {
    lang: 'fr', sayLang: 'fr', prompt: frP('Lis la phrase. Écoute le mot et touche-le.', 'اقْرَأِ الْجُمْلَة، اسْتَمِعْ إِلَى الْكَلِمَةِ ثُمَّ اضْغَطْ عَلَيْهَا'), say: 'Touche le mot : ' + target, noCheck: true,
    build(area, ui) {
      const node = sentNode(s, (b, w) => { if (ui.locked) return; const ok = clean(w).toLowerCase() === target.toLowerCase(); b.classList.add(ok ? 'ok' : 'bad'); frSay(clean(w)); ui.report(ok); });
      area.append(bigSay(target, '🔊 mot'), node, h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => karaoke(node, s) }, '📖 Écouter la phrase')));
      return { hint: () => ui.aid(`Le mot commence par « ${target[0]} ».`), showAnswer() { node.querySelectorAll('.w').forEach(b => { if (clean(b.textContent).toLowerCase() === target.toLowerCase()) b.classList.add('ok'); }); }, explain: s };
    }
  };
};

/* ---------- 6) Compréhension d'un texte ---------- */
function textBox(lines) { return h('div', { class: 'txt' }, lines.map(l => h('p', null, h('span', null, l), h('button', { class: 'say', onclick: () => frSay(l) }, '🔊')))); }
G.readQuiz = (lvl, p = {}) => choiceEx({ fr: p.q, ar: p.ar ? 'السُّؤَال: ' + p.ar : 'اقْرَأِ النَّصَّ ثُمَّ أَجِبْ', say: p.q, size: 19,
  top: a => { if (p.e) a.append(h('div', { class: 'emo', style: 'font-size:60px;text-align:center' }, p.e)); a.append(textBox(p.lines)); }, opts: p.opts, ans: p.opts[0], explain: p.opts[0] });
const animalLines = a => [a.intro, a.hab, `La femelle s'appelle ${a.fem}.`, `Le petit s'appelle ${a.pet}.`, `Il mange ${a.mange}.`, a.cri];
G.foretGen = (lvl, p = {}) => {
  const all = FRD.FORET; const a = p.n ? all.find(x => x.n === p.n) : R.pick(all); const oth = R.sample(all.filter(x => x !== a), 2);
  const T = R.pick(['fem', 'pet', 'mange', 'hab', 'who'].slice(0, lvl === 1 ? 3 : 5));
  const short = x => x.n.replace(/^(Le |La |L')/, m => m.toLowerCase());
  const Q = {
    fem: [`Comment s'appelle la femelle ${a.n.startsWith("L'") ? "de l'" + a.n.slice(2).toLowerCase() : 'du ' + a.n.slice(3).toLowerCase()} ?`, 'مَا اسْمُ الْأُنْثَى؟', [a.fem, ...oth.map(x => x.fem)]],
    pet: [`Comment s'appelle le petit ${a.n.startsWith("L'") ? "de l'" + a.n.slice(2).toLowerCase() : 'du ' + a.n.slice(3).toLowerCase()} ?`, 'مَا اسْمُ الصَّغِير؟', [a.pet, ...oth.map(x => x.pet)]],
    mange: [`Que mange ${short(a)} ?`, 'مَاذَا يَأْكُل؟', [a.mange, ...oth.map(x => x.mange)]],
    hab: [`Où vit ${short(a)} ?`, 'أَيْنَ يَعِيش؟', [a.hab.replace(/^Il vit /, ''), ...oth.map(x => x.hab.replace(/^Il vit /, ''))]],
    who: ['De quel animal parle le texte ?', 'عَنْ أَيِّ حَيَوَانٍ يَتَحَدَّثُ النَّصّ؟', [a.e, ...oth.map(x => x.e)]],
  }[T];
  const opts = [...new Set(Q[2])]; if (opts.length < 2) return G.readQuiz(lvl, { q: a.q[0][0], ar: a.q[0][2], opts: a.q[0][1], lines: animalLines(a), e: a.e });
  const lines = T === 'who' ? animalLines(a).map(l => l.replace(new RegExp(a.n.replace(/^(Le |La |L')/, ''), 'gi'), '…')) : animalLines(a);
  return G.readQuiz(lvl, { q: Q[0], ar: Q[1], opts, lines, e: T === 'who' ? '❓' : a.e });
};

/* ---------- 7) Grammaire ---------- */
const VOW0 = /^[aeiouéèêhœ]/i;
G.article = (lvl, p = {}) => {
  const [w, g, e] = R.pick(FRD.NOMS); const mode = p.mode || (lvl === 1 ? 'un' : lvl === 2 ? 'le' : 'nb');
  if (mode === 'un') { const ans = g === 'm' ? 'un' : 'une'; return choiceEx({ fr: `« un » ou « une » ? … ${w}`, ar: 'اخْتَرْ un لِلْمُذَكَّرِ أَوْ une لِلْمُؤَنَّث', say: `un ou une ? ${w}`, size: 28, top: a => a.append(emoBig(e), bigSay(`${ans} ${w}`)), opts: ['un', 'une'], ans, explain: `${ans} ${w}` }); }
  if (mode === 'le') { const ans = VOW0.test(w) ? "l'" : g === 'm' ? 'le' : 'la'; return choiceEx({ fr: `« le », « la » ou « l’ » ? … ${w}`, ar: "le لِلْمُذَكَّر، la لِلْمُؤَنَّث، l' قَبْلَ حَرْفِ مَدّ", say: `le, la ou l' ? ${w}`, size: 28, top: a => a.append(emoBig(e), bigSay((ans === "l'" ? "l'" : ans + ' ') + w)), opts: ['le', 'la', "l'"], ans, explain: (ans === "l'" ? "l'" : ans + ' ') + w }); }
  const many = R.chance(.5); const pl = w === 'cheval' ? 'chevaux' : /(eau|au)$/.test(w) ? w + 'x' : w + 's';
  const one = (g === 'm' ? 'un ' : 'une ') + w, more = 'des ' + pl;
  return choiceEx({ fr: 'Un ou plusieurs ? Choisis le bon groupe de mots.', ar: 'وَاحِدٌ أَمْ أَكْثَر؟ (الْجَمْعُ يَأْخُذُ s أَوْ x)', say: 'Un ou plusieurs ?', size: 24, top: a => a.append(h('div', { class: 'emo', style: 'font-size:56px;text-align:center;letter-spacing:6px' }, many ? e.repeat(3) : e)), opts: [one, more], ans: many ? more : one, explain: `${one} → ${more}` });
};
const ADJ = [['petit', 'petite'], ['grand', 'grande'], ['content', 'contente'], ['fort', 'forte'], ['joli', 'jolie'], ['blond', 'blonde'], ['gentil', 'gentille'], ['fatigué', 'fatiguée'], ['malin', 'maligne'], ['rapide', 'rapide']].filter(x => x[0] !== x[1]);
G.adjFem = (lvl, p = {}) => {
  const [m, f] = R.pick(ADJ); const girl = R.chance(.5); const subj = girl ? R.pick([['La fille', '👧'], ['Ma sœur', '👧'], ['Maman', '👩'], ['La maîtresse', '👩‍🏫']]) : R.pick([['Le garçon', '👦'], ['Mon frère', '👦'], ['Papa', '👨'], ['Le maître', '👨‍🏫']]);
  const ans = girl ? f : m;
  return choiceEx({ fr: `${subj[0]} est ___ .`, ar: 'الْمُؤَنَّثُ يَأْخُذُ غَالِبًا e فِي آخِرِ الصِّفَة', say: `${subj[0]} est … ${m} ou ${f} ?`, size: 26, top: a => a.append(emoBig(subj[1]), bigSay(`${subj[0]} est ${ans}.`)), opts: [m, f], ans, explain: `${subj[0]} est ${ans}.` });
};
const CONJ = { être: ['suis', 'es', 'est', 'est', 'sommes', 'êtes', 'sont'], avoir: ['ai', 'as', 'a', 'a', 'avons', 'avez', 'ont'], aimer: ['aime', 'aimes', 'aime', 'aime', 'aimons', 'aimez', 'aiment'] };
const PRON = ['Je', 'Tu', 'Il', 'Elle', 'Nous', 'Vous', 'Ils'];
const CTX = { être: ['content', 'à la maison', 'en classe', 'gentil'], avoir: ['un chat', 'faim', 'six ans', 'un vélo'], aimer: ['le chocolat', 'les fleurs', 'la musique', 'le football'] };
G.conj = (lvl, p = {}) => {
  const verb = p.verb || R.pick(['être', 'avoir', 'aimer'].slice(0, lvl)); const k = R.int(0, lvl === 1 ? 3 : 6); const ans = CONJ[verb][k];
  let pr = PRON[k]; if (pr === 'Je' && /^[aeiouéh]/.test(ans)) pr = "J'";
  const tail = R.pick(CTX[verb]); const sp = pr.endsWith("'") ? '' : ' ';
  const opts = [...new Set([ans, ...R.sample(CONJ[verb].filter(x => x !== ans), 2)])];
  return choiceEx({ fr: `${pr}${sp}___ ${tail}.  (${verb})`, ar: `صَرِّفِ الْفِعْلَ ${verb} مَعَ الضَّمِير`, say: `Conjugue le verbe ${verb}. ${pr} … ${tail}`, size: 26, opts, ans, explain: `${pr}${sp}${ans} ${tail}.` });
};
const SPOT = { sur: 'left:96px;top:26px;z-index:2', sous: 'left:96px;top:152px;z-index:2', dans: 'left:100px;top:86px;z-index:2;font-size:30px', 'à côté de': 'left:178px;top:104px;z-index:2', devant: 'left:110px;top:112px;z-index:3;font-size:56px', derrière: 'left:118px;top:58px;z-index:1;font-size:36px;opacity:.85' };
G.prepScene = (lvl, p = {}) => {
  const set = lvl === 1 ? ['sur', 'sous', 'dans'] : lvl === 2 ? ['sur', 'sous', 'dans', 'à côté de'] : Object.keys(SPOT);
  const ans = R.pick(set); const pet = R.pick([['Le chat', '🐱'], ['Le chien', '🐶'], ['Le lapin', '🐰'], ['La souris', '🐭']]);
  const opts = [ans, ...R.sample(set.filter(x => x !== ans), Math.min(2, set.length - 1))];
  return choiceEx({ fr: `Où est ${pet[0].toLowerCase()} ? ${pet[0]} est ___ la boîte.`, ar: 'أَيْنَ الْحَيَوَان؟ sur فَوْق، sous تَحْت، dans دَاخِل، à côté de بِجَانِب، devant أَمَام، derrière خَلْف', say: `Où est ${pet[0].toLowerCase()} ?`, size: 22,
    top: a => a.append(h('div', { class: 'scene' }, h('span', { class: 'box emo' }, '📦'), h('span', { class: 'pet emo', style: SPOT[ans] }, pet[1]))), opts, ans, explain: `${pet[0]} est ${ans} la boîte.` });
};
const PUNCT = [['Le chat dort', '.'], ['Comment tu t’appelles', '?'], ['Bravo', '!'], ['Où est mon cartable', '?'], ['Il fait beau aujourd’hui', '.'], ['Quel beau dessin', '!'], ['Est-ce que tu viens', '?'], ['Je mange une pomme', '.'], ['Attention', '!'], ['Qui est-ce', '?'], ['Maman prépare le dîner', '.'], ['Quelle belle fleur', '!']];
G.punct = (lvl, p = {}) => { const [s, ans] = R.pick(PUNCT); return choiceEx({ fr: `Quel signe met-on à la fin ? « ${s} … »`, ar: 'النُّقْطَةُ . لِلْخَبَر، ؟ لِلسُّؤَال، ! لِلتَّعَجُّب', say: s, size: 34, top: a => a.append(bigSay(s + ans)), opts: ['.', '?', '!'], ans, explain: s + ' ' + ans }); };
const CONTR = [['grand', '🐘', 'petit', '🐭'], ['chaud', '🔥', 'froid', '❄️'], ['le jour', '☀️', 'la nuit', '🌙'], ['rapide', '🐇', 'lent', '🐢'], ['content', '😊', 'triste', '😢'], ['plein', '🍯', 'vide', '📭'], ['haut', '⬆️', 'bas', '⬇️'], ['propre', '🧼', 'sale', '💩'], ['ouvert', '🔓', 'fermé', '🔒']];
G.contraires = (lvl, p = {}) => { const set = R.sample(CONTR, lvl === 1 ? 3 : 4); return Object.assign(G.matchPairs(lvl, { lang: 'fr', pairs: set.map(x => [x[1] + ' ' + x[0], x[3] + ' ' + x[2]]) }), { prompt: frP('Relie chaque mot à son contraire.', 'صِلْ كُلَّ كَلِمَةٍ بِضِدِّهَا'), say: 'Relie chaque mot à son contraire.' }); };

/* ---------- 8) Je parle : dialogues ---------- */
G.dialogue = (lvl, p = {}) => {
  const d = p.d; const [q, a] = R.pick(d); const others = R.sample(FRD.DIALOGUES.flatMap(x => x.d).map(x => x[1]).filter(x => x !== a), lvl === 1 ? 1 : 2);
  return choiceEx({ fr: 'Écoute la question et choisis la bonne réponse.', ar: 'اسْتَمِعْ إِلَى السُّؤَالِ وَاخْتَرِ الْجَوَابَ الْمُنَاسِب', say: q, size: 19,
    top: ar => ar.append(h('div', { class: 'duo' }, h('span', { class: 'who emo' }, '👧'), h('div', { class: 'bub' }, q, ' ', h('button', { class: 'chip', onclick: () => frSay(q) }, '🔊'))), h('div', { class: 'duo r' }, h('span', { class: 'who emo' }, '👦'), h('div', { class: 'bub' }, '…'))), opts: [a, ...others], ans: a, explain: `— ${q}  — ${a}` });
};

/* ---------- 9) Écriture : dictée de mots ---------- */
G.dictee = (lvl, p = {}) => { const [w, e] = R.pick(p.words); return G.spellWord(lvl, { lang: 'fr', w, e: lvl === 3 ? null : e }); };

Object.assign(SKILL_NAMES, { frLetter: 'les lettres', syllFuse: 'les syllabes', syllMissing: 'les mots en syllabes', soundHunt: 'les sons', wordHunt: 'lire une phrase', readQuiz: 'comprendre un texte', foretGen: 'les animaux de la forêt', article: 'un, une, le, la', adjFem: 'masculin / féminin', conj: 'être, avoir, aimer', prepScene: 'sur, sous, dans…', punct: 'la ponctuation', contraires: 'les contraires', dialogue: 'je parle', dictee: 'la dictée' });

/* ============================================================
   Les unités (construites à partir des données)
   ============================================================ */
const gF = (kind, p) => ({ kind, p: Object.assign({ lang: 'fr' }, p || {}) });
const X = (type, p) => Object.assign({ type }, p || {});
const SECTIONS = [];
const pack = (id, ic, title, ar, c, units) => { const pk = { id: 'fr-' + id, subject: 'fr', lang: 'fr', grade: 1, short: title, title, ar, ic, c, units, frApp: true }; SECTIONS.push(pk); (window.BOOK_PACKS = window.BOOK_PACKS || []).push(pk); return pk; };

// 1. Les lettres
const AL = FRD.ALPHA, alU = (from, to, ic) => { const it = AL.slice(from, to); return { id: 'al' + from, ic, title: `Les lettres ${it[0][0]} à ${it[it.length - 1][0]}`, ar: 'الْحُرُوفُ وَكَلِمَاتُهَا',
  read: { letters: it }, vocab: it.map(x => ({ e: x[2], fr: x[1] })), modes: ['listen', 'wordToPic', 'first'], gen: [gF('frLetter', { items: it }), gF('frLetter', { items: it }), gF('frLetter', { items: AL })],
  exercises: it.slice(0, 4).map(x => X('firstLetter', { w: x[1], e: x[2] })) }; };
pack('lettres', '🔤', 'Les lettres', 'الْحُرُوف', '#ff6b4a', [alU(0, 7, '🅰️'), alU(7, 14, '🦁'), alU(14, 20, '🍎'), alU(20, 26, '🦓'),
  { id: 'voy', ic: '🔵', title: 'Les voyelles : a e i o u y é', ar: 'حُرُوفُ الْمَدّ', read: { syl: ['a', 'e', 'i', 'o', 'u', 'y', 'é', 'è'] }, vocab: [['🍍', 'ananas'], ['🐘', 'éléphant'], ['🏝️', 'île'], ['🍊', 'orange'], ['🏭', 'usine'], ['👀', 'yeux']].map(([e, fr]) => ({ e, fr })), modes: ['first', 'listen', 'wordToPic'], gen: [gF('syllFuse', { list: ['a', 'e', 'i', 'o', 'u', 'é', 'y'] }), gF('frLetter', { items: AL.filter(x => 'AEIOUY'.includes(x[0])) })] }]);

// 2. Les syllabes
const syU = (cs, ic, words) => ({ id: 'sy-' + cs.join(''), ic, title: 'Les syllabes avec ' + cs.join(', '), ar: 'الْمَقَاطِع: حَرْفٌ + حَرْفُ مَدّ', read: { fuse: cs, syl: sylList({ c: cs }) }, gen: [gF('syllFuse', { c: cs }), gF('syllFuse', { c: cs }), gF('syllFuse', { c: cs }), gF('syllMissing', { words })], exercises: [X('syllFuse', { c: cs }), X('syllFuse', { c: cs }), X('syllMissing', { words })] });
const SW = FRD.SYLW, swWith = cs => { const f = SW.filter(([w]) => w.split('-').some(s => cs.some(c => s.startsWith(c)))); return f.length >= 3 ? f : SW; };
pack('syllabes', '🧩', 'Les syllabes', 'الْمَقَاطِع', '#4a90ff', [syU(['m', 'n'], '🌙', swWith(['m', 'n'])), syU(['p', 'b'], '🎈', swWith(['p', 'b'])), syU(['t', 'd'], '🐢', swWith(['t', 'd'])), syU(['l', 'r'], '🦁', swWith(['l', 'r'])), syU(['s', 'f'], '☀️', swWith(['s', 'f'])), syU(['v', 'j'], '🚲', swWith(['v', 'j'])),
  { id: 'sy-cg', ic: '🐱', title: 'c et g : ca co cu / ce ci – ga go gu / ge gi', ar: 'c وَ g: صَوْتَانِ حَسَبَ الْحَرْفِ الَّذِي بَعْدَهُمَا', read: { syl: ['ca', 'co', 'cu', 'ce', 'ci', 'ga', 'go', 'gu', 'ge', 'gi'] }, gen: [gF('syllFuse', { list: ['ca', 'co', 'cu', 'ce', 'ci', 'ga', 'go', 'gu', 'ge', 'gi'] }), gF('syllMissing', { words: SW.filter(([w]) => /(^|-)(c|g)/.test(w)) })] },
  { id: 'sy-cx', ic: '🌟', title: 'Les syllabes complexes : moi, mou, mon, min', ar: 'مَقَاطِعُ مُرَكَّبَة', read: { syl: ['moi', 'mou', 'mon', 'min', 'mai', 'loi', 'lou', 'lon', 'boi', 'bou', 'bon', 'poi', 'pou', 'pon', 'toi', 'tou', 'ton', 'voi', 'vou'] }, gen: [gF('syllFuse', { list: ['moi', 'mou', 'mon', 'min', 'mai', 'loi', 'lou', 'lon', 'boi', 'bou', 'bon', 'poi', 'pou', 'pon', 'toi', 'tou', 'ton'] }), gF('syllFuse', { list: ['cla', 'fra', 'bla', 'fla', 'cra', 'cli', 'fri', 'blo', 'flu', 'cro', 'tra', 'pri'] })] },
  { id: 'sy-inv', ic: '🔄', title: 'Les syllabes inversées : am, or, il', ar: 'الْمَقَاطِعُ الْمَعْكُوسَة', read: { syl: ['am', 'ar', 'al', 'ab', 'or', 'ol', 'op', 'il', 'ir', 'is', 'ur', 'us', 'up', 'ap', 'af', 'id'] }, gen: [gF('syllFuse', { list: ['am', 'ar', 'al', 'ab', 'or', 'ol', 'op', 'il', 'ir', 'is', 'ur', 'us', 'up', 'ap'] })] },
  { id: 'sy-mots', ic: '🍌', title: 'Je lis des mots en syllabes', ar: 'أَقْرَأُ كَلِمَاتٍ مَقْطَعًا مَقْطَعًا', read: { sylw: SW }, gen: [gF('syllMissing'), gF('syllMissing'), gF('syllables', { w: 'ba-na-ne', e: '🍌' })], exercises: SW.slice(0, 8).map(([w, e]) => X('syllables', { w, e })) }]);

// 3. Fiches de lecture (Livret des syllabes : « fiches de lecture » + « Je lis avec Zina »)
const ZL = FRD.ZINA, FL = FRD.FICHES;
const ficheU = z => {
  const f = FL.find(x => x.l === z.l); const L = z.l;
  const simple = z.simple || ['a', 'o', 'i', 'u', 'e', 'é', 'y'].map(v => L + v);
  const phr = z.phr.concat(f ? f.phr : []);
  const pic = [z.mot, ...z.mots]; const words = pic.map(([w, e]) => ({ e, fr: w }));
  return { id: 'fi-' + L + (z.voy ? 'v' : ''), ic: z.mot[1], title: `La lettre ${L.toUpperCase()} ${L} – ${z.mot[0]}`, ar: 'بِطَاقَةُ قِرَاءَة: الْحَرْف، الْمَقَاطِع، الْكَلِمَات، الْجُمَل',
    read: { big: L.toUpperCase() + ' ' + L, motJour: z.mot, syl: simple, cx: z.cx, syl2: f ? f.syl : null, pic, mots: f ? f.mots : null, phr },
    vocab: words, modes: ['picToWord', 'wordToPic', 'listen', 'first', 'missing', 'spell'], sentences: phr,
    gen: [gF('syllFuse', { list: simple.concat(z.cx) }), gF('wordHunt', { sentences: phr }), gF('wordHunt', { sentences: phr }), gF('dictee', { words: pic })],
    exercises: [X('syllFuse', { list: simple }), X('syllFuse', { list: z.cx }), X('spellWord', { w: z.mot[0], e: z.mot[1] }), ...z.phr.map(s => X('orderWords', { sentence: s.replace(/\.$/, '') })), ...(f ? f.phr.slice(0, 3).map(s => X('wordHunt', { sentences: [s] })) : [])] };
};
pack('fiches', '📖', 'Fiches de lecture', 'بِطَاقَاتُ الْقِرَاءَة', '#2fbf71', ZL.map(ficheU));

// 4. Les sons
pack('sons', '🔊', 'Les sons', 'الْأَصْوَاتُ الْمُرَكَّبَة', '#a65cf0', FRD.SONS.map(x => ({ id: 'so-' + x.s, ic: x.w[0][1], title: `Le son « ${x.s} » – ${x.w[0][0]}`, ar: 'صَوْتٌ وَاحِدٌ بِحَرْفَيْنِ أَوْ أَكْثَر',
  read: { big: x.s, pic: x.w, hl: x.s, phr: [x.p] }, vocab: x.w.map(([w, e]) => ({ e, fr: w })), modes: ['listen', 'wordToPic', 'spell', 'missing'],
  gen: [gF('soundHunt', { s: x.s, w: x.w }), gF('soundHunt', { s: x.s, w: x.w }), gF('dictee', { words: x.w }), gF('wordHunt', { sentences: [x.p] })],
  exercises: [X('soundHunt', { s: x.s, w: x.w }), X('soundHunt', { s: x.s, w: x.w }), X('orderWords', { sentence: x.p.replace(/\.$/, '') }), X('spellWord', { w: x.w[0][0], e: x.w[0][1] })] })));

// 5. Les animaux de la forêt
pack('foret', '🦊', 'Les animaux de la forêt', 'حَيَوَانَاتُ الْغَابَة', '#e07b39', FRD.FORET.map(a => ({ id: 'fo-' + a.e, ic: a.e, title: a.n, ar: 'أَقْرَأُ نَصًّا وَأُجِيبُ عَنِ الْأَسْئِلَة',
  read: { big: a.e, text: animalLines(a) }, sentences: animalLines(a),
  gen: [gF('foretGen', { n: a.n }), gF('foretGen', { n: a.n }), gF('foretGen'), gF('wordHunt', { sentences: animalLines(a) })],
  exercises: a.q.map(([q, opts, ar]) => X('readQuiz', { q, opts, ar, lines: animalLines(a), e: a.e })) })).concat([{ id: 'fo-all', ic: '🌲', title: 'Bravo, petit explorateur ! Le grand quiz', ar: 'الِاخْتِبَارُ الْكَبِير', read: { pic: FRD.FORET.map(a => [a.n, a.e]) }, vocab: FRD.FORET.map(a => ({ e: a.e, fr: a.n.toLowerCase() })), modes: ['listen', 'wordToPic', 'picToWord'], gen: [gF('foretGen'), gF('foretGen'), gF('foretGen')] }]));

// 6. Imagier
pack('imagier', '🖼️', 'Mon imagier', 'قَامُوسِي الْمُصَوَّر', '#13b5b1', FRD.THEMES.map(t => ({ id: 'im-' + t.id, ic: t.ic, title: t.t, ar: t.ar, read: { pic: t.v.map(v => [v.fr, v.e, v.ar]), phr: t.phr }, vocab: t.v, sentences: t.phr,
  gen: [gF('dictee', { words: t.v.map(v => [v.fr, v.e]) }), gF('wordHunt', { sentences: t.phr })], exercises: t.v.slice(0, 4).map(v => X('listenPick', { w: v.fr, e: v.e, others: t.v.filter(x => x !== v).slice(0, 3).map(x => x.e) })).concat(t.phr.slice(0, 2).map(s => X('orderWords', { sentence: s.replace(/\.$/, '') }))) })));

// 7. Grammaire
pack('grammaire', '✏️', 'La grammaire en jouant', 'الْقَوَاعِدُ بِاللَّعِب', '#f2a900', [
  { id: 'gr-un', ic: '1️⃣', title: '« un » ou « une » ?', ar: 'un لِلْمُذَكَّرِ وَ une لِلْمُؤَنَّث', read: { rule: ['un chat 🐱 – un ballon ⚽ – un vélo 🚲', 'une pomme 🍎 – une fleur 🌸 – une maison 🏠'] }, gen: [gF('article', { mode: 'un' })] },
  { id: 'gr-le', ic: '👉', title: '« le », « la » ou « l’ » ?', ar: "le وَ la، وَ l' قَبْلَ حَرْفِ مَدّ", read: { rule: ['le chat – le soleil – le train', 'la lune – la vache – la robe', "l'arbre – l'étoile – l'avion (devant a e i o u)"] }, gen: [gF('article', { mode: 'le' })] },
  { id: 'gr-pl', ic: '🐱', title: 'Un ou plusieurs ? (le pluriel)', ar: 'الْمُفْرَدُ وَالْجَمْع', read: { rule: ['un chat → des chats (+ s)', 'un gâteau → des gâteaux (+ x)', 'un cheval → des chevaux'] }, gen: [gF('article', { mode: 'nb' })] },
  { id: 'gr-mf', ic: '👫', title: 'Masculin et féminin', ar: 'الْمُذَكَّرُ وَالْمُؤَنَّث', read: { rule: ['Le garçon est petit. 👦', 'La fille est petite. 👧 (+ e)', 'grand → grande, content → contente'] }, gen: [gF('adjFem')] },
  { id: 'gr-vb', ic: '🗣️', title: 'Être, avoir et aimer', ar: 'أَفْعَال: être (يَكُون)، avoir (يَمْلِك)، aimer (يُحِبّ)', read: { rule: ['Je suis – Tu es – Il est – Elle est', "J'ai – Tu as – Il a – Elle a", "J'aime – Tu aimes – Il aime"] }, gen: [gF('conj')] },
  { id: 'gr-pr', ic: '📦', title: 'Où est le chat ? (sur, sous, dans…)', ar: 'كَلِمَاتُ الْمَكَان', read: { rule: ['sur ⬆️ – sous ⬇️ – dans 📦', 'à côté de ➡️ – devant – derrière'] }, gen: [gF('prepScene')] },
  { id: 'gr-ph', ic: '❓', title: 'La phrase : . ? !', ar: 'عَلَامَاتُ الْوَقْف', read: { rule: ['Le chat dort.  (point)', 'Comment tu t’appelles ?  (point d’interrogation)', 'Bravo !  (point d’exclamation)', 'Une phrase commence par une majuscule.'] }, gen: [gF('punct')] },
  { id: 'gr-co', ic: '🔁', title: 'Les contraires', ar: 'الْأَضْدَاد', read: { pic: CONTR.flatMap(x => [[x[0], x[1]], [x[2], x[3]]]) }, gen: [gF('contraires')] },
]);

// 8. Je parle
pack('parler', '💬', 'Je parle français', 'أَتَكَلَّمُ الْفَرَنْسِيَّة', '#ff6fae', FRD.DIALOGUES.map(d => ({ id: 'pa-' + d.id, ic: d.ic, title: d.t, ar: d.ar, read: { dialog: d.d }, sentences: d.d.flat(),
  gen: [gF('dialogue', { d: d.d }), gF('dialogue', { d: d.d }), gF('dialogue', { d: d.d })], exercises: d.d.slice(0, 4).map(([q, a]) => X('dialogue', { d: [[q, a]] })) })));

/* ============================================================
   Écrans : accueil, unité, « Je lis »
   ============================================================ */
const frStars = (pk, u) => starsTxt(S.lessons[unitLesson(pk, u).id]?.best || 0);
function speedBar(after) {
  const cur = rateOf('fr'); const opts = [['🐢 très lent', .45], ['🚶 lent', .6], ['🏃 normal', .8]];
  return h('div', { class: 'speedbar', dir: 'ltr' }, opts.map(([t, r]) => h('button', { class: 'chip', style: Math.abs(cur - r) < .03 ? 'background:var(--ink);color:#fff' : '', onclick: () => { S.rate = Object.assign({}, S.rate, { fr: r }); save(); frSay('Bonjour !'); after && after(); } }, t)));
}
function FrHome() {
  const hello = S.name ? `Bonjour ${S.name} !` : 'Bonjour !';
  screen(topBar('Je lis en français 📖', null, h('button', { class: 'icon-btn', onclick: Settings, 'aria-label': 'Paramètres' }, '⚙️')),
    h('div', { class: 'hero', style: 'background:linear-gradient(135deg,#4a90ff,#ff6b4a)' }, h('span', { class: 'mascot emo' }, '🦉'), h('h1', { dir: 'ltr', style: 'padding-left:70px;text-align:left' }, hello), h('p', { style: 'padding-left:70px' }, 'أَقْرَأُ وَأَفْهَمُ وَأَكْتُبُ بِالْفَرَنْسِيَّة'), h('p', { dir: 'ltr', style: 'padding-left:70px;text-align:left;margin-top:0' }, 'Je lis, je comprends, j’écris'), h('div', { class: 'stats' }, h('span', null, '⭐ ' + S.stars))),
    speedBar(FrHome),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: frMix }, h('span', { class: 'ic emo' }, '🎲'), h('span', null, 'Entraînement surprise', h('small', null, 'تَمَارِينُ مُتَنَوِّعَةٌ مِنْ كُلِّ الْأَقْسَام'))),
    ...SECTIONS.flatMap(pk => [h('h3', { style: 'margin:16px 4px 6px', dir: 'ltr' }, pk.ic + ' ' + pk.title, h('small', { style: 'color:#6b6385;font-weight:600' }, '  · ' + pk.ar)),
      h('div', { class: 'grid', dir: 'ltr' }, pk.units.map(u => h('button', { class: 'lcard', style: '--c:' + pk.c, onclick: () => Unit(pk, u) }, h('span', { class: 'ic emo' }, u.ic), h('b', { dir: 'ltr' }, u.title), h('span', { class: 'st', style: 'color:' + pk.c }, frStars(pk, u)))))]),
    h('div', { class: 'grid', style: 'margin-top:14px' }, h('button', { class: 'lcard wide', style: '--c:#6b6385', onclick: Parents }, h('span', { class: 'ic emo' }, '👨‍👩‍👧'), h('div', null, h('b', null, 'رُكْنُ الْأَوْلِيَاء'), h('br'), h('small', null, 'نِسْبَةُ النَّجَاحِ فِي كُلِّ مَهَارَة')))),
    h('div', { class: 'panel note' }, '👩‍🏫 نَصِيحَة: ابْدَؤُوا بِـ «📖 Je lis» فِي كُلِّ دَرْس: يَسْتَمِعُ الطِّفْلُ وَيَقْرَأُ مَعَ الصَّوْتِ ثُمَّ يَتَدَرَّب. اخْتَارُوا 🐢 لِقِرَاءَةٍ بَطِيئَةٍ جِدًّا.'));
  if (!S.name && !S.asked) { S.asked = 1; save(); later(askName, 400); }
}
function frMix() {
  const pool = SECTIONS.flatMap(pk => pk.units.flatMap(u => (u.gen || []).map(g => ({ k: g.kind, p: g.p }))));
  const L = { id: 'fr-mix', t: 'Entraînement surprise', back: FrHome, genQueue: () => R.sample(pool, 10) };
  startSession({ mode: 'practice', lesson: L });
}
function FrUnit(pk, u) {
  const L = unitLesson(pk, u);
  screen(topBar(u.title, FrHome),
    h('div', { class: 'panel', style: `border-top:7px solid ${pk.c}` }, h('div', { style: 'display:flex;gap:10px;align-items:center' }, h('span', { class: 'emo', style: 'font-size:46px' }, u.ic), h('div', null, h('b', { dir: 'ltr' }, u.title), h('div', { class: 'note' }, pk.title + ' · ' + (u.ar || pk.ar))))),
    u.read ? h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ffc531,#ff9a3c)', onclick: () => FrRead(pk, u) }, h('span', { class: 'ic emo' }, '📖'), h('span', null, 'Je lis et j’écoute', h('small', null, 'أَسْتَمِعُ وَأَقْرَأُ مَعَ الصَّوْتِ قَبْلَ التَّمَارِين'))) : null,
    L.sheet.length ? h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ff9a5a,#ff6f61)', onclick: () => startSession({ mode: 'sheet', lesson: L }) }, h('span', { class: 'ic emo' }, '📘'), h('span', null, 'Les exercices du livret', h('small', null, L.sheet.length + ' تَمَارِينُ مِنَ الْكِتَاب'))) : null,
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1)', onclick: () => startSession({ mode: 'practice', lesson: L }) }, h('span', { class: 'ic emo' }, '🔁'), h('span', null, 'Exercices semblables', h('small', null, 'تَمَارِينُ جَدِيدَةٌ فِي كُلِّ مَرَّةٍ حَسَبَ الْمُسْتَوَى'))),
    h('div', { class: 'note', style: 'text-align:center;margin-top:8px' }, frStars(pk, u)));
}
function FrRead(pk, u) {
  const r = u.read; const sec = (t, ar) => h('div', { class: 'rd-sec', dir: 'ltr' }, t, h('small', { style: 'font-weight:600' }, '  · ' + ar));
  const grid = (items, mk) => h('div', { class: 'rd-grid' }, items.map(mk));
  const hl = (w, s) => s ? h('span', null, ...w.split(s).flatMap((x, i, a) => i < a.length - 1 ? [x, h('span', { class: 'hl' }, s)] : [x])) : w;
  const nodes = [];
  if (r.big) nodes.push(h('div', { class: 'bignum', style: 'color:#ef4b5f;font-size:64px', dir: 'ltr', onclick: () => frSay(r.hl || (r.big.length < 4 ? r.big.split(' ').pop() : '')) }, r.big));
  if (r.motJour) nodes.push(sec('⭐ Le mot du jour', 'كَلِمَةُ الْيَوْم'), grid([r.motJour], ([w, e]) => h('button', { onclick: () => frSay(w) }, h('span', { class: 'emo' }, e), w)));
  if (r.letters) nodes.push(sec('🔤 Touche une lettre', 'اضْغَطْ عَلَى الْحَرْف'), grid(r.letters, ([L, w, e]) => h('button', { onclick: () => frSay(`${L.toLowerCase()}, comme ${w}`) }, h('span', { class: 'emo' }, e), L + L.toLowerCase(), h('small', null, w))));
  if (r.fuse) nodes.push(sec('🧪 Je fabrique des syllabes', 'أُرَكِّبُ الْمَقَاطِع'), ...r.fuse.map(c => h('div', { class: 'fr-tiles' }, VOY.map(v => h('button', { class: 'fr-tile', onclick: e => { const b = e.currentTarget; b.innerHTML = ''; b.append(h('span', { class: 'hl' }, c), h('span', { style: 'color:#3d8bfd' }, v)); frSay(c + v); } }, h('span', { class: 'hl' }, c), ' + ', h('span', { style: 'color:#3d8bfd' }, v))))));
  if (r.syl) nodes.push(sec('🧩 Les syllabes', 'الْمَقَاطِع'), grid(r.syl, s => h('button', { onclick: () => frSay(s) }, s)));
  if (r.cx) nodes.push(sec('🌟 Les syllabes complexes', 'مَقَاطِعُ مُرَكَّبَة'), grid(r.cx, s => h('button', { onclick: () => frSay(s) }, s)));
  if (r.syl2) nodes.push(sec('📄 Je lis encore', 'أَقْرَأُ أَيْضًا'), grid(r.syl2, s => h('button', { onclick: () => frSay(s) }, s)));
  if (r.sylw) nodes.push(sec('🍌 Les mots en syllabes', 'كَلِمَاتٌ مَقْطَعًا مَقْطَعًا'), grid(r.sylw, ([w, e]) => h('button', { onclick: () => { const ss = w.split('-'); ss.forEach((s, i) => later(() => frSay(s), i * 1100)); later(() => frSay(ss.join('')), ss.length * 1100 + 200); } }, h('span', { class: 'emo' }, e), w.split('-').map((s, i) => h('span', { style: 'color:' + ['#ef4b5f', '#3d8bfd', '#22b573', '#a65cf0'][i % 4] }, s)))));
  if (r.pic) nodes.push(sec('🖼️ Les mots', 'الْكَلِمَات'), grid(r.pic, ([w, e, ar]) => h('button', { onclick: () => frSay(w) }, h('span', { class: 'emo' }, e), hl(w, r.hl), ar ? h('small', { dir: 'rtl', style: 'color:#6b6385' }, ar) : null)));
  if (r.mots) nodes.push(sec('📝 D’autres mots', 'كَلِمَاتٌ أُخْرَى'), grid(r.mots, w => h('button', { style: 'font-size:20px', onclick: () => frSay(w) }, w)));
  if (r.rule) nodes.push(sec('💡 Je retiens', 'أَتَذَكَّر'), textBox(r.rule));
  if (r.text) nodes.push(sec('📖 Je lis le texte', 'أَقْرَأُ النَّصّ'), textBox(r.text), h('div', { class: 'row' }, h('button', { class: 'act', onclick: () => frSay(r.text.join(' ')) }, '🔊 Tout le texte')));
  if (r.phr) nodes.push(sec('💬 Les phrases : touche ▶ et suis les mots', 'الْجُمَل: اضْغَطْ ▶ وَتَابِعِ الْكَلِمَات'), ...r.phr.map(s => { const n = sentNode(s); return h('div', { class: 'panel', style: 'padding:8px' }, n, h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => karaoke(n, s) }, '▶ Lire'))); }));
  if (r.dialog) nodes.push(sec('💬 Le dialogue', 'الْحِوَار'), ...r.dialog.flatMap(([q, a]) => [h('div', { class: 'duo' }, h('span', { class: 'who emo' }, '👧'), h('button', { class: 'bub', onclick: () => frSay(q) }, q, ' 🔊')), h('div', { class: 'duo r' }, h('span', { class: 'who emo' }, '👦'), h('button', { class: 'bub', onclick: () => frSay(a) }, a, ' 🔊'))]));
  screen(topBar('📖 ' + u.title, () => Unit(pk, u)), speedBar(() => FrRead(pk, u)), h('div', { class: 'area' }, nodes),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#2fd08a,#13b5b1);margin-top:12px', onclick: () => Unit(pk, u) }, h('span', { class: 'ic emo' }, '✅'), h('span', null, 'J’ai lu, je m’entraîne', h('small', null, 'قَرَأْتُ، أَتَدَرَّبُ الْآن'))));
}
Unit = FrUnit; // les fins de séance reviennent à l'unité française
window.Home = FrHome; window.MathHome = FrHome; window.LabHome = FrHome;
FrHome();
