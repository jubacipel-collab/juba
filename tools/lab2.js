'use strict';
/* ============================================================
   «مختبر الرياضيات» – أنشطة القسم (الأسابيع 13–15) + تحديات جديدة
   كل مولّد: {prompt, say, build(area, ui) -> {hint, showAnswer, explain}}
   ============================================================ */
document.head.append(h('style', null, `
.gq{display:grid;gap:3px;direction:ltr;margin:0 auto 8px;width:max-content;background:#d8ccb6;padding:3px;border-radius:12px}
.gq div,.gq button{width:44px;height:44px;background:#fff;display:grid;place-items:center;font-size:26px;border-radius:7px;border:0;padding:0;position:relative}
.gq .pth{background:#ffe7a0}.gq .me{background:#cfe4ff}.gq .off{background:#ffd6dc}.gq .hit{outline:3px solid #22b573;outline-offset:-3px}
.gq button.cand{cursor:pointer}.gq .cheat{background:#d6f5e6}
.codes{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;min-height:52px;padding:6px;border:3px dashed #e5d6bb;border-radius:14px;background:#fffaf0;margin:6px auto;max-width:520px}
.codes span{width:38px;height:38px;display:grid;place-items:center;border-radius:9px;background:#fff;border:2px solid #8e6cff;font-size:24px;font-weight:800}
.codes span.bad{background:#ffe3e7;border-color:#ef4b5f}.codes span.ok{background:#dcf7e9;border-color:#22b573}
.arw{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;direction:ltr}.arw button{font-size:30px;width:64px;height:58px;padding:0}
.hbox{display:flex;direction:ltr;border:4px solid #2b2340;border-radius:16px;overflow:hidden;background:#fff;margin:8px auto;width:max-content}
.hbox button{width:130px;min-height:96px;border:0;background:#fff;display:flex;flex-wrap:wrap;gap:6px;align-content:center;justify-content:center;padding:8px;cursor:pointer}
.hbox button+button{border-left:4px solid #2b2340}.hbox i{width:18px;height:18px;border-radius:50%;background:#2b2340;display:block}
.hbox button:nth-child(2) i{background:#8e6cff}
.ncard{display:inline-block;background:#fff;border:3px solid #2b2340;border-radius:10px;padding:2px 16px;font-size:40px;font-weight:800;line-height:1.1}
.eqr{display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr;font-size:26px;font-weight:800;flex-wrap:wrap;margin:6px 0}
.eqr .cell{min-width:52px}
.pairs{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;direction:ltr;max-width:330px;margin:6px auto}
.pairs span{display:flex;flex-direction:column;gap:5px;padding:4px;border:2px dashed #c9bda8;border-radius:10px}
.pairs i,.dots2 i{width:20px;height:20px;border-radius:50%;background:#ff7a45;display:block}
.pairs span.lone{border-color:#ef4b5f}
.dots2{display:grid;grid-template-columns:repeat(5,22px);gap:6px;justify-content:center;direction:ltr;margin:6px auto}
.rods{display:flex;gap:6px;align-items:flex-end;justify-content:center;direction:ltr;min-height:150px}
.rod{width:16px;height:150px;border:2px solid rgba(0,0,0,.35);border-radius:3px;background:repeating-linear-gradient(180deg,var(--rc) 0 13px,rgba(0,0,0,.35) 13px 15px)}
.cubes{display:grid;grid-template-columns:repeat(2,16px);gap:4px;margin-inline-start:8px}
.cube{width:16px;height:16px;border:2px solid rgba(0,0,0,.35);border-radius:3px;background:var(--rc)}
.sky{position:relative;width:min(330px,92vw);height:230px;margin:6px auto;background:#fff8df;border:3px solid #ffc531;border-radius:18px}
.sky button{position:absolute;font-size:24px;width:32px;height:32px;padding:0;border:0;background:none;line-height:1;cursor:pointer;border-radius:50%}
.sky button.g0{background:#ffd0b8}.sky button.g1{background:#cfe4ff}.sky button.g2{background:#d6f5e6}.sky button.g3{background:#eadcff}.sky button.g4{background:#ffe3e7}
.tb{border-collapse:collapse;margin:8px auto;background:#fff;font-weight:800;font-size:20px}
.tb td,.tb th{border:3px solid #2b2340;padding:6px 10px;text-align:center;min-width:56px}
.tb th{background:#fff1c9}.tb .cell{min-width:50px;height:46px;font-size:22px}
.snake{display:flex;flex-direction:column;gap:10px;align-items:center;margin:6px 0}
.snake .sr{display:flex;gap:6px;direction:ltr}.snake .sr.rv{flex-direction:row-reverse}
.bub{width:50px;height:50px;border-radius:50%;background:#ffc6dd;display:grid;place-items:center;font-weight:800;font-size:22px;border:3px solid #ff8cbc}
.bub .cell,.snake .cell{min-width:50px;width:50px;height:50px;border-radius:50%;font-size:21px;padding:0}
.ball{width:84px;height:100px;border-radius:50% 50% 46% 46%;display:inline-grid;place-items:center;font-size:30px;font-weight:800;color:#fff;border:0;position:relative;margin:0 6px 20px;box-shadow:inset -8px -8px 0 rgba(0,0,0,.12);cursor:pointer}
.ball::after{content:'';position:absolute;bottom:-22px;left:50%;width:2px;height:22px;background:#6b6385}
.ball.ok{outline:5px solid #22b573}.ball.bad{opacity:.45}
.ordb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:8px 0}
.wball{display:inline-block;padding:14px 22px;border-radius:40px;background:linear-gradient(135deg,#ffb23f,#ff7a45);color:#fff;font-size:26px;font-weight:800;margin:6px auto}
.tags{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:6px 0}
.tag{display:flex;align-items:center;gap:4px;font-size:30px}.tag b{font-size:18px;background:#fff;border:2px solid #6b6385;border-radius:6px 16px 16px 6px;padding:2px 10px;direction:ltr}
.shpz{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:340px;margin:6px auto}
.shpz button{font-size:32px;width:46px;height:46px;padding:0;border:0;background:#fff;border-radius:10px;line-height:1;position:relative}
.shpz button.dn::after{content:'✓';position:absolute;inset:0;display:grid;place-items:center;font-size:20px;color:#22b573;font-weight:900;background:rgba(255,255,255,.55);border-radius:10px}
.mach{display:flex;align-items:center;justify-content:center;gap:8px;direction:ltr;margin:6px 0}
.mach .body{background:linear-gradient(135deg,#8e6cff,#3d8bfd);color:#fff;border-radius:16px;padding:10px 14px;font-weight:800;font-size:20px;text-align:center;min-width:96px;box-shadow:0 4px 0 #4b3bb0}
.n40{display:grid;gap:3px;direction:ltr;margin:6px auto;width:max-content}
.n40 button{width:31px;height:34px;padding:0;border-radius:6px;border:2px solid #e5d6bb;background:#fff;font-weight:800;font-size:15px}
.n40 button.ref{background:#ffc531;border-color:#d9a640}.n40 button.ok{background:#dcf7e9;border-color:#22b573}.n40 button.bad{background:#ffe3e7}
.mt{display:flex;gap:30px;justify-content:center;direction:ltr}.mt div{display:flex;flex-direction:column;gap:8px}
.mt button{min-width:70px;height:54px;font-size:24px;font-weight:800;border-radius:14px;border:3px solid var(--line);background:#fff}
.mt button.sel{border-color:#3d8bfd;background:#e9f3ff}.mt button.done{border-color:#22b573;background:#dcf7e9;opacity:.75}
`));

/* ---------- أدوات مشتركة ---------- */
const DIR = { r: [0, 1, '➡', 'يَمِين'], l: [0, -1, '⬅', 'يَسَار'], u: [-1, 0, '⬆', 'أَعْلَى'], d: [1, 0, '⬇', 'أَسْفَل'] };
const eqRow = (...kids) => h('div', { class: 'eqr' }, kids.map(k => typeof k === 'string' || typeof k === 'number' ? h('span', null, k) : k));
function randPath(rows, cols, len) {
  for (let t = 0; t < 400; t++) {
    let r = R.int(0, rows - 1), c = R.int(0, Math.max(0, cols - 4));
    const cells = [[r, c]], seen = new Set([r + ',' + c]), mv = [];
    let ok = true;
    for (let i = 0; i < len; i++) {
      const opts = Object.entries(DIR).filter(([k, [dr, dc]]) => {
        const nr = r + dr, nc = c + dc, key = nr + ',' + nc;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || seen.has(key)) return false;
        // لَا يَلْمِسُ الْمَسْلَكُ نَفْسَهُ: الْخَانَةُ الْجَدِيدَةُ تُجَاوِرُ الْخَانَةَ السَّابِقَةَ فَقَطْ
        return Object.values(DIR).every(([a, b]) => { const k2 = (nr + a) + ',' + (nc + b); return k2 === r + ',' + c || !seen.has(k2); });
      });
      if (!opts.length) { ok = false; break; }
      const w = opts.flatMap(o => o[0] === 'r' ? [o, o] : [o]);
      const [k, [dr, dc]] = R.pick(w); r += dr; c += dc; cells.push([r, c]); seen.add(r + ',' + c); mv.push(k);
    }
    if (ok) return { start: cells[0], cells, moves: mv.join('') };
  }
  return { start: [0, 0], cells: [[0, 0], [0, 1], [0, 2]], moves: 'rr' };
}
function walk(start, moves) { let [r, c] = start; const out = [[r, c]]; for (const m of moves) { r += DIR[m][0]; c += DIR[m][1]; out.push([r, c]); } return out; }
function gridQ(rows, cols, tag = 'div') {
  const g = h('div', { class: 'gq', style: `grid-template-columns:repeat(${cols},44px)` }), at = {};
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const d = h(tag); at[r + ',' + c] = d; g.append(d); }
  return { g, at };
}

/* ---------- 1) مَثِّلْ مَسْلَكِي بِالْأَسْهُم ---------- */
G.arrowCode = (lvl, p = {}) => {
  const rows = p.rows || [4, 5, 6][lvl - 1], cols = p.cols || [5, 6, 6][lvl - 1];
  const P = p.moves ? { start: p.start, moves: p.moves, cells: walk(p.start, p.moves) } : randPath(rows, cols, [4, 7, 10][lvl - 1]);
  const q = 'سَاعِدِ الدَّجَاجَةَ 🐔 لِتَصِلَ إِلَى صَغِيرِهَا 🐥: مَثِّلِ الْمَسْلَكَ الْأَصْفَرَ بِالْأَسْهُم.';
  return {
    prompt: q, say: 'سَاعِدِ الدَّجَاجَةَ لِتَصِلَ إِلَى صَغِيرِهَا. اكْتُبِ الْمَسْلَكَ الْأَصْفَرَ بِالْأَسْهُم: يَمِين، يَسَار، أَعْلَى، أَسْفَل.',
    build(area, ui) {
      const { g, at } = gridQ(rows, cols); let seq = [];
      const strip = h('div', { class: 'codes' });
      const draw = () => {
        Object.values(at).forEach(d => { d.className = ''; d.textContent = ''; });
        P.cells.forEach(([r, c]) => at[r + ',' + c].classList.add('pth'));
        let [r, c] = P.start; let off = false;
        seq.forEach((m, i) => { r += DIR[m][0]; c += DIR[m][1]; if (m !== P.moves[i]) off = true; const d = at[r + ',' + c]; if (d) d.classList.add(off ? 'off' : 'me'); });
        at[P.start + ''].replaceChildren(E('🐔')); const e = P.cells[P.cells.length - 1]; at[e + ''].replaceChildren(E('🐥'));
        if (at[r + ',' + c] && seq.length) at[r + ',' + c].append(h('span', { style: 'position:absolute;font-size:16px;top:0;left:2px' }, '👣'));
        strip.replaceChildren(...seq.map(m => h('span', null, DIR[m][2])));
      };
      const add = m => { if (ui.locked || seq.length >= P.moves.length + 4) return; sfx.tap(); seq.push(m); draw(); speak(DIR[m][3]); };
      area.append(g, h('div', { class: 'bigw' }, 'مَسْلَكِي بِالْأَسْهُم:'), strip,
        h('div', { class: 'arw' }, ['l', 'u', 'd', 'r'].map(k => h('button', { class: 'act ghost', onclick: () => add(k) }, DIR[k][2]))),
        h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => { if (!ui.locked) { seq.pop(); draw(); } } }, '↩️ أَمْحُو سَهْمًا'), h('button', { class: 'chip', onclick: () => { if (!ui.locked) { seq = []; draw(); } } }, '🧹 أَبْدَأُ مِنْ جَدِيد')));
      draw();
      ui.setCheck(() => seq.join('') === P.moves);
      return {
        hint() { const i = seq.findIndex((m, j) => m !== P.moves[j]); const k = i < 0 ? seq.length : i; ui.aid(`السَّهْمُ رَقْمُ ${k + 1} يَجِبُ أَنْ يَكُونَ ${DIR[P.moves[k]][2]} (${DIR[P.moves[k]][3]}). انْظُرْ إِلَى الْخَانَةِ الْمُوَالِيَةِ الصَّفْرَاء.`); },
        showAnswer() { seq = P.moves.split(''); draw(); strip.querySelectorAll('span').forEach(s => s.classList.add('ok')); },
        explain: 'الْمَسْلَك: ' + P.moves.split('').map(m => DIR[m][2]).join(' ')
      };
    }
  };
};

/* ---------- 2) أَيْنَ يَصِلُ الْفَأْر؟ (قِرَاءَةُ الْأَسْهُم) ---------- */
G.followCode = (lvl, p = {}) => {
  const rows = [4, 5, 6][lvl - 1], cols = [5, 6, 7][lvl - 1];
  const P = randPath(rows, cols, [3, 5, 8][lvl - 1]);
  const end = P.cells[P.cells.length - 1];
  const cand = [end];
  for (let t = 0; t < 60 && cand.length < 3; t++) {
    const [dr, dc] = R.pick(Object.values(DIR)); const sc = R.pick(P.cells.slice(1)); const x = [sc[0] + dr, sc[1] + dc];
    if (x[0] < 0 || x[1] < 0 || x[0] >= rows || x[1] >= cols || x + '' === P.start + '' || cand.some(c => c + '' === x + '')) continue; cand.push(x);
  }
  const q = 'اتَّبِعِ الْأَسْهُمَ انْطِلَاقًا مِنَ الْفَأْرِ 🐭: أَيَّ قِطْعَةِ جُبْنٍ 🧀 سَيَأْكُلُ؟ اضْغَطْ عَلَيْهَا.';
  return {
    prompt: q, say: 'اتَّبِعِ الْأَسْهُمَ انْطِلَاقًا مِنَ الْفَأْر. أَيَّ قِطْعَةِ جُبْنٍ سَيَأْكُلُ؟ اضْغَطْ عَلَيْهَا.', noCheck: true,
    build(area, ui) {
      const { g, at } = gridQ(rows, cols, 'button');
      at[P.start + ''].replaceChildren(E('🐭'));
      cand.forEach(c => { const b = at[c + '']; b.replaceChildren(E('🧀')); b.classList.add('cand'); b.onclick = () => { if (ui.locked) return; const ok = c + '' === end + ''; b.classList.add(ok ? 'hit' : 'off'); ui.report(ok); }; });
      const strip = h('div', { class: 'codes' }, P.moves.split('').map(m => h('span', null, DIR[m][2])));
      area.append(strip, g);
      const trail = n => P.cells.slice(1, n + 1).forEach(c => at[c + ''].classList.add('cheat'));
      return { hint() { trail(Math.ceil(P.moves.length / 2)); ui.aid('لَوَّنْتُ لَكَ بِدَايَةَ الطَّرِيق. أَكْمِلْ سَهْمًا سَهْمًا بِإِصْبَعِكَ.'); }, showAnswer() { trail(P.moves.length); at[end + ''].classList.add('hit'); }, explain: 'نَتَّبِعُ الْأَسْهُمَ وَاحِدًا وَاحِدًا: كُلُّ سَهْمٍ = خَانَةٌ وَاحِدَة.' };
    }
  };
};

/* ---------- 3) الضِّعْف: السُّلَحْفَاة ---------- */
function turtle(n, hideRight = false) {
  const pos = i => { const col = i % 2, row = Math.floor(i / 2); return [col, row]; };
  const dots = (side, k) => Array.from({ length: k }, (_, i) => { const [c, r] = pos(i); const x = side ? 66 + c * 14 : 30 + c * 14, y = 52 + r * 15; return `<circle cx="${x}" cy="${y}" r="5.5" fill="${side ? '#6a9a2a' : '#8fbf3a'}"/>`; }).join('');
  return svgEl(`<svg viewBox="0 0 120 140" width="150" height="170"><circle cx="60" cy="22" r="17" fill="#a5d86a" stroke="#2b2340" stroke-width="2.5"/><circle cx="53" cy="18" r="4"/><circle cx="67" cy="18" r="4"/><path d="M52 28 q8 6 16 0" stroke="#2b2340" stroke-width="2" fill="none"/>
<ellipse cx="22" cy="60" rx="11" ry="8" fill="#a5d86a" stroke="#2b2340" stroke-width="2"/><ellipse cx="98" cy="60" rx="11" ry="8" fill="#a5d86a" stroke="#2b2340" stroke-width="2"/><ellipse cx="26" cy="118" rx="11" ry="8" fill="#a5d86a" stroke="#2b2340" stroke-width="2"/><ellipse cx="94" cy="118" rx="11" ry="8" fill="#a5d86a" stroke="#2b2340" stroke-width="2"/>
<ellipse cx="60" cy="84" rx="40" ry="46" fill="#eef7d8" stroke="#2b2340" stroke-width="3"/><line x1="60" y1="40" x2="60" y2="130" stroke="#2b2340" stroke-width="2.5"/>${dots(0, n)}${hideRight ? '<text x="78" y="92" font-size="26" font-weight="800" fill="#8e6cff" text-anchor="middle">?</text>' : dots(1, n)}</svg>`);
}
G.doubleTurtle = (lvl, p = {}) => {
  const n = p.n ?? R.int(1, [4, 5, 5][lvl - 1]);
  const hide = lvl === 3 && !p.n;
  const q = hide ? `عَلَى نِصْفِ ظَهْرِ السُّلَحْفَاةِ ${n} نِقَاط، وَالنِّصْفُ الْآخَرُ مِثْلُهُ تَمَامًا. أَكْمِلْ حِسَابَ الضِّعْف.` : 'عُدَّ النِّقَاطَ فِي كُلِّ نِصْفٍ مِنْ ظَهْرِ السُّلَحْفَاة 🐢 ثُمَّ أَكْمِلْ حِسَابَ الضِّعْف.';
  return {
    prompt: q, say: q,
    build(area, ui) {
      const cells = new Cells();
      area.append(h('div', { class: 'row' }, turtle(n, hide)), eqRow(cells.add(n), '+', cells.add(n), '=', cells.add(2 * n)), h('div', { class: 'bigw' }, `ضِعْفُ ${hide ? n : '…'} = …`), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid(`فِي كُلِّ نِصْفٍ ${n} نِقَاط. الضِّعْفُ: ${n} + ${n}.`), showAnswer: () => cells.reveal(), explain: `${n} + ${n} = ${2 * n}: ضِعْفُ ${n} هُوَ ${2 * n}` };
    }
  };
};

/* ---------- 4) صِلْ كُلَّ عَدَدٍ بِضِعْفِهِ (أَوْ بِنِصْفِهِ) ---------- */
G.doubleMatch = (lvl, p = {}) => {
  const half = p.mode === 'half';
  const ns = R.distinct([3, 4, 4][lvl - 1], 1, [5, 9, 10][lvl - 1]);
  const pairs = ns.map(n => half ? [2 * n, n] : [n, 2 * n]);
  const q = half ? 'صِلْ كُلَّ عَدَدٍ بِنِصْفِهِ: اضْغَطْ عَلَى الْعَدَدِ ثُمَّ عَلَى نِصْفِه.' : 'صِلْ كُلَّ عَدَدٍ بِضِعْفِهِ: اضْغَطْ عَلَى الْعَدَدِ ثُمَّ عَلَى ضِعْفِه.';
  return {
    prompt: q, say: q, noCheck: true,
    build(area, ui) {
      let sel = null, done = 0;
      const L = R.shuffle(pairs).map(([a, b]) => { const x = h('button', null, a); x.pair = b; x.onclick = () => { if (ui.locked || x.classList.contains('done')) return; sfx.tap(); L.forEach(y => y.classList.remove('sel')); x.classList.add('sel'); sel = x; }; return x; });
      const Rr = R.shuffle(pairs).map(([a, b]) => { const y = h('button', null, b); y.onclick = () => {
        if (ui.locked || !sel || y.classList.contains('done')) return;
        if (sel.pair === b) { sfx.ok(); sel.classList.remove('sel'); sel.classList.add('done'); y.classList.add('done'); speak(half ? `نِصْفُ ${sel.textContent} هُوَ ${b}` : `ضِعْفُ ${sel.textContent} هُوَ ${b}`); sel = null; if (++done === pairs.length) ui.report(true); }
        else { sfx.bad(); shake(y); ui.flagMistake(); ui.aid(half ? `${y.textContent} + ${y.textContent} = ${2 * y.textContent}، وَلَيْسَ ${sel.textContent}` : `${sel.textContent} + ${sel.textContent} = ${2 * sel.textContent}`); }
      }; return y; });
      area.append(h('div', { class: 'mt' }, h('div', null, h('b', { class: 'bigw' }, 'الْعَدَد'), L), h('div', null, h('b', { class: 'bigw' }, half ? 'نِصْفُه' : 'ضِعْفُه'), Rr)));
      return { hint: () => ui.aid(half ? 'النِّصْفُ: عَدَدٌ إِذَا جَمَعْنَاهُ مَعَ نَفْسِهِ أَعْطَانَا الْعَدَد.' : 'الضِّعْفُ = الْعَدَدُ + نَفْسُه.'), showAnswer() { L.concat(Rr).forEach(b => b.classList.add('done')); }, explain: pairs.map(([a, b]) => `${a} ← ${b}`).join(' · ') };
    }
  };
};

/* ---------- 5) نِصْفُ عَدَدٍ: الْعُلْبَةُ ذَاتُ الْجُزْأَيْن ---------- */
const ANIMALS = ['🐮', '🐻', '🐧', '🐊', '🐼', '🐯', '🦛', '🐸', '🐰', '🦁'];
G.halfBox = (lvl, p = {}) => {
  const n = p.n ?? 2 * R.int(1, [3, 6, 9][lvl - 1]);
  const needBox = lvl < 3 || p.n != null;
  const q = `ارْسُمْ ${n} نِقَاطٍ فِي الْعُلْبَةِ، نَفْسَ الْعَدَدِ فِي كُلِّ جُزْء 👆 ثُمَّ أَكْمِلْ: نِصْفُ ${n} = ؟`;
  return {
    prompt: q, say: `ارْسُمْ ${n} نِقَاطٍ فِي الْعُلْبَة، نَفْسَ الْعَدَدِ فِي كُلِّ جُزْء. اضْغَطْ عَلَى جُزْءٍ لِتَرْسُمَ نُقْطَة. ثُمَّ أَكْمِلْ: نِصْفُ ${n} هُوَ`,
    build(area, ui) {
      const got = [0, 0]; const cnt = h('div', { class: 'tally' });
      const parts = [0, 1].map(i => { const b = h('button'); b.onclick = () => { if (ui.locked || got[0] + got[1] >= n) return; sfx.tap(); got[i]++; draw(); sayN(got[0] + got[1]); }; return b; });
      const draw = () => { parts.forEach((b, i) => b.replaceChildren(...Array.from({ length: got[i] }, () => h('i')))); cnt.textContent = `${got[0] + got[1]} مِنْ ${n} نِقَاط`; };
      const cells = new Cells();
      area.append(h('div', { class: 'row', style: 'align-items:center' }, h('span', { class: 'emo', style: 'font-size:44px' }, p.a || R.pick(ANIMALS)), h('span', { class: 'ncard' }, n)),
        h('div', { class: 'hbox' }, parts), cnt, h('div', { class: 'row' }, h('button', { class: 'chip', onclick: () => { if (!ui.locked) { got[0] = got[1] = 0; draw(); } } }, '🧹 أَمْحُو')),
        h('div', { class: 'row', style: 'font-weight:800;font-size:24px' }, `نِصْفُ ${n} =`, cells.add(n / 2)), cells.keypad());
      draw();
      ui.useCells(cells, () => { const fine = got[0] === n / 2 && got[1] === n / 2; if (needBox && !fine) { ui.aid(got[0] + got[1] < n ? `ارْسُمْ ${n} نِقَاطٍ كُلَّهَا (رَسَمْتَ ${got[0] + got[1]}).` : `فِي الْجُزْءِ الْأَوَّلِ ${got[0]} وَفِي الثَّانِي ${got[1]}: لَيْسَا مُتَسَاوِيَيْن!`); return false; } return cells.check(); });
      return { hint: () => ui.aid('ارْسُمْ نُقْطَةً هُنَا ثُمَّ نُقْطَةً هُنَاكَ، بِالتَّنَاوُب، حَتَّى تَنْتَهِيَ النِّقَاط.'), showAnswer() { got[0] = got[1] = n / 2; draw(); cells.reveal(); }, explain: `نِصْفُ ${n} هُوَ ${n / 2} لِأَنَّ ${n / 2} + ${n / 2} = ${n}` };
    }
  };
};

/* ---------- 6) الْعَدَدُ الزَّوْجِيّ ---------- */
G.evenOdd = (lvl, p = {}) => {
  const n = p.n ?? R.int([2, 6, 11][lvl - 1], [10, 20, 39][lvl - 1]);
  const even = n % 2 === 0;
  const q = lvl < 3 ? `هَلْ لِلْعَدَدِ ${n} نِصْف؟ انْظُرْ: هَلْ كُلُّ نُقْطَةٍ لَهَا زَمِيلَة؟` : `هَلْ الْعَدَدُ ${n} زَوْجِيٌّ (لَهُ نِصْف) أَمْ فَرْدِيّ؟`;
  return {
    prompt: q, say: q, noCheck: true,
    build(area, ui) {
      if (lvl < 3) { const k = Math.floor(n / 2); area.append(h('div', { class: 'pairs' }, Array.from({ length: k }, () => h('span', null, h('i'), h('i'))), n % 2 ? h('span', { class: 'lone' }, h('i')) : null)); }
      area.append(h('div', { class: 'bignum' }, n));
      const c = choiceBtns(['زَوْجِيٌّ: لَهُ نِصْف ✌️', 'فَرْدِيّ: لَيْسَ لَهُ نِصْف'], even ? 'زَوْجِيٌّ: لَهُ نِصْف ✌️' : 'فَرْدِيّ: لَيْسَ لَهُ نِصْف', ui, 20);
      area.append(c.node);
      return { hint: () => ui.aid('الْأَعْدَادُ الزَّوْجِيَّةُ تَنْتَهِي بِـ 0 أَوْ 2 أَوْ 4 أَوْ 6 أَوْ 8، وَنَسْتَطِيعُ تَقْسِيمَهَا إِلَى جُزْأَيْنِ مُتَسَاوِيَيْن.'), showAnswer: c.show, explain: even ? `${n} زَوْجِيّ: نِصْفُهُ ${n / 2}` : `${n} فَرْدِيّ: تَبْقَى نُقْطَةٌ وَحْدَهَا` };
    }
  };
};

/* ---------- 7) الْمُرُورُ إِلَى الْعَشَرَة: ±1 ---------- */
G.crossTen = (lvl, p = {}) => {
  let ops = p.ops;
  if (!ops) {
    const T = lvl === 1 ? [1, 2] : lvl === 2 ? [1, 2, 3] : [1, 2, 3, 4, 5, 6, 7, 8, 9];
    ops = R.sample(T, lvl === 1 ? 1 : 3).map(t => R.chance(.5) ? [t * 10 - 1, '+'] : [t * 10, '-']);
    if (lvl === 3) ops.push(['nb', R.pick(T) * 10]);
  }
  const q = 'أَنْجِزِ الْعَمَلِيَّات: انْتَبِهْ، عِنْدَ إِضَافَةِ 1 إِلَى 9 وَحَدَاتٍ نَحْصُلُ عَلَى عَشَرَةٍ جَدِيدَة!';
  return {
    prompt: q, say: q,
    build(area, ui) {
      const cells = new Cells();
      if (ops.length === 1 && ops[0][0] !== 'nb') area.append(h('div', { class: 'box' }, sticksOf(ops[0][0])));
      ops.forEach(([a, op]) => {
        if (a === 'nb') area.append(h('div', { class: 'bigw' }, 'أَكْتُبُ الْعَدَدَ الَّذِي يَسْبِقُ وَالْعَدَدَ الَّذِي يَلِي:'), eqRow(cells.add(op - 1), '←', h('span', { class: 'ncard', style: 'font-size:28px' }, op), '→', cells.add(op + 1)));
        else area.append(eqRow(a, op === '+' ? '+' : '−', 1, '=', cells.add(op === '+' ? a + 1 : a - 1)));
      });
      area.append(cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid('9 + 1 = 10 (حُزْمَةٌ جَدِيدَة)، وَ 20 − 1 = 19 (نَفُكُّ حُزْمَة).'), showAnswer: () => cells.reveal(), explain: ops.map(([a, op]) => a === 'nb' ? `${op - 1} ← ${op} → ${op + 1}` : `${a} ${op === '+' ? '+' : '−'} 1 = ${op === '+' ? a + 1 : a - 1}`).join(' · ') };
    }
  };
};

/* ---------- 8) أُكْمِلُ الْعَشَرَة: 9 + 3 = 9 + 1 + 2 = 10 + 2 = 12 ---------- */
G.bridgeTen = (lvl, p = {}) => {
  let a = p.a, b = p.b;
  if (a == null) { const u = R.int(6, 9); a = lvl === 3 ? R.pick([10, 20]) + u : u; b = R.int(10 - u + 1, 9); }
  const T = Math.ceil((a + 1) / 10) * 10, x = T - a, y = b - x;
  const q = `أَحْسُبُ ${a} + ${b} بِإِكْمَالِ الْعَشَرَةِ أَوَّلًا، كَمَا فِي الْمِثَال.`;
  return {
    prompt: q, say: `أَحْسُبُ ${a} زَائِد ${b}: أُكْمِلُ الْعَشَرَةَ أَوَّلًا. أُفَكِّكُ ${b} إِلَى جُزْأَيْن.`,
    build(area, ui) {
      const cells = new Cells();
      area.append(h('div', { class: 'aid', style: 'text-align:center' }, 'مِثَال: ', h('span', { style: 'direction:ltr;display:inline-block' }, '9 + 3 = 9 + 1 + 2 = 10 + 2 = 12')));
      if (lvl === 1) area.append(frames(a, b));
      area.append(eqRow(a, '+', b, '=', a, '+', cells.add(x), '+', cells.add(y)), eqRow('=', cells.add(T), '+', cells.add(y), '=', cells.add(a + b)), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid(`كَمْ يَنْقُصُ ${a} لِيَصِيرَ ${T}؟ ${x}. وَيَبْقَى مِنْ ${b}: ${y}.`), showAnswer: () => cells.reveal(), explain: `${a} + ${b} = ${a} + ${x} + ${y} = ${T} + ${y} = ${a + b}` };
    }
  };
};

/* ---------- 9) أُكْمِلُ كِتَابَةَ الْأَعْدَادِ النَّاقِصَة ---------- */
G.numSnake = (lvl, p = {}) => {
  const len = p.to != null ? Math.abs(p.to - p.from) + 1 : [10, 12, 12][lvl - 1];
  const desc = p.desc ?? (p.from == null && lvl === 3 && R.chance(.5));
  const from = p.from ?? (desc ? R.int(len + 1, 39) : R.int(1, [20, 39, 39][lvl - 1] - len + 1));
  const seq = Array.from({ length: len }, (_, i) => desc ? from - i : from + i);
  const given = new Set(p.given || [seq[0], ...R.sample(seq.slice(1), Math.round(len * [.45, .35, .25][lvl - 1]))]);
  const q = desc ? 'أُكْمِلُ كِتَابَةَ الْأَعْدَادِ النَّاقِصَة: نَعُدُّ إِلَى الْوَرَاءِ (تَنَازُلِيًّا) 🐛' : 'أُكْمِلُ كِتَابَةَ الْأَعْدَادِ النَّاقِصَة 🐛';
  return {
    prompt: q, say: q,
    build(area, ui) {
      const cells = new Cells(); const rows = [];
      for (let i = 0; i < len; i += 5) rows.push(seq.slice(i, i + 5));
      area.append(h('div', { class: 'snake' }, rows.map((r, k) => h('div', { class: 'sr' + (k % 2 ? ' rv' : '') }, r.map(v => given.has(v) ? h('span', { class: 'bub' }, v) : cells.add(v))))), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid(desc ? 'كُلَّ مَرَّةٍ نَنْقُصُ 1. اتَّبِعِ الدُّودَةَ سَطْرًا سَطْرًا.' : 'كُلَّ مَرَّةٍ نَزِيدُ 1. اتَّبِعِ الدُّودَةَ سَطْرًا سَطْرًا (السَّطْرُ الثَّانِي يَرْجِعُ مِنَ الْجِهَةِ الْأُخْرَى).'), showAnswer: () => cells.reveal(), explain: seq.join('، ') };
    }
  };
};

/* ---------- 10) الْعَشَرَاتُ وَالْوَحَدَات: أُحِيطُ الْإِجَابَةَ الصَّحِيحَة ---------- */
const RCOL = ['#7b3fa0', '#e0883a', '#9ccc3c', '#5fb8c8', '#ef6f6f'];
const rodsOf = (n, col) => h('div', { class: 'rods', style: '--rc:' + col }, Array.from({ length: Math.floor(n / 10) }, () => h('span', { class: 'rod' })), n % 10 ? h('div', { class: 'cubes' }, Array.from({ length: n % 10 }, () => h('span', { class: 'cube' }))) : null);
G.blocksPick = (lvl, p = {}) => {
  const n = p.n ?? R.int([11, 12, 20][lvl - 1], [19, 39, 99][lvl - 1]);
  const t = Math.floor(n / 10), u = n % 10;
  let opts = p.opts;
  if (!opts) { const s = new Set([n]); const c = [u * 10 + t, n + 10, n - 10, n + 1, n - 1, t + u, t * 10]; for (const v of R.shuffle(c)) { if (s.size >= 3) break; if (v > 0 && v < 100 && v !== n) s.add(v); } opts = R.shuffle([...s]); }
  const q = 'كَمْ عَدَدُ الْمُكَعَّبَات؟ كُلُّ عَمُودٍ = 10 مُكَعَّبَات. اخْتَرِ الْإِجَابَةَ الصَّحِيحَة.';
  return {
    prompt: q, say: q, noCheck: true,
    build(area, ui) {
      const c = choiceBtns(opts, n, ui, 28);
      area.append(h('div', { class: 'box' }, rodsOf(n, R.pick(RCOL))), c.node);
      return { hint: () => ui.aid(`عُدَّ الْأَعْمِدَةَ بِالْعَشَرَات: ${Array.from({ length: t }, (_, i) => (i + 1) * 10).join('، ') || 'لَا يُوجَدُ عَمُود'}، ثُمَّ أَضِفِ الْمُكَعَّبَاتِ الصَّغِيرَة.`), showAnswer: c.show, explain: `${t} عَشَرَات وَ ${u} وَحَدَات = ${n}` };
    }
  };
};

/* ---------- 11) التَّجْمِيعُ وَالِاسْتِبْدَال: مَا عَدَدُ النُّجُوم؟ ---------- */
G.groupStars = (lvl, p = {}) => {
  const n = p.n ?? R.int([12, 21, 31][lvl - 1], [19, 39, 49][lvl - 1]);
  const e = p.e || R.pick(['⭐', '🥚', '🍓', '🐞', '🌸']);
  const t = Math.floor(n / 10), u = n % 10;
  const q = `مَا عَدَدُ ${e}؟ اضْغَطْ عَلَيْهَا لِتُكَوِّنَ مَجْمُوعَاتٍ مِنْ عَشَرَة، ثُمَّ أَكْمِلِ الْجَدْوَل.`;
  return {
    prompt: q, say: 'لِكَيْ أَعُدَّ أَشْيَاءَ كَثِيرَة، أَسْتَعْمِلُ التَّجْمِيعَ بِالْعَشَرَات. اضْغَطْ عَلَى الْأَشْيَاءِ لِتُكَوِّنَ مَجْمُوعَاتٍ مِنْ عَشَرَة، ثُمَّ أَكْمِلِ الْجَدْوَل.',
    build(area, ui) {
      const sky = h('div', { class: 'sky' }); let k = 0; const tl = h('div', { class: 'tally' });
      const slots = R.shuffle(Array.from({ length: 56 }, (_, i) => i)).slice(0, n);
      const upd = () => { tl.textContent = `مَجْمُوعَاتُ عَشَرَة: ${Math.floor(k / 10)} · وَحْدَهَا: ${k % 10}`; };
      slots.forEach(s => { const r = Math.floor(s / 8), c = s % 8; const b = h('button', { style: `top:${4 + r * 32 + R.int(0, 6)}px;left:${3 + c * 12.2 + R.int(0, 2)}%` }, e);
        b.onclick = () => { if (ui.locked || b.dataset.g) return; sfx.tap(); b.dataset.g = 1; b.classList.add('g' + Math.floor(k / 10) % 5); k++; upd(); if (k % 10 === 0) { sfx.ok(); speak(`${k / 10} عَشَرَات`); } else sayN(k % 10); }; sky.append(b); });
      const cells = new Cells();
      area.append(sky, tl, h('table', { class: 'tb' }, h('tr', null, h('th', null, 'و (وَحَدَات)'), h('th', null, 'ع (عَشَرَات)')), h('tr', null, h('td', null, cells.add(u)), h('td', null, cells.add(t)))),
        h('div', { class: 'row', style: 'font-weight:800;font-size:22px' }, `عَدَدُ ${e} هُوَ`, cells.add(n)), cells.keypad());
      upd(); ui.useCells(cells);
      return { hint: () => ui.aid('كُلُّ لَوْنٍ = عَشَرَةٌ وَاحِدَة. الْعَشَرَاتُ هِيَ عَدَدُ الْأَلْوَان، وَالْوَحَدَاتُ هِيَ مَا بَقِيَ وَحْدَهُ.'), showAnswer: () => cells.reveal(), explain: `${t} عَشَرَات وَ ${u} وَحَدَات: ${n}` };
    }
  };
};

/* ---------- 12) الْأَعْدَادُ إِلَى 39: الْأَكْبَر، الْمَحْصُور، التَّرْتِيب ---------- */
const BCOL = ['#ff7a45', '#3d8bfd', '#ef4b5f', '#22b573', '#8e6cff'];
G.compare39 = (lvl, p = {}) => {
  const top = [20, 39, 99][lvl - 1];
  const mode = p.mode || R.pick(['max', 'between', 'order']);
  if (mode === 'max') {
    const ns = p.ns || R.distinct(3, 1, top); const small = p.small ?? (lvl > 1 && R.chance(.35));
    const ans = small ? Math.min(...ns) : Math.max(...ns);
    const q = small ? 'أُحِيطُ الْعَدَدَ الْأَصْغَرَ 🎈' : 'أُحِيطُ الْعَدَدَ الْأَكْبَرَ 🎈';
    return { prompt: q, say: q, noCheck: true, build(area, ui) {
      const bs = ns.map((v, i) => { const b = h('button', { class: 'ball', style: 'background:' + BCOL[i] }, v); b.onclick = () => { if (ui.locked) return; const ok = v === ans; b.classList.add(ok ? 'ok' : 'bad'); ui.report(ok); }; return b; });
      area.append(h('div', { class: 'ordb' }, bs));
      return { hint: () => ui.aid('قَارِنِ الْعَشَرَاتِ أَوَّلًا: الْعَدَدُ الَّذِي عَشَرَاتُهُ أَكْثَرُ هُوَ الْأَكْبَر. إِذَا تَسَاوَتْ، نُقَارِنُ الْوَحَدَات.'), showAnswer() { bs.find(b => +b.textContent === ans).classList.add('ok'); }, explain: `${ns.slice().sort((a, b) => a - b).join(' < ')}` };
    } };
  }
  if (mode === 'between') {
    const a = p.a ?? R.int(1, top - 3), b = a + 2;
    const q = `أُعَيِّنُ الْعَدَدَ الْمَحْصُورَ بَيْنَ ${a} وَ ${b}، وَالْعَدَدَ الَّذِي يَلِي ${b}.`;
    return { prompt: q, say: q, build(area, ui) {
      const cells = new Cells();
      area.append(eqRow(h('span', { class: 'ncard', style: 'font-size:28px' }, a), cells.add(a + 1), h('span', { class: 'ncard', style: 'font-size:28px' }, b), cells.add(b + 1)), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid(`بَعْدَ ${a} يَأْتِي ${a} + 1.`), showAnswer: () => cells.reveal(), explain: `${a} ، ${a + 1} ، ${b} ، ${b + 1}` };
    } };
  }
  const ns = p.ns || R.distinct([4, 5, 5][lvl - 1], 1, top); const desc = p.desc ?? (lvl === 3 && R.chance(.5));
  const want = ns.slice().sort((a, b) => desc ? b - a : a - b);
  const q = desc ? 'رَتِّبِ الْأَعْدَادَ مِنَ الْأَكْبَرِ إِلَى الْأَصْغَر: اضْغَطْ عَلَيْهَا بِالتَّرْتِيب.' : 'رَتِّبِ الْأَعْدَادَ مِنَ الْأَصْغَرِ إِلَى الْأَكْبَر: اضْغَطْ عَلَيْهَا بِالتَّرْتِيب.';
  return { prompt: q, say: q, noCheck: true, build(area, ui) {
    let i = 0; const out = h('div', { class: 'codes', style: 'min-height:56px' });
    const bs = ns.map(v => { const b = h('button', { class: 'choice', style: 'font-size:26px;min-width:70px' }, v); b.onclick = () => {
      if (ui.locked || b.disabled) return;
      if (v === want[i]) { sfx.tap(); b.disabled = true; b.style.visibility = 'hidden'; out.append(h('span', { class: 'ok', style: 'width:auto;padding:0 8px' }, v)); sayN(v); if (++i === want.length) ui.report(true); }
      else { shake(b); ui.report(false); }
    }; return b; });
    area.append(h('div', { class: 'ordb' }, bs), out);
    return { hint: () => ui.aid(desc ? `ابْحَثْ عَنِ الْأَكْبَرِ بَيْنَ الْأَعْدَادِ الْبَاقِيَة.` : `ابْحَثْ عَنِ الْأَصْغَرِ بَيْنَ الْأَعْدَادِ الْبَاقِيَة.`), showAnswer() { out.replaceChildren(...want.map(v => h('span', { class: 'ok', style: 'width:auto;padding:0 8px' }, v))); bs.forEach(b => b.style.visibility = 'hidden'); }, explain: want.join(desc ? ' > ' : ' < ') };
  } };
};

/* ---------- 13) أَكْتُبُ الْعَدَدَ بِالْأَرْقَام ---------- */
G.wordToNum = (lvl, p = {}) => {
  const n = p.n ?? R.int([1, 20, 11][lvl - 1], [19, 39, 99][lvl - 1]);
  if (lvl === 3 && p.n == null && n % 10 && Math.floor(n / 10) !== n % 10 && n > 20) {
    const sw = (n % 10) * 10 + Math.floor(n / 10);
    const opts = R.shuffle([n, sw, n + 10 <= 99 ? n + 10 : n - 10]);
    const q = `أَيُّ كِتَابَةٍ تُوَافِقُ الْعَدَدَ ${n}؟`;
    return { prompt: q, say: q, noCheck: true, build(area, ui) { area.append(h('div', { class: 'bignum' }, n)); const c = choiceBtns(opts.map(word99), word99(n), ui, 19); area.append(c.node); return { hint: () => ui.aid(`فِي الْعَرَبِيَّةِ نَقْرَأُ الْوَحَدَاتِ أَوَّلًا ثُمَّ الْعَشَرَات: ${n % 10} ثُمَّ ${Math.floor(n / 10) * 10}.`), showAnswer: c.show, explain: `${n}: ${word99(n)}` }; } };
  }
  const q = 'أَكْتُبُ الْعَدَدَ بِالْأَرْقَام 🎈';
  return {
    prompt: q, say: 'أَكْتُبُ الْعَدَدَ بِالْأَرْقَام: ' + word99(n),
    build(area, ui) {
      const cells = new Cells();
      area.append(h('div', { class: 'row' }, h('span', { class: 'wball' }, word99(n))), h('div', { class: 'row' }, cells.add(n)), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid(n >= 20 ? `«${word99(n)}»: ${n % 10 ? 'الْوَحَدَاتُ ' + (n % 10) + ' وَ' : ''}الْعَشَرَاتُ ${Math.floor(n / 10)}. نَكْتُبُ الْعَشَرَاتِ عَلَى الْيَسَار.` : 'اسْتَمِعْ إِلَى الْعَدَدِ 🔊 وَاكْتُبْهُ.'), showAnswer: () => cells.reveal(), explain: `${word99(n)} = ${n}` };
    }
  };
};

/* ---------- 14) أُكْمِلُ سِعْرَ الْخُضَرِ فِي الْجَدْوَل ---------- */
const VEG = [['🍅', 'الطَّمَاطِم'], ['🍆', 'الْبَاذِنْجَان'], ['🥒', 'الْخِيَار'], ['🥕', 'الْجَزَر'], ['🥔', 'الْبَطَاطَا'], ['🧅', 'الْبَصَل'], ['🍊', 'الْبُرْتُقَال'], ['🍌', 'الْمَوْز'], ['🍎', 'التُّفَّاح'], ['🍋', 'اللَّيْمُون']];
G.priceTable = (lvl, p = {}) => {
  const items = p.items || R.sample(VEG, [3, 4, 4][lvl - 1]);
  const prices = p.prices || R.distinct(items.length, 5, [19, 39, 39][lvl - 1]);
  const extra = p.items ? null : lvl === 2 ? 'max' : lvl === 3 ? 'sum' : null;
  const pair = R.sample([0, 1, 2, 3].slice(0, items.length), 2);
  const q = 'أُكْمِلُ سِعْرَ الْخُضَرِ فِي الْجَدْوَل: ابْحَثْ عَنْ بِطَاقَةِ السِّعْرِ لِكُلِّ نَوْع 🏷️';
  return {
    prompt: q, say: q,
    build(area, ui) {
      const cells = new Cells(); const ord = R.shuffle(items.map((_, i) => i));
      area.append(h('div', { class: 'tags' }, ord.map(i => h('span', { class: 'tag' }, h('span', { class: 'emo' }, items[i][0]), h('b', null, prices[i] + ' دج')))));
      area.append(h('table', { class: 'tb' }, h('tr', null, h('th', null, 'الْخُضَر'), h('th', null, 'الْأَسْعَار')), items.map((it, i) => h('tr', null, h('td', null, h('span', { class: 'emo', style: 'font-size:30px' }, it[0])), h('td', null, cells.add(prices[i]))))));
      if (extra === 'max') area.append(h('div', { class: 'row', style: 'font-weight:800;font-size:20px' }, 'أَغْلَى سِعْرٍ فِي الْجَدْوَلِ هُوَ', cells.add(Math.max(...prices)), 'دج'));
      if (extra === 'sum') area.append(h('div', { class: 'row', style: 'font-weight:800;font-size:20px' }, h('span', { class: 'emo' }, items[pair[0]][0]), '+', h('span', { class: 'emo' }, items[pair[1]][0]), '=', cells.add(prices[pair[0]] + prices[pair[1]]), 'دج'));
      area.append(cells.keypad()); ui.useCells(cells);
      return { hint: () => ui.aid('انْظُرْ إِلَى صُورَةِ الْخُضْرَةِ فِي الْجَدْوَل، ثُمَّ ابْحَثْ عَنْ نَفْسِ الصُّورَةِ بِجَانِبِ بِطَاقَةِ السِّعْرِ 🏷️.'), showAnswer: () => cells.reveal(), explain: items.map((it, i) => `${it[1]} ${prices[i]} دج`).join(' · ') };
    }
  };
};

/* ---------- 15) أُكْمِلُ الْجَدْوَل: تَقَاطُعُ السَّطْرِ مَعَ الْعَمُود ---------- */
const TSH = [['▲', 'الْمُثَلَّثَات'], ['■', 'الْمُرَبَّعَات'], ['●', 'الدَّوَائِر']], TCOL = [['#ef4b5f', 'أَحْمَر'], ['#3d8bfd', 'أَزْرَق'], ['#22b573', 'أَخْضَر']];
G.tallyTable = (lvl, p = {}) => {
  const ns = lvl === 1 ? 3 : lvl === 2 ? 2 : 3, nc = lvl === 1 ? 1 : 2;
  const cnt = Array.from({ length: ns }, () => Array.from({ length: nc }, () => R.int(1, lvl === 1 ? 7 : 5)));
  const cols = R.sample(TCOL, nc);
  const q = lvl === 1 ? 'عُدَّ كُلَّ شَكْلٍ وَأَكْمِلِ الْجَدْوَل. اضْغَطْ عَلَى الشَّكْلِ عِنْدَ عَدِّهِ ✓' : 'أُكْمِلُ الْجَدْوَل: فِي كُلِّ خَانَةٍ عَدَدُ الْأَشْكَالِ مِنْ نَوْعِ السَّطْرِ وَبِلَوْنِ الْعَمُود.';
  return {
    prompt: q, say: lvl === 1 ? q : 'لِتَعْيِينِ خَانَةٍ فِي جَدْوَل، أُلَاحِظُ تَقَاطُعَ السَّطْرِ مَعَ الْعَمُود. أُكْمِلُ الْجَدْوَلَ بِعَدَدِ الْأَشْكَال.',
    build(area, ui) {
      const items = R.shuffle(cnt.flatMap((r, s) => r.flatMap((k, c) => Array.from({ length: k }, () => [s, c]))));
      const sh = (s, c) => h('span', { style: `color:${(lvl === 1 ? TCOL[s] : cols[c])[0]}` }, TSH[s][0]);
      area.append(h('div', { class: 'shpz' }, items.map(([s, c]) => { const b = h('button', null, sh(s, c)); b.onclick = () => { if (!ui.locked) { sfx.tap(); b.classList.toggle('dn'); } }; return b; })));
      const cells = new Cells();
      const head = h('tr', null, h('th'), lvl === 1 ? h('th', null, 'الْعَدَد') : cols.map(c => h('th', { style: 'color:' + c[0] }, c[1])));
      area.append(h('table', { class: 'tb' }, head, cnt.map((r, s) => h('tr', null, h('th', null, sh(s, 0), ' ', TSH[s][1]), r.map(k => h('td', null, cells.add(k)))))), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid('عُدَّ نَوْعًا وَاحِدًا فِي كُلِّ مَرَّة، وَاضْغَطْ عَلَى كُلِّ شَكْلٍ تَعُدُّهُ لِتَضَعَ عَلَيْهِ ✓ حَتَّى لَا تَعُدَّهُ مَرَّتَيْن.'), showAnswer: () => cells.reveal(), explain: cnt.map((r, s) => TSH[s][1] + ': ' + r.join(' / ')).join(' · ') };
    }
  };
};

/* ---------- 16) آلَةُ الْأَعْدَاد (مِنْ تَصْمِيمِي) ---------- */
const RULES = [
  { id: 'dbl', t: 'الضِّعْف ✌️', f: x => 2 * x, inp: () => R.int(1, 9) },
  { id: 'half', t: 'النِّصْف 🍰', f: x => x / 2, inp: () => 2 * R.int(1, 9) },
  { id: 'p1', t: '+ 1', f: x => x + 1, inp: () => R.int(1, 38) },
  { id: 'm1', t: '− 1', f: x => x - 1, inp: () => R.int(2, 39) },
  { id: 'p10', t: '+ 10', f: x => x + 10, inp: () => R.int(1, 29) },
  { id: 'm10', t: '− 10', f: x => x - 10, inp: () => R.int(11, 39) },
  { id: 'p2', t: '+ 2', f: x => x + 2, inp: () => R.int(1, 37) },
];
G.numberMachine = (lvl, p = {}) => {
  const rule = R.pick(RULES.slice(0, lvl === 1 ? 4 : 7));
  const ins = []; while (ins.length < (lvl === 1 ? 1 : lvl === 2 ? 3 : 4)) { const v = rule.inp(); if (!ins.includes(v)) ins.push(v); }
  const hidden = lvl === 3;
  const q = hidden ? 'آلَةٌ سِرِّيَّة ⚙️: لَاحِظْ مَاذَا تَفْعَلُ بِالْأَعْدَاد، ثُمَّ أَكْمِلْ!' : `تُطَبِّقُ الْآلَةُ ⚙️ قَاعِدَة: ${rule.t}. مَاذَا يَخْرُجُ مِنْهَا؟`;
  return {
    prompt: q, say: hidden ? 'آلَةٌ سِرِّيَّة: لَاحِظْ مَاذَا تَفْعَلُ بِالْأَعْدَاد، ثُمَّ أَكْمِلْ' : q.replace('⚙️', ''),
    build(area, ui) {
      const cells = new Cells();
      area.append(h('div', { class: 'mach' }, h('span', { class: 'emo', style: 'font-size:34px' }, '📥'), h('div', { class: 'body' }, '⚙️', h('br'), hidden ? '؟' : rule.t), h('span', { class: 'emo', style: 'font-size:34px' }, '📤')));
      area.append(h('table', { class: 'tb' }, h('tr', null, h('th', null, 'يَدْخُل'), ins.map(v => h('td', null, v))), h('tr', null, h('th', null, 'يَخْرُج'), ins.map((v, i) => h('td', null, hidden && i < 2 ? h('b', null, rule.f(v)) : cells.add(rule.f(v)))))), cells.keypad());
      ui.useCells(cells);
      return { hint: () => ui.aid(hidden ? `انْظُرْ: ${ins[0]} ← ${rule.f(ins[0])}، وَ ${ins[1]} ← ${rule.f(ins[1])}. هَلْ زَادَ؟ هَلْ نَقَصَ؟ هَلْ صَارَ ضِعْفَه؟` : `الْقَاعِدَة: ${rule.t}. طَبِّقْهَا عَلَى كُلِّ عَدَد.`), showAnswer: () => cells.reveal(), explain: 'الْقَاعِدَة: ' + rule.t };
    }
  };
};

/* ---------- 17) جَدْوَلُ الْأَعْدَاد: أَيْنَ أَنَا؟ (مِنْ تَصْمِيمِي) ---------- */
G.numberGrid = (lvl, p = {}) => {
  const max = [20, 40, 50][lvl - 1];
  const kinds = lvl === 1 ? ['after', 'before', 'between'] : lvl === 2 ? ['after', 'before', 'below', 'above'] : ['below', 'above', 'belowAfter', 'between'];
  let kind, x, ans;
  for (let t = 0; t < 50; t++) {
    kind = R.pick(kinds); x = R.int(1, max);
    ans = { after: x + 1, before: x - 1, between: x + 1, below: x + 10, above: x - 10, belowAfter: x + 11 }[kind];
    if (ans >= 1 && ans <= max && !(kind === 'between' && x + 2 > max) && !(kind === 'belowAfter' && x % 10 === 0)) break;
  }
  const tx = { after: `أَنَا الْعَدَدُ الَّذِي يَأْتِي بَعْدَ ${x}`, before: `أَنَا الْعَدَدُ الَّذِي يَأْتِي قَبْلَ ${x}`, between: `أَنَا مَحْصُورٌ بَيْنَ ${x} وَ ${x + 2}`, below: `أَنَا تَحْتَ ${x} مُبَاشَرَةً`, above: `أَنَا فَوْقَ ${x} مُبَاشَرَةً`, belowAfter: `أَنَا تَحْتَ ${x} ثُمَّ خَانَةٌ إِلَى الْيَمِين` }[kind];
  const q = `🕵️ ${tx}. مَنْ أَنَا؟ اضْغَطْ عَلَيَّ فِي الْجَدْوَل.`;
  return {
    prompt: q, say: q, noCheck: true,
    build(area, ui) {
      const g = h('div', { class: 'n40', style: 'grid-template-columns:repeat(10,31px)' }); const bs = {};
      for (let v = 1; v <= max; v++) { const b = h('button', null, v); bs[v] = b; b.onclick = () => { if (ui.locked) return; const ok = v === ans; b.classList.add(ok ? 'ok' : 'bad'); sayN(v); ui.report(ok); }; g.append(b); }
      if (lvl === 1) bs[x].classList.add('ref');
      area.append(g);
      return { hint() { bs[x].classList.add('ref'); ui.aid('لَوَّنْتُ لَكَ الْعَدَدَ ' + x + '. فِي الْجَدْوَل: التَّالِي عَلَى الْيَمِين (+1)، وَالَّذِي تَحْتَهُ يَزِيدُ 10.'); }, showAnswer() { bs[ans].classList.add('ok'); }, explain: `${tx}: ${ans}` };
    }
  };
};

/* ---------- أَمْثِلَةٌ مَحْلُولَة جَدِيدَة ---------- */
DEMOS.bridge = () => [
  { t: 'نُرِيدُ أَنْ نَحْسُبَ 9 + 3.', v: () => h('div', { class: 'bignum', style: 'direction:ltr' }, '9 + 3 = ?') },
  { t: 'نَضَعُ 9 فِي إِطَارِ الْعَشَرَة: تَبْقَى خَانَةٌ وَاحِدَةٌ فَارِغَة.', v: () => frames(9) },
  { t: 'نُفَكِّكُ 3 إِلَى 1 وَ 2. نَمْلَأُ الْخَانَةَ الْفَارِغَةَ بِـ 1، فَتَصِيرُ عَشَرَةً كَامِلَة!', v: () => h('div', null, frames(9, 3), h('div', { class: 'tally', style: 'direction:ltr' }, '9 + 3 = 9 + 1 + 2')) },
  { t: 'عِنْدَنَا عَشَرَةٌ وَ 2: 10 + 2 = 12.', v: () => h('div', null, frames(9, 3), h('div', { class: 'tally', style: 'direction:ltr' }, '= 10 + 2 = 12')) },
  { t: 'تَذَكَّرْ: عِنْدَ إِضَافَةِ أَعْدَادٍ صَغِيرَة، أُكْمِلُ الْعَشَرَةَ أَوَّلًا. الْآنَ دَوْرُك!', v: () => h('div', { class: 'bignum', style: 'direction:ltr;font-size:34px' }, '9 + 3 = 9 + 1 + 2 = 10 + 2 = 12') },
];
DEMOS.group = () => [
  { t: 'جَمَعَ أَمِينٌ بَيْضًا كَثِيرًا. كَيْفَ نَعُدُّهُ بِسُرْعَة؟', v: () => h('div', { class: 'bignum emo', style: 'font-size:28px;line-height:1.3' }, '🥚'.repeat(23)) },
  { t: 'نُكَوِّنُ مَجْمُوعَاتٍ مِنْ عَشَرَة: كُلُّ عُلْبَةٍ فِيهَا 10 بَيْضَات.', v: () => h('div', { class: 'emo', style: 'font-size:22px;line-height:1.5;text-align:center' }, h('div', { style: 'background:#ffd0b8;border-radius:10px;margin:4px' }, '🥚'.repeat(10)), h('div', { style: 'background:#cfe4ff;border-radius:10px;margin:4px' }, '🥚'.repeat(10)), h('div', null, '🥚🥚🥚')) },
  { t: 'قَاعِدَةُ الِاسْتِبْدَال: عَشْرُ وَحَدَاتٍ = عَشَرَةٌ وَاحِدَة.', v: () => h('div', { class: 'lrow' }, rodsOf(10, '#e0883a'), h('b', { style: 'font-size:30px' }, '='), h('div', { class: 'cubes', style: '--rc:#e0883a;grid-template-columns:repeat(5,16px)' }, Array.from({ length: 10 }, () => h('span', { class: 'cube' })))) },
  { t: 'عِنْدَنَا عُلْبَتَانِ = عَشَرَتَان، وَ 3 بَيْضَاتٍ وَحْدَهَا = 3 وَحَدَات. الْعَدَد: 23.', v: () => h('div', null, rodsOf(23, '#e0883a'), h('table', { class: 'tb' }, h('tr', null, h('th', null, 'و'), h('th', null, 'ع')), h('tr', null, h('td', null, 3), h('td', null, 2))), h('div', { class: 'bignum' }, '23')) },
];

/* ---------- أَسْمَاءُ الْمَهَارَات ---------- */
Object.assign(SKILL_NAMES, {
  arrowCode: 'الْمَسْلَكُ بِالْأَسْهُم', followCode: 'قِرَاءَةُ الْأَسْهُم', doubleTurtle: 'ضِعْفُ عَدَد (السُّلَحْفَاة)', doubleMatch: 'الضِّعْفُ وَالنِّصْف: الرَّبْط',
  halfBox: 'نِصْفُ عَدَدٍ (الْعُلْبَة)', evenOdd: 'الْعَدَدُ الزَّوْجِيّ', crossTen: 'الْمُرُورُ إِلَى الْعَشَرَة ±1', bridgeTen: 'إِكْمَالُ الْعَشَرَة',
  numSnake: 'الْأَعْدَادُ النَّاقِصَة', blocksPick: 'الْعَشَرَاتُ وَالْوَحَدَات (الْمُكَعَّبَات)', groupStars: 'التَّجْمِيعُ وَالِاسْتِبْدَال', compare39: 'مُقَارَنَةُ وَتَرْتِيبُ الْأَعْدَاد',
  wordToNum: 'الْعَدَدُ بِالْحُرُوفِ وَالْأَرْقَام', priceTable: 'جَدْوَلُ الْأَسْعَار', tallyTable: 'إِتْمَامُ جَدْوَل', numberMachine: 'آلَةُ الْأَعْدَاد', numberGrid: 'جَدْوَلُ الْأَعْدَاد',
});

/* ---------- الْوَحَدَاتُ الْجَدِيدَة فِي الْمُخْتَبَر ---------- */
{
  const X = (type, p) => Object.assign({ type }, p || {});
  const L = window.BOOK_PACKS.find(p => p.id === 'math1-lab');
  L.units.push(
    { id: 'q1', grp: 'qism', ic: '🐔', title: 'مَثِّلْ مَسْلَكِي بِالْأَسْهُم', link: 'التَّنَقُّلُ عَلَى مَرْصُوفَة (2) · الْأُسْبُوع 13', goals: ['يُمَثِّلُ مَسْلَكًا عَلَى مَرْصُوفَةٍ بِالْأَسْهُم', 'يَقْرَأُ مَسْلَكًا مَكْتُوبًا بِالْأَسْهُم'],
      exercises: [X('arrowCode', { rows: 6, cols: 6, start: [0, 3], moves: 'dllddrrrdr' })], gen: [gL('arrowCode'), gL('arrowCode'), gL('followCode'), gL('gridPath')] },
    { id: 'q2', grp: 'qism', ic: '🐢', title: 'ضِعْفُ عَدَدٍ أَصْغَرَ مِنْ 10', link: 'ضِعْفُ عَدَد · الْأُسْبُوع 13 · الْكِتَاب ص 62', demo: 'double', goals: ['ضِعْفُ عَدَدٍ هُوَ مَجْمُوعُ الْعَدَدِ وَنَفْسِه', 'يَحْفَظُ أَضْعَافَ الْأَعْدَادِ مِنْ 1 إِلَى 9'],
      exercises: [X('doubleTurtle', { n: 2 }), X('doubleTurtle', { n: 3 }), X('doubleTurtle', { n: 4 }), X('doubleTurtle', { n: 5 }), X('doubleMatch')], gen: [gL('doubleTurtle'), gL('doubleTurtle'), gL('doubleMatch'), gL('doubleSticks')] },
    { id: 'q3', grp: 'qism', ic: '🐼', title: 'نِصْفُ عَدَدٍ أَصْغَرَ مِنْ 20', link: 'نِصْفُ عَدَد · الْأُسْبُوع 14 · الْكِتَاب ص 63', demo: 'half', goals: ['الْأَعْدَادُ الزَّوْجِيَّةُ 2، 4، 6، 8، 10، 12... لَهَا نِصْف', 'يَحْسُبُ نِصْفَ عَدَدٍ زَوْجِيٍّ أَصْغَرَ مِنْ 20'],
      exercises: [10, 4, 2, 12, 18, 6, 14, 16, 8].map((n, i) => X('halfBox', { n, a: ANIMALS[i] })), gen: [gL('halfBox'), gL('halfBox'), gL('evenOdd'), gL('doubleMatch', { mode: 'half' })] },
    { id: 'q4', grp: 'qism', ic: '🧺', title: 'التَّجْمِيعُ وَالِاسْتِبْدَال', link: 'الْعَشَرَاتُ وَالْوَحَدَات · الْأُسْبُوع 14 · الْكِتَاب ص 74', demo: 'group', goals: ['لِكَيْ أَعُدَّ أَشْيَاءَ أَسْتَعْمِلُ التَّجْمِيعَ وَالِاسْتِبْدَالَ بِالْعَشَرَات', 'يَمْلَأُ جَدْوَلَ الْعَشَرَاتِ وَالْوَحَدَات'],
      exercises: [X('groupStars', { n: 34, e: '⭐' }), X('groupStars', { n: 27, e: '🥚' })], gen: [gL('groupStars'), gL('groupStars'), gL('blocksPick'), gL('sticksBuild')] },
    { id: 'q5', grp: 'qism', ic: '🧊', title: 'أُحِيطُ الْإِجَابَةَ الصَّحِيحَة', link: 'الْأَعْدَادُ إِلَى 39 · الْعَشَرَاتُ وَالْوَحَدَات', goals: ['يَقْرَأُ عَدَدًا مُمَثَّلًا بِالْأَعْمِدَةِ وَالْمُكَعَّبَات'],
      exercises: [[20, [42, 12, 20]], [25, [20, 25, 35]], [17, [27, 17, 7]], [31, [31, 13, 11]], [23, [28, 24, 23]], [12, [12, 13, 10]]].map(([n, opts]) => X('blocksPick', { n, opts })), gen: [gL('blocksPick'), gL('blocksPick'), gL('blocksPick')] },
    { id: 'q6', grp: 'qism', ic: '🎈', title: 'الْأَعْدَادُ إِلَى 39', link: 'الْأَعْدَادُ إِلَى 39 (1) وَ (2) · الْأُسْبُوعَان 14 وَ 15 · الْكِتَاب ص 67 وَ 77', goals: ['أَقْرَأُ الْعَدَدَ وَأَكْتُبُهُ بِالْأَرْقَامِ وَأُمَثِّلُه', 'لِمُقَارَنَةِ أَعْدَادٍ أَسْتَعْمِلُ تَمْثِيلَهَا بِالْوَحَدَاتِ وَالْعَشَرَات'],
      exercises: [X('wordToNum', { n: 10 }), X('wordToNum', { n: 16 }), X('wordToNum', { n: 25 }), X('wordToNum', { n: 33 }), X('compare39', { mode: 'max', ns: [13, 31, 23] }), X('compare39', { mode: 'max', ns: [30, 36, 31] }), X('compare39', { mode: 'between', a: 37 }), X('compare39', { mode: 'order', ns: [36, 12, 15, 34, 21] })],
      gen: [gL('wordToNum'), gL('compare39'), gL('compare39'), gL('numSnake')] },
    { id: 'q7', grp: 'qism', ic: '🐛', title: 'أُكْمِلُ كِتَابَةَ الْأَعْدَادِ النَّاقِصَة', link: 'الْأَعْدَادُ إِلَى 39', goals: ['يُكْمِلُ مُتَتَالِيَةَ الْأَعْدَادِ مِنْ 1 إِلَى 39'],
      exercises: [X('numSnake', { from: 1, to: 13, given: [1, 4, 8, 13] }), X('numSnake', { from: 13, to: 26, given: [13, 18, 23] }), X('numSnake', { from: 26, to: 39, given: [29, 34, 38, 39] })], gen: [gL('numSnake'), gL('numSnake'), gL('numSnake')] },
    { id: 'q8', grp: 'qism', ic: '🔟', title: 'الْمُرُورُ إِلَى الْعَشَرَة', link: 'الْمُرُورُ إِلَى الْعَشَرَة · الْأُسْبُوع 15 · الْكِتَاب ص 75', demo: 'bridge', goals: ['يُضِيفُ 1 أَوْ يَطْرَحُهُ عِنْدَ الْعَشَرَات (9 + 1، 20 − 1)', 'عِنْدَ إِضَافَةِ أَعْدَادٍ صَغِيرَة، أُكْمِلُ 10'],
      exercises: [X('crossTen', { ops: [[9, '+'], [19, '+'], [29, '+']] }), X('crossTen', { ops: [[10, '-'], [20, '-'], [30, '-']] }), X('crossTen', { ops: [['nb', 20], ['nb', 30]] }), X('bridgeTen', { a: 17, b: 5 }), X('bridgeTen', { a: 29, b: 4 }), X('bridgeTen', { a: 9, b: 6 })],
      gen: [gL('crossTen'), gL('crossTen'), gL('bridgeTen'), gL('bridgeTen')] },
    { id: 'q9', grp: 'qism', ic: '🍅', title: 'الْجَدَاوِل: الْأَسْعَارُ وَالْأَشْكَال', link: 'إِتْمَامُ جَدْوَلٍ وَكِتَابَةُ مَعْلُومَات · الْأُسْبُوع 13', goals: ['يَقْرَأُ مُعْطَيَاتٍ وَيَكْتُبُهَا فِي جَدْوَل', 'لِتَعْيِينِ خَانَةٍ فِي جَدْوَل، أُلَاحِظُ تَقَاطُعَ السَّطْرِ مَعَ الْعَمُود'],
      exercises: [X('priceTable', { items: [VEG[0], VEG[1], VEG[2], VEG[3]], prices: [15, 17, 19, 10] })], gen: [gL('priceTable'), gL('tallyTable'), gL('tallyTable')] },
    { id: 'n1', grp: 'new', ic: '⚙️', title: 'آلَةُ الْأَعْدَاد', link: 'الضِّعْفُ وَالنِّصْفُ وَ ±1 وَ ±10', goals: ['يُطَبِّقُ قَاعِدَةً عَلَى الْأَعْدَاد', 'يَكْتَشِفُ قَاعِدَةً سِرِّيَّة (تَفْكِيرٌ جَبْرِيٌّ مُبَكِّر)'], gen: [gL('numberMachine'), gL('numberMachine'), gL('numberMachine')] },
    { id: 'n2', grp: 'new', ic: '🕵️', title: 'الْمُحَقِّقُ فِي جَدْوَلِ الْأَعْدَاد', link: 'الْأَعْدَادُ إِلَى 39 وَالْمَرْصُوفَة', goals: ['يَجِدُ عَدَدًا مِنْ خِلَالِ وَصْفِه (قَبْل، بَعْد، تَحْت، فَوْق)', 'يَفْهَمُ أَنَّ الَّذِي تَحْتَهُ يَزِيدُ 10'], gen: [gL('numberGrid'), gL('numberGrid'), gL('numberGrid')] },
    { id: 'n3', grp: 'new', ic: '🐭', title: 'أَيْنَ يَصِلُ الْفَأْر؟', link: 'التَّنَقُّلُ عَلَى مَرْصُوفَة', goals: ['يَقْرَأُ رَمْزَ الْأَسْهُمِ وَيُنَفِّذُهُ فِي ذِهْنِه (بِدَايَةُ الْبَرْمَجَة)'], gen: [gL('followCode'), gL('followCode'), gL('arrowCode')] },
    { id: 'n4', grp: 'new', ic: '⚡', title: 'تَحَدِّي السُّرْعَة', link: 'مُرَاجَعَةٌ سَرِيعَة', goals: ['أَجِبْ بِسُرْعَةٍ وَذَكَاء!'], gen: [gL('crossTen'), gL('doubleTurtle'), gL('halfBox'), gL('blocksPick'), gL('compare39'), gL('evenOdd'), gL('wordToNum')] },
  );
  LAB_GROUPS.push(['qism', '📎 أَنْشِطَةُ الْقِسْم (الْأَسَابِيعُ 13 – 15)'], ['new', '🚀 تَحَدِّيَاتٌ جَدِيدَة']);
}
