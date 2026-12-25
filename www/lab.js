'use strict';
/* ============================================================
   مختبر الرِّيَاضِيَّاتِ – السنة الْأُولَى
   منهجية: مِنْ المحسوس إِلَى الْمصوَّر إِلَى الْمجرَّد (CPA) + مبادئ مونتيسوري
   (أدوات محسوسة، تصحيح ذاتي، اكْتِشَافٌ حرّ) + حلّ المسائل بأربع خطوات (بوليا)
   + ألعاب الذاكرة والمنطق (الوظائف التنفيذية)
   ============================================================ */

document.head.append(h('style', null, `
.stk{display:inline-block;width:9px;height:50px;border-radius:5px;background:linear-gradient(90deg,#f8d995,#d4934a);box-shadow:inset -2px 0 0 rgba(0,0,0,.13);margin:0 2px;position:relative;transition:transform .2s,opacity .2s;flex:none}
.stk.b{background:linear-gradient(90deg,#a9d4ff,#3d8bfd)}
.stk.g{background:linear-gradient(90deg,#9ff0c6,#22b573)}
.stk.x{opacity:.4}.stk.x::after{content:'';position:absolute;left:-7px;right:-7px;top:22px;height:5px;background:#ef4b5f;border-radius:3px;transform:rotate(-35deg)}
button.stk{border:0;padding:0;cursor:pointer}
.bdl{position:relative;display:inline-flex;gap:1px;padding:0 1px;margin:0 6px;flex:none}.bdl .stk{margin:0}
.bdl i{position:absolute;left:-3px;right:-3px;top:20px;height:9px;background:#ef4b5f;border-radius:4px;box-shadow:0 2px 0 #b8323f}
.pile{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;row-gap:10px;max-width:320px;min-height:54px;align-items:flex-end}
.lrow{display:flex;gap:10px;justify-content:center;align-items:flex-end;flex-wrap:wrap;direction:ltr;margin:6px 0}
.plate{min-width:132px;min-height:100px;border:3px dashed #e5d6bb;border-radius:22px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px;background:#fffaf0;font-weight:800}
.plate.tap{cursor:pointer;border-color:#ffb08a}.plate.tap:active{transform:scale(.97)}
.plate .who{font-size:34px;line-height:1}
.tframe{display:inline-grid;grid-template-columns:repeat(5,32px);gap:4px;padding:6px;background:#fff;border:3px solid #2b2340;border-radius:10px;direction:ltr;margin:4px}
.tframe span{width:32px;height:32px;border:2px solid #eadfcb;border-radius:8px;display:grid;place-items:center}
.tframe .on::after{content:'';width:22px;height:22px;border-radius:50%;background:#ff7a45}
.tframe .on.b::after{background:#3d8bfd}.tframe .gh::after{content:'';width:20px;height:20px;border-radius:50%;border:2px dashed #3d8bfd}
.bignum{font-size:54px;font-weight:800;text-align:center;line-height:1.1;color:#2b2340}
.bigw{text-align:center;color:#6b6385;font-weight:700}
.tools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.tools button{font-size:18px}
.tally{font-weight:800;text-align:center;font-size:20px;margin-top:6px}
.coin{width:58px;height:58px;border-radius:50%;display:inline-grid;place-items:center;font-weight:800;font-size:17px;border:3px solid rgba(0,0,0,.15);box-shadow:0 3px 0 rgba(0,0,0,.18);cursor:pointer;line-height:1;flex:none;padding:0}
.coin small{display:block;font-size:10px}
.c5{background:radial-gradient(#f3f3f3,#b9bec6)}.c10{background:radial-gradient(#ffe7a3,#d9a640)}.c20{background:radial-gradient(#fff,#c9a24a 70%)}.c50{background:radial-gradient(#ffeec2,#b98b2f)}
.coin.used{outline:4px solid #22b573}
.sgrid{display:inline-grid;gap:3px;direction:ltr;padding:6px;background:#fff;border-radius:12px}
.sgrid button{width:44px;height:44px;border-radius:8px;border:2px solid #e5d6bb;background:#fff;padding:0}
.sgrid button.on{background:#8e6cff;border-color:#6a4ee0}.sgrid button.fix{cursor:default}
.sgrid button.mir{border-left:4px dashed #ef4b5f}
.sudo{display:inline-grid;gap:4px;direction:ltr;background:#2b2340;padding:5px;border-radius:12px}
.sudo button{width:62px;height:62px;font-size:36px;border-radius:10px;border:0;background:#fff;padding:0}
.sudo button.fix{background:#f3ecdf;cursor:default}.sudo button.bad{background:#ffe3e7}
.mem{display:grid;gap:8px;justify-content:center;direction:ltr}
.mem button{width:74px;height:84px;border-radius:14px;border:0;background:linear-gradient(135deg,#8e6cff,#3d8bfd);color:#fff;font-size:30px;font-weight:800;padding:2px;box-shadow:0 4px 0 #4b3bb0}
.mem button.up{background:#fff;color:#2b2340;border:3px solid #8e6cff;box-shadow:none}.mem button.done{background:#dcf7e9;border:3px solid #22b573;color:#2b2340;box-shadow:none}
.mdots{display:grid;grid-template-columns:repeat(3,12px);gap:3px;justify-content:center}.mdots i{width:12px;height:12px;border-radius:50%;background:#ff7a45}
.tree{display:grid;grid-template-columns:1fr 1fr;gap:6px 30px;justify-items:center;max-width:260px;margin:6px auto;position:relative}
.tree .whole{grid-column:1 / 3;width:76px;height:76px;border-radius:50%;background:#ffefe6;border:4px solid #ff7a45;display:grid;place-items:center;font-size:34px;font-weight:800}
.tree .part{width:66px;height:66px;border-radius:50%;background:#e9f3ff;border:4px solid #3d8bfd;display:grid;place-items:center;font-size:30px;font-weight:800}
.tree svg{position:absolute;top:66px;left:0;width:100%;height:40px;pointer-events:none}
.stepbar{display:flex;gap:6px;justify-content:center;margin:4px 0 8px;flex-wrap:wrap}.stepbar span{padding:3px 10px;border-radius:999px;background:#eee;font-size:14px;font-weight:700}.stepbar span.on{background:#ff7a45;color:#fff}
.opbtn{font-size:30px;width:70px;height:62px}
.opbtn.sel{outline:4px solid #22b573}
.shp2{width:78px;height:78px;border-radius:14px;border:3px solid #eadfcb;background:#fff;padding:0;display:grid;place-items:center}
.shp2.on{border-color:#22b573;background:#dcf7e9}
.demo-vis{min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
`));

/* ---------- أدوات بصرية ---------- */
const stick = (cls = '') => h('span', { class: 'stk ' + cls });
const bundle = () => h('span', { class: 'bdl' }, Array.from({ length: 10 }, () => stick()), h('i'));
const pile = (n, cls = '') => h('div', { class: 'pile' }, Array.from({ length: n }, () => stick(cls)));
const sticksOf = n => h('div', { class: 'lrow' }, Array.from({ length: Math.floor(n / 10) }, bundle), n % 10 ? pile(n % 10) : null);
const tframe = (a, b = 0, ghost = 0) => h('div', { class: 'tframe' }, Array.from({ length: 10 }, (_, i) => h('span', { class: i < a ? 'on' : i < a + b ? 'on b' : i < a + b + ghost ? 'gh' : '' })));
const frames = (a, b = 0) => { const out = []; let ra = a, rb = b; while (ra + rb > 0 || !out.length) { const x = Math.min(10, ra), y = Math.min(10 - x, rb); out.push(tframe(x, y)); ra -= x; rb -= y; } return h('div', { class: 'lrow' }, out); };
const numLine = (from, to, mark) => h('div', { class: 'lrow', style: 'gap:4px' }, Array.from({ length: to - from + 1 }, (_, i) => { const v = from + i; return h('span', { class: 'chip', style: v === mark ? 'background:#ffc531' : '' }, v === mark ? '؟' : v); }));
const choiceBtns = (opts, ans, ui, size = 26) => {
  const bs = opts.map(o => { const b = h('button', { class: 'choice', style: `font-size:${size}px;min-width:80px` }, o); b.ok = String(o) === String(ans); b.onclick = () => { if (ui.locked) return; b.classList.add(b.ok ? 'ok' : 'bad'); if (!b.ok) b.disabled = true; ui.report(b.ok); }; return b; });
  return { node: h('div', { class: 'row', style: 'margin-top:12px' }, bs), show() { bs.find(b => b.ok)?.classList.add('ok'); } };
};
const sayN = n => speak(String(n));
const shake = el => { el.classList.add('shake'); later(() => el.classList.remove('shake'), 450); };

/* ---------- 1) الخشيبات والحزم ---------- */
G.sticksBuild = (lvl, p = {}) => {
  const N = p.n ?? R.int([3, 11, 21][lvl - 1], [10, 19, 59][lvl - 1]);
  const t = Math.floor(N / 10), u = N % 10;
  const q = `اصْنَعِ الْعَدَدَ ${N} بِالْخُشَيْبَات` + (N >= 10 ? '، وَارْبِطْ كُلَّ عَشْرِ خُشَيْبَاتٍ فِي حُزْمَة 🎀' : '');
  return {
    prompt: q, say: q,
    build(area, ui) {
      let bd = 0, lo = 0;
      const view = h('div'), tally = h('div', { class: 'tally' });
      const draw = () => { view.replaceChildren(sticksOf(bd * 10 + lo)); tally.textContent = lvl === 1 ? `عِنْدَكَ ${bd * 10 + lo} خُشَيْبَة` : `${bd} حُزَم · ${lo} خُشَيْبَات`; bBtn.disabled = lo < 10; uBtn.disabled = bd < 1; };
      const add = h('button', { class: 'act' }, '➕ خُشَيْبَة'), rem = h('button', { class: 'act ghost' }, '➖');
      const bBtn = h('button', { class: 'act green' }, '🎀 أَرْبِطُ حُزْمَة'), uBtn = h('button', { class: 'act ghost' }, '✂️ أَفُكُّ حُزْمَة');
      add.onclick = () => { if (ui.locked || lo >= 19) return; sfx.tap(); lo++; draw(); if (lvl === 1) sayN(bd * 10 + lo); };
      rem.onclick = () => { if (ui.locked || lo < 1) return; sfx.tap(); lo--; draw(); };
      bBtn.onclick = () => { if (ui.locked || lo < 10) return; sfx.ok(); lo -= 10; bd++; draw(); speak('حُزْمَةٌ = عَشَرَة'); };
      uBtn.onclick = () => { if (ui.locked || bd < 1) return; bd--; lo += 10; draw(); };
      area.append(h('div', { class: 'bignum' }, N), h('div', { class: 'bigw' }, word99(N)), h('div', { class: 'box' }, view), tally, h('div', { class: 'tools' }, add, rem, bBtn, uBtn));
      draw();
      ui.setCheck(() => { const ok = bd * 10 + lo === N && lo < 10; if (!ok && bd * 10 + lo === N) ui.aid('الْعَدَدُ صَحِيح، لَكِنِ ارْبِطْ كُلَّ عَشْرِ خُشَيْبَاتٍ فِي حُزْمَة 🎀'); return ok; });
      return { hint: () => ui.aid(`${N} = ${t} عَشَرَات وَ ${u} وَحَدَات: اصْنَعْ ${t} حُزَم 🎀 وَ ${u} خُشَيْبَات.`), showAnswer() { bd = t; lo = u; draw(); }, explain: `${N} = ${t} حُزَم (${t * 10}) + ${u} خُشَيْبَات` };
    }
  };
};

/* ---------- 2) النظرة السريعة ---------- */
const DICE = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
G.flash = (lvl, p = {}) => {
  const n = p.n ?? (lvl === 1 ? R.int(1, 6) : lvl === 2 ? R.int(3, 10) : R.int(11, 20));
  const q = 'انْظُرْ جَيِّدًا 👀 الصُّورَةُ سَتَخْتَفِي! كَمْ نُقْطَةً رَأَيْت؟';
  return {
    prompt: q, say: q,
    build(area, ui) {
      const vis = () => lvl === 1 ? h('div', { style: 'display:grid;grid-template-columns:repeat(3,34px);gap:8px;padding:12px;background:#fff;border:3px solid #2b2340;border-radius:18px;width:max-content;margin:auto' }, Array.from({ length: 9 }, (_, i) => h('span', { style: `width:34px;height:34px;border-radius:50%;background:${DICE[n].includes(i) ? '#ff7a45' : 'transparent'}` }))) : frames(n);
      const box = h('div', { class: 'box', style: 'min-height:120px;display:grid;place-items:center' });
      const showFor = ms => { box.replaceChildren(vis()); later(() => { if (!ui.locked) box.replaceChildren(h('div', { class: 'emo', style: 'font-size:70px' }, '🙈')); }, ms); };
      const again = h('button', { class: 'chip' }, '👀 أَعِدِ الْعَرْض'); again.onclick = () => { ui.flagMistake(); showFor(2200); };
      const c = choiceBtns(R.shuffle([n, ...R.sample([n - 2, n - 1, n + 1, n + 2].filter(x => x > 0), 2)]), n, ui);
      area.append(box, h('div', { class: 'row' }, again), c.node);
      later(() => showFor([2600, 1900, 1500][lvl - 1]), 400);
      return { hint: () => { box.replaceChildren(vis()); ui.aid(lvl === 1 ? 'تَذَكَّرْ وُجُوهَ النَّرْد 🎲' : 'إِطَارُ الْعَشَرَةِ فِيهِ صَفَّانِ مِنْ 5. انْظُرْ إِلَى الْفَرَاغَات.'); }, showAnswer() { box.replaceChildren(vis()); c.show(); }, explain: `عَدَدُ النُّقَاط: ${n}` };
    }
  };
};

/* ---------- 3) تفكيك الْعَدَدَ وأصحاب العشرة ---------- */
G.bonds = (lvl, p = {}) => {
  const W = p.n ?? (lvl === 3 ? 10 : lvl === 2 ? R.int(6, 10) : R.int(3, 6));
  const a = p.a ?? R.int(1, W - 1), b = W - a;
  const q = lvl === 3 ? `أَصْحَابُ الْعَشَرَة: ${a} وَ كَمْ يُكَوِّنَانِ 10؟` : `الْعَدَدُ ${W} يَتَفَكَّكُ إِلَى ${a} وَ ... كَمْ؟`;
  return {
    prompt: q, say: q,
    build(area, ui) {
      const cells = new Cells(); const cell = cells.add(b);
      const tree = h('div', { class: 'tree' }, h('div', { class: 'whole' }, W), svgEl('<svg viewBox="0 0 260 40" preserveAspectRatio="none"><line x1="130" y1="0" x2="65" y2="40" stroke="#2b2340" stroke-width="4"/><line x1="130" y1="0" x2="195" y2="40" stroke="#2b2340" stroke-width="4"/></svg>'), h('div', { class: 'part' }, a), h('div', { class: 'part' }, cell));
      area.append(tree);
      if (lvl < 3) area.append(h('div', { style: 'text-align:center' }, tframe(a, 0, b)), h('div', { class: 'note', style: 'text-align:center' }, '🟠 = ' + a + ' · عُدَّ الدَّوَائِرَ الْفَارِغَة'));
      area.append(h('div', { class: 'row', style: 'font-weight:800;font-size:22px;margin-top:6px' }, `${a} + ؟ = ${W}`), cells.keypad());
      ui.useCells(cells);
      return { hint: () => area.querySelector('.tframe') ? ui.aid(`ابْدَأْ مِنْ ${a} وَعُدَّ حَتَّى ${W} عَلَى أَصَابِعِكَ ✋`) : (area.insertBefore(h('div', { style: 'text-align:center' }, tframe(a, 0, b)), area.lastChild), ui.aid('عُدَّ الدَّوَائِرَ الْفَارِغَةَ فِي إِطَارِ الْعَشَرَة')), showAnswer() { cells.reveal(); }, explain: `${a} + ${b} = ${W}` };
    }
  };
};

/* ---------- 4) الجمع بالخشيبات ---------- */
G.addSticks = (lvl, p = {}) => {
  let a, b;
  if (p.a != null) { a = p.a; b = p.b; }
  else if (lvl === 1) { a = R.int(1, 6); b = R.int(1, 10 - a); }
  else if (lvl === 2) { a = R.int(3, 12); b = R.int(1, Math.min(8, 20 - a)); }
  else { a = R.int(6, 9); b = R.int(11 - a, 9); }
  const q = `اجْمَعْ: ${a} + ${b} = ؟`;
  return {
    prompt: q, say: `اجْمَعْ ${a} زَائِدُ ${b}`,
    build(area, ui) {
      const cells = new Cells();
      const vis = lvl === 3 ? frames(a, b) : h('div', { class: 'lrow' }, h('div', { class: 'plate' }, pile(a), a), h('div', { style: 'font-size:34px;font-weight:800' }, '+'), h('div', { class: 'plate' }, pile(b, 'b'), b));
      area.append(h('div', { class: 'box' }, vis), h('div', { class: 'row', style: 'font-weight:800;font-size:26px;margin-top:8px' }, `${a} + ${b} =`, cells.add(a + b)), cells.keypad());
      ui.useCells(cells);
      const mk = 10 - a;
      return { hint: () => ui.aid(lvl === 3 ? `أُكْمِلُ الْعَشَرَةَ أَوَّلًا: ${a} + ${mk} = 10، ثُمَّ 10 + ${b - mk} = ${a + b}` : `ابْدَأْ مِنَ الْعَدَدِ الْكَبِيرِ ${Math.max(a, b)} وَعُدَّ ${Math.min(a, b)} خُطُوَاتٍ إِلَى الْأَمَام.`), showAnswer() { cells.reveal(); }, explain: lvl === 3 ? `${a} + ${b} = ${a} + ${mk} + ${b - mk} = 10 + ${b - mk} = ${a + b}` : `${a} + ${b} = ${a + b}` };
    }
  };
};

/* ---------- 5) الطرح بالخشيبات ---------- */
G.takeAway = (lvl, p = {}) => {
  const n = p.n ?? R.int([3, 8, 11][lvl - 1], [10, 15, 20][lvl - 1]); const b = p.b ?? R.int(1, Math.min(n - 1, lvl === 1 ? 5 : 9));
  const q = `عِنْدَكَ ${n} خُشَيْبَات. اشْطُبْ ${b} خُشَيْبَات 👆 ثُمَّ أَكْمِلْ: ${n} − ${b} = ؟`;
  return {
    prompt: q, say: `عِنْدَكَ ${n} خُشَيْبَات. اضْغَطْ عَلَى ${b} خُشَيْبَاتٍ لِتَشْطُبَهَا، ثُمَّ احْسُبْ ${n} نَاقِصُ ${b}`,
    build(area, ui) {
      const ss = Array.from({ length: n }, () => { const s = h('button', { class: 'stk' }); s.onclick = () => { if (ui.locked) return; sfx.tap(); s.classList.toggle('x'); }; return s; });
      const pl = h('div', { class: 'pile', style: 'max-width:330px;margin:auto' }, ss);
      const cells = new Cells();
      area.append(h('div', { class: 'box' }, pl), h('div', { class: 'row', style: 'font-weight:800;font-size:26px;margin-top:8px' }, `${n} − ${b} =`, cells.add(n - b)), cells.keypad());
      ui.useCells(cells, () => { const x = ss.filter(s => s.classList.contains('x')).length; if (x !== b) { shake(pl); ui.aid(`اشْطُبْ ${b} خُشَيْبَات بِالضَّبْط (شَطَبْتَ ${x})`); } return cells.check() && x === b; });
      return { hint: () => ui.aid(`اشْطُبْ ${b} ثُمَّ عُدَّ الْخُشَيْبَاتِ الَّتِي بَقِيَتْ.`), showAnswer() { ss.forEach((s, i) => s.classList.toggle('x', i >= n - b)); cells.reveal(); }, explain: `${n} − ${b} = ${n - b}` };
    }
  };
};

/* ---------- 6) الضعف بالخشيبات ---------- */
G.doubleSticks = (lvl, p = {}) => {
  const n = p.n ?? R.int(1, [5, 9, 10][lvl - 1]);
  const q = `ضَعْ فِي الطَّبَقِ الثَّانِي نَفْسَ عَدَدِ الْخُشَيْبَاتِ 🦋 ثُمَّ أَكْمِلْ: ضِعْفُ ${n} = ؟`;
  return {
    prompt: q, say: `ضِعْفُ الْعَدَد: نَضَعُ نَفْسَ الْعَدَدِ مَرَّتَيْن. اضْغَطْ عَلَى الطَّبَقِ الثَّانِي لِتَضَعَ ${n} خُشَيْبَات. ثُمَّ أَكْمِلْ: ضِعْفُ ${n} هُوَ`,
    build(area, ui) {
      let r = 0; const rp = h('div', { class: 'pile' }), cnt = h('span', null, '0');
      const right = h('div', { class: 'plate tap' }, h('div', { class: 'who' }, '👆'), rp, cnt);
      const draw = () => { rp.replaceChildren(...Array.from({ length: r }, () => stick('b'))); cnt.textContent = r; };
      right.onclick = () => { if (ui.locked || r >= 12) return; sfx.tap(); r++; draw(); sayN(r); };
      const undo = h('button', { class: 'chip' }, '↩️ أُزِيلُ خُشَيْبَة'); undo.onclick = () => { if (r > 0 && !ui.locked) { r--; draw(); } };
      const cells = new Cells();
      area.append(h('div', { class: 'lrow' }, h('div', { class: 'plate' }, h('div', { class: 'who' }, '🦋'), pile(n), n), right), h('div', { class: 'row' }, undo),
        h('div', { class: 'row', style: 'font-weight:800;font-size:24px;margin-top:6px' }, `ضِعْفُ ${n} = ${n} + ${n} =`, cells.add(2 * n)), cells.keypad());
      ui.useCells(cells, () => { if (r !== n) { shake(right); ui.aid(`فِي الطَّبَقِ الثَّانِي ${r}. يَجِبُ أَنْ يَكُونَ ${n} مِثْلَ الْأَوَّل.`); } return cells.check() && r === n; });
      return { hint: () => ui.aid(`الضِّعْفُ = الْعَدَدُ + نَفْسُهُ: ${n} + ${n}. عُدَّ كُلَّ الْخُشَيْبَات.`), showAnswer() { r = n; draw(); cells.reveal(); }, explain: `ضِعْفُ ${n} هُوَ ${2 * n} لِأَنَّ ${n} + ${n} = ${2 * n}` };
    }
  };
};

/* ---------- 7) النصف: التوزيع بالتساوي ---------- */
G.halfShare = (lvl, p = {}) => {
  const n = p.n ?? 2 * R.int(1, [3, 5, 10][lvl - 1]);
  const kids = R.pick([['👦', '👧'], ['🐰', '🐻'], ['👧', '👦']]);
  const q = `وَزِّعِ ${n} خُشَيْبَاتٍ بِالتَّسَاوِي عَلَى ${kids[0]} وَ ${kids[1]} 👆 ثُمَّ أَكْمِلْ: نِصْفُ ${n} = ؟`;
  return {
    prompt: q, say: `وَزِّعِ ${n} خُشَيْبَاتٍ بِالتَّسَاوِي عَلَى الطِّفْلَيْن. اضْغَطْ عَلَى كُلِّ طِفْلٍ لِتُعْطِيَهُ خُشَيْبَة. ثُمَّ أَكْمِلْ: نِصْفُ ${n} هُوَ`,
    build(area, ui) {
      let left = n; const got = [0, 0];
      const mid = h('div', { class: 'pile' }), ps = [h('div', { class: 'pile' }), h('div', { class: 'pile' })], cs = [h('span', null, 0), h('span', null, 0)];
      const draw = () => { mid.replaceChildren(...Array.from({ length: left }, () => stick())); ps.forEach((x, i) => x.replaceChildren(...Array.from({ length: got[i] }, () => stick(i ? 'b' : 'g')))); cs.forEach((c, i) => c.textContent = got[i]); };
      const plates = [0, 1].map(i => { const pl = h('div', { class: 'plate tap' }, h('div', { class: 'who emo' }, kids[i]), ps[i], cs[i]); pl.onclick = () => { if (ui.locked || left < 1) return; sfx.tap(); left--; got[i]++; draw(); }; return pl; });
      const reset = h('button', { class: 'chip' }, '↩️ أُعِيدُ التَّوْزِيع'); reset.onclick = () => { if (ui.locked) return; left = n; got[0] = got[1] = 0; draw(); };
      const cells = new Cells();
      area.append(h('div', { class: 'box' }, mid), h('div', { class: 'lrow' }, plates), h('div', { class: 'row' }, reset),
        h('div', { class: 'row', style: 'font-weight:800;font-size:24px;margin-top:6px' }, `نِصْفُ ${n} =`, cells.add(n / 2)), cells.keypad());
      draw();
      ui.useCells(cells, () => { const ok2 = left === 0 && got[0] === got[1]; if (!ok2) ui.aid(left ? `بَقِيَتْ ${left} خُشَيْبَات، أَكْمِلِ التَّوْزِيع.` : `${kids[0]} أَخَذَ ${got[0]} وَ ${kids[1]} أَخَذَ ${got[1]}: لَيْسَا مُتَسَاوِيَيْن!`); return cells.check() && ok2; });
      return { hint: () => ui.aid('أَعْطِ خُشَيْبَةً لِلْأَوَّل، ثُمَّ خُشَيْبَةً لِلثَّانِي، وَهَكَذَا بِالتَّنَاوُب.'), showAnswer() { left = 0; got[0] = got[1] = n / 2; draw(); cells.reveal(); }, explain: `نِصْفُ ${n} هُوَ ${n / 2} لِأَنَّ ${n / 2} + ${n / 2} = ${n}` };
    }
  };
};

/* ---------- 8) حلّ المسائل بأربع خطوات ---------- */
const PB_THINGS = [['🍎', 'تُفَّاحَات'], ['🍬', 'حَلَوِيَّات'], ['🎈', 'بَالُونَات'], ['✏️', 'أَقْلَام'], ['🚗', 'سَيَّارَات'], ['🐟', 'سَمَكَات'], ['🌸', 'وُرُود'], ['⚽', 'كُرَات'], ['📕', 'كُتُب'], ['🍪', 'بَسْكَوِيتَات']];
const PB_NAMES = [['أَمِين', 'm'], ['خَدِيجَة', 'f'], ['بِلَال', 'm'], ['سَارَة', 'f'], ['يُوبَا', 'm'], ['مَرْيَم', 'f'], ['آدَم', 'm'], ['لِينَا', 'f']];
G.modelProblem = (lvl, p = {}) => {
  const [e, pl] = R.pick(PB_THINGS); const [[n1, g1], [n2]] = R.sample(PB_NAMES, 2);
  const hu = g1 === 'm' ? 'هُ' : 'هَا', ta = g1 === 'm' ? '' : 'تْ';
  const kinds = lvl === 1 ? ['join', 'give', 'combine'] : lvl === 2 ? ['join', 'give', 'combine', 'eat'] : ['compare', 'missing', 'give', 'combine'];
  const k = p.k || R.pick(kinds);
  const mx = [10, 20, 20][lvl - 1];
  let a = R.int(2, mx - 2), b = R.int(1, Math.min(9, mx - a)), op = '+', res, text;
  if (k === 'give' || k === 'eat' || k === 'compare') { a = R.int(3, mx); b = R.int(1, Math.min(9, a - 1)); }
  const give = g1 === 'm' ? 'فَأَعْطَى' : 'فَأَعْطَتْ', want = g1 === 'm' ? 'يُرِيدُ' : 'تُرِيدُ';
  if (k === 'join') { text = `عِنْدَ ${n1} ${a} ${e}. أَعْطَتْ${hu} أُمُّ${hu} ${b} ${e} أُخْرَى. كَمْ ${e} عِنْدَ${hu} الْآنَ؟`; res = a + b; }
  else if (k === 'combine') { text = `عِنْدَ ${n1} ${a} ${e}، وَعِنْدَ ${n2} ${b} ${e}. كَمْ ${e} عِنْدَهُمَا مَعًا؟`; res = a + b; }
  else if (k === 'give') { text = `كَانَ عِنْدَ ${n1} ${a} ${e}، ${give} صَدِيقَ${hu} ${b} ${e}. كَمْ ${e} بَقِيَ عِنْدَ${hu}؟`; op = '−'; res = a - b; }
  else if (k === 'eat') { text = `فِي الصَّحْنِ ${a} ${e}. أَخَذَ${ta} ${n1} مِنْهَا ${b}. كَمْ ${e} بَقِيَ فِي الصَّحْن؟`; op = '−'; res = a - b; }
  else if (k === 'compare') { text = `عِنْدَ ${n1} ${a} ${e}، وَعِنْدَ ${n2} ${b} ${e}. بِكَمْ يَزِيدُ مَا عِنْدَ ${n1} عَمَّا عِنْدَ ${n2}؟`; op = '−'; res = a - b; }
  else { const c = a + b; text = `عِنْدَ ${n1} ${a} ${e}، وَ${want} أَنْ يَصِيرَ عِنْدَ${hu} ${c} ${e}. كَمْ ${e} يَنْقُصُ${hu}؟`; op = '−'; res = b; a = c; b = c - b; }
  const say = text.replace(new RegExp(e, 'g'), pl).replace(/−/g, 'نَاقِص');
  return {
    prompt: text, say,
    build(area, ui) {
      const bar = h('div', { class: 'stepbar' }, ['1 أَقْرَأُ وَأَفْهَمُ', '2 أَرْسُمُ', '3 أَخْتَارُ الْعَمَلِيَّة', '4 أَحْسُبُ وَأُجِيب'].map(t => h('span', { class: 'on' }, t)));
      const model = lvl === 1 ? (op === '+' ? h('div', { class: 'lrow emo', style: 'font-size:26px' }, h('div', { class: 'plate' }, e.repeat(a)), h('div', { class: 'plate' }, e.repeat(b))) : h('div', { class: 'emo', style: 'font-size:26px;text-align:center;direction:ltr' }, e.repeat(a - b), h('span', { style: 'opacity:.35;text-decoration:line-through' }, e.repeat(b))))
        : h('div', { style: 'max-width:330px;margin:6px auto;direction:ltr' }, op === '+' ? [h('div', { style: 'display:flex' }, h('div', { style: `flex:${a};background:#ffd9c7;border:2px solid #ff7a45;padding:6px;text-align:center;font-weight:800` }, a), h('div', { style: `flex:${b};background:#d6e8ff;border:2px solid #3d8bfd;padding:6px;text-align:center;font-weight:800` }, b)), h('div', { style: 'text-align:center;border-top:3px solid #2b2340;margin-top:4px;font-weight:800' }, '؟')]
          : [h('div', { style: 'text-align:center;border-bottom:3px solid #2b2340;margin-bottom:4px;font-weight:800' }, a), h('div', { style: 'display:flex' }, h('div', { style: `flex:${a - b};background:#fff3c4;border:2px dashed #c9a400;padding:6px;text-align:center;font-weight:800` }, '؟'), h('div', { style: `flex:${b};background:#d6e8ff;border:2px solid #3d8bfd;padding:6px;text-align:center;font-weight:800` }, b))]);
      let chosen = null;
      const opBs = ['+', '−'].map(o => { const bt = h('button', { class: 'act opbtn' }, o); bt.onclick = () => { if (ui.locked) return; chosen = o; opBs.forEach(x => x.classList.toggle('sel', x === bt)); eqOp.textContent = o; sfx.tap(); }; return bt; });
      const eqOp = h('span', null, '؟'); const cells = new Cells();
      area.append(bar, h('div', { class: 'box' }, model), h('div', { class: 'row' }, h('b', null, 'الْعَمَلِيَّة:'), opBs),
        h('div', { class: 'row', style: 'font-weight:800;font-size:26px;direction:ltr' }, `${a} `, eqOp, ` ${b} =`, cells.add(res)), cells.keypad());
      ui.useCells(cells, () => { if (chosen !== op) { ui.aid('فَكِّرْ: هَلْ زَادَ الْعَدَدُ أَمْ نَقَصَ؟ إِذَا زَادَ ➕ وَإِذَا نَقَصَ ➖'); return false; } return cells.check(); });
      return { hint: () => ui.aid(op === '+' ? 'نَجْمَعُ لِأَنَّ الْمَجْمُوعَتَيْنِ تَجْتَمِعَانِ فَيَزِيدُ الْعَدَد ➕' : 'نَطْرَحُ لِأَنَّ الْعَدَدَ نَقَصَ أَوْ نَبْحَثُ عَنِ الْفَرْق ➖'), showAnswer() { chosen = op; eqOp.textContent = op; cells.reveal(); }, explain: `${a} ${op} ${b} = ${res}` };
    }
  };
};

/* ---------- 9) الميزان ---------- */
const WEIGHTS = [['🐘', 9], ['🐄', 7], ['🐕', 4], ['🐈', 3], ['🐁', 1], ['🍉', 6], ['🍎', 2], ['🍇', 1.5], ['📚', 5], ['✏️', 1]];
function balanceSVG(L, Rr, labL, labR) {
  const th = Math.max(-14, Math.min(14, (Rr - L) * 3)); const rad = th * Math.PI / 180;
  const xL = 150 - 115 * Math.cos(rad), yL = 46 - 115 * Math.sin(rad), xR = 150 + 115 * Math.cos(rad), yR = 46 + 115 * Math.sin(rad);
  const pan = (x, y, lab) => `<line x1="${x}" y1="${y}" x2="${x - 34}" y2="${y + 52}" stroke="#6b6385" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 34}" y2="${y + 52}" stroke="#6b6385" stroke-width="2"/><path d="M${x - 44} ${y + 52} Q ${x} ${y + 72} ${x + 44} ${y + 52} Z" fill="#ffc531" stroke="#c99a10" stroke-width="2"/>${lab}`;
  const cubes = (n, x, y) => Array.from({ length: n }, (_, i) => `<rect x="${x - 40 + (i % 5) * 16}" y="${y + 36 - Math.floor(i / 5) * 16}" width="14" height="14" rx="3" fill="#3d8bfd" stroke="#2665c7"/>`).join('');
  const lab = (v, x, y) => typeof v === 'number' ? cubes(v, x, y) : `<text x="${x}" y="${y + 48}" font-size="40" text-anchor="middle">${v}</text>`;
  return svgEl(`<svg viewBox="0 0 300 190" width="300" height="190"><polygon points="150,40 128,185 172,185" fill="#8e6cff"/><line x1="${xL}" y1="${yL}" x2="${xR}" y2="${yR}" stroke="#2b2340" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="46" r="7" fill="#ff7a45"/>${pan(xL, yL, lab(labL ?? L, xL, yL))}${pan(xR, yR, lab(labR ?? Rr, xR, yR))}</svg>`);
}
G.balance = (lvl, p = {}) => {
  if (lvl === 1 && !p.n) {
    const [A, B] = R.sample(WEIGHTS, 2).sort((x, y) => y[1] - x[1]); if (A[1] === B[1]) return G.balance(2, p);
    const heavy = R.chance(.6); const sides = R.chance(.5) ? [A, B] : [B, A];
    const q = heavy ? 'أَيُّهُمَا أَثْقَلُ؟ انْظُرْ إِلَى الْمِيزَان ⚖️' : 'أَيُّهُمَا أَخَفُّ؟ انْظُرْ إِلَى الْمِيزَان ⚖️';
    return { prompt: q, say: q, build(area, ui) { area.append(h('div', { class: 'box', style: 'text-align:center' }, balanceSVG(sides[0][1], sides[1][1], sides[0][0], sides[1][0]))); const c = choiceBtns([sides[0][0], sides[1][0]], heavy ? A[0] : B[0], ui, 40); area.append(c.node); return { hint: () => ui.aid('الْكِفَّةُ الَّتِي تَنْزِلُ إِلَى الْأَسْفَلِ فِيهَا الشَّيْءُ الْأَثْقَل ⬇'), showAnswer: c.show, explain: `${A[0]} أَثْقَلُ مِنْ ${B[0]}` }; } };
  }
  const L = p.n ?? R.int(lvl === 2 ? 3 : 6, lvl === 2 ? 8 : 15); const r0 = R.int(0, L - 1);
  const q = `أَضِفْ مُكَعَّبَاتٍ إِلَى الْكِفَّةِ الْيُمْنَى حَتَّى يَتَوَازَنَ الْمِيزَان ⚖️ ثُمَّ أَكْمِلْ: ${r0} + ؟ = ${L}`;
  return {
    prompt: q, say: `أَضِفْ مُكَعَّبَاتٍ إِلَى الْكِفَّةِ الْيُمْنَى حَتَّى يَتَوَازَنَ الْمِيزَان. ثُمَّ أَكْمِلْ: ${r0} زَائِدُ كَمْ يُسَاوِي ${L}`,
    build(area, ui) {
      let r = r0; const holder = h('div', { style: 'text-align:center' });
      const draw = () => holder.replaceChildren(balanceSVG(L, r));
      const add = h('button', { class: 'act' }, '➕ مُكَعَّب'), rem = h('button', { class: 'act ghost' }, '➖');
      add.onclick = () => { if (ui.locked || r >= 20) return; sfx.tap(); r++; draw(); if (r === L) { sfx.ok(); speak('تَوَازَنَ الْمِيزَان'); } };
      rem.onclick = () => { if (ui.locked || r <= r0) return; r--; draw(); };
      const cells = new Cells();
      area.append(h('div', { class: 'box' }, holder, h('div', { class: 'lrow', style: 'font-weight:800' }, h('span', null, `يَسَار: ${L}`), h('span', null, '|'), h('span', null, `يَمِين: ${r0} + ...`))), h('div', { class: 'tools' }, add, rem),
        h('div', { class: 'row', style: 'font-weight:800;font-size:24px;direction:ltr' }, `${r0} +`, cells.add(L - r0), `= ${L}`), cells.keypad());
      draw();
      ui.useCells(cells, () => { if (r !== L) ui.aid(r < L ? 'الْكِفَّةُ الْيُمْنَى مَا زَالَتْ خَفِيفَة ⬆' : 'وَضَعْتَ أَكْثَرَ مِنَ اللَّازِم!'); return cells.check() && r === L; });
      return { hint: () => ui.aid(`عُدَّ مِنْ ${r0} إِلَى ${L}: كَمْ خُطْوَة؟`), showAnswer() { r = L; draw(); cells.reveal(); }, explain: `${r0} + ${L - r0} = ${L} ⚖️` };
    }
  };
};

/* ---------- 10) النقود الجزائرية ---------- */
const coin = v => h('button', { class: 'coin c' + v }, v, h('small', null, 'دج'));
G.money = (lvl, p = {}) => {
  if (lvl === 1) {
    const cs = Array.from({ length: R.int(2, 5) }, () => R.pick([5, 10, 10])).sort((a, b) => b - a); const tot = cs.reduce((a, b) => a + b, 0);
    const q = 'كَمْ دِينَارًا فِي الْحَصَّالَة؟ 🐷';
    return { prompt: q, say: q, build(area, ui) { const cells = new Cells(); area.append(h('div', { class: 'lrow box' }, cs.map(coin)), h('div', { class: 'row', style: 'font-weight:800;font-size:24px' }, 'الْمَجْمُوع =', cells.add(tot), 'دج'), cells.keypad()); ui.useCells(cells); return { hint: () => ui.aid('عُدَّ قِطَعَ 10 أَوَّلًا: 10، 20، 30 ... ثُمَّ أَضِفْ 5'), showAnswer() { cells.reveal(); }, explain: cs.join(' + ') + ' = ' + tot + ' دج' }; } };
  }
  const items = [['🍦', 'مُثَلَّجَة'], ['🧃', 'عَصِير'], ['🥐', 'كُرْوَاسُون'], ['✏️', 'قَلَم'], ['🎈', 'بَالُون'], ['📒', 'كُرَّاس']];
  const [e, nm] = R.pick(items); const price = p.price ?? 5 * R.int(lvl === 2 ? 2 : 5, lvl === 2 ? 9 : 19);
  const wallet = [50, 20, 20, 10, 10, 5, 5];
  const q = `ثَمَنُ ${nm} ${e} هُوَ ${price} دج. اضْغَطْ عَلَى الْقِطَعِ لِتَدْفَعَ الثَّمَنَ بِالضَّبْط.`;
  return {
    prompt: q, say: q,
    build(area, ui) {
      const sum = h('b', null, '0');
      const cs = wallet.map(v => { const c = coin(v); c.v = v; c.on = false; c.onclick = () => { if (ui.locked) return; sfx.tap(); c.on = !c.on; c.classList.toggle('used', c.on); sum.textContent = cs.filter(x => x.on).reduce((a, x) => a + x.v, 0); }; return c; });
      area.append(h('div', { class: 'bignum emo' }, e), h('div', { class: 'tally' }, `الثَّمَن: ${price} دج`), h('div', { class: 'lrow box' }, cs), h('div', { class: 'tally' }, 'دَفَعْتَ: ', sum, ' دج'));
      ui.setCheck(() => { const s = cs.filter(x => x.on).reduce((a, x) => a + x.v, 0); if (s !== price) ui.aid(s < price ? `دَفَعْتَ ${s} دج: يَنْقُصُ ${price - s} دج` : `دَفَعْتَ ${s} دج: هَذَا أَكْثَرُ مِنَ الثَّمَن`); return s === price; });
      return { hint: () => ui.aid('ابْدَأْ بِالْقِطْعَةِ الْكَبِيرَة، ثُمَّ أَكْمِلْ بِالصَّغِيرَة.'), showAnswer() { let left = price; cs.forEach(c => { c.on = c.v <= left; if (c.on) left -= c.v; c.classList.toggle('used', c.on); }); sum.textContent = price; }, explain: `${price} دج` };
    }
  };
};

/* ---------- 11) الأشكال الهندسية ---------- */
const SH_NAMES = { tri: ['الْمُثَلَّث', 'الْمُثَلَّثَات', '3 أَضْلَاعٍ وَ 3 رُؤُوس'], sq: ['الْمُرَبَّع', 'الْمُرَبَّعَات', '4 أَضْلَاعٍ مُتَسَاوِيَة'], rect: ['الْمُسْتَطِيل', 'الْمُسْتَطِيلَات', '4 أَضْلَاع: ضِلْعَانِ طَوِيلَانِ وَضِلْعَانِ قَصِيرَان'], circ: ['الدَّائِرَة', 'الدَّوَائِر', 'لَيْسَ لَهَا أَضْلَاعٌ وَلَا رُؤُوس'] };
const COLS = ['#ff7a45', '#3d8bfd', '#22b573', '#ffc531', '#8e6cff', '#ff6fae'];
function shapeSVG2(t, rot, col, s = 1) {
  const c = `fill="${col}" stroke="#2b2340" stroke-width="2.5"`; let g;
  if (t === 'tri') { const pts = R.pick([[[30, 6], [56, 54], [4, 54]], [[8, 8], [8, 54], [54, 54]], [[4, 50], [30, 12], [58, 46]]]); g = `<polygon points="${pts.map(q => q.join(',')).join(' ')}" ${c}/>`; }
  else if (t === 'sq') g = `<rect x="12" y="12" width="36" height="36" ${c}/>`;
  else if (t === 'rect') g = R.chance(.5) ? `<rect x="4" y="18" width="52" height="24" ${c}/>` : `<rect x="18" y="4" width="24" height="52" ${c}/>`;
  else if (t === 'oval') g = `<ellipse cx="30" cy="30" rx="27" ry="15" ${c}/>`;
  else g = `<circle cx="30" cy="30" r="${16 + 8 * s}" ${c}/>`;
  return svgEl(`<svg viewBox="0 0 60 60" width="62" height="62"><g transform="rotate(${rot} 30 30)">${g}</g></svg>`);
}
G.findShapes = (lvl, p = {}) => {
  const target = p.t || R.pick(lvl === 1 ? ['tri', 'sq', 'circ'] : ['tri', 'sq', 'rect', 'circ']);
  const pool = lvl === 1 ? ['tri', 'sq', 'circ'] : lvl === 2 ? ['tri', 'sq', 'rect', 'circ'] : ['tri', 'sq', 'rect', 'circ', 'oval'];
  const N = [6, 8, 9][lvl - 1]; const k = R.int(2, 4);
  const list = R.shuffle([...Array(k).fill(target), ...Array.from({ length: N - k }, () => R.pick(pool.filter(x => x !== target)))]);
  const q = `اضْغَطْ عَلَى كُلِّ ${SH_NAMES[target][1]} 👆`;
  return {
    prompt: q, say: q,
    build(area, ui) {
      const bs = list.map(t => { const rot = lvl >= 2 && t !== 'circ' ? R.pick([0, 15, 30, 45, 90, 120]) : 0; const b = h('button', { class: 'shp2' }, shapeSVG2(t, rot, R.pick(COLS), R.int(0, 2) / 2)); b.t = t; b.on = false; b.onclick = () => { if (ui.locked) return; sfx.tap(); b.on = !b.on; b.classList.toggle('on', b.on); }; return b; });
      area.append(h('div', { style: 'display:grid;grid-template-columns:repeat(3,82px);gap:8px;justify-content:center' }, bs));
      ui.setCheck(() => bs.every(b => b.on === (b.t === target)));
      return { hint: () => ui.aid(`${SH_NAMES[target][0]}: ${SH_NAMES[target][2]}. الشَّكْلُ يَبْقَى نَفْسَهُ حَتَّى لَوْ دَارَ أَوْ كَبُرَ أَوْ تَغَيَّرَ لَوْنُهُ.`), showAnswer() { bs.forEach(b => { b.on = b.t === target; b.classList.toggle('on', b.on); }); }, explain: `عَدَدُ ${SH_NAMES[target][1]}: ${k}` };
    }
  };
};
G.curves = (lvl, p = {}) => {
  const mode = p.mode || (lvl === 1 ? 'closed' : R.pick(['closed', 'inside', 'inside']));
  if (mode === 'closed') {
    const closed = ['M30 60 C 10 20, 80 0, 100 30 S 90 100, 30 60 Z', 'M20 40 Q 60 0 100 40 Q 110 90 60 90 Q 10 90 20 40 Z', 'M60 10 L 105 50 L 80 100 L 25 90 L 15 40 Z'];
    const open = ['M10 80 C 30 10, 70 10, 110 70', 'M10 50 Q 35 10 60 50 T 110 50', 'M20 90 L 40 20 L 70 80 L 100 15', 'M30 30 C 100 0, 120 90, 40 90'];
    const askClosed = R.chance(.5);
    const opts = R.shuffle([askClosed ? R.pick(closed) : R.pick(open), ...R.sample(askClosed ? open : closed, 2)]);
    const ans = opts.findIndex(d => askClosed ? d.endsWith('Z') : !d.endsWith('Z'));
    const q = askClosed ? 'أَيُّ خَطٍّ مُغْلَقٌ؟ (لَا يُمْكِنُ لِلنَّمْلَةِ أَنْ تَخْرُجَ مِنْه 🐜)' : 'أَيُّ خَطٍّ مَفْتُوحٌ؟ (لَهُ بِدَايَةٌ وَنِهَايَة)';
    return { prompt: q, say: q, build(area, ui) { const bs = opts.map((d, i) => { const b = h('button', { class: 'choice', style: 'padding:4px' }, svgEl(`<svg viewBox="0 0 120 110" width="96" height="88"><path d="${d}" fill="none" stroke="#2b2340" stroke-width="5" stroke-linecap="round"/></svg>`)); b.onclick = () => { if (ui.locked) return; b.classList.add(i === ans ? 'ok' : 'bad'); if (i !== ans) b.disabled = true; ui.report(i === ans); }; return b; }); area.append(h('div', { class: 'row' }, bs)); return { hint: () => ui.aid('الْخَطُّ الْمُغْلَقُ يَرْجِعُ إِلَى نُقْطَةِ الْبِدَايَةِ وَلَيْسَ لَهُ فَتْحَة.'), showAnswer() { bs[ans].classList.add('ok'); }, explain: askClosed ? 'الْخَطُّ الْمُغْلَقُ لَيْسَ لَهُ فَتْحَة' : 'الْخَطُّ الْمَفْتُوحُ لَهُ طَرَفَان' }; } };
  }
  const e = R.pick(['🐟', '🐞', '⭐', '🐑']); const nIn = R.int(1, lvl === 3 ? 8 : 5), nOut = R.int(1, 5); const askIn = R.chance(.6);
  const pts = []; const inside = (x, y) => ((x - 150) / 110) ** 2 + ((y - 95) / 62) ** 2;
  let guard = 0; while (pts.filter(q => q.in).length < nIn && guard++ < 500) { const x = R.int(60, 240), y = R.int(45, 145); if (inside(x, y) < .7 && pts.every(q => Math.hypot(q.x - x, q.y - y) > 30)) pts.push({ x, y, in: true }); }
  guard = 0; while (pts.filter(q => !q.in).length < nOut && guard++ < 500) { const x = R.int(15, 285), y = R.int(15, 180); if (inside(x, y) > 1.35 && pts.every(q => Math.hypot(q.x - x, q.y - y) > 30)) pts.push({ x, y, in: false }); }
  const cnt = pts.filter(q => q.in === askIn).length;
  const q = askIn ? `كَمْ ${e} دَاخِلَ الْخَطِّ الْمُغْلَق؟` : `كَمْ ${e} خَارِجَ الْخَطِّ الْمُغْلَق؟`;
  return { prompt: q, say: q, build(area, ui) { const cells = new Cells(); area.append(h('div', { class: 'box', style: 'text-align:center' }, svgEl(`<svg viewBox="0 0 300 195" width="300" height="195"><ellipse cx="150" cy="95" rx="110" ry="62" fill="#e9f3ff" stroke="#3d8bfd" stroke-width="5"/>${pts.map(q => `<text x="${q.x}" y="${q.y + 10}" font-size="26" text-anchor="middle">${e}</text>`).join('')}</svg>`)), h('div', { class: 'row', style: 'font-weight:800;font-size:24px' }, askIn ? 'دَاخِلَ الْخَطّ:' : 'خَارِجَ الْخَطّ:', cells.add(cnt)), cells.keypad()); ui.useCells(cells); return { hint: () => ui.aid('الدَّاخِلُ هُوَ مَا يُحِيطُ بِهِ الْخَطُّ الْأَزْرَق 🔵'), showAnswer() { cells.reveal(); }, explain: `${askIn ? 'دَاخِلَ' : 'خَارِجَ'} الْخَطّ: ${cnt}` }; } };
};

/* ---------- 12) التناظر ---------- */
G.symmetry = (lvl, p = {}) => {
  const rows = [3, 4, 5][lvl - 1], half = lvl === 1 ? 2 : 3; const k = [2, 4, 6][lvl - 1];
  const on = new Set(R.sample(Array.from({ length: rows * half }, (_, i) => i), k));
  const q = 'أَكْمِلِ الرَّسْمَ عَلَى الْجِهَةِ الْأُخْرَى مِثْلَ الْمِرْآة 🦋 (الْخَطُّ الْأَحْمَرُ هُوَ الْمِرْآة)';
  return {
    prompt: q, say: 'أَكْمِلِ الرَّسْمَ عَلَى الْجِهَةِ الْأُخْرَى مِثْلَ الْمِرْآة',
    build(area, ui) {
      const grid = h('div', { class: 'sgrid', style: `grid-template-columns:repeat(${half * 2},44px)` }); const right = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < half * 2; c++) {
        if (c < half) { const idx = r * half + c; grid.append(h('button', { class: 'fix' + (on.has(idx) ? ' on' : '') })); }
        else { const mirC = half * 2 - 1 - c; const b = h('button', { class: c === half ? 'mir' : '' }); b.want = on.has(r * half + mirC); b.on = false; b.onclick = () => { if (ui.locked) return; sfx.tap(); b.on = !b.on; b.classList.toggle('on', b.on); }; right.push(b); grid.append(b); }
      }
      area.append(h('div', { style: 'text-align:center' }, grid));
      ui.setCheck(() => right.every(b => b.on === b.want));
      return { hint: () => ui.aid('الْمُرَبَّعُ الْقَرِيبُ مِنَ الْمِرْآةِ يُقَابِلُهُ مُرَبَّعٌ قَرِيبٌ مِنْهَا، وَالْبَعِيدُ يُقَابِلُهُ بَعِيد.'), showAnswer() { right.forEach(b => { b.on = b.want; b.classList.toggle('on', b.on); }); }, explain: 'الرَّسْمُ مُتَنَاظِرٌ حَوْلَ الْخَطِّ الْأَحْمَر 🦋' };
    }
  };
};

/* ---------- 13) الأنماط ---------- */
const PSETS = [['🔴', '🔵', '🟡', '🟢'], ['🔺', '⬛', '⚪', '⭐'], ['🍎', '🍌', '🍇', '🍊'], ['🐱', '🐶', '🐰', '🐸']];
G.pattern = (lvl, p = {}) => {
  if (lvl === 3 && R.chance(.6)) {
    const step = R.pick([1, 2, 5, 10, -1, -2]); const st = step > 0 ? R.int(0, step === 10 ? 20 : 10) : R.int(12, 20); const seq = Array.from({ length: 5 }, (_, i) => st + i * step); const ans = seq.pop();
    const q = 'اكْتَشِفِ الْقَاعِدَة: مَا الْعَدَدُ التَّالِي؟';
    return { prompt: q, say: q, build(area, ui) { const cells = new Cells(); area.append(h('div', { class: 'lrow', style: 'font-size:30px;font-weight:800;gap:14px' }, seq.map(x => h('span', null, x)), cells.add(ans)), cells.keypad()); ui.useCells(cells); return { hint: () => ui.aid(`انْظُرْ: كُلَّ مَرَّةٍ ${step > 0 ? 'نُضِيفُ' : 'نَطْرَحُ'} ${Math.abs(step)}.`), showAnswer() { cells.reveal(); }, explain: seq.concat(ans).join('، ') + `  (${step > 0 ? '+' : '−'}${Math.abs(step)})` }; } };
  }
  const unitT = lvl === 1 ? 'AB' : R.pick(lvl === 2 ? ['AAB', 'ABB', 'ABC'] : ['AABB', 'ABCC', 'ABAC']);
  const set = R.shuffle(R.pick(PSETS)); const map = { A: set[0], B: set[1], C: set[2] };
  const unit = [...unitT].map(c => map[c]); const len = unit.length * 2 + R.int(1, unit.length);
  const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]); const ans = seq.pop();
  const opts = R.shuffle([...new Set([ans, ...set.slice(0, 3)])]).slice(0, 3); if (!opts.includes(ans)) opts[0] = ans;
  const q = 'مَا الَّذِي يَأْتِي بَعْدَ ذَلِكَ؟ اكْتَشِفِ النَّمَط 🔁';
  return { prompt: q, say: q, build(area, ui) { area.append(h('div', { class: 'lrow emo', style: 'font-size:34px;gap:6px' }, seq.map(x => h('span', null, x)), h('span', { style: 'border:3px dashed #ff7a45;border-radius:10px;padding:0 6px' }, '❓'))); const c = choiceBtns(R.shuffle(opts), ans, ui, 38); area.append(c.node); return { hint: () => ui.aid('الْوَحْدَةُ الَّتِي تَتَكَرَّر: ' + unit.join(' ')), showAnswer: c.show, explain: 'النَّمَط: [' + unit.join(' ') + '] يَتَكَرَّر' }; } };
};

/* ---------- 14) ألغاز الأعداد: مِنْ أَنَا؟ ---------- */
G.riddle = (lvl, p = {}) => {
  const mx = [10, 20, 99][lvl - 1]; const x = R.int(lvl === 3 ? 12 : 2, mx);
  const types = ['between', 'after', 'before', ...(x % 2 === 0 && x <= 20 ? ['double'] : []), ...(x <= 10 ? ['half'] : []), ...(lvl >= 2 ? ['plus', 'minus'] : []), ...(lvl === 3 ? ['tens', 'tens'] : [])];
  const t = p.type || R.pick(types); const b = R.int(1, 5);
  const clue = { between: `أَنَا بَيْنَ ${x - 1} وَ ${x + 1}.`, after: `أَنَا الْعَدَدُ الَّذِي يَأْتِي مُبَاشَرَةً بَعْدَ ${x - 1}.`, before: `أَنَا الْعَدَدُ الَّذِي يَأْتِي مُبَاشَرَةً قَبْلَ ${x + 1}.`, double: `أَنَا ضِعْفُ ${x / 2}.`, half: `أَنَا نِصْفُ ${2 * x}.`, plus: `إِذَا أَضَفْتَ إِلَيَّ ${b} أَصِيرُ ${x + b}.`, minus: `إِذَا نَزَعْتَ مِنِّي ${Math.min(b, x - 1)} أَصِيرُ ${x - Math.min(b, x - 1)}.`, tens: `عَشَرَاتِي ${Math.floor(x / 10)} وَوَحَدَاتِي ${x % 10}.` }[t];
  const q = `🕵️ مَنْ أَنَا؟ ${clue}`;
  return { prompt: q, say: 'مَنْ أَنَا؟ ' + clue, build(area, ui) { const cells = new Cells(); area.append(h('div', { class: 'bignum emo' }, '🕵️'), h('div', { class: 'row', style: 'font-weight:800;font-size:24px' }, 'أَنَا الْعَدَد', cells.add(x)), cells.keypad()); ui.useCells(cells); return { hint: () => { area.insertBefore(numLine(Math.max(0, x - 3), x + 3, x), area.children[1]); ui.aid('اسْتَعْمِلِ الشَّرِيطَ الْعَدَدِيّ 📏'); }, showAnswer() { cells.reveal(); }, explain: `أَنَا ${x}` }; } };
};

/* ---------- 15) سودوكو الصور ---------- */
G.sudoku = (lvl, p = {}) => {
  const k = lvl === 3 ? 4 : 3; const blanks = [2, 4, 7][lvl - 1];
  const syms = R.sample(R.pick(PSETS), k);
  let grid = Array.from({ length: k }, (_, r) => Array.from({ length: k }, (_, c) => (r + c) % k));
  grid = R.shuffle(grid); const cp = R.shuffle([...Array(k).keys()]); grid = grid.map(row => cp.map(c => row[c]));
  const hide = new Set(R.sample([...Array(k * k).keys()], blanks));
  const q = `أَكْمِلِ الشَّبَكَة: كُلُّ صُورَةٍ مَرَّةً وَاحِدَةً فِي كُلِّ سَطْرٍ ↔ وَفِي كُلِّ عَمُود ↕ (اضْغَطْ عَلَى الْخَانَةِ الْفَارِغَةِ لِتُغَيِّرَ الصُّورَة)`;
  return {
    prompt: q, say: 'أَكْمِلِ الشَّبَكَة. كُلُّ صُورَةٍ تَظْهَرُ مَرَّةً وَاحِدَةً فِي كُلِّ سَطْرٍ وَفِي كُلِّ عَمُود. اضْغَطْ عَلَى الْخَانَةِ الْفَارِغَةِ لِتُغَيِّرَ الصُّورَة',
    build(area, ui) {
      const cellsB = []; const g = h('div', { class: 'sudo emo', style: `grid-template-columns:repeat(${k},62px)` });
      grid.forEach((row, r) => row.forEach((v, c) => { const i = r * k + c; if (!hide.has(i)) { g.append(h('button', { class: 'fix' }, syms[v])); return; } const b = h('button'); b.v = -1; b.r = r; b.c = c; b.ans = v; b.onclick = () => { if (ui.locked) return; sfx.tap(); b.v = (b.v + 2) % (k + 1) - 1; b.textContent = b.v < 0 ? '' : syms[b.v]; b.classList.remove('bad'); }; cellsB.push(b); g.append(b); }));
      area.append(h('div', { style: 'text-align:center' }, g), h('div', { class: 'note', style: 'text-align:center' }, 'الصُّوَر: ' + syms.join(' ')));
      ui.setCheck(() => { const val = (r, c) => { const b = cellsB.find(x => x.r === r && x.c === c); return b ? b.v : grid[r][c]; }; let ok = true; cellsB.forEach(b => { const rowV = [...Array(k).keys()].map(c => val(b.r, c)), colV = [...Array(k).keys()].map(r => val(r, b.c)); const good = b.v >= 0 && rowV.filter(x => x === b.v).length === 1 && colV.filter(x => x === b.v).length === 1; b.classList.toggle('bad', !good); ok = ok && good; }); return ok; });
      return { hint: () => ui.aid('ابْحَثْ عَنْ سَطْرٍ يَنْقُصُهُ صُورَةٌ وَاحِدَةٌ فَقَطْ: مَا الصُّورَةُ الْغَائِبَة؟'), showAnswer() { cellsB.forEach(b => { b.v = b.ans; b.textContent = syms[b.ans]; b.classList.remove('bad'); }); }, explain: 'كُلُّ صُورَةٍ مَرَّةً وَاحِدَةً فِي كُلِّ سَطْرٍ وَعَمُود ✔' };
    }
  };
};

/* ---------- 16) لعبة الذاكرة: الْعَدَدَ وصورته ---------- */
G.memoryMatch = (lvl, p = {}) => {
  const pairs = [3, 4, 6][lvl - 1]; const nums = R.sample([...Array(lvl === 3 ? 10 : 9).keys()].map(i => i + 1), pairs);
  const q = 'لُعْبَةُ الذَّاكِرَة 🧠: اقْلِبْ بِطَاقَتَيْنِ، وَابْحَثْ عَنِ الْعَدَدِ وَصُورَتِه';
  return {
    prompt: q, say: q,
    build(area, ui) {
      const face = c => c.kind === 'n' ? h('span', null, c.n) : c.n <= 9 ? h('span', { class: 'mdots' }, Array.from({ length: c.n }, () => h('i'))) : tframe(10);
      const cards = R.shuffle(nums.flatMap(n => [{ n, kind: 'n' }, { n, kind: 'd' }]));
      let open = [], flips = 0, matched = 0, busy = false;
      const bs = cards.map(c => { const b = h('button', null, '❓'); b.c = c; b.onclick = () => {
        if (ui.locked || busy || b.classList.contains('done') || open.includes(b)) return; sfx.tap(); b.classList.add('up'); b.replaceChildren(face(c)); open.push(b);
        if (open.length === 2) { flips++; const [x, y] = open; if (x.c.n === y.c.n) { x.classList.add('done'); y.classList.add('done'); open = []; matched++; sfx.ok(); sayN(x.c.n); if (matched === pairs) { if (flips > pairs * 2 + 2) ui.flagMistake(); later(() => ui.report(true), 500); } } else { busy = true; later(() => { [x, y].forEach(z => { z.classList.remove('up'); z.textContent = '❓'; }); open = []; busy = false; }, 900); } }
      }; return b; });
      area.append(h('div', { class: 'mem', style: `grid-template-columns:repeat(${pairs * 2 <= 6 ? 3 : 4},74px)` }, bs));
      return { hint: () => { ui.flagMistake(); bs.forEach(b => { if (!b.classList.contains('done')) b.replaceChildren(face(b.c)); }); later(() => bs.forEach(b => { if (!b.classList.contains('done') && !open.includes(b)) b.textContent = '❓'; }), 1500); }, showAnswer() { bs.forEach(b => { b.classList.add('done'); b.replaceChildren(face(b.c)); }); }, explain: 'كُلُّ عَدَدٍ مَعَ صُورَتِه ✔' };
    }
  };
};

Object.assign(SKILL_NAMES, {
  sticksBuild: 'الْخُشَيْبَاتُ وَالْحُزَم', flash: 'النَّظْرَةُ السَّرِيعَة', bonds: 'تَفْكِيكُ الْعَدَد', addSticks: 'الْجَمْعُ بِالْخُشَيْبَات', takeAway: 'الطَّرْحُ بِالْخُشَيْبَات',
  doubleSticks: 'الضِّعْفُ بِالْخُشَيْبَات', halfShare: 'النِّصْفُ: التَّوْزِيعُ بِالتَّسَاوِي', modelProblem: 'حَلُّ الْمَسَائِل', balance: 'الْمِيزَانُ وَالتَّوَازُن', money: 'النُّقُودُ الْجَزَائِرِيَّة',
  findShapes: 'التَّعَرُّفُ عَلَى الْأَشْكَال', curves: 'الْخُطُوطُ: مَفْتُوحٌ، مُغْلَقٌ، دَاخِلٌ، خَارِج', symmetry: 'التَّنَاظُر', pattern: 'الْأَنْمَاط', riddle: 'أَلْغَازُ الْأَعْدَاد', sudoku: 'سُودُوكُو الصُّوَر', memoryMatch: 'لُعْبَةُ الذَّاكِرَة',
});

/* ============================================================
   أمثلة محلولة خطوة بخطوة (بالصوت والصورة)
   ============================================================ */
const DEMOS = {
  sticks: () => [
    { t: 'هَذِهِ خُشَيْبَةٌ وَاحِدَة. نَعُدُّ بِهَا: وَاحِد.', v: () => pile(1) },
    { t: 'نَعُدُّ عَشْرَ خُشَيْبَات: 1، 2، 3، 4، 5، 6، 7، 8، 9، 10.', v: () => pile(10) },
    { t: 'نَرْبِطُ الْعَشْرَ خُشَيْبَاتٍ بِشَرِيطٍ أَحْمَر، فَتُصْبِحُ حُزْمَةً وَاحِدَة. الْحُزْمَةُ = عَشَرَة.', v: () => h('div', { class: 'lrow' }, bundle()) },
    { t: 'لِنَصْنَعَ الْعَدَدَ 23: نَأْخُذُ حُزْمَتَيْن، أَيْ عِشْرِين.', v: () => h('div', null, h('div', { class: 'lrow' }, bundle(), bundle()), h('div', { class: 'tally' }, '10 + 10 = 20')) },
    { t: 'ثُمَّ نُضِيفُ 3 خُشَيْبَاتٍ وَحْدَهَا.', v: () => h('div', null, sticksOf(23), h('div', { class: 'tally' }, '20 + 3 = 23')) },
    { t: 'إِذَنْ: 23 = عَشَرَتَانِ وَ 3 وَحَدَات. الْآنَ دَوْرُك!', v: () => h('div', null, sticksOf(23), h('div', { class: 'bignum' }, '23'), h('div', { class: 'tally' }, '2 عَشَرَات · 3 وَحَدَات')) },
  ],
  double: () => [
    { t: 'ضِعْفُ الْعَدَدِ يَعْنِي: الْعَدَدَ مَرَّتَيْن. مِثْلَ جَنَاحَيِ الْفَرَاشَة 🦋 لِكُلِّ جَنَاحٍ نَفْسُ الشَّكْل.', v: () => h('div', { class: 'bignum emo' }, '🦋') },
    { t: 'فِي الطَّبَقِ الْأَوَّلِ 4 خُشَيْبَات.', v: () => h('div', { class: 'lrow' }, h('div', { class: 'plate' }, pile(4), 4), h('div', { class: 'plate' }, '…')) },
    { t: 'نَضَعُ فِي الطَّبَقِ الثَّانِي نَفْسَ الْعَدَد: 4 خُشَيْبَات.', v: () => h('div', { class: 'lrow' }, h('div', { class: 'plate' }, pile(4), 4), h('div', { class: 'plate' }, pile(4, 'b'), 4)) },
    { t: 'نَعُدُّ الْكُلّ: 4 + 4 = 8. إِذَنْ ضِعْفُ 4 هُوَ 8.', v: () => h('div', null, h('div', { class: 'lrow' }, h('div', { class: 'plate' }, pile(4)), h('div', { class: 'plate' }, pile(4, 'b'))), h('div', { class: 'bignum' }, '4 + 4 = 8')) },
    { t: 'تَذَكَّرْ: ضِعْفُ 1 = 2، ضِعْفُ 2 = 4، ضِعْفُ 3 = 6، ضِعْفُ 5 = 10.', v: () => h('div', { class: 'tally', style: 'line-height:2' }, '1 + 1 = 2', h('br'), '2 + 2 = 4', h('br'), '3 + 3 = 6', h('br'), '5 + 5 = 10') },
  ],
  half: () => [
    { t: 'عِنْدَنَا 8 خُشَيْبَاتٍ نُرِيدُ أَنْ نُوَزِّعَهَا بِالتَّسَاوِي عَلَى طِفْلَيْن.', v: () => h('div', null, pile(8), h('div', { class: 'lrow emo', style: 'font-size:40px' }, '👦 👧')) },
    { t: 'نُعْطِي خُشَيْبَةً لِلْأَوَّل، وَخُشَيْبَةً لِلثَّانِي، وَهَكَذَا بِالتَّنَاوُب.', v: () => h('div', null, pile(4), h('div', { class: 'lrow' }, h('div', { class: 'plate' }, '👦', pile(2, 'g')), h('div', { class: 'plate' }, '👧', pile(2, 'b')))) },
    { t: 'انْتَهَتِ الْخُشَيْبَات. كُلُّ طِفْلٍ أَخَذَ 4.', v: () => h('div', { class: 'lrow' }, h('div', { class: 'plate' }, '👦', pile(4, 'g'), 4), h('div', { class: 'plate' }, '👧', pile(4, 'b'), 4)) },
    { t: 'إِذَنْ نِصْفُ 8 هُوَ 4، لِأَنَّ 4 + 4 = 8. النِّصْفُ عَكْسُ الضِّعْف!', v: () => h('div', { class: 'bignum' }, '8 ← 4 + 4') },
  ],
  bonds: () => [
    { t: 'الْعَدَدُ 7 يُمْكِنُ أَنْ نُفَكِّكَهُ إِلَى جُزْأَيْن.', v: () => h('div', { class: 'tree' }, h('div', { class: 'whole' }, 7), h('div', { class: 'part' }, '؟'), h('div', { class: 'part' }, '؟')) },
    { t: 'فِي إِطَارِ الْعَشَرَةِ نَضَعُ 7. نُلَوِّنُ 4 بِالْبُرْتُقَالِيّ وَ 3 بِالْأَزْرَق.', v: () => tframe(4, 3) },
    { t: 'إِذَنْ 7 = 4 + 3. وَأَيْضًا 7 = 5 + 2، وَ 7 = 6 + 1.', v: () => h('div', { class: 'tally', style: 'line-height:2' }, '4 + 3 = 7', h('br'), '5 + 2 = 7', h('br'), '6 + 1 = 7') },
    { t: 'أَصْحَابُ الْعَشَرَة: عَدَدَانِ مَجْمُوعُهُمَا 10، مِثْلُ 6 وَ 4. عُدَّ الْفَرَاغَات!', v: () => h('div', null, tframe(6, 0, 4), h('div', { class: 'tally' }, '6 + 4 = 10')) },
  ],
  add: () => [
    { t: 'نُرِيدُ أَنْ نَجْمَعَ 8 + 5.', v: () => h('div', { class: 'bignum' }, '8 + 5 = ؟') },
    { t: 'نَضَعُ 8 فِي إِطَارِ الْعَشَرَة. يَبْقَى مَكَانَانِ فَارِغَان.', v: () => tframe(8, 0, 2) },
    { t: 'نَأْخُذُ 2 مِنَ الْ 5 لِنُكْمِلَ الْعَشَرَة: 8 + 2 = 10.', v: () => h('div', { class: 'lrow' }, tframe(8, 2)) },
    { t: 'بَقِيَ 3. إِذَنْ 10 + 3 = 13.', v: () => frames(8, 5) },
    { t: 'النَّتِيجَة: 8 + 5 = 13. هَذِهِ طَرِيقَةُ إِكْمَالِ الْعَشَرَة.', v: () => h('div', { class: 'bignum' }, '8 + 5 = 13') },
  ],
  sub: () => [
    { t: 'عِنْدَنَا 9 خُشَيْبَات.', v: () => pile(9) },
    { t: 'نَأْخُذُ 3 خُشَيْبَاتٍ وَنَشْطُبُهَا.', v: () => h('div', { class: 'pile' }, Array.from({ length: 9 }, (_, i) => stick(i >= 6 ? 'x' : ''))) },
    { t: 'نَعُدُّ مَا بَقِيَ: 6. إِذَنْ 9 − 3 = 6.', v: () => h('div', null, h('div', { class: 'pile' }, Array.from({ length: 9 }, (_, i) => stick(i >= 6 ? 'x' : ''))), h('div', { class: 'bignum' }, '9 − 3 = 6')) },
  ],
  balance: () => [
    { t: 'الْمِيزَانُ يَتَوَازَنُ عِنْدَمَا يَكُونُ فِي الْكِفَّتَيْنِ نَفْسُ الْعَدَد.', v: () => balanceSVG(3, 3) },
    { t: 'فِي الْيَسَارِ 5 مُكَعَّبَات، وَفِي الْيَمِينِ 3. الْكِفَّةُ الْيُسْرَى أَثْقَلُ فَنَزَلَتْ.', v: () => balanceSVG(5, 3) },
    { t: 'نُضِيفُ مُكَعَّبَيْنِ إِلَى الْيَمِين: 3 + 2 = 5. تَوَازَنَ الْمِيزَان!', v: () => h('div', null, balanceSVG(5, 5), h('div', { class: 'tally' }, '3 + 2 = 5')) },
  ],
  problem: () => [
    { t: 'الْخُطْوَةُ 1: أَقْرَأُ وَأَفْهَم. عِنْدَ أَمِينٍ 5 تُفَّاحَات، أَعْطَتْهُ أُمُّهُ 3 أُخْرَى. كَمْ تُفَّاحَةً عِنْدَهُ الْآنَ؟', v: () => h('div', { class: 'emo', style: 'font-size:46px' }, '👦🍎') },
    { t: 'الْخُطْوَةُ 2: أَرْسُم. 5 تُفَّاحَاتٍ ثُمَّ 3 تُفَّاحَات.', v: () => h('div', { class: 'lrow emo', style: 'font-size:28px' }, h('div', { class: 'plate' }, '🍎'.repeat(5)), h('div', { class: 'plate' }, '🍎'.repeat(3))) },
    { t: 'الْخُطْوَةُ 3: أَخْتَارُ الْعَمَلِيَّة. عَدَدُ التُّفَّاحَاتِ زَادَ، إِذَنْ نَجْمَعُ ➕', v: () => h('div', { class: 'bignum' }, '➕') },
    { t: 'الْخُطْوَةُ 4: أَحْسُبُ وَأُجِيب. 5 + 3 = 8. عِنْدَ أَمِينٍ 8 تُفَّاحَات.', v: () => h('div', { class: 'bignum' }, '5 + 3 = 8') },
  ],
  sym: () => [
    { t: 'الْخَطُّ الْأَحْمَرُ مِرْآة. مَا نَرْسُمُهُ فِي جِهَةٍ يَظْهَرُ مَقْلُوبًا فِي الْجِهَةِ الْأُخْرَى.', v: () => h('div', { class: 'bignum emo' }, '🦋') },
    { t: 'الْمُرَبَّعُ الْمُلَوَّنُ بِجَانِبِ الْمِرْآةِ يُقَابِلُهُ مُرَبَّعٌ بِجَانِبِهَا أَيْضًا.', v: () => h('div', { class: 'sgrid', style: 'grid-template-columns:repeat(4,44px)' }, [0, 1, 0, 0, 1, 0, 0, 1].map((x, i) => h('button', { class: (x ? 'on ' : '') + (i % 4 === 2 ? 'mir' : '') + ' fix' }))) },
  ],
  pattern: () => [
    { t: 'النَّمَطُ شَيْءٌ يَتَكَرَّرُ بِنِظَام: أَحْمَر، أَزْرَق، أَحْمَر، أَزْرَق...', v: () => h('div', { class: 'lrow emo', style: 'font-size:34px' }, '🔴🔵🔴🔵🔴🔵') },
    { t: 'نَبْحَثُ عَنِ الْوَحْدَةِ الَّتِي تَتَكَرَّر: [🔴🔵]. إِذَنْ بَعْدَ الْأَزْرَقِ يَأْتِي الْأَحْمَر.', v: () => h('div', { class: 'lrow emo', style: 'font-size:34px' }, '[🔴🔵] [🔴🔵] [🔴❓]') },
  ],
};
function Demo(key, back) {
  const steps = DEMOS[key](); let i = 0;
  const render = () => {
    const s = steps[i], last = i === steps.length - 1;
    screen(topBar('👀 مِثَالٌ مَحْلُول', back, h('span', { class: 'pill' }, (i + 1) + ' / ' + steps.length)),
      h('div', { class: 'prompt' }, h('div', { class: 'tx' }, s.t), h('button', { class: 'say', onclick: () => speak(s.t) }, '🔊')),
      h('div', { class: 'area demo-vis' }, s.v()),
      h('div', { class: 'row', style: 'margin-top:14px;flex-wrap:nowrap' }, h('button', { class: 'act ghost', disabled: i === 0 ? '' : null, onclick: () => { i--; render(); } }, '→'),
        last ? h('button', { class: 'act green', onclick: back }, 'فَهِمْتُ، أَتَدَرَّبُ الْآنَ ✔') : h('button', { class: 'act', onclick: () => { i++; render(); } }, 'التَّالِي ⬅')));
    later(() => speak(s.t), 250);
  };
  render();
}

/* ---------- الطاولة الْحرّة (مونتيسوري: اكْتِشَافٌ حرّ) ---------- */
function Sandbox() {
  let bd = 0, lo = 0;
  const view = h('div', { class: 'box', style: 'min-height:90px' }), num = h('div', { class: 'bignum' }), w = h('div', { class: 'bigw' });
  const draw = () => { const n = bd * 10 + lo; view.replaceChildren(sticksOf(n)); num.textContent = n; w.textContent = `${word99(n)} · ${bd} عَشَرَات وَ ${lo} وَحَدَات`; };
  const B = (t, f, c = 'act') => h('button', { class: c, onclick: () => { f(); sfx.tap(); draw(); speak(String(bd * 10 + lo)); } }, t);
  screen(topBar('🎨 الطَّاوِلَةُ الْحُرَّة', LabHome),
    h('div', { class: 'aid', style: 'text-align:right' }, 'الْعَبْ بِحُرِّيَّة: أَضِفْ خُشَيْبَات، ارْبِطْ حُزْمَةً عِنْدَمَا تَصِلُ إِلَى عَشْرٍ، وَاسْمَعِ الْعَدَدَ 🔊'),
    num, w, view,
    h('div', { class: 'tools' }, B('➕ خُشَيْبَة', () => { if (bd * 10 + lo < 99 && lo < 19) lo++; }), B('➖', () => { if (lo) lo--; }, 'act ghost'),
      B('🎀 أَرْبِطُ حُزْمَة', () => { if (lo >= 10) { lo -= 10; bd++; } }, 'act green'), B('✂️ أَفُكُّ', () => { if (bd) { bd--; lo += 10; } }, 'act ghost'), B('🧹', () => { bd = lo = 0; }, 'act ghost')));
  draw();
}

/* ============================================================
   حزمة «مختبر الرِّيَاضِيَّاتِ» مرتبطة بدروس دَفْتَرُ الْأَنْشِطَةِ
   ============================================================ */
const gL = (kind, p) => ({ kind, p: p || {} });
const LAB = {
  id: 'math1-lab', subject: 'math', lang: 'ar', grade: 1, hub: true, short: 'الْمُخْتَبَر', title: 'مُخْتَبَرُ الرِّيَاضِيَّات: أَلْمِسُ، أَرَى، أَفْهَم',
  source: 'مِنْ تَصْمِيمِ Claude، مُرْتَبِطٌ بِدُرُوسِ دَفْتَرِ الْأَنْشِطَة',
  units: [
    { id: 'l1', grp: 'num', ic: '🥢', title: 'الْخُشَيْبَاتُ وَالْحُزَم', link: 'الْأَعْدَادُ إِلَى 19 وَإِلَى 99', demo: 'sticks', goals: ['يَعُدُّ بِالْخُشَيْبَاتِ وَيَرْبِطُ كُلَّ عَشْرٍ فِي حُزْمَة', 'يَفْهَمُ أَنَّ الْعَدَدَ = عَشَرَاتٌ + وَحَدَات'], gen: [gL('sticksBuild'), gL('sticksBuild'), gL('tensUnits'), gL('flash')] },
    { id: 'l2', grp: 'num', ic: '⚡', title: 'أَرَى الْعَدَدَ بِسُرْعَة', link: 'الْأَعْدَادُ مِنْ 1 إِلَى 9 ثُمَّ إِلَى 19', goals: ['يَتَعَرَّفُ عَلَى الْكَمِّيَّةِ دُونَ عَدٍّ (النَّرْد، إِطَارُ الْعَشَرَة)', 'يُقَوِّي ذَاكِرَتَهُ الْبَصَرِيَّة'], gen: [gL('flash'), gL('flash'), gL('memoryMatch')] },
    { id: 'l3', grp: 'op', ic: '🔟', title: 'تَفْكِيكُ الْعَدَدِ وَأَصْحَابُ الْعَشَرَة', link: 'الْجَمْعُ وَالطَّرْح', demo: 'bonds', goals: ['يُفَكِّكُ عَدَدًا إِلَى جُزْأَيْن', 'يَحْفَظُ أَصْحَابَ الْعَشَرَة'], gen: [gL('bonds'), gL('bonds'), gL('bonds')] },
    { id: 'l4', grp: 'op', ic: '➕', title: 'أَجْمَعُ بِالْخُشَيْبَات', link: 'الْجَمْعُ (الرَّمْزَانِ + و =)', demo: 'add', goals: ['يَجْمَعُ بِالْمَحْسُوسِ ثُمَّ بِالرَّسْمِ ثُمَّ بِالْأَعْدَاد', 'يَسْتَعْمِلُ إِكْمَالَ الْعَشَرَة'], gen: [gL('addSticks'), gL('addSticks'), gL('bonds')] },
    { id: 'l5', grp: 'op', ic: '➖', title: 'أَطْرَحُ بِالْخُشَيْبَات', link: 'الطَّرْح (الرَّمْزُ −)', demo: 'sub', goals: ['يَطْرَحُ بِشَطْبِ الْأَشْيَاء', 'يَرْبِطُ الطَّرْحَ بِالنُّقْصَان'], gen: [gL('takeAway'), gL('takeAway'), gL('bonds')] },
    { id: 'l6', grp: 'op', ic: '✌️', title: 'الضِّعْف', link: 'ضِعْفُ عَدَدٍ (بِطَاقَة 40)', demo: 'double', goals: ['يَفْهَمُ أَنَّ الضِّعْفَ = الْعَدَدُ مَرَّتَيْن', 'يَحْفَظُ أَضْعَافَ الْأَعْدَادِ مِنْ 1 إِلَى 10'], gen: [gL('doubleSticks'), gL('doubleSticks'), gL('doubleOf'), gL('riddle', { type: 'double' })] },
    { id: 'l7', grp: 'op', ic: '🍰', title: 'النِّصْف', link: 'نِصْفُ عَدَدٍ (بِطَاقَة 41)', demo: 'half', goals: ['يُوَزِّعُ بِالتَّسَاوِي عَلَى اثْنَيْن', 'يَفْهَمُ أَنَّ النِّصْفَ عَكْسُ الضِّعْف'], gen: [gL('halfShare'), gL('halfShare'), gL('colorHalf'), gL('doubleHalfTable')] },
    { id: 'l8', grp: 'pb', ic: '🧩', title: 'أَحُلُّ الْمَسَائِلَ فِي 4 خُطُوَات', link: 'الْوَضْعِيَّاتُ الْإِدْمَاجِيَّة', demo: 'problem', goals: ['أَقْرَأُ وَأَفْهَم', 'أَرْسُمُ الْمَسْأَلَة', 'أَخْتَارُ الْعَمَلِيَّة', 'أَحْسُبُ وَأُجِيب'], gen: [gL('modelProblem'), gL('modelProblem'), gL('modelProblem'), gL('wordProblem')] },
    { id: 'l9', grp: 'pb', ic: '⚖️', title: 'الْمِيزَانُ وَالتَّوَازُن', link: 'الْمُقَارَنَةُ وَالْجَمْع', demo: 'balance', goals: ['يُقَارِنُ بَيْنَ الثَّقِيلِ وَالْخَفِيف', 'يَجِدُ الْعَدَدَ النَّاقِصَ لِيَتَوَازَنَ الْمِيزَان (بِدَايَةُ التَّفْكِيرِ الْجَبْرِيّ)'], gen: [gL('balance'), gL('balance'), gL('balance')] },
    { id: 'l10', grp: 'pb', ic: '💰', title: 'النُّقُودُ الْجَزَائِرِيَّة', link: 'الْأَعْدَادُ وَالْجَمْعُ فِي الْحَيَاةِ الْيَوْمِيَّة', goals: ['يَتَعَرَّفُ عَلَى قِطَعِ 5 وَ 10 وَ 20 وَ 50 دِينَارًا', 'يَدْفَعُ ثَمَنًا بِالضَّبْط'], gen: [gL('money'), gL('money'), gL('money')] },
    { id: 'l11', grp: 'geo', ic: '🔷', title: 'الْأَشْكَالُ وَالْخُطُوط', link: 'الْأَشْكَالُ الْهَنْدَسِيَّة', goals: ['يَتَعَرَّفُ عَلَى الْمُثَلَّثِ وَالْمُرَبَّعِ وَالْمُسْتَطِيلِ وَالدَّائِرَةِ فِي كُلِّ الْوَضْعِيَّات', 'يُمَيِّزُ الْخَطَّ الْمَفْتُوحَ مِنَ الْمُغْلَق، وَالدَّاخِلَ مِنَ الْخَارِج'], gen: [gL('findShapes'), gL('findShapes'), gL('curves'), gL('oddShape')] },
    { id: 'l12', grp: 'geo', ic: '🦋', title: 'التَّنَاظُرُ وَالْمَرْصُوفَة', link: 'تَعْيِينُ مَوَاقِعَ وَالْمَسَالِك', demo: 'sym', goals: ['يُكْمِلُ رَسْمًا مُتَنَاظِرًا', 'يَتَنَقَّلُ عَلَى الْمَرْصُوفَة'], gen: [gL('symmetry'), gL('symmetry'), gL('gridPath')] },
    { id: 'l13', grp: 'logic', ic: '🔁', title: 'الْأَنْمَاطُ وَالْقَوَاعِد', link: 'تَنْظِيمُ مُعْطَيَاتٍ وَالتَّفْكِيرُ الْمَنْطِقِيّ', demo: 'pattern', goals: ['يَكْتَشِفُ النَّمَطَ وَيُكْمِلُه', 'يَكْتَشِفُ قَاعِدَةَ سِلْسِلَةِ أَعْدَاد'], gen: [gL('pattern'), gL('pattern'), gL('riddle')] },
    { id: 'l14', grp: 'logic', ic: '🧠', title: 'أَلْعَابُ الْمَنْطِقِ وَالذَّاكِرَة', link: 'التَّفْكِيرُ وَالْمَنْطِق', goals: ['سُودُوكُو الصُّوَر: يُفَكِّرُ بِالِاسْتِبْعَاد', 'أَلْغَازُ «مَنْ أَنَا؟»', 'لُعْبَةُ الذَّاكِرَة'], gen: [gL('sudoku'), gL('sudoku'), gL('riddle'), gL('memoryMatch')] },
  ],
};
(window.BOOK_PACKS = window.BOOK_PACKS || []).push(LAB);

const LAB_GROUPS = [['num', '🔢 الْأَعْدَاد'], ['op', '➕ الْعَمَلِيَّاتُ وَالضِّعْفُ وَالنِّصْف'], ['pb', '🧩 حَلُّ الْمَسَائِل'], ['geo', '🔷 الْهَنْدَسَة'], ['logic', '🧠 الْمَنْطِقُ وَالتَّفْكِير']];
function LabHome() {
  const pk = window.BOOK_PACKS.find(p => p.id === 'math1-lab');
  screen(topBar('🧪 مُخْتَبَرُ الرِّيَاضِيَّات', MathHome),
    h('div', { class: 'hero', style: 'background:linear-gradient(135deg,#ff7a45,#8e6cff)' }, h('span', { class: 'mascot emo' }, '🧪'), h('h1', null, 'أَلْمِسُ، أَرَى، أَفْهَم'), h('p', null, 'خُشَيْبَات، مِيزَان، نُقُود، أَشْكَال، أَلْغَاز... أَتَعَلَّمُ وَأَنَا أَلْعَب')),
    h('button', { class: 'big-btn', style: 'background:linear-gradient(135deg,#ffb23f,#ff7a45)', onclick: Sandbox }, h('span', { class: 'ic emo' }, '🎨'), h('span', null, 'الطَّاوِلَةُ الْحُرَّة', h('small', null, 'أَلْعَبُ بِالْخُشَيْبَاتِ وَالْحُزَمِ بِحُرِّيَّة'))),
    ...LAB_GROUPS.flatMap(([g, t]) => [h('h3', { style: 'margin:14px 4px 6px' }, t), h('div', { class: 'grid' }, pk.units.filter(u => u.grp === g).map(u => h('button', { class: 'lcard', style: '--c:#ff7a45', onclick: () => Unit(pk, u) }, h('span', { class: 'ic emo' }, u.ic), h('b', null, u.title), h('span', { class: 'st', style: 'color:#ff7a45' }, starsTxt(S.lessons[unitLesson(pk, u).id]?.best || 0)))))]),
    h('div', { class: 'panel note' }, '👩‍🏫 لِلْأَوْلِيَاء: كُلُّ نَشَاطٍ يَبْدَأُ بِالْمَحْسُوسِ (خُشَيْبَات، مِيزَان، قِطَعٌ نَقْدِيَّة) ثُمَّ الرَّسْمِ ثُمَّ الْأَعْدَاد، وَيُصَحِّحُ الطِّفْلُ نَفْسَهُ بِنَفْسِهِ مِنْ خِلَالِ الْأَدَاة. اسْتَعْمِلُوا أَيْضًا خُشَيْبَاتٍ حَقِيقِيَّةً فِي الْبَيْت!'));
}
