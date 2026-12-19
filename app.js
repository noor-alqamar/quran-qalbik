/* إلى هناء… القرآن قلبك */
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

const RULES = {
  ham_wasl:                  { name: 'همزة وصل',        desc: 'تُنطق في الابتداء بها وتُسقَط في الوصل.', group: 'اللام وهمزة الوصل', color: 'var(--tj-ham_wasl)', ex: 'ٱللَّه' , short: 'وصل' },
  laam_shamsiyah:            { name: 'لام شمسية',        desc: 'لام لا تُنطق، والحرف بعدها مشدَّد.', group: 'اللام وهمزة الوصل', color: 'var(--tj-laam_shamsiyah)', ex: 'ٱلرَّحْمَٰن' , short: 'شمسية' },
  madda_normal:              { name: 'مدّ طبيعي',        desc: 'مدّ بمقدار حركتين.', group: 'المدود', color: 'var(--tj-madda_normal)', ex: 'قَالَ' , short: 'مدّ' },
  madda_permissible:         { name: 'مدّ جائز',         desc: 'مدّ يجوز فيه حركتان أو أربع أو خمس.', group: 'المدود', color: 'var(--tj-madda_permissible)', ex: 'الرَّحِيمِ' , short: 'مدّ جائز' },
  madda_obligatory_mottasel: { name: 'مدّ متصل',         desc: 'حرف المدّ بعده همزة في الكلمة نفسها، واجب أربع أو خمس حركات.', group: 'المدود', color: 'var(--tj-madda_obligatory_mottasel)', ex: 'جَآءَ' , short: 'متصل' },
  madda_obligatory_monfasel: { name: 'مدّ منفصل',        desc: 'حرف المدّ في آخر الكلمة والهمزة في أول الكلمة التالية، جائز أربع أو خمس حركات.', group: 'المدود', color: 'var(--tj-madda_obligatory_monfasel)', ex: 'بِمَآ أُنزِلَ' , short: 'منفصل' },
  madda_necessary:           { name: 'مدّ لازم',         desc: 'مدّ واجب بمقدار ست حركات لوجود السكون أو الشدّة بعد حرف المدّ.', group: 'المدود', color: 'var(--tj-madda_necessary)', ex: 'الٓمٓ' , short: 'لازم' },
  qalaqah:                   { name: 'قلقلة',            desc: 'اضطراب الصوت عند سكون أحد حروف: ق ط ب ج د.', group: 'القلقلة', color: 'var(--tj-qalaqah)', ex: 'يَقْطَعُونَ' , short: 'قلقلة' },
  ikhafa:                    { name: 'إخفاء',            desc: 'إخفاء النون الساكنة أو التنوين بغنة عند حروف الإخفاء.', group: 'النون الساكنة والتنوين', color: 'var(--tj-ikhafa)', ex: 'أَنفُسَهُم' , short: 'إخفاء' },
  ikhafa_shafawi:            { name: 'إخفاء شفوي',       desc: 'إخفاء الميم الساكنة بغنة عند الباء.', group: 'الميم الساكنة', color: 'var(--tj-ikhafa_shafawi)', ex: 'تَرْمِيهِم بِحِجَارَةٍ' , short: 'إخفاء شفوي' },
  idgham_ghunnah:            { name: 'إدغام بغنة',       desc: 'إدغام النون الساكنة أو التنوين بغنة في: ي ن م و.', group: 'النون الساكنة والتنوين', color: 'var(--tj-idgham_ghunnah)', ex: 'مَن يَعْمَلْ' , short: 'إدغام' },
  idgham_wo_ghunnah:         { name: 'إدغام بغير غنة',   desc: 'إدغام النون الساكنة أو التنوين بغير غنة في: ل ر.', group: 'النون الساكنة والتنوين', color: 'var(--tj-idgham_wo_ghunnah)', ex: 'مِن رَّبِّهِمْ' , short: 'إدغام' },
  idgham_shafawi:            { name: 'إدغام شفوي',       desc: 'إدغام الميم الساكنة في الميم.', group: 'الميم الساكنة', color: 'var(--tj-idgham_shafawi)', ex: 'لَهُم مَّا' , short: 'إدغام شفوي' },
  idgham_mutajanisayn:       { name: 'إدغام متجانسين',   desc: 'إدغام حرفين اتحدا مخرجًا واختلفا صفة.', group: 'إدغام المتماثلين والمتجانسين', color: 'var(--tj-idgham_mutajanisayn)', ex: 'قَد تَّبَيَّنَ' , short: 'تجانس' },
  idgham_mutaqaribayn:       { name: 'إدغام متقاربين',   desc: 'إدغام حرفين تقاربا مخرجًا وصفة.', group: 'إدغام المتماثلين والمتجانسين', color: 'var(--tj-idgham_mutaqaribayn)', ex: 'قُل رَّبِّ' , short: 'تقارب' },
  iqlab:                     { name: 'إقلاب',            desc: 'قلب النون الساكنة أو التنوين ميمًا عند الباء بغنة.', group: 'النون الساكنة والتنوين', color: 'var(--tj-iqlab)', ex: 'مِن بَعْدِ' , short: 'إقلاب' },
  ghunnah:                   { name: 'غنة',              desc: 'غنة بمقدار حركتين في النون والميم المشدَّدتين.', group: 'النون الساكنة والتنوين', color: 'var(--tj-ghunnah)', ex: 'إِنَّ' , short: 'غنّة' },
  slnt:                      { name: 'حرف لا يُنطق',      desc: 'حرف يُكتب في الرسم ولا يُنطق.', group: 'ما لا يُنطق', color: 'var(--tj-slnt)', ex: 'أَنَا۠' , short: 'لا يُنطق' },
};

const RULE_GROUPS = ['المدود', 'النون الساكنة والتنوين', 'الميم الساكنة', 'القلقلة', 'اللام وهمزة الوصل', 'إدغام المتماثلين والمتجانسين', 'ما لا يُنطق'];

const TAFSIRS = [
  { id: 16, name: 'التفسير الميسر',     short: 'الميسر' },
  { id: 91, name: 'تفسير السعدي',       short: 'السعدي' },
  { id: 14, name: 'تفسير ابن كثير',     short: 'ابن كثير' },
  { id: 15, name: 'جامع البيان — الطبري', short: 'الطبري' },
];

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/\d/g, d => AR_DIGITS[+d]);

const store = {
  get(k, d) { try { const v = localStorage.getItem('hq_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('hq_' + k, JSON.stringify(v)); } catch (e) {} },
};

const state = {
  chapters: [],
  surah: null,
  labels: store.get('labels', true),
  scale: store.get('scale', 1),
  tafsirId: store.get('tafsir', 16),
  audioQueue: [],
  audioIdx: 0,
  playingSurah: null,
};

const cache = new Map();
function loadJSON(path) {
  if (!cache.has(path)) {
    cache.set(path, fetch(path).then(r => { if (!r.ok) throw new Error('load ' + path); return r.json(); }));
  }
  return cache.get(path);
}

/* ---------------- chrome ---------------- */
function setBar(title, sub, tools = [], back = null) {
  $('#barTitle').textContent = title;
  $('#barSub').textContent = sub || '';
  const backBtn = $('#backBtn');
  backBtn.hidden = back === null;
  backBtn.onclick = back ? () => { location.hash = back; } : null;
  const bar = $('#barTools');
  bar.innerHTML = '';
  tools.forEach(t => {
    if (t.html) { bar.insertAdjacentHTML('beforeend', t.html); return; }
    const b = document.createElement('button');
    b.className = 'chip' + (t.on ? ' on' : '');
    b.textContent = t.label;
    b.onclick = t.onClick;
    if (t.title) b.title = t.title;
    bar.appendChild(b);
  });
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

function openSheet(html) {
  $('#sheetBody').innerHTML = html;
  $('#sheetWrap').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  $('#sheetWrap').hidden = true;
  document.body.style.overflow = '';
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeSheet();
});

/* ---------------- home ---------------- */
async function renderHome() {
  const chapters = await getChapters();
  const last = store.get('last', null);
  setBar('إلى هناء… القرآن قلبك', 'هدية من مراد الجاسم', []);

  const cards = [
    { ico: '﷽', t: 'المصحف', s: 'القرآن كاملًا وأحكام التجويد على كل كلمة', href: '#/read/1' },
    { ico: '❖', t: 'التفسير', s: 'أصح التفاسير: الميسر، السعدي، ابن كثير، الطبري', href: '#/tafsir/1' },
    { ico: '◈', t: 'مخطط السورة', s: 'خريطة موضوعات السورة ومقاطعها للمراجعة والحفظ', href: '#/map/2' },
    { ico: '✦', t: 'أحكام التجويد', s: 'شرح مختصر لكل حكم مع لونه', href: '#/rules' },
    { ico: '☾', t: 'متابعة القراءة', s: last ? `${chapters[last.s - 1].name} — الآية ${ar(last.a)}` : 'ابدئي من الفاتحة', href: last ? `#/read/${last.s}/${last.a}` : '#/read/1' },
  ];

  const list = chapters.map(c => `
    <button class="surah" data-go="#/read/${c.n}">
      <span class="num">${ar(c.n)}</span>
      <span class="nm"><b>سورة ${c.name}</b><small>${c.place} · ${ar(c.ayat)} آية</small></span>
      <span class="go">›</span>
    </button>`).join('');

  $('#view').innerHTML = `
    <section class="hero">
      <div class="crescent-sm">☾</div>
      <h2>القرآن قلبك</h2>
      <p class="to">إلى هناء الجاسم</p>
      <p class="verse">﴿ وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ ﴾</p>
      <p class="src">الإسراء ٨٢</p>
    </section>
    <div class="cards">
      ${cards.map(c => `<button class="card" data-go="${c.href}">
        <span class="ico">${c.ico}</span><b>${c.t}</b><span>${c.s}</span><span class="arrow">›</span></button>`).join('')}
    </div>
    <div class="section-title"><h3>سور القرآن</h3><small>${ar(114)} سورة</small></div>
    <div class="search"><span class="mag">⌕</span><input id="surahFilter" placeholder="ابحثي عن سورة…" autocomplete="off"></div>
    <div class="surah-list" id="surahList">${list}</div>`;

  const input = $('#surahFilter');
  input.addEventListener('input', () => {
    const q = input.value.trim();
    $$('#surahList .surah').forEach(el => {
      el.style.display = !q || el.textContent.includes(q) || el.textContent.includes(ar(q)) ? '' : 'none';
    });
  });
}

/* ---------------- reading ---------------- */
async function getHikayat(n) {
  const all = await loadJSON('data/hikayat.json');
  return all[String(n)] || '';
}

async function getChapters() {
  if (!state.chapters.length) state.chapters = await loadJSON('data/chapters.json');
  return state.chapters;
}

function wordLabel(keys) {
  return keys.filter(k => RULES[k]).map(k => `<i style="color:${RULES[k].color}">${RULES[k].short}</i>`).join('<b>·</b>');
}

async function renderRead(n, ayah) {
  const chapters = await getChapters();
  const c = chapters[n - 1];
  if (!c) { location.hash = '#/'; return; }
  const data = await loadJSON(`data/quran/${n}.json`);
  state.surah = n;
  const labelsOn = state.labels;
  document.body.classList.toggle('labels', labelsOn);

  setBar(`سورة ${c.name}`, `${c.place} · ${ar(c.ayat)} آية`, [
    { label: labelsOn ? 'الأحكام ✓' : 'الأحكام', on: labelsOn, title: 'إظهار حكم التجويد على كل كلمة', onClick: () => { state.labels = !state.labels; store.set('labels', state.labels); renderRead(n); } },
    { label: 'أ+', title: 'تكبير الخط', onClick: () => { state.scale = Math.min(1.6, +(state.scale + 0.1).toFixed(2)); store.set('scale', state.scale); document.documentElement.style.setProperty('--scale', state.scale); } },
    { label: 'أ-', title: 'تصغير الخط', onClick: () => { state.scale = Math.max(0.75, +(state.scale - 0.1).toFixed(2)); store.set('scale', state.scale); document.documentElement.style.setProperty('--scale', state.scale); } },
    { label: '🔊', title: 'تشغيل السورة', onClick: () => playSurah(n) },
  ], '#/');

  const verses = data.verses.map(v => {
    const words = v.w.map((w, i) => {
      const label = wordLabel(w.r);
      return `<span class="w" data-i="${i}"><span class="rl">${label}</span>${w.h}</span>`;
    }).join(' ');
    const a = +v.k.split(':')[1];
    return `<div class="ayah" id="a-${a}" data-ayah="${a}" data-id="${v.id}">
      <div class="ayah-text">${words} <span class="ayah-num" data-taf="${a}">${ar(a)}</span></div>
      <div class="ayah-tools">
        <button data-play="${v.id}" data-ayah="${a}">▷ تلاوة</button>
        <button data-taf="${a}">❖ تفسير</button>
        <span class="sep"></span>
        <button data-copy="${a}">⧉ نسخ</button>
      </div>
    </div>`;
  }).join('');

  $('#view').innerHTML = `
    <div class="surah-head">
      <h2>سورة ${c.name}</h2>
      <div class="meta">${c.place} · ${ar(c.ayat)} آية</div>
      <button class="story-btn" id="storyBtn">❖ حكاية السورة</button>
    </div>
    ${n !== 1 && n !== 9 ? '<div class="bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>' : ''}
    <div class="legend" id="legend">${legendChips()}</div>
    <div id="ayat">${verses}</div>`;

  $('#view').onclick = e => {
    const taf = e.target.closest('[data-taf]');
    if (taf) { openAyahTafsir(n, +taf.dataset.taf); return; }
    const play = e.target.closest('[data-play]');
    if (play) { playAyah(+play.dataset.play, +play.dataset.ayah, n); return; }
    const copy = e.target.closest('[data-copy]');
    if (copy) { copyAyah(n, +copy.dataset.copy); return; }
    if (e.target.closest('.legend')) { location.hash = '#/rules'; return; }
    const word = e.target.closest('.w');
    if (word) { openWordSheet(n, word); return; }
  };

  const sb = document.getElementById('storyBtn');
  if (sb) sb.onclick = () => openStory(n);
  if (ayah) {
    const t = document.getElementById('a-' + ayah);
    if (t) setTimeout(() => t.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
  }
  store.set('last', { s: n, a: ayah || 1 });
  observeAyahs(n);
}

let observer = null;
function observeAyahs(n) {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    const vis = entries.filter(e => e.isIntersecting).map(e => +e.target.dataset.ayah);
    if (vis.length) {
      const last = store.get('last', { s: n, a: 1 });
      if (last.s === n) store.set('last', { s: n, a: Math.min(...vis) });
    }
  }, { threshold: 0.6 });
  $$('.ayah').forEach(el => observer.observe(el));
}

async function openStory(n) {
  const chapters = await getChapters();
  const c = chapters[n - 1];
  openSheet(`<h3>حكاية سورة ${c.name}</h3><div class="empty">جارٍ التحميل…</div>`);
  const story = await getHikayat(n);
  openSheet(`
    <h3>حكاية سورة ${c.name}</h3>
    <p class="story-sub">${c.place} · ${ar(c.ayat)} آية</p>
    <div class="story-body">${escapeHtml(story)}</div>
    <button class="story-btn listen" data-story-listen>🎧 اسمعي الحكاية</button>
    <p class="story-foot">حكاية مختصرة من تفسير السعدي والميسر. وتحت كل آية في قسم التفسير نصها الأصلي كاملًا.</p>
  `);
}

function openWordSheet(n, wordEl) {
  const clone = wordEl.cloneNode(true);
  const rl = clone.querySelector('.rl');
  if (rl) rl.remove();
  const html = clone.innerHTML;
  const keys = Array.from(new Set(Array.from(clone.querySelectorAll('.tj'))
    .map(sp => sp.className.split(' ').find(c => c !== 'tj'))
    .filter(k => k && RULES[k])));
  const ayahEl = wordEl.closest('.ayah');
  const ayahNo = ayahEl ? +ayahEl.dataset.ayah : null;
  const chap = state.chapters[n - 1];
  const plain = chap ? `سورة ${chap.name}${ayahNo ? ' — الآية ' + ar(ayahNo) : ''}` : '';
  const rows = keys.length ? keys.map(k => {
    const r = RULES[k];
    return `<div class="rline"><span class="dot" style="background:${r.color};color:${r.color}"></span>
      <div><b>${r.name}</b><span>${r.desc}</span></div></div>`;
  }).join('') : `<div class="empty">لا يوجد حكم تجويد خاص بهذه الكلمة، تُقرأ على أصلها.</div>`;

  openSheet(`
    <h3>حكم الكلمة</h3>
    <div class="word-big">${html}</div>
    <p class="sub">${plain}</p>
    ${rows}
    <div style="height:10px"></div>
  `);
}

async function openAyahTafsir(n, a) {
  const chapters = await getChapters();
  const c = chapters[n - 1];
  const key = `${n}:${a}`;
  openSheet(`<h3>تفسير الآية ${ar(a)} من سورة ${c.name}</h3><div class="empty">جارٍ التحميل…</div>`);
  const [q, st] = await Promise.all([loadJSON(`data/quran/${n}.json`), loadJSON(`data/story/${n}.json`).catch(() => ({}))]);
  const v = q.verses.find(x => x.k === key);
  const ayahHtml = v ? v.w.map(w => w.h).join(' ') : '';
  const chips = TAFSIRS.map(t => `<button class="chip${t.id === state.tafsirId ? ' on' : ''}" data-tid="${t.id}">${t.short}</button>`).join('');

  const body = `
    <h3>تفسير الآية ${ar(a)} — سورة ${c.name}</h3>
    <div class="ayah-quote">${ayahHtml} <span class="ayah-num">${ar(a)}</span></div>
    <div class="chips" style="margin-bottom:14px">${chips}</div>
    <div id="tafBody"><div class="empty">جارٍ التحميل…</div></div>`;
  openSheet(body);

  const paint = async (tid) => {
    state.tafsirId = tid; store.set('tafsir', tid);
    $$('#sheetBody .chip[data-tid]').forEach(b => b.classList.toggle('on', +b.dataset.tid === tid));
    const t = await loadJSON(`data/tafsir/${tid}/${n}.json`);
    const info = TAFSIRS.find(x => x.id === tid);
    const txt = t[key] || 'لم يرد نص لهذه الآية في هذا التفسير.';
    $('#tafBody').innerHTML = storyBlock(st && st[key]) + `<div class="src">${info.name}</div><div class="tx-block">${escapeHtml(txt)}</div>`;
  };
  $('#sheetBody').onclick = e => {
    const chip = e.target.closest('[data-tid]');
    if (chip) paint(+chip.dataset.tid);
  };
  paint(state.tafsirId);
}

function legendChips() {
  const all = `<button class="lchip more">كل الأحكام ›</button>`;
  return all + Object.keys(RULES).map(k => {
    const r = RULES[k];
    return `<button class="lchip" data-rule="${k}"><span class="dot" style="background:${r.color};color:${r.color}"></span>${r.name}</button>`;
  }).join('');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}

async function copyAyah(n, a) {
  const q = await loadJSON(`data/quran/${n}.json`);
  const v = q.verses.find(x => x.k === `${n}:${a}`);
  if (!v) return;
  const tmp = document.createElement('div');
  tmp.innerHTML = v.w.map(w => w.h).join(' ');
  const text = `${tmp.textContent} ﴿${ar(a)}﴾`;
  try { await navigator.clipboard.writeText(text); toast('تم نسخ الآية'); }
  catch (e) { toast('تعذّر النسخ'); }
}

/* ---------------- audio ---------------- */
const player = () => document.getElementById('player');

function playAyah(id, a, n) {
  const p = player();
  p.src = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${id}.mp3`;
  p.play().catch(() => toast('تعذّر التشغيل'));
  $$('.ayah').forEach(el => el.classList.remove('playing'));
  const cur = document.getElementById('a-' + a);
  if (cur) cur.classList.add('playing');
  state.playingSurah = n;
  p.onended = () => {
    if (!state.audioQueue.length) { $$('.ayah').forEach(el => el.classList.remove('playing')); return; }
    const nxt = state.audioQueue.shift();
    playAyah(nxt.id, nxt.a, n);
  };
}

async function playSurah(n) {
  const q = await loadJSON(`data/quran/${n}.json`);
  state.audioQueue = q.verses.map(v => ({ id: v.id, a: +v.k.split(':')[1] }));
  const first = state.audioQueue.shift();
  toast('تشغيل السورة');
  playAyah(first.id, first.a, n);
}

/* ---------------- tafsir screen ---------------- */
async function renderTafsir(n) {
  const chapters = await getChapters();
  n = n || state.lastTafsir || 1;
  state.lastTafsir = n;
  const c = chapters[n - 1];
  setBar('قسم التفسير', `سورة ${c.name}`, [], '#/');

  const options = chapters.map(x => `<option value="${x.n}"${x.n === n ? ' selected' : ''}>سورة ${x.name}</option>`).join('');
  const chips = TAFSIRS.map(t => `<button class="chip${t.id === state.tafsirId ? ' on' : ''}" data-tid="${t.id}">${t.short}</button>`).join('');

  $('#view').innerHTML = `
    <div class="tafsir-bar">
      <div class="surah-pick"><select id="surahPick">${options}</select></div>
      <div class="chips" id="tafChips">${chips}</div>
    </div>
    <section class="story" id="storyCard">
      <div class="story-head"><span class="ico">❖</span><h3>حكاية سورة ${c.name}</h3></div>
      <button class="story-btn listen" data-story-listen>🎧 اسمعي الحكاية</button>
      <div class="story-body" id="storyBody">جارٍ التحميل…</div>
      <p class="story-foot">الحكاية تحكي الموقف وما قيل في الآيات، من تفسير السعدي والميسر. وتحت كل آية تجدين نص تفسيرها كاملًا كما هو.</p>
    </section>
    <p class="tafsir-note">اختاري التفسير: <b>الميسر</b> أيسرها وأوضحها وأكثرها اعتمادًا، ومعه السعدي وابن كثير والطبري من أصحّ ما كُتب في التفسير.</p>
    <div id="tafList"><div class="empty">جارٍ التحميل…</div></div>`;
  getHikayat(n).then(txt => { const b = $('#storyBody'); if (b) b.textContent = txt; });

  $('#surahPick').onchange = e => { location.hash = `#/tafsir/${e.target.value}`; };
  $('#tafChips').onclick = e => {
    const chip = e.target.closest('[data-tid]');
    if (!chip) return;
    state.tafsirId = +chip.dataset.tid; store.set('tafsir', state.tafsirId);
    $$('#tafChips .chip').forEach(b => b.classList.toggle('on', b === chip));
    paintTafsir(n);
  };
  paintTafsir(n);
}

async function paintTafsir(n) {
  const [q, t, st] = await Promise.all([
    loadJSON(`data/quran/${n}.json`),
    loadJSON(`data/tafsir/${state.tafsirId}/${n}.json`),
    loadJSON(`data/story/${n}.json`).catch(() => ({}))
  ]);
  const info = TAFSIRS.find(x => x.id === state.tafsirId);
  $('#tafList').innerHTML = q.verses.map(v => {
    const a = +v.k.split(':')[1];
    const ay = v.w.map(w => w.h).join(' ');
    const txt = t[v.k] || 'لم يرد نص لهذه الآية في هذا التفسير.';
    return `<div class="tafsir-ayah" id="t-${a}">
      <div class="ay">${ay} <span class="ayah-num">${ar(a)}</span></div>
      ${storyBlock(st && st[v.k])}
      <div class="src">${info.name}</div>
      <div class="tx">${escapeHtml(txt)}</div>
    </div>`;
  }).join('');
}

/* ---------------- rules ---------------- */
function renderRules() {
  setBar('أحكام التجويد', 'شرح مختصر وألوان الأحكام', [], '#/');
  const groups = RULE_GROUPS.map(g => {
    const items = Object.entries(RULES).filter(([, r]) => r.group === g);
    if (!items.length) return '';
    return `<div class="rule-group"><h3>${g}</h3>${items.map(([, r]) => `
      <div class="rule">
        <span class="dot" style="background:${r.color};color:${r.color}"></span>
        <div class="txt"><b>${r.name}</b><span>${r.desc}</span><div class="ex">${r.ex}</div></div>
      </div>`).join('')}</div>`;
  }).join('');
  $('#view').innerHTML = `<p class="tafsir-note">في المصحف تُلوَّن الحروف بحسب حكمها، ويمكن إظهار اسم الحكم فوق كل كلمة من زر «الأحكام» أعلى الصفحة، والضغط على أي كلمة يعرض حكمها.</p>${groups}`;
}

/* ---------------- surah mind map + memorisation ---------------- */
async function renderMap(n) {
  const chapters = await getChapters();
  const c = chapters[n - 1];
  setBar('مخطط السورة', `سورة ${c.name} · ${ar(c.ayat)} آية · ${c.place}`, [
    { label: 'التفسير', onClick: () => { location.hash = `#/tafsir/${n}`; } }
  ], '#/');
  const m = await loadJSON(`data/map/${n}.json`).catch(() => null);
  if (!m) { $('#view').innerHTML = `<div class="empty">مخطط سورة ${c.name} قيد الإعداد.</div>`; return; }

  const KEY = 'mem' + n;
  const mem = store.get(KEY, {});
  const total = m.quarters.length;
  const count = st => m.quarters.filter(q => mem[q.h + '-' + q.r] === st).length;

  const rows = [1, 2, 3, 4, 5].map(h => {
    const qs = m.quarters.filter(q => q.h === h);
    if (!qs.length) return '';
    return `<div class="hizb">
      <div class="hizb-lbl"><b>الحزب ${ar(h)}</b><small>حزب ${ar(h)}</small></div>
      <div class="hizb-cells">${qs.map(q => {
        const st = mem[q.h + '-' + q.r] || '';
        return `<div class="q" data-key="${q.h}-${q.r}" data-st="${st}">
          <div class="q-top"><span class="q-nm">الربع ${['الأول','الثاني','الثالث','الرابع'][q.r - 1]}</span><span class="q-rg">الآيات ${q.range}</span></div>
          <div class="q-states">
            <button data-set="mem" class="${st === 'mem' ? 'on' : ''}">متقن</button>
            <button data-set="rev" class="${st === 'rev' ? 'on' : ''}">مراجعة</button>
            <button data-set="no" class="${st === 'no' ? 'on' : ''}">لم يُحفظ</button>
          </div>
          <input class="q-note" data-note placeholder="ملاحظة…" value="${escapeHtml(mem['n' + q.h + '-' + q.r] || '')}">
        </div>`;
      }).join('')}</div></div>`;
  }).join('');

  const topics = m.topics.map(t => `<tr><td class="tt">${t.t}</td><td class="ta">${t.a}</td><td class="tl">${t.l}</td></tr>`).join('');
  const weeks = m.plan.weeks.map(w => `<tr><td>${w.days}</td><td>${w.hifz}</td><td>${w.rev}</td></tr>`).join('');
  const tags = arr => arr.map(x => `<span class="map-sub">${x.t}${x.a ? `<i>${x.a}</i>` : ''}</span>`).join('');

  $('#view').innerHTML = `
  <section class="mblock">
    <h3 class="mtitle">الخريطة الذهنية</h3>
    <div class="map-scroll"><img class="map-img" src="data/map/${n}.svg" alt="خريطة سورة ${c.name}"></div>
    <a class="map-open" href="data/map/${n}.svg" target="_blank">افتحيها بحجم كامل ↗</a>
  </section>

  <section class="mblock">
    <h3 class="mtitle">لوحة الحفظ <small id="memStat">${ar(count('mem'))} من ${ar(total)} متقن</small></h3>
    <div class="mem-bar"><i style="width:${Math.round(count('mem') / total * 100)}%"></i></div>
    <div class="mem-legend"><span class="lg mem">متقن ${ar(count('mem'))}</span><span class="lg rev">مراجعة ${ar(count('rev'))}</span><span class="lg no">لم يُحفظ ${ar(count('no'))}</span></div>
    <div id="memGrid">${rows}</div>
  </section>

  <section class="mblock">
    <h3 class="mtitle">جدول الموضوعات واللمسات البيانية</h3>
    <div class="tbl-wrap"><table class="mtbl"><thead><tr><th>الموضوع</th><th>الآية</th><th>اللمسة البيانية</th></tr></thead><tbody>${topics}</tbody></table></div>
  </section>

  <section class="mblock">
    <h3 class="mtitle">خطة الحفظ <small>${ar(m.plan.days)} يومًا · ${ar(m.plan.perWeek)} آية في الأسبوع</small></h3>
    <div class="tbl-wrap"><table class="mtbl plan"><thead><tr><th>الأيام</th><th>مقدار الحفظ</th><th>المراجعة</th></tr></thead><tbody>${weeks}</tbody></table></div>
    <div class="daily">${m.plan.daily.map((d, i) => `<div class="step"><b>${ar(i + 1)}</b><span>${d}</span></div>`).join('')}</div>
  </section>

  <section class="mblock">
    <h3 class="mtitle">أعلام السورة</h3><div class="map-subs">${tags(m.marks)}</div>
    <h3 class="mtitle" style="margin-top:16px">أمثال السورة</h3><div class="map-subs">${tags(m.mathal)}</div>
    <h3 class="mtitle" style="margin-top:16px">أرقام في السورة</h3>
    <ul class="nums">${m.numbers.map(x => `<li><b>${x.t}</b> — ${x.s}</li>`).join('')}</ul>
    <h3 class="mtitle" style="margin-top:16px">كيف تحفظينها؟</h3>
    <ol class="nums">${m.tips.map(t => `<li>${t}</li>`).join('')}</ol>
  </section>`;

  const grid = $('#memGrid');
  const save = () => store.set(KEY, mem);
  const refresh = () => {
    $('#memStat').textContent = `${ar(count('mem'))} من ${ar(total)} متقن`;
    const bar = document.querySelector('.mem-bar i');
    if (bar) bar.style.width = Math.round(count('mem') / total * 100) + '%';
    $$('.mem-legend .lg').forEach(el => {
      if (el.classList.contains('mem')) el.textContent = `متقن ${ar(count('mem'))}`;
      if (el.classList.contains('rev')) el.textContent = `مراجعة ${ar(count('rev'))}`;
      if (el.classList.contains('no')) el.textContent = `لم يُحفظ ${ar(count('no'))}`;
    });
  };
  grid.addEventListener('click', e => {
    const b = e.target.closest('[data-set]');
    if (!b) return;
    const cell = b.closest('.q');
    const key = cell.dataset.key;
    const val = b.dataset.set;
    const cur = mem[key] === val ? '' : val;
    if (cur) mem[key] = cur; else delete mem[key];
    cell.dataset.st = cur;
    $$('[data-set]', cell).forEach(x => x.classList.toggle('on', x.dataset.set === cur));
    save(); refresh();
  });
  grid.addEventListener('input', e => {
    const inp = e.target.closest('[data-note]');
    if (!inp) return;
    const key = 'n' + inp.closest('.q').dataset.key;
    if (inp.value.trim()) mem[key] = inp.value; else delete mem[key];
    save();
  });
}

/* ---------------- router ---------------- */
function storyBlock(txt) {
  if (!txt) return '';
  return `<div class="ayah-story">
      <div class="story-label">❖ حكاية الآية</div>
      <div class="story-body">${escapeHtml(txt)}</div>
      <button class="story-btn listen" data-story-listen>🎧 اسمعي الحكاية</button>
    </div>`;
}

/* ---------------- story read-aloud ---------------- */
let speakBtn = null;
function stopStory() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (speakBtn) { speakBtn.textContent = '🎧 اسمعي الحكاية'; speakBtn.classList.remove('playing'); speakBtn = null; }
}
function arVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter(v => /^ar/i.test(v.lang));
}
function speakStory(btn, text) {
  if (!('speechSynthesis' in window)) { toast('هذا الجهاز لا يدعم القراءة الصوتية'); return; }
  if (speakBtn === btn) { stopStory(); return; }
  stopStory();
  const u = new SpeechSynthesisUtterance(text);
  const vs = arVoices();
  const pick = vs.find(v => /ar[-_]SA/i.test(v.lang)) || vs[0];
  if (pick) u.voice = pick;
  u.lang = pick ? pick.lang : 'ar-SA';
  u.rate = 0.92;
  u.onend = stopStory;
  u.onerror = stopStory;
  speakBtn = btn;
  btn.textContent = '⏸ أوقفي القراءة';
  btn.classList.add('playing');
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) {
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-story-listen]');
  if (!b) return;
  const host = b.parentElement;
  const body = host && host.querySelector('.story-body');
  if (body) speakStory(b, body.textContent.trim());
});

async function route() {
  closeSheet();
  stopStory();
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  window.scrollTo({ top: 0 });
  try {
    if (!parts.length) return renderHome();
    if (parts[0] === 'read') return renderRead(+parts[1] || 1, parts[2] ? +parts[2] : null);
    if (parts[0] === 'tafsir') return renderTafsir(+parts[1] || null);
    if (parts[0] === 'rules') return renderRules();
    if (parts[0] === 'map') return renderMap(+parts[1] || 2);
    return renderHome();
  } catch (err) {
    $('#view').innerHTML = `<div class="empty">تعذّر تحميل الصفحة. تأكدي من الاتصال ثم أعيدي المحاولة.</div>`;
  }
}

document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) { location.hash = go.dataset.go; }
});

window.addEventListener('hashchange', route);

/* ---------------- boot ---------------- */
(function boot() {
  document.documentElement.style.setProperty('--scale', state.scale);
  document.body.classList.toggle('labels', state.labels);
  const splash = $('#splash');
  const seen = store.get('seenSplash', false) || /(\?|&)nosplash/.test(location.search);
  if (seen) splash.classList.add('hide');
  $('#splashBtn').onclick = () => { splash.classList.add('hide'); store.set('seenSplash', true); };
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  route();
})();
