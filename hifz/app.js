'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/\d/g, d => AR[+d]);
const TOTAL = 286;
const store = {
  get(k, d) { try { const v = localStorage.getItem('hifz_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('hifz_' + k, JSON.stringify(v)); } catch (e) {} }
};
let DATA = null;
let S = store.get('state', {});
const save = () => store.set('state', S);
const countOf = st => Object.values(S).filter(v => v === st).length;
const memCount = () => countOf('mem');
const pct = () => Math.round(memCount() / TOTAL * 100);
function nextAyah() { for (let i = 1; i <= TOTAL; i++) if (!S[i]) return i; return null; }
function qOf(a) { return (DATA && DATA.quarters.find(q => a >= q.from && a <= q.to)) || null; }
function qLabel(q) { return 'الربع ' + ['الأول', 'الثاني', 'الثالث', 'الرابع'][q.r - 1] + ' · الحزب ' + ar(q.h); }
function qDone(q) { let d = 0; for (let i = q.from; i <= q.to; i++) if (S[i] === 'mem') d++; return d; }
function qPct(q) { return Math.round(qDone(q) / (q.to - q.from + 1) * 100); }

function setBar(t, s, back) {
  $('#barTitle').textContent = t;
  $('#barSub').textContent = s || '';
  const b = $('#backBtn');
  b.hidden = !back;
  b.onclick = back ? () => { location.hash = back; } : null;
}
function toast(m) {
  const t = document.createElement('div');
  t.textContent = m;
  t.style.cssText = 'position:fixed;bottom:92px;left:50%;transform:translateX(-50%);background:linear-gradient(120deg,#ea8fae,#5a9bcc);color:#fff;padding:10px 18px;border-radius:99px;font-size:.78rem;font-weight:700;z-index:40;box-shadow:0 10px 22px rgba(210,105,143,.3)';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}
const DUAS = [
  { h: 'وفّقكِ الله', b: 'كل آية تحفظينها نور يمشي معك.', a: '﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّذَّكِرٍ﴾', r: 'القمر ١٧' },
  { h: 'ما شاء الله', b: 'خطوة صغيرة كل يوم، وبعد سنة تكونين من أهل القرآن.', a: '﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾', r: 'المزمل ٤' },
  { h: 'بارك الله فيك', b: 'الحفظ الذي يثبت هو الذي يُراجَع، لا الذي يُبدأ.', a: '﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾', r: 'الحجر ٩' },
  { h: 'أحسنتِ', b: 'القرآن لا يُنسى إلا بالترك، فعودي إليه كل يوم قليلًا.', a: '﴿اقْرَأْ وَرَبُّكَ الْأَكْرَمُ﴾', r: 'العلق ٣' },
  { h: 'الله يفتح عليك', b: 'من ثبّت آية ثبّته الله، فلا تستعجلي النتيجة.', a: '﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾', r: 'طه ١١٤' }
];
function showDua(i) {
  const d = DUAS[i % DUAS.length];
  openSheet('<div class="dua"><div class="lamp">☾</div><b>' + d.h + '</b><p>' + d.b + '</p><div class="ayah">' + d.a + '</div><div style="font-size:.7rem;color:#8d87a1;margin-top:8px">' + d.r + '</div><button class="btn" style="margin-top:16px" data-close>تمام</button></div>');
}
const SP_AYAT = [
  { a: "﴿ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ﴾", r: "البقرة ٢" },
  { a: "﴿وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ﴾", r: "البقرة ٤٥" },
  { a: "﴿فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ﴾", r: "البقرة ١٥٢" },
  { a: "﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾", r: "البقرة ١٥٣" },
  { a: "﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ﴾", r: "البقرة ١٨٦" },
  { a: "﴿وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ﴾", r: "البقرة ٢١٦" },
  { a: "﴿يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ﴾", r: "البقرة ٢٦٩" },
  { a: "﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾", r: "البقرة ٢٨٦" },
  { a: "﴿وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ﴾", r: "آل عمران ١٣٩" },
  { a: "﴿اصْبِرُوا وَصَابِرُوا وَرَابِطُوا﴾", r: "آل عمران ٢٠٠" },
  { a: "﴿وَاصْبِرُوا إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾", r: "الأنفال ٤٦" },
  { a: "﴿لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾", r: "التوبة ٤٠" },
  { a: "﴿أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ﴾", r: "يونس ٦٢" },
  { a: "﴿وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ﴾", r: "يوسف ٨٧" },
  { a: "﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾", r: "الرعد ٢٨" },
  { a: "﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾", r: "إبراهيم ٧" },
  { a: "﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾", r: "الحجر ٩" },
  { a: "﴿مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً﴾", r: "النحل ٩٧" },
  { a: "﴿وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ﴾", r: "الإسراء ٨٢" },
  { a: "﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾", r: "طه ١١٤" },
  { a: "﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾", r: "العنكبوت ٦٩" },
  { a: "﴿اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا﴾", r: "الأحزاب ٤١" },
  { a: "﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ﴾", r: "الزمر ٩" },
  { a: "﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾", r: "الزمر ٥٣" },
  { a: "﴿ادْعُونِي أَسْتَجِبْ لَكُمْ﴾", r: "غافر ٦٠" },
  { a: "﴿فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ﴾", r: "الأحقاف ١٣" },
  { a: "﴿وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ﴾", r: "ق ١٦" },
  { a: "﴿وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ﴾", r: "الذاريات ٥٥" },
  { a: "﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّذَّكِرٍ﴾", r: "القمر ١٧" },
  { a: "﴿هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ﴾", r: "الرحمن ٦٠" },
  { a: "﴿يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ﴾", r: "المجادلة ١١" },
  { a: "﴿نَصْرٌ مِّنَ اللَّهِ وَفَتْحٌ قَرِيبٌ﴾", r: "الصف ١٣" },
  { a: "﴿وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾", r: "الطلاق ٣" },
  { a: "﴿اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا﴾", r: "نوح ١٠" },
  { a: "﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾", r: "المزمل ٤" },
  { a: "﴿فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ﴾", r: "المزمل ٢٠" },
  { a: "﴿سَنُقْرِئُكَ فَلَا تَنسَىٰ﴾", r: "الأعلى ٦" },
  { a: "﴿فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ﴾", r: "الليل ٧" },
  { a: "﴿وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ﴾", r: "الضحى ٥" },
  { a: "﴿وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ﴾", r: "الضحى ١١" },
  { a: "﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا﴾", r: "الشرح ٥" },
  { a: "﴿إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾", r: "الشرح ٦" },
  { a: "﴿اقْرَأْ وَرَبُّكَ الْأَكْرَمُ﴾", r: "العلق ٣" }
];
const SP_LINES = [
  'إنت مش لازم تخلص النهاردة، إنت لازم تبدأ.',
  'كل آية بتحفظها بتفضل معاك العمر كله.',
  'لو الدنيا زحمتك، ارجع للآية اللي وقفت عندها، هتلاقيها أسهل من أول مرة.',
  'المراجعة نص الحفظ، مش زيادة عليه.',
  'مفيش تعب في القرآن بيروح هدر.',
  'إنت أقرب للهدف مما إنت فاكر.',
  'خطوة صغيرة كل يوم أحسن من قفزة مرة في الشهر.',
  'ربنا شايف تعبك، وإن محدش شايفه.',
  'لو نسيت آية، ده مش فشل، ده دعوة إنك ترجع لها.',
  'الثبات أصعب من البداية، وإنت بتثبت.',
  'اللي بتحفظه النهاردة هيكون نور في قلبك بكرة.',
  'خد نفس، اشرب مية، وارجع كمّل. الحفظ بيحب اللي بيرجع.',
  'إنت بتعمل حاجة نفسك فيها كبيرة، وده يستاهل.',
  'قرآن في صدرك = راحة في قلبك.',
  'متقارنش نفسك بحد، قارن نفسك بإمبارح.',
  'كل آية خلصتها كانت أصلها صعبة في الأول.',
  'الصفحة اللي فاتت خلصت، والباقي هيلحق.',
  'عشرة دقايق كل يوم أقوى من ساعة كل شهر.',
  'إنت مش وحدك، ربنا معاك في كل حرف.',
  'لو حسّيت إنك نسيت، ده مش نهاية، ابدأ من الآية اللي إنت متأكد منها.',
  'الحفظ بالمراجعة زي الزرع بالسقاية.',
  'إنت بتبني حاجة هتفضل معاك طول العمر.',
  'اللي بيدأ بداية صغيرة بيوصل.',
  'خلي هدف النهاردة آية واحدة، والباقي بكرة.',
  'إنت أحسن من إمبارح، وده كفاية.',
  'الوقت اللي بتقضيه في القرآن مش ضايع.',
  'كل ربع بتخلصه، باب بيفتح.',
  'متستعجلش، الحفظ بيبان بعدين.',
  'اقرأ بهدوء، وراجع بهدوء، وهتلاقي كل حاجة ثبتت.',
  'لو تعبت، ارتاح شوية، بس مترجعش لورا.',
  'ربنا بيحب اللي بيسعى، مش اللي بيستنى.',
  'النهاردة أحسن فرصة تبدأ.',
  'إنت بتعمل حاجة كتير نفسهم يعملوها.',
  'الآية اللي بتتعب فيها أكتر، بتثبت أكتر.',
  'خلي قلبك مع الآية، مش مع السرعة.',
  'كل ما ترجع، بتقرب.',
  'الفرق بين اللي حفظ واللي لسه، إن الأول بدأ.',
  'حِفظك شرف، وعمرك بيطول بيه.',
  'متخافش من المراجعة، هي اللي بتخلي الحفظ يثبت.',
  'إنت بتكسب كل يوم آية، وده مكسب كبير.'
];

const DECKS = Object.create(null);
const G = { a: { v: -1 }, l: { v: -1 } };
const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
function draw(key, pool, gl) {
  let st = DECKS[key];
  if (!st) st = DECKS[key] = { q: shuffleArr(pool.map((_, i) => i)), last: -1 };
  if (!st.q.length) st.q = shuffleArr(pool.map((_, i) => i));
  let i = st.q.pop();
  if (pool.length > 2 && (i === st.last || i === gl.v)) {
    const alt = st.q.pop();
    if (alt !== undefined && alt !== st.last && alt !== gl.v) { st.q.push(i); i = alt; }
    else if (alt !== undefined) st.q.push(alt);
  }
  st.last = i; gl.v = i;
  return pool[i];
}
function openSpark(title, sub) {
  const key = title || 'حِفظ البقرة';
  const ay = draw('a|' + key, SP_AYAT, G.a);
  const ln = draw('l|' + key, SP_LINES, G.l);
  openSheet('<div class="spark">'
    + '<div class="spark-top"><span class="spark-star">✦</span><b>' + (title || 'حِفظ البقرة') + '</b>'
    + (sub ? '<small>' + sub + '</small>' : '') + '</div>'
    + '<div class="spark-ayah">' + ay.a + '</div>'
    + '<div class="spark-ref">' + ay.r + '</div>'
    + '<div class="spark-line">' + ln + '</div>'
    + '<div class="spark-actions"><button class="btn ghost" id="spNext">آية تانية ✦</button>'
    + '<button class="btn" data-close>تمام</button></div></div>');
  const nx = $('#spNext');
  if (nx) nx.onclick = () => openSpark(title, sub);
}

function openSheet(html) { $('#sheetBody').innerHTML = html; $('#sheetWrap').hidden = false; }
function closeSheet() { $('#sheetWrap').hidden = true; }
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheet(); });

function nav(cur) {
  const items = [['#/', 'الرئيسية', '☾'], ['#/track', 'الحفظ', '▦'], ['#/map', 'الخريطة', '◈'], ['#/sections', 'الشرح', '❖']];
  return `<nav class="nav">${items.map(x =>
    `<button data-go="${x[0]}" class="${cur === x[0] ? 'on' : ''}"><b>${x[2]}</b>${x[1]}</button>`).join('')}</nav>`;
}
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) location.hash = g.dataset.go; });

function ringHTML() {
  const r = 50, c = 2 * Math.PI * r, off = c * (1 - pct() / 100);
  return `<div class="ring"><svg width="116" height="116" viewBox="0 0 116 116">
    <circle cx="58" cy="58" r="${r}" fill="none" stroke="#f3e6ee" stroke-width="10"/>
    <circle cx="58" cy="58" r="${r}" fill="none" stroke="url(#g1)" stroke-width="10" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
    <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ea8fae"/><stop offset="1" stop-color="#5a9bcc"/></linearGradient></defs>
  </svg><div class="pct">${ar(pct())}<small>٪</small></div></div>`;
}

function renderHome() {
  setBar('حِفظ البقرة', 'إلى هناء… خطوة كل يوم');
  const nx = nextAyah();
  const q = nx ? qOf(nx) : null;
  $('#view').innerHTML = `
  <div class="deco"><span>☾</span><span>✿</span><span>✦</span></div>
  <section class="hero">${ringHTML()}
    <div class="hero-txt"><b>${ar(memCount())} من ${ar(TOTAL)} آية متقنة</b>
      <span>${nx ? 'التالية لك: الآية ' + ar(nx) + ' — باقي ' + ar(TOTAL - memCount()) + ' آية' : 'تمّت السورة كاملة، تقبّل الله 🤍'}</span>
      ${q && nx ? `<span style="font-size:.72rem;color:#c2557f">${qLabel(q)}</span>` : ''}
      ${nx ? `<a href="../#/read/2/${nx}" style="display:inline-block;margin-top:8px;font-size:.74rem;color:#5a9bcc;text-decoration:none">اقرئي الآية التالية في المصحف ↗</a>` : ''}
    </div>
  </section>
  <div class="grid2">
    <div class="stat g"><b>${ar(countOf('mem'))}</b><span>متقن</span></div>
    <div class="stat y"><b>${ar(countOf('rev'))}</b><span>يحتاج مراجعة</span></div>
    <div class="stat r"><b>${ar(countOf('no'))}</b><span>لم يُحفظ</span></div>
    <div class="stat s"><b>${ar(TOTAL - memCount() - countOf('rev') - countOf('no'))}</b><span>لم يُسجّل</span></div>
  </div>
  <p class="hint" style="text-align:center;margin:-2px 0 12px">دوسي على أي كارت يطلعلك آية أو جملة تشجّعك ✦</p>
  <div class="rose">حِفظٌ يُثبَّت… لا حِفظٌ يُبدأ</div>
  <div class="card">
    <h3>سجّلي حفظك <small>من آية إلى آية</small></h3>
    <button class="btn" id="markBtn">✎ سجّلي ما حفظتِه الآن</button>
    <p class="hint">تختارين من آية كذا لآية كذا، وتحدّدين: متقن أو يحتاج مراجعة. والتطبيق يحسب النسبة والباقي.</p>
  </div>
  <div class="card">
    <h3>خريطة السورة <small>١٠ مقاطع · ${ar(subCount())} موضوعًا</small></h3>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${DATA.branches.map(b => `<span class="chip" style="border-color:${b.color}66">${ar(b.id)}. ${b.t}</span>`).join('')}</div>
    <button class="btn ghost" data-go="#/map">افتحي الخريطة الذهنية</button>
  </div>
  <div class="card">
    <h3>خطة الحفظ <small>${ar(DATA.plan.days)} يومًا · ${ar(DATA.plan.perWeek)} آية/أسبوع</small></h3>
    ${DATA.plan.daily.map((d, i) => '<div style="display:flex;gap:8px;align-items:center;font-size:.78rem;color:#6d6480;margin-bottom:8px"><b style="flex:0 0 22px;height:22px;border-radius:50%;display:grid;place-items:center;background:#fdeef4;color:#c2557f;font-size:.68rem">' + ar(i + 1) + '</b><span>' + d + '</span></div>').join('')}
  </div>
  ${nav('#/')}`;
  $('#markBtn').onclick = () => markSheet(nextAyah() || 1);
  const hero = $('.hero');
  if (hero) hero.onclick = e => { if (e.target.closest('a')) return; openSpark('حِفظ البقرة', ar(memCount()) + ' من ' + ar(TOTAL) + ' آية متقنة'); };
  $$('.stat').forEach(el => {
    const label = $('span', el) ? $('span', el).textContent : '';
    el.onclick = () => openSpark(label || 'حِفظ البقرة', $('b', el) ? $('b', el).textContent + ' آية' : '');
  });
}

function markSheet(startAyah, endAyah) {
  const from = startAyah || 1;
  const q = qOf(from);
  const to = Math.min(endAyah || (q ? q.to : TOTAL), TOTAL, Math.max(from, (endAyah || from + 4)));
  openSheet(`
    <h3>تسجيل الحفظ</h3>
    <p class="sub">اختاري من آية إلى آية، وحدّدي حالتها</p>
    <div class="range-pick">
      <div class="rp"><label>من آية</label><div class="num">
        <button data-step="-1" data-for="fromA">−</button>
        <input id="fromA" type="text" inputmode="numeric" pattern="[٠-٩0-9]*" value="${ar(from)}">
        <button data-step="1" data-for="fromA">+</button></div></div>
      <div class="rp-arrow">←</div>
      <div class="rp"><label>إلى آية</label><div class="num">
        <button data-step="-1" data-for="toA">−</button>
        <input id="toA" type="text" inputmode="numeric" pattern="[٠-٩0-9]*" value="${ar(to)}">
        <button data-step="1" data-for="toA">+</button></div></div>
    </div>
    <div class="pv" id="pv"></div>
    <div class="state-cards" id="stateRow">
      <button data-st="mem" class="on"><i>✓</i><b>متقن</b><small>ثبّتها</small></button>
      <button data-st="rev"><i>↻</i><b>يحتاج مراجعة</b><small>قريب</small></button>
      <button data-st="no"><i>○</i><b>لم يُحفظ</b><small>مسح</small></button>
    </div>
    <button class="btn" id="saveRange">احفظ التسجيل</button>
    <p class="hint">يمكنك تعديل أي وقت. كل آية تُحسب لوحدها في النسبة.</p>`);

  let st = 'mem';
  const num = el => {
    const v = (el.value || '').replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/[^0-9]/g, '');
    return +v || 0;
  };
  const readRange = () => {
    let a = num($('#fromA')) || 1, b = num($('#toA')) || 1;
    if (a > b) { const t = a; a = b; b = t; }
    a = Math.max(1, Math.min(TOTAL, a)); b = Math.max(1, Math.min(TOTAL, b));
    return [a, b];
  };
  const paint = () => {
    const [a, b] = readRange();
    const qq = qOf(a);
    let dots = '';
    if (qq) for (let i = qq.from; i <= qq.to; i++) dots += '<u class="' + (i >= a && i <= b ? 'on' : '') + '"></u>';
    $('#pv').innerHTML = '<div class="pv-line"><span>من</span><b>' + ar(a) + '</b><span>إلى</span><b>' + ar(b) + '</b><span>= ' + ar(b - a + 1) + ' آية' + (qq ? ' · ' + qLabel(qq) : '') + '</span></div>'
      + (dots ? '<div class="pv-dots">' + dots + '</div>' : '');
  };
  paint();
  $('#sheetBody').addEventListener('input', e => {
    const inp = e.target.closest('input[id$="A"]');
    if (inp) { const v = num(inp); inp.value = v ? ar(Math.min(TOTAL, v)) : ''; }
    paint();
  });
  $('#sheetBody').addEventListener('click', e => {
    const s = e.target.closest('[data-step]');
    if (!s) return;
    const el = $('#' + s.dataset.for);
    let v = (num(el) || 1) + (+s.dataset.step);
    v = Math.max(1, Math.min(TOTAL, v));
    el.value = ar(v);
    paint();
  });
  $('#stateRow').onclick = e => {
    const b = e.target.closest('[data-st]');
    if (!b) return;
    st = b.dataset.st;
    $$('#stateRow button').forEach(x => x.classList.toggle('on', x === b));
  };
  $('#saveRange').onclick = () => {
    const [a, b] = readRange();
    for (let i = a; i <= b; i++) S[i] = st;
    save(); closeSheet(); route();
    const p = pct();
    if (p >= 100) showDua(0); else if (p >= 75) showDua(3); else if (p >= 50) showDua(2); else if (p >= 25) showDua(1); else showDua(4);
  };
}

let trackFilter = 'all';

function renderTrack() {
  setBar('لوحة الحفظ', ar(memCount()) + ' متقن · ' + ar(countOf('rev')) + ' مراجعة');
  const segs = DATA.quarters.map(q => {
    const p = qPct(q);
    return `<button class="ov-seg ${p === 100 ? '' : p ? 'part' : 'zero'}" data-jump="${q.from}" title="${qLabel(q)}"><i style="width:${p}%"></i></button>`;
  }).join('');
  const cards = DATA.quarters.map(q => {
    const p = qPct(q);
    let rc = 0, marked = 0;
    for (let i = q.from; i <= q.to; i++) { if (S[i]) marked++; if (S[i] === 'rev') rc++; }
    const rp = Math.round(rc / (q.to - q.from + 1) * 100);
    let beads = '';
    for (let i = q.from; i <= q.to; i++) {
      const s = S[i] || '';
      const dim = trackFilter !== 'all' && s !== trackFilter ? ' dim' : '';
      beads += '<i class="bead ' + s + dim + '" data-a="' + i + '"></i>';
    }
    return `<div class="qcard ${p === 100 ? 'done' : ''}" id="q${q.from}">
      <div class="qhead"><b>${qLabel(q)}</b>
        <span class="qbadge ${p === 100 ? 'done' : ''}">${q.range} · ${ar(p)}٪</span></div>
      <div class="qbar"><i class="m" style="width:${p}%"></i><i class="r" style="width:${Math.min(rp, 100 - p)}%"></i></div>
      <div class="beads">${beads}</div>
      <div class="qfoot"><span>${p === 100 ? '✓ متقن' : marked ? 'قيد الحفظ · ' + ar(marked) + ' آية مسجّلة' : 'لم يبدأ'}</span><span>${ar(q.to - q.from + 1)} آية</span></div>
    </div>`;
  }).join('');
  const f = [['all', 'الكل'], ['mem', 'متقن'], ['rev', 'مراجعة'], ['no', 'لم يُحفظ'], ['', 'لم يُسجّل']];
  $('#view').innerHTML = `
  <div class="ov">
    <div class="ov-top"><b>تقدّمك في السورة</b><small>${ar(memCount())} من ${ar(TOTAL)} آية</small></div>
    <div class="ov-bar">${segs}</div>
    <div class="ov-legend">
      <span><u style="background:#57b39a"></u>ربع مكتمل</span>
      <span><u style="background:#e9a860"></u>قيد الحفظ</span>
      <span><u style="background:#f2eaf1"></u>لم يبدأ</span>
    </div>
  </div>
  <p class="hint" style="text-align:center;margin:0 0 8px">دوسي على عنوان أي ربع يطلعلك آية ✦</p>
  <div class="filters" id="filters">${f.map(x => `<button data-f="${x[0]}" class="${trackFilter === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
  <div id="qlist">${cards}</div>
  <button class="btn" id="markBtn2" style="margin:4px 0 14px">✎ تسجيل حفظ جديد</button>
  ${nav('#/track')}`;
  $('#qlist').onclick = e => {
    const c = e.target.closest('.bead[data-a]');
    if (c) { markSheet(+c.dataset.a); return; }
    const h = e.target.closest('.qhead');
    if (h) {
      const card = h.closest('.qcard');
      const q = DATA.quarters.find(x => card && card.id === 'q' + x.from);
      if (q) openSpark(qLabel(q), 'آيات ' + q.range + ' · ' + ar(qPct(q)) + '٪ متقن');
    }
  };
  $('#markBtn2').onclick = () => markSheet(nextAyah() || 1);
  $('#filters').onclick = e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    trackFilter = b.dataset.f;
    $$('.bead').forEach(el => {
      const s = el.classList.contains('mem') ? 'mem' : el.classList.contains('rev') ? 'rev' : el.classList.contains('no') ? 'no' : '';
      el.classList.toggle('dim', trackFilter !== 'all' && s !== trackFilter);
    });
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
  };
  $$('.ov-seg').forEach(s => s.onclick = () => {
    const t = $('#q' + s.dataset.jump);
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

const subCount = () => (DATA ? DATA.branches.reduce((n, b) => n + b.sub.length, 0) : 0);

function renderMap() {
  setBar('خريطة السورة', `عشرة مقاطع · ${ar(subCount())} موضوعًا`);
  $('#view').innerHTML = `
  <div class="card">
    <h3>الخريطة الذهنية <small>دوسي على أي فرع أو موضوع يطلعلك آية</small></h3>
    <div class="branch-chips" id="branchChips">${DATA.branches.map(b => `<span data-b="${b.id}" style="border-color:${b.color}77">${ar(b.id)}. ${b.t}</span>`).join('')}</div>
    <div class="map-wrap" id="mapWrap"><div class="map-load">بتحمّل الخريطة…</div></div>
    <div class="map-actions">
      <button class="btn ghost" id="zoomBtn">تكبير الخريطة</button>
      <a href="map.svg" target="_blank">حجم كامل ↗</a>
    </div>
  </div>
  ${nav('#/map')}`;
  const wrap = $('#mapWrap'), zb = $('#zoomBtn');
  const centre = () => {
    wrap.scrollLeft = Math.max(0, (wrap.scrollWidth - wrap.clientWidth) / 2);
    wrap.scrollTop = Math.max(0, (wrap.scrollHeight - wrap.clientHeight) / 2);
  };
  zb.onclick = () => {
    const on = wrap.classList.toggle('zoom');
    zb.textContent = on ? 'تصغير الخريطة' : 'تكبير الخريطة';
    if (on) { centre(); setTimeout(centre, 60); setTimeout(centre, 240); }
    else { wrap.scrollLeft = 0; wrap.scrollTop = 0; }
  };
  const bindMap = () => {
    wrap.querySelectorAll('[data-t]').forEach(el => {
      el.onclick = ev => { ev.stopPropagation(); openSpark(el.dataset.t, el.dataset.a || ''); };
    });
  };
  fetch('map.svg').then(r => r.text()).then(svg => {
    wrap.innerHTML = svg;
    const s = wrap.querySelector('svg');
    if (s) { s.removeAttribute('width'); s.removeAttribute('height'); }
    bindMap();
    if (wrap.classList.contains('zoom')) centre();
  }).catch(() => { wrap.innerHTML = '<img src="map.svg" alt="خريطة سورة البقرة">'; });
  $('#branchChips').onclick = e => {
    const sp = e.target.closest('[data-b]');
    if (!sp) return;
    const b = DATA.branches.find(x => x.id === +sp.dataset.b);
    if (b) openSpark(b.t, 'الآيات ' + ar(b.from) + ' – ' + ar(b.to));
  };
}

function renderSections() {
  setBar('شرح السورة', 'المقاطع واللمسات البيانية');
  const rows = DATA.topics.map((t, i) => `<div class="sec" style="--c:${DATA.branches[i] ? DATA.branches[i].color : '#ea8fae'}">
      <div class="sec-top"><b>${t.t}</b><small>${t.a}</small></div>
      <p>${t.l}</p>
    </div>`).join('');
  const chips = arr => arr.map(x => '<span class="chip">' + x.t + ' <i style="font-style:normal;color:#c2557f">' + x.a + '</i></span>').join('');
  $('#view').innerHTML = `
  <div class="card"><h3>أعلام السورة</h3><div style="display:flex;flex-wrap:wrap;gap:6px">${chips(DATA.marks)}</div></div>
  <div class="card"><h3>أمثال السورة</h3><div style="display:flex;flex-wrap:wrap;gap:6px">${chips(DATA.mathal)}</div></div>
  <div class="card"><h3>المقاطع واللمسات البيانية</h3>${rows}</div>
  ${nav('#/sections')}`;
  $$('.sec').forEach(el => {
    const top = $('.sec-top', el);
    if (top) top.onclick = () => openSpark($('b', top).textContent, $('small', top).textContent);
  });
}

function route() {
  const h = location.hash.replace(/^#\/?/, '');
  window.scrollTo(0, 0);
  if (!DATA) return;
  if (h === 'track') return renderTrack();
  if (h === 'map') return renderMap();
  if (h === 'sections') return renderSections();
  return renderHome();
}
window.addEventListener('hashchange', route);
fetch('data.json').then(r => r.json()).then(d => { DATA = d; route(); });
