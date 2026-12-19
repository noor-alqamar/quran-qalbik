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
  t.style.cssText = 'position:fixed;bottom:84px;left:50%;transform:translateX(-50%);background:rgba(232,184,75,.95);color:#3b2f14;padding:9px 16px;border-radius:99px;font-size:.8rem;z-index:40';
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
  openSheet('<div class="dua"><div class="lamp">🏮</div><b>' + d.h + '</b><p>' + d.b + '</p><div class="ayah">' + d.a + '</div><div style="font-size:.72rem;color:#8b8299;margin-top:6px">' + d.r + '</div><button class="btn" style="margin-top:16px" data-close>تمام</button></div>');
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
  const r = 48, c = 2 * Math.PI * r, off = c * (1 - pct() / 100);
  return `<div class="ring"><svg width="112" height="112" viewBox="0 0 112 112">
    <circle cx="56" cy="56" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="9"/>
    <circle cx="56" cy="56" r="${r}" fill="none" stroke="url(#g1)" stroke-width="9" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
    <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ec46b"/><stop offset="1" stop-color="#c9922b"/></linearGradient></defs>
  </svg><div class="pct">${ar(pct())}٪</div></div>`;
}

function renderHome() {
  setBar('حِفظ البقرة', 'إلى هناء… خطوة كل يوم');
  const nx = nextAyah();
  $('#view').innerHTML = `
  <div class="deco"><span>☾</span><span>✿</span><span>🏮</span></div>
  <section class="hero">${ringHTML()}
    <div class="hero-txt"><b>${ar(memCount())} من ${ar(TOTAL)} آية متقنة</b>
      <span>${nx ? 'التالية لك: الآية ' + ar(nx) + ' — باقي ' + ar(TOTAL - memCount()) + ' آية' : 'تمّت السورة كاملة، تقبّل الله 🤍'}</span>
      ${nx ? `<a href="../#/read/2/${nx}" style="display:inline-block;margin-top:8px;font-size:.74rem;color:#7b68d8;text-decoration:none">اقرئي الآية التالية في المصحف ↗</a>` : ''}
    </div>
  </section>
  <div class="grid2">
    <div class="stat g"><b>${ar(countOf('mem'))}</b><span>متقن</span></div>
    <div class="stat y"><b>${ar(countOf('rev'))}</b><span>يحتاج مراجعة</span></div>
    <div class="stat r"><b>${ar(countOf('no'))}</b><span>لم يُحفظ</span></div>
    <div class="stat"><b>${ar(TOTAL - memCount() - countOf('rev') - countOf('no'))}</b><span>لم يُسجّل</span></div>
  </div>
  <div class="rose">حِفظٌ يُثبَّت… لا حِفظٌ يُبدأ</div>
  <div class="card">
    <h3>سجّلي حفظك <small>من آية إلى آية</small></h3>
    <button class="btn" id="markBtn">✎ سجّلي ما حفظتِه الآن</button>
    <p class="hint">تختارين من آية كذا لآية كذا، وتحدّدين: متقن أو يحتاج مراجعة. والتطبيق يحسب النسبة والباقي.</p>
  </div>
  <div class="card">
    <h3>خريطة السورة <small>١٠ مقاطع · ٥٨ موضوعًا</small></h3>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${DATA.branches.map(b => `<span style="font-size:.7rem;padding:4px 9px;border-radius:99px;background:#fdf3e6;border:1px solid ${b.color}55;color:#5b5470">${ar(b.id)}. ${b.t}</span>`).join('')}</div>
    <button class="btn ghost" data-go="#/map">افتحي الخريطة الذهنية</button>
  </div>
  <div class="card">
    <h3>خطة الحفظ <small>${ar(DATA.plan.days)} يومًا · ${ar(DATA.plan.perWeek)} آية/أسبوع</small></h3>
    ${DATA.plan.daily.map((d, i) => '<div style="display:flex;gap:8px;align-items:center;font-size:.78rem;color:#5b5470;margin-bottom:6px"><b style="flex:0 0 20px;height:20px;border-radius:50%;display:grid;place-items:center;background:rgba(232,184,75,.18);color:#a97a1f;font-size:.66rem">' + ar(i + 1) + '</b><span>' + d + '</span></div>').join('')}
  </div>
  ${nav('#/')}`;
  $('#markBtn').onclick = () => markSheet(nextAyah() || 1);
}

function markSheet(startAyah) {
  const from = startAyah || 1;
  const to = Math.min(TOTAL, from + 4);
  openSheet(`
    <h3 style="margin:0 0 12px;color:#a97a1f;font-size:1rem">تسجيل حفظ</h3>
    <div class="field"><label>من آية</label><input id="fromA" type="number" min="1" max="${TOTAL}" value="${from}"></div>
    <div class="field"><label>إلى آية</label><input id="toA" type="number" min="1" max="${TOTAL}" value="${to}"></div>
    <div class="row3" id="stateRow">
      <button data-st="mem" class="on">متقن</button>
      <button data-st="rev">مراجعة</button>
      <button data-st="no">لم يُحفظ</button>
    </div>
    <button class="btn" id="saveRange">احفظي التسجيل</button>
    <p class="hint">يمكنك تعديل أي وقت. كل آية تُحسب لوحدها في النسبة.</p>`);
  let st = 'mem';
  $('#stateRow').onclick = e => {
    const b = e.target.closest('[data-st]');
    if (!b) return;
    st = b.dataset.st;
    $$('#stateRow button').forEach(x => x.classList.toggle('on', x === b));
  };
  $('#saveRange').onclick = () => {
    let a = +$('#fromA').value, b = +$('#toA').value;
    if (!a || !b) return;
    if (a > b) { const t = a; a = b; b = t; }
    a = Math.max(1, a); b = Math.min(TOTAL, b);
    for (let i = a; i <= b; i++) S[i] = st;
    save(); closeSheet(); route();
    const p = pct();
    if (p >= 100) showDua(0); else if (p >= 75) showDua(3); else if (p >= 50) showDua(2); else if (p >= 25) showDua(1); else showDua(4);
  };
}

function renderTrack() {
  setBar('لوحة الحفظ', ar(memCount()) + ' متقن · ' + ar(countOf('rev')) + ' مراجعة');
  let cells = '';
  for (let i = 1; i <= TOTAL; i++) cells += '<i data-a="' + i + '" class="' + (S[i] || '') + '"></i>';
  const qs = DATA.quarters.map(q => {
    let done = 0;
    for (let i = q.from; i <= q.to; i++) if (S[i] === 'mem') done++;
    const p = Math.round(done / (q.to - q.from + 1) * 100);
    return `<div class="sec" style="--c:${p === 100 ? 'var(--green)' : p ? 'var(--gold)' : 'rgba(255,255,255,.15)'}">
      <div class="sec-top"><b>الربع ${['الأول', 'الثاني', 'الثالث', 'الرابع'][q.r - 1]} · الحزب ${ar(q.h)}</b><small>${q.range} · ${ar(p)}٪</small></div>
      <p style="margin:6px 0 0">${p === 100 ? '✓ متقن' : p ? 'قيد الحفظ' : 'لم يبدأ'}</p>
    </div>`;
  }).join('');
  $('#view').innerHTML = `
  <div class="card">
    <h3>خريطة الـ${ar(TOTAL)} آية</h3>
    <div class="heat" id="heat">${cells}</div>
    <div class="legend">
      <span><u style="background:var(--green)"></u>متقن ${ar(countOf('mem'))}</span>
      <span><u style="background:var(--gold)"></u>مراجعة ${ar(countOf('rev'))}</span>
      <span><u style="background:rgba(217,108,95,.65)"></u>لم يُحفظ ${ar(countOf('no'))}</span>
      <span><u style="background:rgba(255,255,255,.08)"></u>لم يُسجّل</span>
    </div>
    <p class="hint">اضغطي على أي مربّع لتسجيل مقطع يبدأ من هذه الآية.</p>
  </div>
  <div class="card"><h3>الأرباع <small>${ar(DATA.quarters.length)} ربعًا</small></h3>${qs}</div>
  <button class="btn" id="markBtn2" style="margin-bottom:14px">✎ تسجيل حفظ جديد</button>
  ${nav('#/track')}`;
  $('#heat').onclick = e => { const c = e.target.closest('i[data-a]'); if (c) markSheet(+c.dataset.a); };
  $('#markBtn2').onclick = () => markSheet(nextAyah() || 1);
}

function renderMap() {
  setBar('خريطة السورة', 'عشرة مقاطع · ٥٨ موضوعًا');
  $('#view').innerHTML = `
  <div class="card">
    <h3>الخريطة الذهنية</h3>
    <div class="map-wrap"><img src="map.svg" alt="خريطة سورة البقرة"></div>
    <a href="map.svg" target="_blank" style="display:inline-block;margin-top:10px;font-size:.75rem;color:#7b68d8">افتحيها بحجم كامل ↗</a>
  </div>
  ${nav('#/map')}`;
}

function renderSections() {
  setBar('شرح السورة', 'المقاطع واللمسات البيانية');
  const rows = DATA.topics.map((t, i) => `<div class="sec" style="--c:${DATA.branches[i] ? DATA.branches[i].color : '#c9922b'}">
      <div class="sec-top"><b>${t.t}</b><small>${t.a}</small></div>
      <p>${t.l}</p>
    </div>`).join('');
  const chips = arr => arr.map(x => '<span style="font-size:.72rem;padding:4px 9px;border-radius:99px;background:#fdf3e6;border:1px solid var(--line)">' + x.t + ' <i style="font-style:normal;color:#c9922b">' + x.a + '</i></span>').join('');
  $('#view').innerHTML = `
  <div class="card"><h3>أعلام السورة</h3><div style="display:flex;flex-wrap:wrap;gap:6px">${chips(DATA.marks)}</div></div>
  <div class="card"><h3>أمثال السورة</h3><div style="display:flex;flex-wrap:wrap;gap:6px">${chips(DATA.mathal)}</div></div>
  <div class="card"><h3>المقاطع واللمسات البيانية</h3>${rows}</div>
  ${nav('#/sections')}`;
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
