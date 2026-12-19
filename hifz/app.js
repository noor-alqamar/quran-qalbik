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
  <div class="filters" id="filters">${f.map(x => `<button data-f="${x[0]}" class="${trackFilter === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
  <div id="qlist">${cards}</div>
  <button class="btn" id="markBtn2" style="margin:4px 0 14px">✎ تسجيل حفظ جديد</button>
  ${nav('#/track')}`;
  $('#qlist').onclick = e => { const c = e.target.closest('.bead[data-a]'); if (c) markSheet(+c.dataset.a); };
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
    <h3>الخريطة الذهنية <small>دوسي تكبير أو كبّري بإصبعين</small></h3>
    <div class="branch-chips">${DATA.branches.map(b => `<span style="border-color:${b.color}77">${ar(b.id)}. ${b.t}</span>`).join('')}</div>
    <div class="map-wrap" id="mapWrap"><img id="mapImg" src="map.svg" alt="خريطة سورة البقرة"></div>
    <div class="map-actions">
      <button class="btn ghost" id="zoomBtn">تكبير الخريطة</button>
      <a href="map.svg" target="_blank">حجم كامل ↗</a>
    </div>
  </div>
  ${nav('#/map')}`;
  const wrap = $('#mapWrap'), im = $('#mapImg'), zb = $('#zoomBtn');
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
  im.addEventListener('load', () => { if (wrap.classList.contains('zoom')) centre(); });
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
