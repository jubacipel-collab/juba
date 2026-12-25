'use strict';
/* المحتوى التمهيدي المدمج – يُستبدل أَوْ يُكمَّل بملفات الكتب الْمَدْرَسِيَّةِ التي يُولّدهَا Claude */
const L3 = (ar, fr, en) => ({ ar, fr, en });
const V = (e, ar, fr, en) => ({ e, ar, fr, en });
const W = {
  family: [V('👨', 'أَب', 'le père', 'father'), V('👩', 'أُمّ', 'la mère', 'mother'), V('👦', 'أَخ', 'le frère', 'brother'), V('👧', 'أُخْت', 'la sœur', 'sister'), V('👴', 'جَدّ', 'le grand-père', 'grandfather'), V('👵', 'جَدَّة', 'la grand-mère', 'grandmother'), V('👶', 'رَضِيع', 'le bébé', 'baby'), V('🏠', 'بَيْت', 'la maison', 'house')],
  school: [V('✏️', 'قَلَم', 'le crayon', 'pencil'), V('📘', 'كِتَاب', 'le livre', 'book'), V('🎒', 'مِحْفَظَة', 'le cartable', 'schoolbag'), V('🧑‍🏫', 'مُعَلِّم', 'le maître', 'teacher'), V('📏', 'مِسْطَرَة', 'la règle', 'ruler'), V('✂️', 'مِقَصّ', 'les ciseaux', 'scissors'), V('🪑', 'كُرْسِيّ', 'la chaise', 'chair'), V('🏫', 'مَدْرَسَة', "l'école", 'school')],
  animals: [V('🐱', 'قِطّ', 'le chat', 'cat'), V('🐶', 'كَلْب', 'le chien', 'dog'), V('🐰', 'أَرْنَب', 'le lapin', 'rabbit'), V('🐟', 'سَمَكَة', 'le poisson', 'fish'), V('🐘', 'فِيلٌ', "l'éléphant", 'elephant'), V('🦁', 'أَسَد', 'le lion', 'lion'), V('🐄', 'بَقَرَة', 'la vache', 'cow'), V('🐴', 'حِصَان', 'le cheval', 'horse'), V('🐔', 'دَجَاجَة', 'la poule', 'hen')],
  colors: [V('🔴', 'أَحْمَر', 'rouge', 'red'), V('🔵', 'أَزْرَق', 'bleu', 'blue'), V('🟢', 'أَخْضَر', 'vert', 'green'), V('🟡', 'أَصْفَر', 'jaune', 'yellow'), V('🟠', 'بُرْتُقَالِيّ', 'orange', 'orange'), V('🟣', 'بَنَفْسَجِيّ', 'violet', 'purple'), V('⚫', 'أَسْوَد', 'noir', 'black'), V('⚪', 'أَبْيَض', 'blanc', 'white')],
  fruits: [V('🍎', 'تُفَّاحَة', 'la pomme', 'apple'), V('🍌', 'مَوْزَة', 'la banane', 'banana'), V('🍊', 'بُرْتُقَالَة', "l'orange", 'orange'), V('🍓', 'فَرَاوِلَة', 'la fraise', 'strawberry'), V('🍇', 'عِنَب', 'le raisin', 'grapes'), V('🍋', 'لَيْمُونَة', 'le citron', 'lemon'), V('🍐', 'إِجَّاصَة', 'la poire', 'pear'), V('🍉', 'بِطِّيخَة', 'la pastèque', 'watermelon')],
  numbers: [V('1️⃣', 'وَاحِد', 'un', 'one'), V('2️⃣', 'اثْنَان', 'deux', 'two'), V('3️⃣', 'ثَلَاثَة', 'trois', 'three'), V('4️⃣', 'أَرْبَعَة', 'quatre', 'four'), V('5️⃣', 'خَمْسَة', 'cinq', 'five'), V('6️⃣', 'سِتَّة', 'six', 'six'), V('7️⃣', 'سَبْعَة', 'sept', 'seven'), V('8️⃣', 'ثَمَانِيَة', 'huit', 'eight'), V('9️⃣', 'تِسْعَة', 'neuf', 'nine'), V('🔟', 'عَشَرَة', 'dix', 'ten')],
  body: [V('👁️', 'عَيْن', "l'œil", 'eye'), V('👂', 'أُذُن', "l'oreille", 'ear'), V('👃', 'أَنْف', 'le nez', 'nose'), V('👄', 'فَم', 'la bouche', 'mouth'), V('✋', 'يَد', 'la main', 'hand'), V('🦶', 'قَدَم', 'le pied', 'foot')],
  letters: [V('🐰', 'أَرْنَب'), V('🦆', 'بَطَّة'), V('🍎', 'تُفَّاحَة'), V('🦊', 'ثَعْلَب'), V('🐫', 'جَمَل'), V('🐴', 'حِصَان'), V('🐑', 'خَرُوف'), V('🐻', 'دُبّ'), V('🐺', 'ذِئْب'), V('🦒', 'زَرَافَة'), V('🐟', 'سَمَكَة'), V('☀️', 'شَمْس'), V('🐸', 'ضِفْدَع'), V('✈️', 'طَائِرَة'), V('✉️', 'ظَرْف'), V('👁️', 'عَيْن'), V('🦋', 'فَرَاشَة'), V('🌙', 'قَمَر'), V('⚽', 'كُرَة'), V('🍋', 'لَيْمُون'), V('🍌', 'مَوْز'), V('🐝', 'نَحْلَة'), V('🎁', 'هَدِيَّة'), V('🌹', 'وَرْدَة'), V('✋', 'يَد')],
};
const mcq = (text, options, answer = 0, extra = {}) => Object.assign({ type: 'mcq', text, options, answer }, extra);
const tf = (text, answer, e) => ({ type: 'tf', text, answer, e });
const ord = sentence => ({ type: 'orderWords', sentence });

window.BUILTIN_PACKS = [
  { id: 'ar1-demo', subject: 'ar', lang: 'ar', grade: 1, demo: 1, short: 'عَرَبِيَّة', title: 'اللُّغَةُ الْعَرَبِيَّة – س1 (تَمْهِيدِيّ)', units: [
    { id: 'letters', ic: '🔤', title: 'أَتَعَرَّفُ عَلَى الْحُرُوف', goals: ['يَتَعَرَّفُ عَلَى الْحَرْفِ الْأَوَّلِ مِنَ الْكَلِمَة', 'يُمَيِّزُ الْحُرُوفَ سَمْعًا وَكِتَابَةً'], vocab: W.letters, modes: ['first', 'first', 'listen', 'picToWord', 'missing'],
      exercises: [{ type: 'firstLetter', w: 'سَمَكَة', e: '🐟' }, { type: 'firstLetter', w: 'بَطَّة', e: '🦆' }, { type: 'firstLetter', w: 'قَمَر', e: '🌙' }, { type: 'missingLetter', w: 'شَمْس', e: '☀️', idx: 1 }, { type: 'spellWord', w: 'يَد', e: '✋' }] },
    { id: 'family', ic: '👨‍👩‍👧', title: 'أُسْرَتِي', goals: ['يُسَمِّي أَفْرَادَ الْأُسْرَة', 'يُرَكِّبُ جُمْلَةً بَسِيطَة'], vocab: W.family,
      sentences: ['أَنَا أُحِبُّ أُمِّي', 'أَبِي فِي الْبَيْتِ', 'أُخْتِي تَلْعَبُ مَعِي', 'جَدِّي يَقْرَأُ كِتَابًا', 'جَدَّتِي تَطْبُخُ الْكُسْكُسَ'],
      exercises: [mcq('أَنَا أُحِبُّ ___', ['أُمِّي', 'قَلَم', 'سَمَكَة']), tf('الْجَدَّةُ هِيَ أُمُّ الْأَبِ أَوْ أُمُّ الْأُمّ', true, '👵'), { type: 'matchPairs', pic: 1, pairs: [['أَب', '👨'], ['أُمّ', '👩'], ['جَدّ', '👴'], ['أُخْت', '👧']] }, ord('أَبِي فِي الْبَيْتِ'), { type: 'spellWord', w: 'بَيْت', e: '🏠' }] },
    { id: 'school', ic: '🏫', title: 'مَدْرَسَتِي', goals: ['يُسَمِّي أَدَوَاتِ الْمَدْرَسَة', 'يَقْرَأُ جُمَلًا قَصِيرَة'], vocab: W.school,
      sentences: ['هَذَا قَلَمٌ أَزْرَقُ', 'أَنَا أَحْمِلُ مِحْفَظَتِي', 'الْمُعَلِّمُ فِي الْقِسْمِ', 'أَكْتُبُ بِالْقَلَمِ'],
      exercises: [mcq('أَكْتُبُ بِـ ___', ['الْقَلَمِ', 'الْكُرْسِيِّ', 'الْمِقَصِّ']), mcq('أَقِيسُ الْخَطَّ بِـ ___', ['الْمِسْطَرَةِ', 'الْكِتَابِ', 'الْمِحْفَظَةِ']), ord('هَذَا قَلَمٌ أَزْرَقُ')] },
    { id: 'animals', ic: '🐾', title: 'الْحَيَوَانَات', goals: ['يَتَعَرَّفُ عَلَى الْحَيَوَانَات', 'يَفْهَمُ جُمْلَةً وَيُكْمِلُهَا'], vocab: W.animals,
      sentences: ['الْقِطُّ يَشْرَبُ الْحَلِيبَ', 'الْأَرْنَبُ يَأْكُلُ الْجَزَرَ', 'السَّمَكَةُ تَسْبَحُ فِي الْمَاءِ', 'الْبَقَرَةُ تُعْطِينَا الْحَلِيبَ'],
      exercises: [tf('السَّمَكَةُ تَطِيرُ فِي السَّمَاء', false, '🐟'), mcq('الْأَرْنَبُ يَأْكُلُ ___', ['الْجَزَرَ', 'السَّمَكَ', 'الْحَجَرَ'], 0, { e: '🐰' }), ord('الْقِطُّ يَشْرَبُ الْحَلِيبَ')] },
  ], stories: [] },

  { id: 'fr-demo', subject: 'fr', lang: 'fr', grade: 1, demo: 1, short: 'FR', title: 'Découverte du français (initiation)', units: [
    { id: 'colors', ic: '🎨', title: 'Les couleurs – الْأَلْوَان', goals: ['يَتَعَرَّفُ عَلَى الْأَلْوَانِ بِالْفَرَنْسِيَّة', 'يَسْمَعُ وَيُسَمِّي'], vocab: W.colors, sentences: ['Le chat est noir', 'La pomme est rouge', 'Le ciel est bleu'], exercises: [mcq('La pomme est ___', ['rouge', 'bleue', 'noire'], 0, { e: '🍎' }), mcq('Le ciel est ___', ['vert', 'bleu', 'jaune'], 1, { e: '🌤️' })] },
    { id: 'animals', ic: '🐾', title: 'Les animaux – الْحَيَوَانَات', vocab: W.animals, sentences: ["J'aime le chat", 'Le chien court', 'Le poisson nage'], exercises: [{ type: 'matchPairs', pic: 1, pairs: [['le chat', '🐱'], ['le chien', '🐶'], ['le lapin', '🐰']] }] },
    { id: 'fruits', ic: '🍓', title: 'Les fruits – الْفَوَاكِه', vocab: W.fruits, sentences: ["J'aime les pommes", 'La banane est jaune'] },
    { id: 'family', ic: '👨‍👩‍👧', title: 'La famille – الْعَائِلَة', vocab: W.family, sentences: ['Bonjour maman', 'Mon père est grand', 'Ma sœur joue'] },
    { id: 'numbers', ic: '🔢', title: 'Les nombres – الْأَعْدَاد', vocab: W.numbers, modes: ['picToWord', 'wordToPic', 'listen', 'spell'] },
    { id: 'body', ic: '🧒', title: 'Le corps – الْجِسْم', vocab: W.body },
  ], stories: [] },

  { id: 'en-demo', subject: 'en', lang: 'en', grade: 1, demo: 1, short: 'EN', title: 'My first English (starter)', units: [
    { id: 'colors', ic: '🎨', title: 'Colors – الْأَلْوَان', vocab: W.colors, sentences: ['The cat is black', 'The apple is red', 'The sky is blue'], exercises: [mcq('The banana is ___', ['yellow', 'blue', 'black'], 0, { e: '🍌' })] },
    { id: 'animals', ic: '🐾', title: 'Animals – الْحَيَوَانَات', vocab: W.animals, sentences: ['I like cats', 'The dog runs', 'The fish swims'] },
    { id: 'family', ic: '👨‍👩‍👧', title: 'My family – عَائِلَتِي', vocab: W.family, sentences: ['This is my mother', 'I love my family', 'My brother is happy'] },
    { id: 'fruits', ic: '🍓', title: 'Fruits – الْفَوَاكِه', vocab: W.fruits, sentences: ['I like apples', 'The lemon is yellow'] },
    { id: 'numbers', ic: '🔢', title: 'Numbers – الْأَعْدَاد', vocab: W.numbers, modes: ['picToWord', 'wordToPic', 'listen', 'spell'] },
    { id: 'school', ic: '🏫', title: 'At school – فِي الْمَدْرَسَة', vocab: W.school, sentences: ['This is my book', 'I have a pencil'] },
  ], stories: [] },

  { id: 'stories-demo', subject: 'stories', title: 'قِصَصٌ بِثَلَاثِ لُغَات', units: [], stories: [
    { id: 'cat', cover: '🐱', title: L3('الْقِطُّ الصَّغِير', 'Le petit chat', 'The little cat'), pages: [
      { e: '🏠🐱', ar: 'فِي بَيْتِ سَارَةَ قِطٌّ صَغِيرٌ اسْمُهُ مِشْمِش.', fr: "Dans la maison de Sara, il y a un petit chat. Il s'appelle Michmich.", en: "In Sara's house there is a little cat. His name is Mishmish." },
      { e: '🐱🔴', ar: 'يُحِبُّ مِشْمِشُ الْكُرَةَ الْحَمْرَاءَ.', fr: 'Michmich aime la balle rouge.', en: 'Mishmish loves the red ball.' },
      { e: '🌳🐱🐦', ar: 'خَرَجَ مِشْمِشُ إِلَى الْحَدِيقَةِ فَرَأَى عُصْفُورًا أَزْرَقَ.', fr: 'Michmich sort dans le jardin. Il voit un oiseau bleu.', en: 'Mishmish goes into the garden. He sees a blue bird.' },
      { e: '🐦☁️', ar: 'طَارَ الْعُصْفُورُ عَالِيًا فِي السَّمَاءِ.', fr: "L'oiseau vole haut dans le ciel.", en: 'The bird flies high in the sky.' },
      { e: '🐱🥛', ar: 'رَجَعَ مِشْمِشُ إِلَى الْبَيْتِ وَشَرِبَ الْحَلِيبَ.', fr: 'Michmich rentre à la maison et boit du lait.', en: 'Mishmish goes back home and drinks milk.' },
      { e: '👧❤️🐱', ar: 'قَالَتْ سَارَةُ: أُحِبُّكَ يَا مِشْمِش!', fr: 'Sara dit : « Je t’aime, Michmich ! »', en: 'Sara says: “I love you, Mishmish!”' }],
      quiz: [
        { q: L3('مَا لَوْنُ الْكُرَة؟', 'De quelle couleur est la balle ?', 'What color is the ball?'), options: L3(['حَمْرَاء', 'زَرْقَاء', 'خَضْرَاء'], ['rouge', 'bleue', 'verte'], ['red', 'blue', 'green']), answer: 0 },
        { q: L3('مَاذَا رَأَى مِشْمِشُ فِي الْحَدِيقَة؟', "Qu'est-ce que Michmich voit dans le jardin ?", 'What does Mishmish see in the garden?'), options: L3(['عُصْفُورًا', 'سَمَكَة', 'أَرْنَبًا'], ['un oiseau', 'un poisson', 'un lapin'], ['a bird', 'a fish', 'a rabbit']), answer: 0 },
        { q: L3('مَاذَا شَرِبَ مِشْمِش؟', "Qu'est-ce que Michmich boit ?", 'What does Mishmish drink?'), options: L3(['الْمَاءُ', 'الْحَلِيب', 'الْعَصِير'], ["de l'eau", 'du lait', 'du jus'], ['water', 'milk', 'juice']), answer: 1 }] },
    { id: 'school', cover: '🎒', title: L3('يَوْمٌ فِي الْمَدْرَسَة', "Une journée à l'école", 'A day at school'), pages: [
      { e: '🎒🚶‍♂️🏫', ar: 'فِي الصَّبَاحِ حَمَلَ أَمِينٌ مِحْفَظَتَهُ وَذَهَبَ إِلَى الْمَدْرَسَة.', fr: "Le matin, Amine prend son cartable et va à l'école.", en: 'In the morning, Amine takes his schoolbag and goes to school.' },
      { e: '🧑‍🏫👋', ar: 'قَالَ الْمُعَلِّمُ: صَبَاحُ الْخَيْرِ يَا أَطْفَال!', fr: 'Le maître dit : « Bonjour les enfants ! »', en: 'The teacher says: “Good morning, children!”' },
      { e: '✏️📗', ar: 'كَتَبَ أَمِينٌ الْحُرُوفَ بِقَلَمِهِ الْأَخْضَرِ.', fr: 'Amine écrit les lettres avec son crayon vert.', en: 'Amine writes the letters with his green pencil.' },
      { e: '🍎🍎🍎🍎🍎', ar: 'ثُمَّ عَدَّ خَمْسَ تُفَّاحَاتٍ: 1، 2، 3، 4، 5.', fr: 'Puis il compte cinq pommes : 1, 2, 3, 4, 5.', en: 'Then he counts five apples: 1, 2, 3, 4, 5.' },
      { e: '⚽🧒🧒', ar: 'فِي الاِسْتِرَاحَةِ لَعِبَ مَعَ أَصْدِقَائِهِ بِالْكُرَة.', fr: 'À la récréation, il joue au ballon avec ses amis.', en: 'At break time, he plays ball with his friends.' },
      { e: '🏠😊', ar: 'رَجَعَ أَمِينٌ إِلَى الْبَيْتِ فَرْحَانَ.', fr: 'Amine rentre à la maison, tout content.', en: 'Amine goes back home, happy.' }],
      quiz: [
        { q: L3('مَاذَا حَمَلَ أَمِين؟', "Qu'est-ce qu'Amine prend ?", 'What does Amine take?'), options: L3(['مِحْفَظَتَهُ', 'كُرَة', 'قِطًّا'], ['son cartable', 'un ballon', 'un chat'], ['his schoolbag', 'a ball', 'a cat']), answer: 0 },
        { q: L3('كَمْ تُفَّاحَةً عَدَّ أَمِين؟', "Combien de pommes Amine compte-t-il ?", 'How many apples does Amine count?'), options: L3(['3', '5', '7'], ['3', '5', '7'], ['3', '5', '7']), answer: 1 },
        { q: L3('مَا لَوْنُ قَلَمِه؟', 'De quelle couleur est son crayon ?', 'What color is his pencil?'), options: L3(['أَحْمَر', 'أَزْرَق', 'أَخْضَر'], ['rouge', 'bleu', 'vert'], ['red', 'blue', 'green']), answer: 2 }] },
    { id: 'bee', cover: '🐝', title: L3('النَّحْلَةُ النَّشِيطَة', "L'abeille travailleuse", 'The busy bee'), pages: [
      { e: '🐝🌸', ar: 'كَانَتْ نَحْلَةٌ صَغِيرَةٌ تَطِيرُ مِنْ زَهْرَةٍ إِلَى زَهْرَة.', fr: 'Une petite abeille vole de fleur en fleur.', en: 'A little bee flies from flower to flower.' },
      { e: '🐝🌸🌸🌸', ar: 'فِي الصَّبَاحِ زَارَتْ ثَلَاثَ زَهْرَات.', fr: 'Le matin, elle visite trois fleurs.', en: 'In the morning, she visits three flowers.' },
      { e: '🐝🌼🌼', ar: 'وَفِي الْمَسَاءِ زَارَتْ زَهْرَتَيْن.', fr: 'Le soir, elle visite deux fleurs.', en: 'In the evening, she visits two flowers.' },
      { e: '🐝🍯', ar: 'صَنَعَتِ النَّحْلَةُ عَسَلًا لَذِيذًا.', fr: "L'abeille fait du bon miel.", en: 'The bee makes yummy honey.' },
      { e: '🐻🍯😋', ar: 'قَالَ الدُّبُّ: شُكْرًا أَيَّتُهَا النَّحْلَةُ النَّشِيطَة!', fr: 'L’ours dit : « Merci, petite abeille ! »', en: 'The bear says: “Thank you, busy bee!”' }],
      quiz: [
        { q: L3('كَمْ زَهْرَةً زَارَتِ النَّحْلَةُ فِي الْمَجْمُوع؟', "Combien de fleurs l'abeille visite-t-elle en tout ?", 'How many flowers does the bee visit in all?'), options: L3(['4', '5', '6'], ['4', '5', '6'], ['4', '5', '6']), answer: 1 },
        { q: L3('مَاذَا صَنَعَتِ النَّحْلَة؟', "Qu'est-ce que l'abeille fait ?", 'What does the bee make?'), options: L3(['عَسَلًا', 'خُبْزًا', 'حَلِيبًا'], ['du miel', 'du pain', 'du lait'], ['honey', 'bread', 'milk']), answer: 0 },
        { q: L3('مَنْ قَالَ شُكْرًا؟', 'Qui dit merci ?', 'Who says thank you?'), options: L3(['الدُّبّ', 'الْقِطّ', 'الْأَسَد'], ["l'ours", 'le chat', 'le lion'], ['the bear', 'the cat', 'the lion']), answer: 0 }] },
  ] },
];
