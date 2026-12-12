{
/* ============ utils ============ */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const plain = s => String(s).replace(/\*\*/g, "");
const CHS = Object.keys(CH).map(Number);
const tg = ch => CH[ch].tag;
const SEC = {}; SECS.forEach((s, i) => { s.i = i; SEC[s.id] = s; });
const QBY = {}; QS.forEach(q => QBY[q.id] = q);
const cc = ch => `--cc:var(--c${ch})`;
const VIEWS = ["map", "study", "cards", "quiz", "notes"];
let toastT;
function toast(m, act) { const t = $("#toast"); t.textContent = m; if (act) { const b = document.createElement("button"); b.textContent = act[0]; b.onclick = act[1]; t.appendChild(b); } t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, act ? 15000 : 2600); }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ============ store (localStorage + db sync) ============ */
const LK = "gnt.v1";
function blank() { return {wrong: {}, done: [], hist: {}, cards: {}, upd: 0}; }
let D = blank();
try { const raw = localStorage.getItem(LK); if (raw) D = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
let dbDoc = null, syncState = "local", saveT = null, writing = false, again = false;
function save() {
  D.upd = Date.now();
  try { localStorage.setItem(LK, JSON.stringify(D)); } catch (e) {}
  updateBadge();
  if (dbDoc) { clearTimeout(saveT); saveT = setTimeout(push, 1200); }
}
async function push() {
  if (!dbDoc) return;
  if (writing) { again = true; return; }
  writing = true;
  try { await dbDoc.set(JSON.parse(JSON.stringify(D))); syncState = "synced"; }
  catch (e) { syncState = "local"; if (e && e.code === "invalid_argument") dbDoc = null; }
  writing = false; paintSync();
  if (again) { again = false; push(); }
}
function merge(r) {
  if (!r) return;
  const w = r.wrong || {};
  Object.keys(w).forEach(k => { if (!D.wrong[k] || (w[k].at || 0) > (D.wrong[k].at || 0)) D.wrong[k] = w[k]; });
  D.done = Array.from(new Set([...(D.done || []), ...(r.done || [])]));
  const h = r.hist || {};
  Object.keys(h).forEach(k => { if (!D.hist[k] || h[k][1] > D.hist[k][1]) D.hist[k] = h[k]; });
  const cd = r.cards || {};
  Object.keys(cd).forEach(k => { if (!D.cards[k] || (cd[k].at || 0) > (D.cards[k].at || 0)) D.cards[k] = cd[k]; });
}
function paintSync() {
  document.querySelectorAll(".sync").forEach(el => el.textContent =
    syncState === "synced" ? "계정에 저장됨 · 다른 기기에서도 이어서 공부할 수 있어요" :
    syncState === "loading" ? "저장된 기록 불러오는 중…" : "이 브라우저에 저장 중");
}
async function initSync() {
  if (!(window.claude && typeof window.claude.use === "function")) return;
  try {
    const [user, db] = await Promise.all([window.claude.use("user"), window.claude.use("db")]);
    if (!user || !db) return;
    const id = await user.id();
    if (!id) return;
    const ref = db.doc("data/users/" + id + "/tutor");
    syncState = "loading"; paintSync();
    const timer = setTimeout(() => { if (syncState === "loading") { syncState = "local"; paintSync(); } }, 10000);
    const snap = await ref.get();
    clearTimeout(timer);
    dbDoc = ref;
    if (snap.exists) merge(snap.data());
    syncState = "synced";
    try { localStorage.setItem(LK, JSON.stringify(D)); } catch (e) {}
    await push();
    render();
  } catch (e) { syncState = "local"; paintSync(); }
}

/* ============ file save (downloads capability or browser) ============ */
async function saveFile(blob, name) {
  if (window.claude && typeof window.claude.use === "function") {
    const dl = await window.claude.use("downloads").catch(() => null);
    if (dl) {
      try { await dl.save({filename: name, data: blob}); toast(name + " 저장"); }
      catch (e) { if (!e || e.code !== "declined") toast("저장하지 못했습니다. 다시 시도해 주세요."); }
      return;
    }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(name + " 저장");
}

/* ============ header ============ */
(function dday() {
  const ex = new Date(2026, 11, 14), t = new Date(); t.setHours(0, 0, 0, 0);
  const n = Math.round((ex - t) / 864e5);
  $("#dday").textContent = n > 0 ? `기말 D-${n} · 12/14` : n === 0 ? "오늘 기말" : "기말 12/14 종료";
})();
function wrongOpen() { return Object.keys(D.wrong).filter(k => QBY[k] && !D.wrong[k].ok); }
function updateBadge() { const n = wrongOpen().length, el = $("#wn"); el.hidden = !n; el.textContent = n; }

/* ============ state & routing ============ */
const S = {view: "map", sec: SECS[0].id, sel: null,
  q: {chs: new Set(CHS), sec: "", mode: "practice", list: [], i: 0, cur: null, order: [], pick: null, res: [], recent: [], active: false}};
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  const h = location.hash.slice(1), prev = S.view;
  if (SEC[h]) { S.view = "study"; S.sec = h; }
  else if (VIEWS.includes(h)) S.view = h;
  render();
  if (S.view !== prev) window.scrollTo(0, 0);
  if (SEC[h]) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => go(b.dataset.v === "study" ? S.sec : b.dataset.v)));

function render() {
  VIEWS.forEach(v => $("#v-" + v).hidden = v !== S.view);
  document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-current", b.dataset.v === S.view));
  ({map: renderMap, study: renderStudy, cards: renderCards, quiz: renderQuiz, notes: renderNotes})[S.view]();
  updateBadge(); paintSync();
}

/* ============ stats ============ */
function chStats(ch) {
  let c = 0, t = 0;
  QS.forEach(q => { if (q.ch === ch && D.hist[q.id]) { c += D.hist[q.id][0]; t += D.hist[q.id][1]; } });
  return {c, t, p: t ? Math.round(c / t * 100) : null};
}
function secDone(ch) { const all = SECS.filter(s => s.ch === ch); return [all.filter(s => D.done.includes(s.id)).length, all.length]; }
function linksOf(id) {
  return LINKS.map(l => l.a === id ? {o: l.b, w: l.w, d: "→"} : l.b === id ? {o: l.a, w: l.w, d: "←"} : null).filter(Boolean);
}

/* ============ MAP ============ */
function renderMap() {
  const el = $("#v-map");
  const story = CHS.map(ch => {
    const [d, n] = secDone(ch), st = chStats(ch);
    return `<button class="st" style="${cc(ch)}" data-go="${SECS.find(s => s.ch === ch).id}">
      <b>${tg(ch)}</b><span class="nm">${esc(CH[ch].n)}</span><span class="q">${esc(CH[ch].q)}</span>
      <small>학습 ${d}/${n}${st.p != null ? ` · 정답률 ${st.p}%` : ""}</small><span class="bar"><i style="width:${d / n * 100}%"></i></span></button>`;
  }).join("");
  const paths = PATHS.map(p => `<div class="path"><h4>${esc(p.t)}</h4><p>${esc(p.d)}</p><div class="chips">${
    p.steps.map((s, i) => `${i ? '<span class="arr">→</span>' : ""}<button class="chip" style="${cc(SEC[s[1]].ch)}" data-go="${s[1]}" title="${esc(SEC[s[1]].t)}">${esc(s[0])}</button>`).join("")}</div></div>`).join("");
  const rows = LINKS.map(l => { const a = SEC[l.a], b = SEC[l.b];
    return `<tr><td><button class="lk" style="${cc(a.ch)}" data-go="${a.id}">${tg(a.ch)} · ${esc(a.s)}</button></td><td><button class="lk" style="${cc(b.ch)}" data-go="${b.id}">${tg(b.ch)} · ${esc(b.s)}</button></td><td>${esc(l.w)}</td></tr>`; }).join("");
  el.innerHTML = `
  <h2>여덟 강의는 하나의 이야기다</h2>
  <p class="lead">유전체는 서열 위에 얹힌 표지로 발현을 기억하고(W9), 접힌 염색질 속에서 조절인자가 결합할 곳을 찾으며(W10), 그렇게 같은 유전체로 서로 다른 세포와 개체를 만든다(W11). 움직이는 DNA와 재조합(W12), 돌연변이와 복구(W13)가 유전체를 바꾸고, 그 흔적이 진화(W14-1)와 계통수(W14-2)로 남는다. 변이가 질환이 되는 길과 AI 해석(W15)으로 마무리. 단원 카드를 누르면 그 단원 학습으로 이동합니다.</p>
  <div class="story">${story}</div>
  <div class="mapgrid">
    <div><div class="chord" id="chord"></div>
      <div class="legend">${CHS.map(ch => `<span class="chtag" style="${cc(ch)}">${tg(ch)} ${esc(CH[ch].n)}</span>`).join("")}</div></div>
    <aside class="panel card" id="mpanel"></aside>
  </div>
  <div class="sec-h"><h3>단원을 관통하는 큰 흐름</h3><span class="muted">각 단계를 누르면 해당 섹션으로</span></div>
  <div class="paths">${paths}</div>
  <div class="sec-h"><h3>연결고리 ${LINKS.length}개</h3><span class="muted">시험에서 단원을 넘나드는 문제의 재료</span></div>
  <div class="card" style="padding:8px 14px"><table class="stack"><thead><tr><th>출발</th><th>도착</th><th>무엇이 이어지나</th></tr></thead><tbody>${rows}</tbody></table></div>
  <div class="install">
   <div class="card"><h4>휴대폰에 설치</h4><p>Android Chrome: 메뉴 ⋮ → 앱 설치(홈 화면에 추가). iPhone Safari: 공유 → 홈 화면에 추가. 설치 후에는 인터넷 없이도 열립니다.</p></div>
   <div class="card"><h4>태블릿·컴퓨터</h4><p>Chrome·Edge 주소창 오른쪽의 설치 아이콘을 누르면 별도 창의 앱으로 열립니다. 가로·세로 화면 모두 맞춰집니다.</p></div>
   <div class="card"><h4>기록 옮기기</h4><p>학습 기록은 기기마다 따로 저장됩니다. 오답 노트 탭의 '기록 백업'으로 파일을 만들고 다른 기기에서 '기록 복원'하면 이어서 공부할 수 있습니다.</p></div>
  </div>`;
  drawChord(); paintPanel();
}
function drawChord() {
  const box = $("#chord"); if (!box) return;
  const N = SECS.length, GAP = 1.4, slots = N + GAP * CHS.length, C = 500, R = 300;
  const pos = {}; let k = GAP / 2;
  CHS.forEach(ch => { SECS.filter(s => s.ch === ch).forEach(s => { const a = (k / slots) * Math.PI * 2 - Math.PI / 2; pos[s.id] = {a, x: C + R * Math.cos(a), y: C + R * Math.sin(a)}; k++; }); k += GAP; });
  const sel = S.sel, on = new Set(sel ? [sel, ...linksOf(sel).map(l => l.o)] : []);
  let arcs = "";
  CHS.forEach(ch => { const ids = SECS.filter(s => s.ch === ch).map(s => s.id), a0 = pos[ids[0]].a - .06, a1 = pos[ids[ids.length - 1]].a + .06, r = R;
    arcs += `<path d="M${C + r * Math.cos(a0)} ${C + r * Math.sin(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${C + r * Math.cos(a1)} ${C + r * Math.sin(a1)}" fill="none" stroke="var(--c${ch})" stroke-width="9" stroke-linecap="round" opacity=".9"/>`; });
  const edges = LINKS.map(l => { const p = pos[l.a], q = pos[l.b], hit = sel && (l.a === sel || l.b === sel);
    return `<path class="edge${hit ? " on" : ""}" stroke="var(--c${SEC[l.a].ch})" d="M${p.x} ${p.y} Q${C} ${C} ${q.x} ${q.y}"/>`; }).join("");
  const nodes = SECS.map(s => { const p = pos[s.id], deg = p.a * 180 / Math.PI, left = Math.cos(p.a) < 0, n = linksOf(s.id).length;
    const cls = (on.has(s.id) ? " on" : "") + (sel === s.id ? " sel" : "");
    return `<g role="button" tabindex="0" aria-label="${esc(s.t)}" data-sel="${s.id}">
      <circle class="node" cx="${p.x}" cy="${p.y}" r="${sel === s.id ? 13 : 7 + Math.min(n, 5)}" fill="var(--c${s.ch})"/>
      <text class="lbl${cls}" x="${p.x + (left ? -22 : 22)}" y="${p.y}" transform="rotate(${left ? deg + 180 : deg} ${p.x} ${p.y})" text-anchor="${left ? "end" : "start"}" dominant-baseline="middle">${esc(s.s)}</text></g>`; }).join("");
  box.className = "chord" + (sel ? " has" : "");
  box.innerHTML = `<svg viewBox="0 0 1000 1000" role="img" aria-label="단원 간 연결 지도">${arcs}<g>${edges}</g>${nodes}
    <text x="500" y="488" text-anchor="middle" style="font:700 54px var(--fd);fill:var(--ink)">${sel ? linksOf(sel).length : LINKS.length}</text>
    <text x="500" y="530" text-anchor="middle" style="font:500 19px var(--f);fill:var(--mut)">${sel ? "개의 연결" : "개의 단원 간 연결"}</text></svg>`;
}
function paintPanel() {
  const p = $("#mpanel"); if (!p) return;
  if (!S.sel) {
    p.innerHTML = `<span class="muted" style="font-size:14px">사용법</span><h3>역(섹션)을 눌러 보세요</h3>
      <p class="muted" style="margin:0 0 12px">원 둘레의 점 하나하나가 학습 섹션이고, 가운데를 가로지르는 선이 다른 단원과의 연결입니다. 점이 클수록 연결이 많은 '환승역'입니다.</p>
      <h4 style="margin:0 0 6px;font-size:15px">연결이 가장 많은 섹션</h4>
      <ul class="cx">${SECS.slice().sort((a, b) => linksOf(b.id).length - linksOf(a.id).length).slice(0, 5).map(s =>
        `<li><button data-sel="${s.id}" style="${cc(s.ch)}"><span class="chtag">${tg(s.ch)} · ${linksOf(s.id).length}개 연결</span><span class="to">${esc(s.t)}</span></button></li>`).join("")}</ul>`;
    return;
  }
  const s = SEC[S.sel], ls = linksOf(s.id);
  p.innerHTML = `<span class="chtag" style="${cc(s.ch)}">${tg(s.ch)} ${esc(CH[s.ch].n)}</span><h3>${esc(s.t)}</h3>
    <p style="margin:0 0 12px;font-size:15px">${fmt(s.sum)}</p>
    <div class="row"><button class="btn pri sm" data-go="${s.id}">이 섹션 공부하기</button><button class="btn sm" data-qsec="${s.id}">퀴즈 풀기</button><button class="btn sm" data-sel="">선택 해제</button></div>
    <h4 style="margin:16px 0 0;font-size:15px">연결 ${ls.length}개</h4>
    <ul class="cx">${ls.map(l => { const o = SEC[l.o]; return `<li><button data-sel="${o.id}" style="${cc(o.ch)}"><span class="chtag">${l.d} ${tg(o.ch)}</span><span class="to">${esc(o.t)}</span><span class="why">${esc(l.w)}</span></button></li>`; }).join("") || '<li class="muted">단원 내부 개념입니다.</li>'}</ul>`;
}

/* ============ STUDY ============ */
function renderStudy() {
  const s = SEC[S.sec], el = $("#v-study");
  const nav = CHS.map(ch => { const [d, n] = secDone(ch);
    return `<h4 style="${cc(ch)}"><span>${tg(ch)} ${esc(CH[ch].n)}</span><span>${d}/${n}</span></h4>` + SECS.filter(x => x.ch === ch).map(x =>
      `<button style="${cc(ch)}" data-go="${x.id}" aria-current="${x.id === s.id}">${esc(x.s)}${D.done.includes(x.id) ? '<span class="tk">✓</span>' : ""}</button>`).join(""); }).join("");
  const opts = CHS.map(ch => `<optgroup label="${tg(ch)} ${esc(CH[ch].n)}">${SECS.filter(x => x.ch === ch).map(x => `<option value="${x.id}"${x.id === s.id ? " selected" : ""}>${esc(x.s)}${D.done.includes(x.id) ? " ✓" : ""}</option>`).join("")}</optgroup>`).join("");
  const ls = linksOf(s.id), qn = QS.filter(q => q.sec === s.id);
  let qc = 0, qt = 0; qn.forEach(q => { if (D.hist[q.id]) { qc += D.hist[q.id][0]; qt += D.hist[q.id][1]; } });
  const prev = SECS[s.i - 1], next = SECS[s.i + 1], done = D.done.includes(s.id);
  const tbl = s.tbl ? `<div class="tblwrap card"><table class="stack"><caption>${esc(s.tbl.cap)}</caption><thead><tr>${s.tbl.h.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.tbl.r.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  el.innerHTML = `<div class="study">
   <nav class="nav" aria-label="섹션 목록">${nav}</nav>
   <div>
    <div class="mobsel"><select id="secSel" aria-label="섹션 선택">${opts}</select></div>
    <article class="art" style="${cc(s.ch)}">
     <div class="kick"><span class="chtag">${tg(s.ch)} ${esc(CH[s.ch].n)} · ${s.i - SECS.findIndex(x => x.ch === s.ch) + 1}/${SECS.filter(x => x.ch === s.ch).length}</span>${done ? '<span class="badge ok">학습 완료</span>' : ""}</div>
     <h2>${esc(s.t)}</h2><p class="en">${esc(s.en)}</p>
     <p class="sum">${fmt(s.sum)}</p>
     ${s.flow ? `<h3>흐름</h3><div class="flow">${s.flow.map(f => `<span class="s">${fmt(f)}</span>`).join("")}</div>` : ""}
     <h3>핵심 정리</h3><ul class="pts">${s.pts.map(p => `<li>${fmt(p)}</li>`).join("")}</ul>
     ${tbl}
     ${figsHTML(s.id)}
     ${s.trap ? `<div class="trap"><h4>시험 포인트 · 헷갈리는 곳</h4><ul>${s.trap.map(t => `<li>${fmt(t)}</li>`).join("")}</ul></div>` : ""}
     ${s.sa ? `<div class="sa"><h4>서술형 대비 <span class="muted">먼저 답을 떠올려 본 뒤 열어 보세요</span></h4>${s.sa.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${fmt(a)}</p></details>`).join("")}</div>` : ""}
     ${ls.length ? `<div class="links"><h4>다른 섹션과의 연결</h4><ul class="cx">${ls.map(l => { const o = SEC[l.o]; return `<li><button data-go="${o.id}" style="${cc(o.ch)}"><span class="chtag">${l.d} ${tg(o.ch)} ${esc(o.s)}</span><span class="why">${esc(l.w)}</span></button></li>`; }).join("")}</ul></div>` : ""}
     <div class="row actions"><button class="btn pri" data-qsec="${s.id}">이 섹션 퀴즈 ${qn.length}문제${qt ? ` · 정답률 ${Math.round(qc / qt * 100)}%` : ""}</button>
      <button class="btn${done ? " done-on" : ""}" id="doneBtn" aria-pressed="${done}">${done ? "✓ 학습 완료" : "학습 완료로 표시"}</button>
      <button class="btn" data-csec="${s.id}">암기 카드 ${CARDS.filter(c => c.sec === s.id).length}장</button>
      <button class="btn" data-sel-map="${s.id}">지도에서 보기</button></div>
     <p class="src">출처: ${esc(s.src)}</p>
     <div class="pager">${prev ? `<button class="btn" data-go="${prev.id}">← ${esc(prev.s)}</button>` : "<span></span>"}${next ? `<button class="btn" data-go="${next.id}">${esc(next.s)} →</button>` : ""}</div>
    </article></div></div>`;
  $("#secSel").addEventListener("change", e => go(e.target.value));
  $("#doneBtn").addEventListener("click", () => { D.done = done ? D.done.filter(x => x !== s.id) : [...D.done, s.id]; save(); renderStudy(); });
}

/* ============ FIGURES ============
   OPENFIGS (open.js): openly licensed figures from Wikimedia Commons, shown everywhere with credits.
   FIGS (figs.js): which lecture-slide figures to look at (page + caption). The slide crops themselves (figs/)
   are local-only and appear only when figs-local.js sets SLIDE_IMG. */
const slideOn = () => typeof SLIDE_IMG !== "undefined" && SLIDE_IMG;
const allFigs = id => (typeof FIGS !== "undefined" && FIGS[id]) || [];
const figList = (k, id) => k === "o" ? ((typeof OPENFIGS !== "undefined" && OPENFIGS[id]) || []) : k === "t" ? allFigs(id).filter(f => f.tb) : allFigs(id).filter(f => !f.tb);
const credit = f => `그림: ${f.artist ? esc(f.artist) + " · " : ""}<a href="${esc(f.licurl || f.page)}" target="_blank" rel="noopener">${esc(f.lic)}</a> · <a href="${esc(f.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
const srcLine = (k, f) => k === "o" ? credit(f) : k === "t" ? `교과서 그림${f.book ? ": " + esc(f.book) : ""} · 강의안 ${esc(f.src)}` : "강의안 " + esc(f.src);
const figCard = (k, id, f, i) => `<figure><button class="fimg" data-fig="${k}|${id}|${i}" aria-label="그림 크게 보기: ${esc(f.cap)}"><img src="${f.f}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${esc(f.cap)}"></button><figcaption>${esc(f.cap)}<span class="fsrc">${srcLine(k, f)}</span></figcaption></figure>`;
function figsHTML(id) {
  const tb = figList("t", id), op = figList("o", id), sl = figList("s", id), all = allFigs(id);
  if (!tb.length && !op.length && !all.length) return "";
  let h = `<section class="figs"><h3>그림으로 이해하기 <span class="muted">누르면 크게 보기</span></h3>`;
  if (tb.length || op.length) h += `<div class="fgrid">${tb.map((f, i) => figCard("t", id, f, i)).join("")}${op.map((f, i) => figCard("o", id, f, i)).join("")}</div>`;
  if (all.length) h += `<div class="sref"><h4>강의안에서 함께 볼 그림</h4><ul>${all.map(f => `<li><b>${esc(f.src)}</b><span>${esc(f.cap)}${f.tb ? " <em>(위 교과서 그림)</em>" : ""}</span></li>`).join("")}</ul></div>`;
  if (sl.length) {
    if (slideOn()) h += `<details class="slocal"><summary>논문·웹 출처 슬라이드 그림 ${sl.length}개 펼치기 <span class="muted">이 기기에만 있는 파일</span></summary><div class="fgrid">${sl.map((f, i) => figCard("s", id, f, i)).join("")}</div></details>`;
  }
  return h + `</section>`;
}
const FV = {k: "o", id: "", i: 0};
function showFig() {
  const fs = figList(FV.k, FV.id), f = fs[FV.i], dlg = $("#figdlg");
  $("#figImg").src = f.f; $("#figImg").alt = f.cap; $("#figImg").width = f.w; $("#figImg").height = f.h;
  $("#figCap").innerHTML = `${esc(f.cap)}<span class="fsrc">${srcLine(FV.k, f)} · ${FV.i + 1}/${fs.length}</span>`;
  $("#figPrev").disabled = FV.i === 0; $("#figNext").disabled = FV.i === fs.length - 1;
  if (!dlg.open) dlg.showModal();
}
function stepFig(d) { const n = FV.i + d; if (n >= 0 && n < figList(FV.k, FV.id).length) { FV.i = n; showFig(); } }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fig]");
  if (b) { const [k, id, i] = b.dataset.fig.split("|"); Object.assign(FV, {k, id, i: +i}); showFig(); return; }
  const dlg = $("#figdlg");
  if (!dlg || !dlg.open) return;
  if (e.target.closest("#figPrev")) stepFig(-1);
  else if (e.target.closest("#figNext")) stepFig(1);
  else if (e.target.closest("#figClose") || e.target === dlg) dlg.close();
});
document.addEventListener("keydown", e => {
  const dlg = $("#figdlg");
  if (!dlg || !dlg.open) return;
  if (e.key === "ArrowLeft") { e.preventDefault(); stepFig(-1); }
  else if (e.key === "ArrowRight") { e.preventDefault(); stepFig(1); }
});

/* ============ CARDS (definition flashcards) ============ */
const CBY = {}; CARDS.forEach(c => { c.ch = SEC[c.sec].ch; CBY[c.id] = c; });
const C = {chs: new Set(CHS), sec: "", filt: "all", dir: "k", deck: [], i: 0, flip: false, active: false, tally: [0, 0]};
const known = id => D.cards[id] && D.cards[id].k;
function cardPool() {
  return CARDS.filter(c => C.chs.has(c.ch) && (!C.sec || c.sec === C.sec) &&
    (C.filt === "all" || (C.filt === "star" ? c.star : !known(c.id))));
}
function startCards() {
  const p = cardPool();
  if (!p.length) { toast(C.filt === "unknown" ? "이 범위에 모르는 카드가 없습니다" : "선택한 범위에 카드가 없습니다"); return; }
  Object.assign(C, {deck: shuffle(p).map(c => c.id), i: 0, flip: false, active: true, tally: [0, 0]});
  renderCards();
}
function rateCard(k) {
  const id = C.deck[C.i]; if (!id) return;
  const o = D.cards[id] || {n: 0};
  D.cards[id] = {k, n: o.n + 1, at: Date.now()};
  C.tally[k ? 0 : 1]++; C.i++; C.flip = false; save(); renderCards();
}
function cardFace(c) {
  const term = `<div class="cterm">${esc(c.k)}</div><div class="cko">${esc(c.ko)}</div>`;
  const def = `<p class="cdef">${esc(c.d)}</p>`;
  return C.dir === "k" ? [term, def] : [def, term];
}
function renderCards() {
  const el = $("#v-cards"), p = cardPool(), allN = CARDS.length, kn = CARDS.filter(c => known(c.id)).length;
  const unk = CARDS.filter(c => D.cards[c.id] && !D.cards[c.id].k).length;
  const secOpts = `<option value="">전체 섹션</option>` + CHS.filter(ch => C.chs.has(ch)).map(ch => `<optgroup label="${tg(ch)}">${SECS.filter(s => s.ch === ch).map(s => `<option value="${s.id}"${C.sec === s.id ? " selected" : ""}>${esc(s.s)} (${CARDS.filter(c => c.sec === s.id).length})</option>`).join("")}</optgroup>`).join("");
  const setup = `<div class="setup">
    <div class="card"><div class="blk"><label class="t">단원</label><div class="row">${CHS.map(ch => `<button class="tog" style="${cc(ch)}" data-cch="${ch}" aria-pressed="${C.chs.has(ch)}">${tg(ch)}</button>`).join("")}</div></div>
     <div class="blk"><label class="t" for="csec">섹션</label><select id="csec">${secOpts}</select></div>
     <div class="blk"><label class="t">카드</label><div class="seg">${[["all", "전체"], ["star", "★ 출제 예상"], ["unknown", "아직 모름"]].map(([m, l]) => `<button data-cfilt="${m}" aria-pressed="${C.filt === m}">${l}</button>`).join("")}</div></div>
     <div class="blk"><label class="t">앞면</label><div class="seg seg2">${[["k", "용어 → 정의"], ["d", "정의 → 용어"]].map(([m, l]) => `<button data-cdir="${m}" aria-pressed="${C.dir === m}">${l}</button>`).join("")}</div></div>
     <p class="hint">'아직 모름'은 한 번도 안 본 카드와 '모르겠어요'를 누른 카드입니다. 시험 문제는 정의·특징을 묻는 형태가 많았습니다.</p>
     <button class="btn pri" style="width:100%" id="cstart">${C.active ? "섞어서 다시 시작" : "시작하기"} · ${p.length}장</button></div>
    <div class="card"><div class="score"><div><b>${allN}</b><small>전체 카드</small></div><div><b>${kn}</b><small>알아요</small></div><div><b>${unk}</b><small>모르겠어요</small></div></div>
     <h4 style="margin:16px 0 8px;font-size:14px">단원별 암기율</h4><div class="acc">${CHS.map(ch => { const cs = CARDS.filter(c => c.ch === ch), k = cs.filter(c => known(c.id)).length; return `<div class="r" style="${cc(ch)}"><span class="chtag">${tg(ch)}</span><span class="b"><i style="width:${k / cs.length * 100}%"></i></span><span class="v">${k}/${cs.length}</span></div>`; }).join("")}</div></div></div>`;
  let main;
  if (!C.active) {
    main = `<div class="card qcard"><h2>암기 카드</h2><p class="lead" style="margin-bottom:12px">정리 노트의 '핵심 개념 한눈에' 정의 ${CARDS.length - CARDS.filter(c => c.p === "W15").length}개와 W15 개념 ${CARDS.filter(c => c.p === "W15").length}개입니다. 앞면을 보고 답을 떠올린 뒤 뒤집고, 스스로 채점하세요.</p>
      <p class="muted" style="margin:0">키보드: Space 뒤집기, 1 모르겠어요, 2 알아요.</p></div>`;
  } else if (C.i >= C.deck.length) {
    main = `<div class="card qcard result"><span class="muted">이번 회차</span><div class="big">${C.tally[0]}<span class="muted" style="font-size:.45em"> / ${C.deck.length} 알아요</span></div>
      <p style="margin:4px 0 16px">모르겠어요 ${C.tally[1]}장은 '아직 모름'으로 다시 돌릴 수 있습니다.</p>
      <div class="row"><button class="btn pri" id="cagain">모르는 카드만 다시</button><button class="btn" id="crestart">같은 범위 다시</button></div></div>`;
  } else {
    const c = CBY[C.deck[C.i]], [front, back] = cardFace(c), st = D.cards[c.id];
    const feats = c.f ? c.f.split(" / ").map(x => `<li>${esc(x)}</li>`).join("") : "";
    main = `<div class="card qcard fc" style="${cc(c.ch)}"><div class="qmeta"><span class="chtag">${tg(c.ch)} · ${esc(SEC[c.sec].s)}${c.star ? " · ★" : ""}</span><span class="muted">${C.i + 1} / ${C.deck.length}${st ? (st.k ? " · 전에 알았음" : " · 전에 몰랐음") : ""}</span></div>
      <button class="flip" id="cflip" aria-label="카드 뒤집기">${front}<span class="muted ftip">${C.flip ? "" : "눌러서 뒤집기 · Space"}</span></button>
      ${C.flip ? `<div class="back">${back}${feats ? `<h4>특징</h4><ul class="pts">${feats}</ul>` : ""}<p class="src" style="margin-top:14px">${esc(c.p)}</p></div>
      <div class="row qnav"><button class="btn bad-b" data-rate="0">1 · 모르겠어요</button><button class="btn pri" data-rate="1">2 · 알아요</button><button class="btn" data-go="${c.sec}">개념 보기</button></div>` : ""}</div>`;
  }
  const list = p.length ? `<details class="clist"><summary>현재 범위 정의 목록 ${p.length}개 한눈에 보기</summary><table class="stack"><thead><tr><th>용어</th><th>정의</th></tr></thead><tbody>${p.map(c => `<tr><td><b>${c.star ? "★ " : ""}${esc(c.k)}</b><br><span class="muted">${esc(c.ko)} · ${tg(c.ch)}</span></td><td>${esc(c.d)}</td></tr>`).join("")}</tbody></table></details>` : "";
  el.innerHTML = `<div class="quiz">${setup}<div>${main}${list}</div></div>`;
  $("#csec").addEventListener("change", e => { C.sec = e.target.value; C.active = false; renderCards(); });
  $("#cstart").addEventListener("click", startCards);
  const f = $("#cflip"); if (f) f.addEventListener("click", () => { C.flip = !C.flip; renderCards(); });
  const ag = $("#cagain"); if (ag) ag.addEventListener("click", () => { C.filt = "unknown"; startCards(); });
  const rs = $("#crestart"); if (rs) rs.addEventListener("click", startCards);
}
document.addEventListener("keydown", e => {
  if (S.view !== "cards" || !C.active || C.i >= C.deck.length || e.target.matches("select,input,textarea")) return;
  if (e.key === " " || (e.key === "Enter" && !e.target.matches("button"))) { e.preventDefault(); C.flip = !C.flip; renderCards(); }
  else if (C.flip && (e.key === "1" || e.key === "2")) rateCard(e.key === "2");
});

/* ============ QUIZ ============ */
function pool() {
  const q = S.q;
  if (q.mode === "wrong") return wrongOpen().map(k => QBY[k]).filter(x => q.chs.has(x.ch));
  return QS.filter(x => q.chs.has(x.ch) && (!q.sec || x.sec === q.sec));
}
function startQuiz() {
  const q = S.q, p = pool();
  if (!p.length) { toast(q.mode === "wrong" ? "선택한 단원에 남은 오답이 없습니다" : "선택한 범위에 문제가 없습니다"); return; }
  q.res = []; q.i = 0; q.active = true;
  q.list = q.mode === "exam" ? shuffle(p).slice(0, 20) : q.mode === "wrong" ? shuffle(p) : [];
  nextQ();
}
function nextQ() {
  const q = S.q;
  if (q.mode === "practice") {
    const p = pool(), fresh = p.filter(x => !q.recent.includes(x.id));
    const w = (fresh.length ? fresh : p).map(x => { const h = D.hist[x.id]; return [x, !h ? 3 : D.wrong[x.id] && !D.wrong[x.id].ok ? 3 : 1]; });
    let r = Math.random() * w.reduce((a, b) => a + b[1], 0), pick = w[0][0];
    for (const [x, wt] of w) { r -= wt; if (r <= 0) { pick = x; break; } }
    q.cur = pick; q.recent = [pick.id, ...q.recent].slice(0, Math.min(12, p.length - 1));
  } else {
    if (q.i >= q.list.length) { q.cur = null; renderQuiz(); return; }
    q.cur = q.list[q.i];
  }
  q.order = q.cur.ox ? [0, 1] : shuffle(q.cur.c.map((_, i) => i));
  q.pick = null; renderQuiz();
}
function answer(i) {
  const q = S.q, x = q.cur; if (q.pick != null) return;
  q.pick = i; const ok = i === x.a;
  const h = D.hist[x.id] || [0, 0]; D.hist[x.id] = [h[0] + (ok ? 1 : 0), h[1] + 1];
  if (!ok) { const w = D.wrong[x.id]; D.wrong[x.id] = {my: i, n: (w ? w.n : 0) + 1, at: Date.now(), d: today(), ok: false}; }
  else if (D.wrong[x.id] && !D.wrong[x.id].ok) { D.wrong[x.id] = Object.assign({}, D.wrong[x.id], {ok: true, at: Date.now()}); }
  q.res.push({id: x.id, ok, my: i});
  save(); renderQuiz();
}
function advance() { S.q.i++; nextQ(); }
function renderQuiz() {
  const q = S.q, el = $("#v-quiz");
  const secOpts = `<option value="">전체 섹션</option>` + CHS.filter(ch => q.chs.has(ch)).map(ch => `<optgroup label="${tg(ch)}">${SECS.filter(s => s.ch === ch).map(s => `<option value="${s.id}"${q.sec === s.id ? " selected" : ""}>${esc(s.s)} (${QS.filter(x => x.sec === s.id).length})</option>`).join("")}</optgroup>`).join("");
  const tot = Object.values(D.hist).reduce((a, h) => [a[0] + h[0], a[1] + h[1]], [0, 0]);
  const seen = Object.keys(D.hist).filter(k => QBY[k]).length;
  const setup = `<div class="setup">
    <div class="card"><div class="blk"><label class="t">단원</label><div class="row">${CHS.map(ch => `<button class="tog" style="${cc(ch)}" data-ch="${ch}" aria-pressed="${q.chs.has(ch)}">${tg(ch)}</button>`).join("")}</div>
     </div><div class="blk"><label class="t" for="qsec">섹션</label><select id="qsec"${q.mode === "wrong" ? " disabled" : ""}>${secOpts}</select></div>
     <div class="blk"><label class="t">방식</label><div class="seg">${[["practice", "연습"], ["exam", "모의 20문항"], ["wrong", "오답만"]].map(([m, l]) => `<button data-mode="${m}" aria-pressed="${q.mode === m}">${l}</button>`).join("")}</div>
     </div><p class="hint">${q.mode === "practice" ? "끝없이 출제. 안 푼 문제와 틀린 문제가 더 자주 나옵니다." : q.mode === "exam" ? "선택 범위에서 무작위 20문항, 끝나면 채점표." : `해결 안 된 오답 ${wrongOpen().filter(k => q.chs.has(QBY[k].ch)).length}개를 다시 풉니다. 맞히면 '해결'로 바뀝니다.`}</p>
     <button class="btn pri" style="width:100%" id="qstart">${q.active ? "새로 시작" : "시작하기"} · ${pool().length}문제 범위</button></div>
    <div class="card"><div class="score"><div><b>${QS.length}</b><small>전체 문제</small></div><div><b>${seen}</b><small>풀어 본 문제</small></div><div><b>${tot[1] ? Math.round(tot[0] / tot[1] * 100) + "%" : "–"}</b><small>누적 정답률</small></div></div>
     <h4 style="margin:16px 0 8px;font-size:14px">단원별 정답률</h4><div class="acc">${CHS.map(ch => { const st = chStats(ch); return `<div class="r" style="${cc(ch)}"><span class="chtag">${tg(ch)}</span><span class="b"><i style="width:${st.p || 0}%"></i></span><span class="v">${st.p != null ? st.p + "%" : "–"}</span></div>`; }).join("")}</div>
     <p class="sync" style="margin:12px 0 0"></p></div></div>`;
  let main;
  if (!q.active) {
    main = `<div class="card qcard"><h2>퀴즈</h2><p class="lead" style="margin-bottom:12px">${QS.length}문제가 ${SECS.length}개 섹션에 걸쳐 있습니다. 객관식과 OX가 섞여 있고, 모르는 문제는 '모름'을 누르면 오답 노트로 들어갑니다.</p>
      <p class="muted" style="margin:0">키보드: 1–4로 선택, 0은 모름, Enter는 다음 문제.</p></div>`;
  } else if (!q.cur) {
    const c = q.res.filter(r => r.ok).length, n = q.res.length, by = {};
    q.res.forEach(r => { const ch = QBY[r.id].ch; by[ch] = by[ch] || [0, 0]; by[ch][1]++; if (r.ok) by[ch][0]++; });
    main = `<div class="card qcard result"><span class="muted">${q.mode === "exam" ? "모의고사 결과" : "오답 재도전 결과"}</span>
      <div class="big">${c}<span class="muted" style="font-size:.45em"> / ${n}</span></div><p style="margin:4px 0 16px">${n ? Math.round(c / n * 100) : 0}% 정답</p>
      <div class="acc" style="max-width:420px">${Object.keys(by).map(ch => `<div class="r" style="${cc(ch)}"><span class="chtag">${tg(ch)}</span><span class="b"><i style="width:${by[ch][0] / by[ch][1] * 100}%"></i></span><span class="v">${by[ch][0]}/${by[ch][1]}</span></div>`).join("")}</div>
      ${q.res.some(r => !r.ok) ? `<h3 style="margin-top:20px">틀린 문제</h3><ul class="cx">${q.res.filter(r => !r.ok).map(r => { const x = QBY[r.id]; return `<li><button data-go="${x.sec}" style="${cc(x.ch)}"><span class="chtag">${tg(x.ch)} · ${esc(SEC[x.sec].s)}</span><span class="to">${esc(x.q)}</span><span class="why">정답: ${esc(x.c[x.a])}</span></button></li>`; }).join("")}</ul>` : "<p>모두 맞혔습니다.</p>"}
      <div class="row" style="margin-top:16px"><button class="btn pri" id="qagain">다시 풀기</button><button class="btn" data-goview="notes">오답 노트 보기</button></div></div>`;
  } else {
    const x = q.cur, s = SEC[x.sec], ans = q.pick != null, ok = q.pick === x.a;
    const prog = q.mode === "practice" ? `연습 · ${q.res.length + (ans ? 0 : 1)}번째` : `${q.i + 1} / ${q.list.length}`;
    main = `<div class="card qcard" style="${cc(x.ch)}"><div class="qmeta"><span class="chtag">${tg(x.ch)} · ${esc(s.s)}</span><span class="muted">${prog}${x.ox ? " · OX" : ""}</span></div>
     <p class="qtext">${esc(x.q)}</p>
     <div class="ch-list">${q.order.map((ci, k) => { let cls = ""; if (ans) { if (ci === x.a) cls = "ok"; else if (ci === q.pick) cls = "bad"; }
       return `<button class="${cls}" data-ans="${ci}"${ans ? " disabled" : ""}><span class="k">${k + 1}</span><span>${esc(x.c[ci])}</span></button>`; }).join("")}
      <button class="dk${ans && q.pick === -1 ? " bad" : ""}" data-ans="-1"${ans ? " disabled" : ""}><span class="k">0</span><span>모름 — 정답과 해설 보기</span></button></div>
     ${ans ? `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "정답" : q.pick === -1 ? "정답은: " + esc(x.c[x.a]) : "오답 · 정답은: " + esc(x.c[x.a])}</b>${esc(x.x)}</div>
     <div class="row qnav"><button class="btn pri" id="qnext">${q.mode !== "practice" && q.i + 1 >= q.list.length ? "결과 보기" : "다음 문제"}</button><button class="btn" data-go="${x.sec}">개념 보기: ${esc(s.s)}</button></div>` : ""}</div>`;
  }
  el.innerHTML = `<div class="quiz">${setup}<div>${main}</div></div>`;
  const qs = $("#qsec"); if (qs) qs.addEventListener("change", e => { q.sec = e.target.value; q.active = false; renderQuiz(); });
  $("#qstart").addEventListener("click", startQuiz);
  const n = $("#qnext"); if (n) { n.addEventListener("click", advance); n.focus({preventScroll: true}); }
  const ag = $("#qagain"); if (ag) ag.addEventListener("click", startQuiz);
  paintSync();
}
document.addEventListener("keydown", e => {
  if (S.view !== "quiz" || !S.q.active || !S.q.cur || e.target.matches("select,input,textarea")) return;
  if (S.q.pick == null) { const k = +e.key; if (e.key === "0") answer(-1); else if (k >= 1 && k <= S.q.order.length) answer(S.q.order[k - 1]); }
  else if (e.key === "Enter" && !e.target.matches("button")) advance();
});

/* ============ NOTES ============ */
const N = {chs: new Set(CHS), st: "open"};
function noteItems() {
  return Object.keys(D.wrong).filter(k => QBY[k]).map(k => Object.assign({q: QBY[k]}, D.wrong[k]))
    .filter(w => N.chs.has(w.q.ch) && (N.st === "all" || (N.st === "open" ? !w.ok : w.ok)))
    .sort((a, b) => a.q.ch - b.q.ch || SEC[a.q.sec].i - SEC[b.q.sec].i || b.at - a.at);
}
function renderNotes() {
  const el = $("#v-notes"), all = Object.keys(D.wrong).filter(k => QBY[k]), open = all.filter(k => !D.wrong[k].ok);
  const items = noteItems();
  const cards = items.map(w => { const x = w.q;
    return `<article class="card note" style="${cc(x.ch)}"><div class="row" style="justify-content:space-between"><span class="chtag">${tg(x.ch)} · ${esc(SEC[x.sec].s)}</span>
      <span class="row"><span class="badge ${w.ok ? "ok" : "bad"}">${w.ok ? "해결" : "미해결"}</span><span class="badge">틀린 횟수 ${w.n}</span></span></div>
      <p class="q">${esc(x.q)}</p>
      <ol>${x.c.map((c, i) => `<li class="${i === x.a ? "a" : i === w.my ? "m" : ""}">${esc(c)}${i === x.a ? " ← 정답" : i === w.my ? " (내 답)" : ""}</li>`).join("")}</ol>
      ${w.my === -1 ? '<p class="meta" style="margin:-4px 0 8px">내 답: 모름</p>' : ""}
      <div class="x">${esc(x.x)}</div>
      <div class="row" style="justify-content:space-between"><span class="meta">마지막 기록 ${esc(w.d || "")}</span>
      <span class="row"><button class="btn sm" data-go="${x.sec}">개념 보기</button><button class="btn sm" data-del="${x.id}">삭제</button></span></div></article>`; }).join("");
  el.innerHTML = `<div class="nhead"><div><h2>오답 노트</h2><p class="lead" style="margin:0">틀리거나 '모름'을 고른 문제가 모입니다. 다시 맞히면 '해결'로 바뀌고, Word로 내려받아 출력할 수 있습니다.</p></div>
    <div class="ncounts"><div><b>${open.length}</b><small>미해결</small></div><div><b>${all.length - open.length}</b><small>해결</small></div></div></div>
   <div class="filters">${CHS.map(ch => `<button class="tog" style="${cc(ch)}" data-nch="${ch}" aria-pressed="${N.chs.has(ch)}">${tg(ch)}</button>`).join("")}
    <span class="sep"></span>${[["open", "미해결"], ["done", "해결"], ["all", "전체"]].map(([k, l]) => `<button class="tog" data-nst="${k}" aria-pressed="${N.st === k}">${l}</button>`).join("")}</div>
   <div class="row nactions"><button class="btn pri" data-exp="wrong-docx"${items.length ? "" : " disabled"}>Word(.docx)로 저장 · ${items.length}문제</button>
    <button class="btn" data-exp="wrong-txt"${items.length ? "" : " disabled"}>텍스트(.txt)</button>
    <button class="btn" id="copyN"${items.length ? "" : " disabled"}>복사</button>
    <button class="btn" id="retry"${open.length ? "" : " disabled"}>미해결 다시 풀기</button>
    <button class="btn" id="clrDone"${all.length - open.length ? "" : " disabled"}>해결된 항목 비우기</button></div>
   <div class="nlist">${cards || `<div class="card empty">${all.length ? "이 조건에 맞는 문제가 없습니다." : "아직 오답이 없습니다. 퀴즈를 풀어 보세요."}</div>`}</div>
   <div class="exp"><div class="card"><h4>단원 요약 노트 (Word)</h4><p>${SECS.length}개 섹션의 요약·흐름·핵심 정리·표·시험 포인트·연결고리를 한 파일로.</p><button class="btn" data-exp="sum-docx">요약 노트 저장</button></div>
    <div class="card"><h4>오답 + 해당 개념 (Word)</h4><p>미해결 오답 문제마다 관련 섹션 요약과 시험 포인트를 붙인 복습용 파일.</p><button class="btn" data-exp="review-docx"${open.length ? "" : " disabled"}>복습 노트 저장</button></div>
    <div class="card"><h4>기록 백업·복원</h4><p class="sync"></p><div class="row"><button class="btn sm" id="bkBtn">기록 백업</button><button class="btn sm" id="rsBtn">기록 복원</button></div></div></div>`;
  $("#bkBtn").addEventListener("click", () => saveFile(new Blob([JSON.stringify(D)], {type: "application/json"}), `유전체학_학습기록_${stamp()}.json`));
  $("#rsBtn").addEventListener("click", () => $("#restoreIn").click());
  $("#copyN").addEventListener("click", () => { navigator.clipboard.writeText(wrongText(items)).then(() => toast("복사했습니다"), () => toast("복사하지 못했습니다")); });
  $("#retry").addEventListener("click", () => { S.q.mode = "wrong"; S.q.chs = new Set(CHS); go("quiz"); startQuiz(); });
  $("#clrDone").addEventListener("click", () => { Object.keys(D.wrong).forEach(k => { if (D.wrong[k].ok) delete D.wrong[k]; }); save(); renderNotes(); toast("해결된 항목을 비웠습니다"); });
  paintSync();
}

/* ============ export ============ */
const stamp = () => today().replace(/-/g, "");
function wrongText(items) {
  const L = ["유전체학 기말 튜터 · 오답 노트", `${today()} · ${items.length}문제`, ""];
  items.forEach((w, n) => { const x = w.q;
    L.push(`[${n + 1}] (${tg(x.ch)} ${plain(SEC[x.sec].s)}) ${x.q}`);
    x.c.forEach((c, i) => L.push(`    ${i + 1}. ${c}${i === x.a ? "  ← 정답" : ""}`));
    L.push(`    내 답: ${w.my === -1 ? "모름" : x.c[w.my]}`, `    정답: ${x.c[x.a]}`, `    해설: ${x.x}`, `    틀린 횟수 ${w.n} · ${w.ok ? "해결" : "미해결"}`, ""); });
  return L.join("\r\n");
}
/* minimal docx writer */
const X = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function runs(t, o) {
  o = o || {};
  return String(t).split(/(\*\*.+?\*\*)/).filter(Boolean).map(seg => { const b = o.b || /^\*\*.+\*\*$/.test(seg); const tx = seg.replace(/^\*\*|\*\*$/g, "");
    return `<w:r><w:rPr><w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="Malgun Gothic"/>${b ? "<w:b/>" : ""}${o.c ? `<w:color w:val="${o.c}"/>` : ""}<w:sz w:val="${o.s || 20}"/></w:rPr><w:t xml:space="preserve">${X(tx)}</w:t></w:r>`; }).join("");
}
const P = (r, o) => { o = o || {}; return `<w:p><w:pPr>${o.pb ? "<w:pageBreakBefore/>" : ""}${o.keep ? "<w:keepNext/>" : ""}${o.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.shd}"/>` : ""}${o.bl ? `<w:pBdr><w:left w:val="single" w:sz="24" w:space="8" w:color="${o.bl}"/></w:pBdr>` : ""}<w:spacing w:before="${o.before || 0}" w:after="${o.after == null ? 80 : o.after}"/>${o.ind ? `<w:ind w:left="${o.ind}" w:hanging="${o.hang || 0}"/>` : ""}</w:pPr>${r}</w:p>`; };
const H = (t, lv, col, o) => P(runs(t, {b: 1, s: lv === 1 ? 34 : lv === 2 ? 28 : 23, c: col || "121820"}), Object.assign({keep: 1, before: lv === 1 ? 0 : 200, after: 100}, o));
const BUL = (t, o) => P(runs("•  ", o) + runs(t, o), {ind: 400, hang: 240, after: 50});
function TBL(h, rows) {
  const cell = (t, hd) => `<w:tc><w:tcPr>${hd ? '<w:shd w:val="clear" w:color="auto" w:fill="EEF1F4"/>' : ""}</w:tcPr>${P(runs(t, {b: hd, s: 18}), {after: 0})}</w:tc>`;
  const b = `<w:top w:val="single" w:sz="4" w:color="C8D0D8"/><w:left w:val="single" w:sz="4" w:color="C8D0D8"/><w:bottom w:val="single" w:sz="4" w:color="C8D0D8"/><w:right w:val="single" w:sz="4" w:color="C8D0D8"/><w:insideH w:val="single" w:sz="4" w:color="C8D0D8"/><w:insideV w:val="single" w:sz="4" w:color="C8D0D8"/>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>${b}</w:tblBorders><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr>`
    + `<w:tr><w:trPr><w:tblHeader/></w:trPr>${h.map(t => cell(t, 1)).join("")}</w:tr>` + rows.map(r => `<w:tr><w:trPr><w:cantSplit/></w:trPr>${r.map(t => cell(t)).join("")}</w:tr>`).join("") + `</w:tbl>` + P("", {after: 120});
}
const CHX = {1: "D9480F", 2: "0B7285", 3: "1C56D6", 4: "2B8A3E", 5: "C2255C", 6: "5F3DC4", 7: "B35C00", 8: "0C6E8C"};
function secBlocks(s, short) {
  let b = H(`${s.t}`, 2, CHX[s.ch]) + P(runs(s.en, {c: "6B7580", s: 18}), {after: 80}) + P(runs(s.sum, {s: 21}), {bl: CHX[s.ch], after: 120});
  if (s.flow && !short) b += P(runs("흐름: ", {b: 1}) + runs(s.flow.join("  →  ")), {shd: "F3F5F7", after: 120});
  if (!short) { b += H("핵심 정리", 3); s.pts.forEach(p => b += BUL(p)); if (s.tbl) b += P(runs(s.tbl.cap, {b: 1, s: 19}), {before: 120, after: 60, keep: 1}) + TBL(s.tbl.h, s.tbl.r); }
  if (s.trap) { b += H("시험 포인트", 3, "8F630C"); s.trap.forEach(t => b += BUL(t)); }
  if (s.sa && !short) { b += H("서술형 대비", 3); s.sa.forEach(([q, a]) => { b += P(runs("Q. " + q, {b: 1}), {before: 60, after: 30, keep: 1}); b += P(runs(a), {ind: 300, after: 80, shd: "F3F5F7"}); }); }
  const ls = linksOf(s.id);
  if (ls.length && !short) { b += H("연결", 3); ls.forEach(l => b += BUL(`${l.d} ${tg(SEC[l.o].ch)} ${plain(SEC[l.o].s)}: ${l.w}`)); }
  if (!short) b += P(runs("출처: " + s.src, {c: "6B7580", s: 17}), {before: 80, after: 160});
  return b;
}
function qBlocks(w, n) {
  const x = w.q;
  let b = P(runs(`${n}. `, {b: 1, s: 21}) + runs(x.q, {b: 1, s: 21}), {before: 160, after: 60, keep: 1});
  b += P(runs(`${tg(x.ch)} ${plain(SEC[x.sec].s)} · 틀린 횟수 ${w.n} · ${w.ok ? "해결" : "미해결"} · ${w.d || ""}`, {c: "6B7580", s: 17}), {ind: 300, after: 40, keep: 1});
  x.c.forEach((c, i) => b += P(runs(`${i + 1}. ${c}`, i === x.a ? {b: 1, c: "1B7A46"} : i === w.my ? {c: "C0392B"} : {}), {ind: 300, after: 20}));
  b += P(runs("내 답: ", {b: 1}) + runs(w.my === -1 ? "모름" : x.c[w.my], {c: "C0392B"}), {ind: 300, after: 20});
  b += P(runs("정답: ", {b: 1}) + runs(x.c[x.a], {c: "1B7A46", b: 1}), {ind: 300, after: 20});
  b += P(runs("해설: ", {b: 1}) + runs(x.x), {ind: 300, after: 80, shd: "F3F5F7"});
  return b;
}
function makeDocx(body) {
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const files = [["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
    ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
    ["word/document.xml", doc]];
  return new Blob([zipStore(files)], {type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
function zipStore(files) {
  const enc = new TextEncoder(), T = [];
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
  const crc = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const parts = [], cent = []; let off = 0;
  const hdr = n => { const b = new Uint8Array(n); return [b, new DataView(b.buffer)]; };
  files.forEach(([name, text]) => {
    const nb = enc.encode(name), db = enc.encode(text), c = crc(db);
    const [l, lv] = hdr(30); lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true); lv.setUint32(14, c, true); lv.setUint32(18, db.length, true); lv.setUint32(22, db.length, true); lv.setUint16(26, nb.length, true);
    parts.push(l, nb, db);
    const [g, gv] = hdr(46); gv.setUint32(0, 0x02014b50, true); gv.setUint16(4, 20, true); gv.setUint16(6, 20, true); gv.setUint16(8, 0x0800, true); gv.setUint32(16, c, true); gv.setUint32(20, db.length, true); gv.setUint32(24, db.length, true); gv.setUint16(28, nb.length, true); gv.setUint32(42, off, true);
    cent.push(g, nb); off += 30 + nb.length + db.length;
  });
  const cs = cent.reduce((a, b) => a + b.length, 0), [e, ev] = hdr(22);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, cs, true); ev.setUint32(16, off, true);
  return new Blob([...parts, ...cent, e]);
}
function exportDoc(kind) {
  if (kind === "wrong-txt") { const it = noteItems(); saveFile(new Blob([String.fromCharCode(65279) + wrongText(it)], {type: "text/plain;charset=utf-8"}), `유전체학_오답노트_${stamp()}.txt`); return; }
  let body = "";
  if (kind === "wrong-docx") {
    const it = noteItems();
    body = H("유전체학 기말 튜터 · 오답 노트", 1) + P(runs(`${today()} 저장 · ${it.length}문제 · ${[...N.chs].sort((a, b) => a - b).map(tg).join(", ")} · ${N.st === "open" ? "미해결" : N.st === "done" ? "해결" : "전체"}`, {c: "6B7580"}), {after: 200});
    let ch = 0, n = 0;
    it.forEach(w => { if (w.q.ch !== ch) { ch = w.q.ch; body += H(`${tg(ch)} ${CH[ch].n}`, 2, CHX[ch]); } body += qBlocks(w, ++n); });
    saveFile(makeDocx(body), `유전체학_오답노트_${stamp()}.docx`);
  } else if (kind === "review-docx") {
    const it = Object.keys(D.wrong).filter(k => QBY[k] && !D.wrong[k].ok).map(k => Object.assign({q: QBY[k]}, D.wrong[k])).sort((a, b) => SEC[a.q.sec].i - SEC[b.q.sec].i);
    body = H("유전체학 · 오답 + 개념 복습 노트", 1) + P(runs(`${today()} · 미해결 ${it.length}문제를 섹션별로 묶음`, {c: "6B7580"}), {after: 200});
    let sec = "", n = 0;
    it.forEach(w => { if (w.q.sec !== sec) { sec = w.q.sec; body += secBlocks(SEC[sec], true); } body += qBlocks(w, ++n); });
    saveFile(makeDocx(body), `유전체학_복습노트_${stamp()}.docx`);
  } else if (kind === "sum-docx") {
    body = H("유전체학 기말 요약 노트 (W9–W15)", 1) + P(runs(`${today()} 저장 · 기말 12/14 · 강의자료·정리 노트 기반, [그림 해석]은 슬라이드 그림을 보고 정리한 내용`, {c: "6B7580"}), {after: 200});
    body += H("단원을 관통하는 큰 흐름", 2);
    PATHS.forEach(p => { body += P(runs(p.t, {b: 1}) + runs(" — " + p.d, {c: "6B7580"}), {before: 80, after: 30, keep: 1}); body += P(runs(p.steps.map(s => s[0]).join("  →  ")), {ind: 300, after: 80}); });
    body += H("단원 간 연결고리", 2) + TBL(["출발", "도착", "연결"], LINKS.map(l => [`${tg(SEC[l.a].ch)} ${plain(SEC[l.a].s)}`, `${tg(SEC[l.b].ch)} ${plain(SEC[l.b].s)}`, l.w]));
    CHS.forEach(ch => { body += H(`${tg(ch)} ${CH[ch].n} (${CH[ch].en})`, 1, CHX[ch], {pb: 1}) + P(runs(CH[ch].q, {c: "6B7580"}), {after: 160}); SECS.filter(s => s.ch === ch).forEach(s => body += secBlocks(s)); });
    saveFile(makeDocx(body), `유전체학_요약노트_${stamp()}.docx`);
  }
}

/* ============ delegated clicks ============ */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-go],[data-sel],[data-sel-map],[data-qsec],[data-ans],[data-ch],[data-mode],[data-nch],[data-nst],[data-del],[data-exp],[data-goview],[data-cch],[data-cfilt],[data-cdir],[data-rate],[data-csec]");
  if (!t) return;
  const d = t.dataset;
  if (d.csec) { Object.assign(C, {sec: d.csec, chs: new Set([SEC[d.csec].ch]), filt: "all"}); go("cards"); startCards(); return; }
  if (d.cch) { const ch = +d.cch; if (C.chs.has(ch) && C.chs.size > 1) C.chs.delete(ch); else C.chs.add(ch); if (C.sec && !C.chs.has(SEC[C.sec].ch)) C.sec = ""; C.active = false; renderCards(); return; }
  if (d.cfilt) { C.filt = d.cfilt; C.active = false; renderCards(); return; }
  if (d.cdir) { C.dir = d.cdir; renderCards(); return; }
  if (d.rate != null) { rateCard(d.rate === "1"); return; }
  if (d.go != null) { go(d.go); return; }
  if (d.goview) { go(d.goview); return; }
  if (d.selMap) { S.sel = d.selMap; go("map"); return; }
  if (d.sel != null) { S.sel = d.sel || null; drawChord(); paintPanel(); if (S.sel && window.matchMedia("(max-width:980px)").matches) $("#mpanel").scrollIntoView({behavior: "smooth", block: "start"}); return; }
  if (d.qsec) { Object.assign(S.q, {sec: d.qsec, chs: new Set([SEC[d.qsec].ch]), mode: "practice"}); go("quiz"); startQuiz(); return; }
  if (d.ans != null) { answer(+d.ans); return; }
  if (d.ch) { const ch = +d.ch, s = S.q.chs; if (s.has(ch) && s.size > 1) s.delete(ch); else s.add(ch); if (S.q.sec && !s.has(SEC[S.q.sec].ch)) S.q.sec = ""; S.q.active = false; renderQuiz(); return; }
  if (d.mode) { S.q.mode = d.mode; S.q.active = false; renderQuiz(); return; }
  if (d.nch) { const ch = +d.nch; if (N.chs.has(ch) && N.chs.size > 1) N.chs.delete(ch); else N.chs.add(ch); renderNotes(); return; }
  if (d.nst) { N.st = d.nst; renderNotes(); return; }
  if (d.del) { delete D.wrong[d.del]; save(); renderNotes(); return; }
  if (d.exp) { exportDoc(d.exp); return; }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("g[data-sel]")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", {bubbles: true})); } });

$("#restoreIn").addEventListener("change", async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { const r = JSON.parse(await f.text()); if (!r || typeof r !== "object" || !r.wrong) throw 0; merge(r); save(); render(); toast("기록을 복원해 합쳤습니다"); }
  catch (err) { toast("기록 파일을 읽지 못했습니다"); }
});
window.addEventListener("app-update", () => toast("새 버전이 준비됐어요", ["새로고침", () => location.reload()]));

route();
initSync();
}
