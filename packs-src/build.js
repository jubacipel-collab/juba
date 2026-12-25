const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'packs-out'); fs.mkdirSync(out, { recursive: true });
const packs = ['ar', 'ar2', 'fr', 'en', 'isl', 'civ', 'math', 'sci'].map(n => require('./' + n + '.js'));
// تنوين الكلمة المفردة النكرة في بطاقات المفردات (كما في الكتاب: مَكْتَبٌ، عَلَمٌ)
const MK = /[\u064B-\u0652]/;
const tanween = w => {
  if (typeof w !== 'string' || /\s/.test(w) || w.startsWith('ال') || !MK.test(w)) return w;
  const m = w.match(/^(.*[\u0621-\u064A])([\u0651]?)$/); if (!m) return w;
  const last = m[1].slice(-1); if ('اىوي'.includes(last)) return w;
  return w + '\u064C';
};
for (const p of packs) for (const u of p.units || []) for (const v of u.vocab || []) {
  if (!v.ar || (v.en && /^[A-Z]/.test(v.en)) || (v.en && /^my /i.test(v.en))) continue;
  if (p.lang === 'ar' && v.e !== undefined) v.ar = tanween(v.ar);
}
for (const p of packs) fs.writeFileSync(path.join(out, p.id + '.json'), JSON.stringify(p, null, 1));
fs.writeFileSync(path.join(out, 'all-books-1AP.json'), JSON.stringify(packs));
fs.writeFileSync(path.join(__dirname, '..', 'www', 'books.js'), "'use strict';\n/* محتوى الكتب المدرسية للسنة الأولى – مولَّد من packs-src */\nwindow.BOOK_PACKS = " + JSON.stringify(packs) + ';\n');
packs.forEach(p => console.log(p.id, 'units', p.units.length, 'ex', p.units.reduce((a, u) => a + (u.exercises || []).length, 0), 'stories', (p.stories || []).length));
